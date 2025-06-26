import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { ecuadorConfig, getConfigForCity } from '@/config/ecuadorConfig';

interface SensorData {
  sensor_id: string;
  type: 'acelerometro' | 'humedad' | 'ruido' | 'calidad_aire' | 'flujo_peatonal';
  location: { lat: number; lng: number };
  value: number;
  timestamp: string;
  city: string;
}

interface UrbanAnomalies {
  baches: Array<{
    location: { lat: number; lng: number };
    severity: number;
    confidence: number;
  }>;
  trafico_anormal: Array<{
    location: { lat: number; lng: number };
    congestion_level: number;
  }>;
  ruido_excesivo: Array<{
    location: { lat: number; lng: number };
    decibels: number;
  }>;
}

export const useUrbanIoT = () => {
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [anomalies, setAnomalies] = useState<UrbanAnomalies>({
    baches: [],
    trafico_anormal: [],
    ruido_excesivo: []
  });
  const [loading, setLoading] = useState(false);

  // Función específica para analizar sensores de Quito
  const analizarSensoresQuito = (datos: SensorData[]) => {
    const config = getConfigForCity('Quito');
    if (!config) return [];

    const umbralBache = config.umbrales.bache; // 2.5 para Quito por la altitud
    
    return datos
      .filter(sensor => sensor.type === 'acelerometro')
      .filter(sensor => sensor.value > umbralBache)
      .map(sensor => ({
        location: sensor.location,
        severity: Math.min(sensor.value / umbralBache, 5),
        confidence: sensor.value > umbralBache * 1.5 ? 0.9 : 0.7
      }));
  };

  // Función para analizar sensores de Guayaquil
  const analizarSensoresGuayaquil = (datos: SensorData[]) => {
    const config = ecuadorConfig.configuracionEspecifica.Guayaquil;
    if (!config || !config.umbrales.humedad) return [];

    const umbralHumedad = config.umbrales.humedad;

    return datos
      .filter(sensor => sensor.type === 'humedad')
      .filter(sensor => sensor.value > umbralHumedad)
      .map(sensor => ({
        location: sensor.location,
        nivel_inundacion: (sensor.value - umbralHumedad) / 20,
        timestamp: sensor.timestamp
      }));
  };

  const detectarAnomalias = (datos: SensorData[], ciudad: string) => {
    const config = getConfigForCity(ciudad);
    if (!config) return { baches: [], trafico_anormal: [], ruido_excesivo: [] };

    // Detección de baches basada en acelerómetros
    const baches = datos
      .filter(d => d.type === 'acelerometro' && d.city === ciudad)
      .filter(d => d.value > config.umbrales.bache)
      .map(d => ({
        location: d.location,
        severity: d.value,
        confidence: d.value > config.umbrales.bache * 1.2 ? 0.9 : 0.7
      }));

    // Detección de tráfico anormal
    const traficoAnormal = datos
      .filter(d => d.type === 'flujo_peatonal' && d.city === ciudad)
      .filter(d => d.value > 100) // Umbral de congestión
      .map(d => ({
        location: d.location,
        congestion_level: Math.min(d.value / 50, 5)
      }));

    // Detección de ruido excesivo
    const ruidoExcesivo = datos
      .filter(d => d.type === 'ruido' && d.city === ciudad)
      .filter(d => d.value > 70) // dB límite urbano
      .map(d => ({
        location: d.location,
        decibels: d.value
      }));

    return { baches, trafico_anormal: traficoAnormal, ruido_excesivo: ruidoExcesivo };
  };

  const fetchSensorData = async (ciudad: string) => {
    setLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('urban-iot-processor', {
        body: { 
          ciudad,
          analysis_type: 'real_time_anomalies'
        }
      });

      if (error) throw error;

      setSensorData(data.sensor_readings);
      
      // Detectar anomalías según la ciudad
      const anomaliasDetectadas = detectarAnomalias(data.sensor_readings, ciudad);
      setAnomalies(anomaliasDetectadas);

    } catch (error) {
      console.error('Error fetching sensor data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Suscripción a datos en tiempo real
  useEffect(() => {
    const channel = supabase
      .channel('urban-sensors')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'sensor_readings'
        },
        (payload) => {
          const newSensorData = payload.new as SensorData;
          setSensorData(prev => [newSensorData, ...prev.slice(0, 99)]);
          
          // Analizar nueva anomalía
          if (newSensorData.type === 'acelerometro') {
            const config = getConfigForCity(newSensorData.city);
            if (config && newSensorData.value > config.umbrales.bache) {
              setAnomalies(prev => ({
                ...prev,
                baches: [{
                  location: newSensorData.location,
                  severity: newSensorData.value,
                  confidence: 0.8
                }, ...prev.baches.slice(0, 19)]
              }));
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    sensorData,
    anomalies,
    loading,
    fetchSensorData,
    analizarSensoresQuito,
    analizarSensoresGuayaquil,
    detectarAnomalias
  };
};
