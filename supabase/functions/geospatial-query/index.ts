
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface GeospatialRequest {
  type: 'nearby_safety_zones' | 'area_analysis' | 'route_optimization';
  center: { lat: number; lng: number };
  radius: number;
  limit?: number;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    )

    const { type, center, radius, limit = 10 }: GeospatialRequest = await req.json()

    console.log(`Processing geospatial query: ${type} at ${center.lat}, ${center.lng} within ${radius}m`)

    switch (type) {
      case 'nearby_safety_zones':
        const safetyZones = await findNearbySafetyZones(center, radius, limit)
        return new Response(JSON.stringify(safetyZones), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })

      case 'area_analysis':
        const areaAnalysis = await analyzeAreaSafety(center, radius)
        return new Response(JSON.stringify(areaAnalysis), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })

      case 'route_optimization':
        const routeData = await optimizeRoute(center, radius)
        return new Response(JSON.stringify(routeData), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })

      default:
        throw new Error(`Unknown query type: ${type}`)
    }

  } catch (error) {
    console.error('Geospatial query error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})

// Calculate distance between two points using Haversine formula
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = lat1 * Math.PI/180;
  const φ2 = lat2 * Math.PI/180;
  const Δφ = (lat2-lat1) * Math.PI/180;
  const Δλ = (lng2-lng1) * Math.PI/180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
}

async function findNearbySafetyZones(center: { lat: number; lng: number }, radius: number, limit: number) {
  // Mock safety zones for Ecuador cities
  const ecuadorSafetyZones = [
    {
      id: '1',
      name: 'Plaza San Francisco',
      coordinates: { lat: -2.1969, lng: -79.8890 },
      safety_level: 'high',
      zone_type: 'safe',
      description: 'Zona turística bien iluminada con presencia policial',
      amenities: ['Cámaras de seguridad', 'Patrullaje 24/7', 'Buena iluminación'],
      last_updated: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Mercado Central',
      coordinates: { lat: -2.1985, lng: -79.8875 },
      safety_level: 'medium',
      zone_type: 'caution',
      description: 'Zona comercial, precaución en horarios nocturnos',
      amenities: ['Comercio activo', 'Presencia policial diurna'],
      risk_factors: ['Aglomeraciones', 'Actividad nocturna limitada'],
      last_updated: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Parque Centenario',
      coordinates: { lat: -2.2035, lng: -79.8840 },
      safety_level: 'high',
      zone_type: 'safe',
      description: 'Parque central con buena accesibilidad',
      amenities: ['Iluminación LED', 'Senderos accesibles', 'Vigilancia'],
      last_updated: new Date().toISOString()
    },
    {
      id: '4',
      name: 'Terminal Terrestre',
      coordinates: { lat: -2.1950, lng: -79.8800 },
      safety_level: 'medium',
      zone_type: 'caution',
      description: 'Zona de transporte público con alta circulación',
      amenities: ['Transporte público', 'Comercio'],
      risk_factors: ['Multitudes', 'Carteristas ocasionales'],
      last_updated: new Date().toISOString()
    }
  ];

  // Filter by distance and limit results
  const nearbyZones = ecuadorSafetyZones
    .map(zone => ({
      ...zone,
      distance: calculateDistance(center.lat, center.lng, zone.coordinates.lat, zone.coordinates.lng)
    }))
    .filter(zone => zone.distance <= radius)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit);

  return nearbyZones;
}

async function analyzeAreaSafety(center: { lat: number; lng: number }, radius: number) {
  // Mock safety analysis based on Ecuador crime data patterns
  const timeOfDay = new Date().getHours();
  const isNightTime = timeOfDay >= 20 || timeOfDay <= 6;
  
  let baseScore = 75;
  
  // Adjust score based on time
  if (isNightTime) {
    baseScore -= 15;
  }
  
  // Simulate area-specific adjustments
  const isDowntown = center.lat > -2.20 && center.lat < -2.19;
  if (isDowntown) {
    baseScore += 10; // Downtown areas typically have more security
  }
  
  const riskFactors = [];
  const safetyFeatures = [];
  const recommendations = [];
  
  if (isNightTime) {
    riskFactors.push('Horario nocturno');
    recommendations.push('Evitar caminar solo después de las 22:00');
  }
  
  if (isDowntown) {
    safetyFeatures.push('Zona céntrica con mayor vigilancia');
    safetyFeatures.push('Iluminación pública adecuada');
  }
  
  safetyFeatures.push('Presencia policial regular');
  safetyFeatures.push('Cámaras de seguridad ECU-911');
  
  recommendations.push('Mantener objetos de valor ocultos');
  recommendations.push('Caminar por calles principales');
  
  return {
    overall_score: Math.max(20, Math.min(100, baseScore + Math.floor(Math.random() * 20) - 10)),
    risk_factors: riskFactors,
    safety_features: safetyFeatures,
    recommendations: recommendations,
    time_analysis: {
      current_hour: timeOfDay,
      risk_level: isNightTime ? 'elevated' : 'normal',
      peak_safety_hours: '8:00 - 18:00'
    },
    area_type: isDowntown ? 'commercial_center' : 'residential'
  };
}

async function optimizeRoute(center: { lat: number; lng: number }, radius: number) {
  // Mock route optimization data
  return {
    optimized_waypoints: [
      {
        lat: center.lat,
        lng: center.lng,
        safety_score: 85,
        estimated_time: 0
      },
      {
        lat: center.lat + 0.001,
        lng: center.lng + 0.001,
        safety_score: 80,
        estimated_time: 2
      },
      {
        lat: center.lat + 0.002,
        lng: center.lng + 0.002,
        safety_score: 90,
        estimated_time: 5
      }
    ],
    total_safety_score: 85,
    alternative_routes: 2,
    recommendations: [
      'Ruta principal recomendada por seguridad',
      'Evitar calles secundarias en horario nocturno'
    ]
  };
}
