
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
    const { service, location, params = {} } = await req.json();

    switch (service) {
      case 'amt_quito_traffic':
        return await getAmtQuitoTraffic(location, params);
      case 'guayaquil_pedestrian':
        return await getGuayaquilPedestrianData(location, params);
      case 'municipal_services':
        return await getMunicipalServices(location, params);
      default:
        throw new Error('Invalid service');
    }
  } catch (error) {
    console.error('Error in municipal-apis:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function getAmtQuitoTraffic(location: any, params: any) {
  try {
    // Simulación de integración con AMT Quito
    const amtResponse = await fetch(
      `https://api.amt.gob.ec/v1/traffic/pedestrian?lat=${location.lat}&lng=${location.lng}&radius=${params.radius || 1000}`,
      {
        headers: {
          'Authorization': `Bearer ${Deno.env.get('AMT_API_KEY')}`,
          'Content-Type': 'application/json'
        }
      }
    );

    let trafficData = {
      pedestrian_flow: 'medium',
      peak_hours: ['07:00-09:00', '17:00-19:00'],
      safety_level: 'good',
      infrastructure: 'adequate'
    };

    if (amtResponse.ok) {
      const data = await amtResponse.json();
      trafficData = data;
    }

    return new Response(
      JSON.stringify({
        success: true,
        service: 'amt_quito',
        data: trafficData,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to fetch AMT data: ${error.message}`);
  }
}

async function getGuayaquilPedestrianData(location: any, params: any) {
  try {
    // Simulación de datos peatonales de Guayaquil
    const pedestrianData = {
      current_flow: Math.floor(Math.random() * 100),
      flow_level: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      sidewalk_quality: ['poor', 'good', 'excellent'][Math.floor(Math.random() * 3)],
      accessibility: {
        wheelchair_accessible: Math.random() > 0.3,
        tactile_guides: Math.random() > 0.7,
        audio_signals: Math.random() > 0.8
      },
      nearby_amenities: {
        public_toilets: Math.random() > 0.6,
        water_fountains: Math.random() > 0.5,
        rest_areas: Math.random() > 0.4
      }
    };

    return new Response(
      JSON.stringify({
        success: true,
        service: 'guayaquil_pedestrian',
        data: pedestrianData,
        location: location,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to fetch Guayaquil pedestrian data: ${error.message}`);
  }
}

async function getMunicipalServices(location: any, params: any) {
  try {
    // Servicios municipales cercanos
    const services = {
      emergency_contacts: {
        police: '911',
        medical: '131',
        fire: '132'
      },
      nearby_facilities: [
        {
          type: 'police_station',
          name: 'UPC Malecón',
          distance: Math.floor(Math.random() * 2000),
          coordinates: { lat: location.lat + 0.001, lng: location.lng + 0.001 }
        },
        {
          type: 'health_center',
          name: 'Centro de Salud Zona Rosa',
          distance: Math.floor(Math.random() * 1500),
          coordinates: { lat: location.lat - 0.002, lng: location.lng + 0.002 }
        }
      ],
      public_transport: [
        {
          type: 'bus_stop',
          routes: ['Metrovía L1', 'Ruta 15', 'Ruta 23'],
          distance: Math.floor(Math.random() * 500)
        }
      ]
    };

    return new Response(
      JSON.stringify({
        success: true,
        service: 'municipal_services',
        data: services,
        timestamp: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    throw new Error(`Failed to fetch municipal services: ${error.message}`);
  }
}
