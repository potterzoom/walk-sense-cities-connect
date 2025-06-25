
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
    const { image, location, analysis_type } = await req.json();

    // Simulación de análisis de Computer Vision para infraestructura urbana
    const mockAnalysis = await analyzeUrbanInfrastructure(image, location);

    return new Response(
      JSON.stringify({
        success: true,
        analysis_result: mockAnalysis,
        processed_at: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in computer vision analysis:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function analyzeUrbanInfrastructure(imageBase64: string, location?: any) {
  // Simulación de análisis de Computer Vision específico para Ecuador
  const detectionTypes = ['bache', 'semaforo_dañado', 'acera_rota', 'basura', 'obstruccion'];
  const randomDetections = Math.floor(Math.random() * 3) + 1;
  
  const detections = [];
  for (let i = 0; i < randomDetections; i++) {
    const type = detectionTypes[Math.floor(Math.random() * detectionTypes.length)];
    detections.push({
      type,
      bbox: {
        x: Math.random() * 500,
        y: Math.random() * 500,
        width: Math.random() * 200 + 50,
        height: Math.random() * 200 + 50
      },
      confidence: Math.random() * 0.4 + 0.6, // 60-100% confidence
      description: getDescriptionForType(type)
    });
  }

  const overallConfidence = detections.reduce((sum, d) => sum + d.confidence, 0) / detections.length;
  const severity = getSeverityLevel(detections);

  return {
    confidence: overallConfidence,
    detections,
    recommendations: getRecommendations(detections),
    severity,
    location_context: location ? analyzeLocationContext(location) : null
  };
}

function getDescriptionForType(type: string): string {
  const descriptions = {
    bache: 'Bache detectado en la calzada que puede afectar el tránsito peatonal',
    semaforo_dañado: 'Semáforo con daños visibles o funcionamiento irregular',
    acera_rota: 'Acera con grietas, huecos o superficie irregular',
    basura: 'Acumulación de residuos que obstruye el paso peatonal',
    obstruccion: 'Objeto o estructura que bloquea el paso peatonal normal'
  };
  return descriptions[type as keyof typeof descriptions] || 'Problema de infraestructura detectado';
}

function getSeverityLevel(detections: any[]): 'low' | 'medium' | 'high' | 'critical' {
  const criticalTypes = ['bache', 'obstruccion'];
  const highTypes = ['semaforo_dañado', 'acera_rota'];
  
  if (detections.some(d => criticalTypes.includes(d.type) && d.confidence > 0.8)) {
    return 'critical';
  }
  if (detections.some(d => highTypes.includes(d.type) && d.confidence > 0.7)) {
    return 'high';
  }
  if (detections.length > 2) {
    return 'medium';
  }
  return 'low';
}

function getRecommendations(detections: any[]): string[] {
  const recommendations = [];
  
  for (const detection of detections) {
    switch (detection.type) {
      case 'bache':
        recommendations.push('Reportar a la municipalidad para reparación urgente');
        recommendations.push('Evitar el área hasta que sea reparado');
        break;
      case 'semaforo_dañado':
        recommendations.push('Notificar a la AMT o autoridad de tránsito local');
        recommendations.push('Extremar precauciones al cruzar');
        break;
      case 'acera_rota':
        recommendations.push('Caminar con precaución por la superficie irregular');
        recommendations.push('Considerar ruta alternativa para personas con movilidad reducida');
        break;
      case 'basura':
        recommendations.push('Reportar al servicio de limpieza municipal');
        recommendations.push('Evitar el área por razones de salubridad');
        break;
      case 'obstruccion':
        recommendations.push('Buscar ruta alternativa temporal');
        recommendations.push('Reportar la obstrucción a las autoridades competentes');
        break;
    }
  }
  
  return [...new Set(recommendations)]; // Remove duplicates
}

function analyzeLocationContext(location: { lat: number; lng: number }) {
  // Contexto específico para ciudades ecuatorianas
  const isQuito = Math.abs(location.lat - (-0.1807)) < 0.1;
  const isGuayaquil = Math.abs(location.lat - (-2.1894)) < 0.1;
  const isCuenca = Math.abs(location.lat - (-2.9001)) < 0.1;
  
  if (isQuito) {
    return {
      city: 'Quito',
      altitude_factor: 'high', // 2850m affects infrastructure wear
      climate_considerations: ['lluvia_frecuente', 'temperatura_variable'],
      municipal_contact: 'Secretaría de Movilidad - Quito'
    };
  } else if (isGuayaquil) {
    return {
      city: 'Guayaquil',
      humidity_factor: 'high',
      climate_considerations: ['alta_humedad', 'inundaciones_estacionales'],
      municipal_contact: 'Autoridad de Tránsito Municipal - Guayaquil'
    };
  } else if (isCuenca) {
    return {
      city: 'Cuenca',
      heritage_factor: 'high', // Centro histórico patrimonio
      climate_considerations: ['clima_templado', 'adoquines_históricos'],
      municipal_contact: 'EMOV EP - Cuenca'
    };
  }
  
  return {
    city: 'unknown',
    general_recommendations: ['Contactar municipalidad local']
  };
}
