
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, MapPin, Clock, Users, Wifi, WifiOff } from "lucide-react";
import { useRealtimeAlerts } from "@/hooks/useRealtimeAlerts";
import { useState, useEffect } from "react";

export const RealtimeAlertsPanel = () => {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const { alerts, nearbyUsers, isConnected, resolveAlert, updatePresence } = useRealtimeAlerts('current-user');

  useEffect(() => {
    // Get current location for presence tracking
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setCurrentLocation(location);
          updatePresence(location);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Use default Guayaquil location
          const defaultLocation = { lat: -2.1969, lng: -79.8890 };
          setCurrentLocation(defaultLocation);
          updatePresence(defaultLocation);
        }
      );
    }
  }, [updatePresence]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚠️';
      case 'medium':
        return '⚡';
      case 'low':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Ahora mismo';
    if (diffMins < 60) return `Hace ${diffMins}m`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Hace ${diffHours}h`;
    return alertTime.toLocaleDateString();
  };

  return (
    <div className="space-y-4">
      {/* Connection Status */}
      <Card className="p-3 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isConnected ? (
              <Wifi className="w-4 h-4 text-emerald-600" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-600" />
            )}
            <span className="text-sm font-medium">
              {isConnected ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
          {nearbyUsers.length > 0 && (
            <div className="flex items-center space-x-1 text-xs text-gray-600">
              <Users className="w-3 h-3" />
              <span>{nearbyUsers.length} usuarios cerca</span>
            </div>
          )}
        </div>
      </Card>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-2 text-orange-600" />
            Alertas Activas ({alerts.filter(alert => !alert.resolved).length})
          </h3>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {alerts
              .filter(alert => !alert.resolved)
              .slice(0, 5)
              .map((alert) => (
              <div key={alert.id} className="border rounded-lg p-3 bg-white/50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getSeverityIcon(alert.severity)}</span>
                    <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                      {alert.alert_type}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimeAgo(alert.created_at)}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-800 mb-2">{alert.message}</p>
                
                {alert.location && (
                  <div className="flex items-center space-x-1 text-xs text-gray-600 mb-2">
                    <MapPin className="w-3 h-3" />
                    <span>
                      {alert.location.address || 
                       `${alert.location.lat.toFixed(4)}, ${alert.location.lng.toFixed(4)}`}
                    </span>
                  </div>
                )}
                
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => resolveAlert(alert.id)}
                    className="text-xs"
                  >
                    Marcar como resuelto
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {alerts.filter(alert => !alert.resolved).length > 5 && (
            <div className="text-center mt-3">
              <span className="text-xs text-gray-500">
                +{alerts.filter(alert => !alert.resolved).length - 5} alertas más
              </span>
            </div>
          )}
        </Card>
      )}

      {/* No Active Alerts */}
      {alerts.filter(alert => !alert.resolved).length === 0 && (
        <Card className="p-6 bg-white/60 backdrop-blur-sm border-0 shadow-sm text-center">
          <div className="text-emerald-600 mb-2">
            <AlertTriangle className="w-8 h-8 mx-auto opacity-50" />
          </div>
          <h3 className="font-medium text-gray-900 mb-1">Todo en orden</h3>
          <p className="text-sm text-gray-600">No hay alertas activas en tu área</p>
        </Card>
      )}
    </div>
  );
};
