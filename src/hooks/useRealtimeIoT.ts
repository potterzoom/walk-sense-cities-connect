
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface IoTSensorData {
  sensorId: string;
  location: { lat: number; lng: number };
  type: 'pedestrian_flow' | 'air_quality' | 'noise' | 'lighting' | 'weather';
  value: number;
  timestamp: string;
  city: string;
}

interface WalkabilityUpdate {
  location: { lat: number; lng: number };
  score: number;
  factors: {
    crowding: number;
    airQuality: number;
    lighting: number;
    weather: number;
  };
}

export const useRealtimeIoT = () => {
  const [sensorData, setSensorData] = useState<IoTSensorData[]>([]);
  const [walkabilityUpdates, setWalkabilityUpdates] = useState<WalkabilityUpdate[]>([]);
  const [loading, setLoading] = useState(false);

  // Update walkability score based on sensor data
  const updateWalkabilityScore = useCallback(async (sensorData: IoTSensorData) => {
    try {
      const { data, error } = await supabase.functions.invoke('walkability-processor', {
        body: {
          sensorData,
          action: 'update_score'
        }
      });

      if (error) throw error;

      const walkabilityUpdate: WalkabilityUpdate = {
        location: sensorData.location,
        score: data.walkabilityScore,
        factors: data.factors
      };

      setWalkabilityUpdates(prev => [walkabilityUpdate, ...prev.slice(0, 49)]);
    } catch (error) {
      console.error('Error updating walkability score:', error);
    }
  }, []);

  // Process incoming IoT sensor data
  const processSensorUpdate = useCallback(async (newSensorData: IoTSensorData) => {
    setSensorData(prev => [newSensorData, ...prev.slice(0, 99)]);
    await updateWalkabilityScore(newSensorData);
  }, [updateWalkabilityScore]);

  // Subscribe to real-time sensor updates
  useEffect(() => {
    const channel = supabase
      .channel('iot-sensors')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'sensor_readings'
        },
        (payload) => {
          const sensorReading = payload.new as any;
          
          // Convert database reading to IoT sensor format
          const iotData: IoTSensorData = {
            sensorId: sensorReading.device_id,
            location: { lat: -2.1969, lng: -79.8890 }, // Mock location
            type: 'pedestrian_flow',
            value: sensorReading.temperature || 0,
            timestamp: sensorReading.timestamp,
            city: sensorReading.location || 'Guayaquil'
          };

          processSensorUpdate(iotData);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [processSensorUpdate]);

  // Get real-time congestion data for route optimization
  const getCongestionData = useCallback(async (routePoints: Array<{ lat: number; lng: number }>) => {
    setLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('congestion-analyzer', {
        body: {
          routePoints,
          timestamp: new Date().toISOString()
        }
      });

      if (error) throw error;
      return data.congestionLevels;

    } catch (error) {
      console.error('Error getting congestion data:', error);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    sensorData,
    walkabilityUpdates,
    loading,
    processSensorUpdate,
    updateWalkabilityScore,
    getCongestionData
  };
};
