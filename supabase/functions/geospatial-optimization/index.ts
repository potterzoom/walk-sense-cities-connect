
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    );

    const { type, location, maxDistance, city, useIndex } = await req.json();

    console.log(`Geospatial optimization: ${type} for ${city}`);

    switch (type) {
      case 'find_nearby_paths':
        const paths = await findOptimizedPaths(location, maxDistance, city, useIndex);
        return new Response(JSON.stringify({ paths }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });

      default:
        throw new Error(`Unknown optimization type: ${type}`);
    }

  } catch (error) {
    console.error('Geospatial optimization error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

async function findOptimizedPaths(
  location: { lat: number; lng: number },
  maxDistance: number,
  city: string,
  useIndex: boolean
) {
  console.log(`Finding paths within ${maxDistance}m of ${location.lat}, ${location.lng}`);

  // Simulate geospatial indexing with 2dsphere-like behavior
  const cityPaths = getCityPaths(city);
  
  const nearbyPaths = cityPaths
    .map(path => ({
      ...path,
      distance: calculateDistance(location, path.route[0])
    }))
    .filter(path => path.distance <= maxDistance)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 10);

  console.log(`Found ${nearbyPaths.length} optimized paths`);
  return nearbyPaths;
}

function getCityPaths(city: string) {
  const pathData = {
    'Quito': [
      {
        id: 'quito_path_1',
        route: [{ lat: -0.1807, lng: -78.4678 }, { lat: -0.1810, lng: -78.4680 }],
        safetyScore: 85,
        accessibility: 90,
        congestionLevel: 30,
        city: 'Quito'
      },
      {
        id: 'quito_path_2',
        route: [{ lat: -0.1820, lng: -78.4685 }, { lat: -0.1825, lng: -78.4690 }],
        safetyScore: 75,
        accessibility: 80,
        congestionLevel: 45,
        city: 'Quito'
      }
    ],
    'Guayaquil': [
      {
        id: 'gye_path_1',
        route: [{ lat: -2.1969, lng: -79.8890 }, { lat: -2.1975, lng: -79.8895 }],
        safetyScore: 90,
        accessibility: 85,
        congestionLevel: 25,
        city: 'Guayaquil'
      },
      {
        id: 'gye_path_2',
        route: [{ lat: -2.1985, lng: -79.8875 }, { lat: -2.1990, lng: -79.8880 }],
        safetyScore: 70,
        accessibility: 75,
        congestionLevel: 60,
        city: 'Guayaquil'
      }
    ],
    'Cuenca': [
      {
        id: 'cuenca_path_1',
        route: [{ lat: -2.9001, lng: -79.0059 }, { lat: -2.9005, lng: -79.0065 }],
        safetyScore: 80,
        accessibility: 70,
        congestionLevel: 40,
        city: 'Cuenca'
      }
    ]
  };

  return pathData[city as keyof typeof pathData] || [];
}

function calculateDistance(
  point1: { lat: number; lng: number },
  point2: { lat: number; lng: number }
): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = point1.lat * Math.PI/180;
  const φ2 = point2.lat * Math.PI/180;
  const Δφ = (point2.lat-point1.lat) * Math.PI/180;
  const Δλ = (point2.lng-point1.lng) * Math.PI/180;

  const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
}
