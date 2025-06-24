
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.50.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, location, radius = 5000 } = await req.json();

    switch (action) {
      case 'fetch_crime_data':
        return await fetchCrimeData(location, radius);
      case 'analyze_safety':
        return await analyzeSafety(location);
      case 'update_crime_stats':
        return await updateCrimeStats();
      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Error in crime-data-integration:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function fetchCrimeData(location: any, radius: number) {
  try {
    // Simulación de integración con datos abiertos Ecuador
    const ecuadorOpenDataResponse = await fetch(
      `https://www.datosabiertos.gob.ec/api/3/action/datastore_search?resource_id=crime-data&filters={"location":"${location.lat},${location.lng}","radius":${radius}}`
    );
    
    let crimeData = [];
    if (ecuadorOpenDataResponse.ok) {
      const data = await ecuadorOpenDataResponse.json();
      crimeData = data.result?.records || [];
    }

    // Almacenar datos en Supabase para ML
    if (crimeData.length > 0) {
      await supabase.from('crime_incidents').upsert(
        crimeData.map((incident: any) => ({
          incident_id: incident.id,
          location: `POINT(${incident.longitude} ${incident.latitude})`,
          incident_type: incident.type,
          severity: incident.severity,
          date_occurred: incident.date,
          area_code: incident.area_code,
          processed_at: new Date().toISOString()
        }))
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        crime_data: crimeData,
        total_incidents: crimeData.length 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to fetch crime data: ${error.message}`);
  }
}

async function analyzeSafety(location: any) {
  try {
    // Obtener datos históricos de crimen
    const { data: crimeHistory } = await supabase
      .from('crime_incidents')
      .select('*')
      .eq('area_code', location.area_code)
      .gte('date_occurred', new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString());

    // Calcular score de seguridad básico
    const totalIncidents = crimeHistory?.length || 0;
    const highSeverityIncidents = crimeHistory?.filter(i => i.severity === 'high').length || 0;
    
    const safetyScore = Math.max(0, 100 - (totalIncidents * 2) - (highSeverityIncidents * 5));
    
    let safetyLevel = 'high';
    if (safetyScore < 30) safetyLevel = 'low';
    else if (safetyScore < 60) safetyLevel = 'medium';

    return new Response(
      JSON.stringify({
        success: true,
        safety_analysis: {
          score: safetyScore,
          level: safetyLevel,
          total_incidents: totalIncidents,
          high_severity_incidents: highSeverityIncidents,
          recommendation: generateSafetyRecommendation(safetyLevel)
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to analyze safety: ${error.message}`);
  }
}

async function updateCrimeStats() {
  try {
    // Actualizar estadísticas agregadas para ML
    const { data: recentCrimes } = await supabase
      .from('crime_incidents')
      .select('area_code, incident_type, severity')
      .gte('date_occurred', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

    if (recentCrimes) {
      const areaStats = recentCrimes.reduce((acc: any, crime: any) => {
        if (!acc[crime.area_code]) {
          acc[crime.area_code] = { total: 0, high_severity: 0, types: {} };
        }
        acc[crime.area_code].total++;
        if (crime.severity === 'high') acc[crime.area_code].high_severity++;
        acc[crime.area_code].types[crime.incident_type] = (acc[crime.area_code].types[crime.incident_type] || 0) + 1;
        return acc;
      }, {});

      // Guardar estadísticas para el modelo ML
      for (const [areaCode, stats] of Object.entries(areaStats)) {
        await supabase.from('area_safety_stats').upsert({
          area_code: areaCode,
          total_incidents_30d: (stats as any).total,
          high_severity_incidents_30d: (stats as any).high_severity,
          incident_types: (stats as any).types,
          updated_at: new Date().toISOString()
        });
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Crime stats updated successfully' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to update crime stats: ${error.message}`);
  }
}

function generateSafetyRecommendation(safetyLevel: string): string {
  switch (safetyLevel) {
    case 'high':
      return 'Zona segura para caminar. Disfruta tu ruta con tranquilidad.';
    case 'medium':
      return 'Zona con seguridad moderada. Se recomienda caminar en grupo y evitar horarios nocturnos.';
    case 'low':
      return 'Zona con mayor riesgo. Considera rutas alternativas o camina durante horas de mayor flujo peatonal.';
    default:
      return 'Mantente alerta y sigue las recomendaciones generales de seguridad.';
  }
}
