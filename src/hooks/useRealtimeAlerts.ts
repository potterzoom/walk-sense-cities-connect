
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Alert {
  id: string;
  alert_type: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  device_id: string;
  user_id?: string;
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
  created_at: string;
  resolved: boolean;
}

interface UserPresence {
  user_id: string;
  location: {
    lat: number;
    lng: number;
  };
  last_seen: string;
  status: 'online' | 'emergency' | 'offline';
}

export const useRealtimeAlerts = (userId?: string) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [nearbyUsers, setNearbyUsers] = useState<UserPresence[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Subscribe to real-time alerts
    const alertsChannel = supabase
      .channel('emergency-alerts')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'alerts',
          filter: 'severity=eq.high,severity=eq.critical'
        },
        (payload) => {
          const newAlert = payload.new as Alert;
          setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep last 10 alerts
          
          // Show toast notification for high/critical alerts
          if (newAlert.severity === 'critical') {
            toast({
              title: "🚨 ALERTA CRÍTICA",
              description: newAlert.message,
              variant: "destructive",
            });
            
            // Browser notification if permission granted
            if (Notification.permission === 'granted') {
              new Notification('WALK+ - Alerta Crítica', {
                body: newAlert.message,
                icon: '/placeholder.svg',
                tag: 'emergency-alert'
              });
            }
          } else if (newAlert.severity === 'high') {
            toast({
              title: "⚠️ Alerta de Seguridad",
              description: newAlert.message,
            });
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'alerts'
        },
        (payload) => {
          const updatedAlert = payload.new as Alert;
          setAlerts(prev => prev.map(alert => 
            alert.id === updatedAlert.id ? updatedAlert : alert
          ));
        }
      )
      .subscribe((status) => {
        setIsConnected(status === 'SUBSCRIBED');
        if (status === 'SUBSCRIBED') {
          console.log('Connected to real-time alerts');
        }
      });

    // Subscribe to user presence for nearby emergency contacts
    const presenceChannel = supabase
      .channel('user-presence', {
        config: {
          presence: {
            key: userId || 'anonymous',
          },
        },
      })
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState();
        const users: UserPresence[] = [];
        
        // Properly extract presence data from the state
        Object.keys(state).forEach(presenceKey => {
          const presences = state[presenceKey];
          if (Array.isArray(presences)) {
            presences.forEach((presence: any) => {
              if (presence && typeof presence === 'object' && presence.user_id) {
                users.push(presence as UserPresence);
              }
            });
          }
        });
        
        setNearbyUsers(users);
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        console.log('New users joined:', newPresences);
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        console.log('Users left:', leftPresences);
      })
      .subscribe();

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      supabase.removeChannel(alertsChannel);
      supabase.removeChannel(presenceChannel);
    };
  }, [userId, toast]);

  const sendEmergencyAlert = async (
    alertType: string,
    message: string,
    severity: Alert['severity'],
    location?: { lat: number; lng: number; address?: string }
  ) => {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .insert({
          alert_type: alertType,
          message,
          severity,
          device_id: `device_${Date.now()}`,
          user_id: userId,
          ...(location && {
            // Store location as JSONB if needed, or create separate lat/lng columns
          })
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Alerta enviada",
        description: "Se ha notificado a los servicios de emergencia",
      });

      return data;
    } catch (error) {
      console.error('Error sending emergency alert:', error);
      toast({
        title: "Error",
        description: "No se pudo enviar la alerta",
        variant: "destructive"
      });
      return null;
    }
  };

  const updatePresence = async (location: { lat: number; lng: number }, status: UserPresence['status'] = 'online') => {
    if (!userId) return;

    const presenceData: UserPresence = {
      user_id: userId,
      location,
      last_seen: new Date().toISOString(),
      status
    };

    const presenceChannel = supabase.channel('user-presence');
    await presenceChannel.track(presenceData);
  };

  const resolveAlert = async (alertId: string) => {
    try {
      const { error } = await supabase
        .from('alerts')
        .update({ 
          resolved: true,
          resolved_at: new Date().toISOString()
        })
        .eq('id', alertId);

      if (error) throw error;

      setAlerts(prev => prev.map(alert => 
        alert.id === alertId ? { ...alert, resolved: true } : alert
      ));

      toast({
        title: "Alerta resuelta",
        description: "La alerta ha sido marcada como resuelta",
      });
    } catch (error) {
      console.error('Error resolving alert:', error);
    }
  };

  return {
    alerts,
    nearbyUsers,
    isConnected,
    sendEmergencyAlert,
    updatePresence,
    resolveAlert
  };
};
