
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { ciudad, analysis_type } = await req.json();

    let responseData;
    
    switch (analysis_type) {
      case 'real_time_anomalies':
        responseData = await processUrbanSensors(ciudad);
        break;
      case 'historical_patterns':
        responseData = await analyzeHistoricalPatterns(ciudad);
        break;
      default:
        throw new Error('Invalid analysis type');
    }

    return new Response(
      JSON.stringify({
        success: true,
        ...responseData,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in urban IoT processor:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function processUrbanSensors(ciudad: string) {
  // Configuración específica por ciudad
  const cityConfigs = {
    'Quito': {
      coords: { lat: -0.1807, lng: -78.4678 },
      altitude: 2850,
      bache_threshold: 2.5,
      sensors_count: 150
    },
    'Guayaquil': {
      coords: { lat: -2.1894, lng: -79.8890 },
      altitude: 4,
      bache_threshold: 2.0,
      sensors_count: 200
    },
    'Cuenca': {
      coords: { lat: -2.9001, lng: -79.0059 },
      altitude: 2560,
      bache_threshold: 2.2,
      sensors_count: 80
    }
  };

  const config = cityConfigs[ciudad as keyof typeof cityConfigs];
  if (!config) {
    throw new Error(`City ${ciudad} not supported`);
  }

  // Simular datos de sensores IoT urbanos
  const sensorReadings = generateSensorData(config, 50);
  
  // Procesar anomalías específicas para la ciudad
  const anomalies = await detectCitySpecificAnomalies(sensorReadings, ciudad, config);

  return {
    sensor_readings: sensorReadings,
    detected_anomalies: anomalies,
    city_config: config,
    processing_timestamp: new Date().toISOString()
  };
}

function generateSensorData(config: any, count: number) {
  const sensorTypes = ['acelerometro', 'humedad', 'ruido', 'calidad_aire', 'flujo_peatonal'];
  const readings = [];

  for (let i = 0; i < count; i++) {
    const sensorType = sensorTypes[Math.floor(Math.random() * sensorTypes.length)];
    
    // Generar valores basados en el tipo de sensor y ciudad
    let value;
    switch (sensorType) {
      case 'acelerometro':
        // Valores más altos en Quito debido a la altitud y condiciones de carreteras
        value = config.altitude > 2000 ? 
          Math.random() * 4 + 1 : // 1-5 para ciudades de altura
          Math.random() * 3 + 0.5; // 0.5-3.5 para ciudades costeras
        break;
      case 'humedad':
        // Guayaquil tiene mayor humedad
        value = config.coords.lat < -1 ? 
          Math.random() * 30 + 70 : // 70-100% para costa
          Math.random() * 40 + 40; // 40-80% para sierra
        break;
      case 'ruido':
        value = Math.random() * 40 + 50; // 50-90 dB
        break;
      case 'calidad_aire':
        value = Math.random() * 100 + 50; // 50-150 AQI
        break;
      case 'flujo_peatonal':
        value = Math.random() * 200 + 10; // 10-210 personas/hora
        break;
      default:
        value = Math.random() * 100;
    }

    readings.push({
      sensor_id: `${config.coords.lat.toFixed(2)}_${config.coords.lng.toFixed(2)}_${i}`,
      type: sensorType,
      location: {
        lat: config.coords.lat + (Math.random() - 0.5) * 0.1,
        lng: config.coords.lng + (Math.random() - 0.5) * 0.1
      },
      value: Number(value.toFixed(2)),
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(), // Last hour
      city: Object.entries({
        'Quito': { lat: -0.1807, lng: -78.4678 },
        'Guayaquil': { lat: -2.1894, lng: -79.8890 },
        'Cuenca': { lat: -2.9001, lng: -79.0059 }
      }).find(([, coords]) => 
        Math.abs(coords.lat - config.coords.lat) < 0.01
      )?.[0] || 'Unknown'
    });
  }

  return readings;
}

async function detectCitySpecificAnomalies(readings: any[], ciudad: string, config: any) {
  const anomalies = {
    baches_detectados: [],
    trafico_anormal: [],
    contaminacion_acustica: [],
    calidad_aire_mala: []
  };

  // Análisis específico para cada ciudad
  for (const reading of readings) {
    switch (reading.type) {
      case 'acelerometro':
        if (reading.value > config.bache_threshold) {
          anomalies.baches_detectados.push({
            location: reading.location,
            severity: reading.value,
            confidence: reading.value > config.bache_threshold * 1.2 ? 0.9 : 0.7,
            sensor_id: reading.sensor_id,
            timestamp: reading.timestamp
          });
        }
        break;
        
      case 'flujo_peatonal':
        if (reading.value > 150) { // Umbral de congestión
          anomalies.trafico_anormal.push({
            location: reading.location,
            congestion_level: Math.min(reading.value / 50, 5),
            people_per_hour: reading.value,
            timestamp: reading.timestamp
          });
        }
        break;
        
      case 'ruido':
        if (reading.value > 75) { // dB límite urbano Ecuador
          anomalies.contaminacion_acustica.push({
            location: reading.location,
            decibels: reading.value,
            exceeds_limit_by: reading.value - 75,
            timestamp: reading.timestamp
          });
        }
        break;
        
      case 'calidad_aire':
        if (reading.value > 100) { // AQI considerado malo
          anomalies.calidad_aire_mala.push({
            location: reading.location,
            aqi_value: reading.value,
            health_concern: reading.value > 150 ? 'Unhealthy' : 'Moderate',
            timestamp: reading.timestamp
          });
        }
        break;
    }
  }

  return anomalies;
}

async function analyzeHistoricalPatterns(ciudad: string) {
  // Análisis de patrones históricos específicos para cada ciudad ecuatoriana
  const patterns = {
    'Quito': {
      baches_frecuentes: ['Av. Amazonas', 'Av. 6 de Diciembre', 'Av. Prensa'],
      horarios_pico: ['07:00-09:00', '12:00-14:00', '17:00-19:00'],
      factores_climaticos: ['lluvia', 'granizo', 'viento']
    },
    'Guayaquil': {
      inundaciones_frecuentes: ['Via Perimetral', 'Av. Kennedy', 'Malecón'],
      horarios_pico: ['06:30-08:30', '12:00-14:00', '17:30-19:30'],
      factores_climaticos: ['lluvia_intensa', 'humedad_alta']
    },
    'Cuenca': {
      areas_patrimonio: ['Centro Histórico', 'Calle Larga', 'Parque Calderón'],
      horarios_pico: ['07:00-09:00', '12:00-14:00', '17:00-19:00'],
      factores_climaticos: ['lluvia_leve', 'neblina']
    }
  };

  return {
    historical_patterns: patterns[ciudad as keyof typeof patterns] || {},
    trend_analysis: {
      infrastructure_degradation: Math.random() * 20 + 5, // 5-25% anual
      traffic_growth: Math.random() * 10 + 2, // 2-12% anual
      safety_improvement: Math.random() * 15 + 5 // 5-20% mejora
    }
  };
}
