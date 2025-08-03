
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
    const { start, end, preferences, timestamp } = await req.json();

    console.log(`Route optimization from ${start.lat}, ${start.lng} to ${end.lat}, ${end.lng}`);

    const optimizedRoute = await calculateDynamicRoute(start, end, preferences, timestamp);

    return new Response(JSON.stringify({ optimizedRoute }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Route optimizer error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

async function calculateDynamicRoute(
  start: { lat: number; lng: number },
  end: { lat: number; lng: number },
  preferences: any,
  timestamp: string
) {
  console.log('Calculating dynamic route with preferences:', preferences);

  // Generate main route
  const mainRoute = generateRoutePoints(start, end, 5);
  
  // Calculate scores based on preferences and time
  const currentHour = new Date(timestamp).getHours();
  const isNightTime = currentHour >= 20 || currentHour <= 6;
  
  let safetyScore = 85;
  let accessibilityScore = 80;
  let estimatedTime = 15;

  // Adjust scores based on preferences
  if (preferences.prioritizeSafety) {
    safetyScore += 10;
    if (isNightTime) safetyScore -= 5;
  }

  if (preferences.accessibilityNeeds) {
    accessibilityScore += 15;
    estimatedTime += 5; // More time for accessible route
  }

  if (preferences.avoidCrowds) {
    if (currentHour >= 7 && currentHour <= 9) {
      estimatedTime += 10; // Rush hour adjustment
    }
  }

  // Weather adjustments
  if (preferences.weather === 'rain') {
    safetyScore -= 10;
    estimatedTime += 8;
  }

  // Generate alternatives
  const alternatives = [
    {
      path: generateRoutePoints(start, end, 4, 0.001),
      totalDistance: calculateTotalDistance(generateRoutePoints(start, end, 4)),
      safetyScore: safetyScore - 5,
      accessibilityScore: accessibilityScore + 5,
      estimatedTime: estimatedTime + 3,
      alternatives: []
    },
    {
      path: generateRoutePoints(start, end, 6, -0.001),
      totalDistance: calculateTotalDistance(generateRoutePoints(start, end, 6)),
      safetyScore: safetyScore + 5,
      accessibilityScore: accessibilityScore - 5,
      estimatedTime: estimatedTime - 2,
      alternatives: []
    }
  ];

  return {
    path: mainRoute,
    totalDistance: calculateTotalDistance(mainRoute),
    safetyScore,
    accessibilityScore,
    estimatedTime,
    alternatives
  };
}

function generateRoutePoints(
  start: { lat: number; lng: number },
  end: { lat: number; lng: number },
  numPoints: number,
  offset: number = 0
): Array<{ lat: number; lng: number }> {
  const points = [start];
  
  for (let i = 1; i < numPoints - 1; i++) {
    const progress = i / (numPoints - 1);
    points.push({
      lat: start.lat + (end.lat - start.lat) * progress + offset,
      lng: start.lng + (end.lng - start.lng) * progress + offset
    });
  }
  
  points.push(end);
  return points;
}

function calculateTotalDistance(route: Array<{ lat: number; lng: number }>): number {
  let totalDistance = 0;
  
  for (let i = 1; i < route.length; i++) {
    totalDistance += calculateDistance(route[i-1], route[i]);
  }
  
  return totalDistance;
}

function calculateDistance(
  point1: { lat: number; lng: number },
  point2: { lat: number; lng: number }
): number {
  const R = 6371e3;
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
