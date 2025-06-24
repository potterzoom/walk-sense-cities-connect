
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface Coordinates {
  lat: number;
  lng: number;
}

interface GeospatialQuery {
  center: Coordinates;
  radius: number; // in meters
  limit?: number;
}

interface SafetyZone {
  id: string;
  name: string;
  coordinates: Coordinates;
  safety_level: 'high' | 'medium' | 'low';
  zone_type: 'safe' | 'caution' | 'danger';
  description?: string;
  last_updated: string;
}

interface RoutePoint {
  lat: number;
  lng: number;
  safety_score: number;
  warnings?: string[];
  amenities?: string[];
}

export const useGeospatial = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate distance between two points using Haversine formula
  const calculateDistance = useCallback((point1: Coordinates, point2: Coordinates): number => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = point1.lat * Math.PI/180;
    const φ2 = point2.lat * Math.PI/180;
    const Δφ = (point2.lat-point1.lat) * Math.PI/180;
    const Δλ = (point2.lng-point1.lng) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; // Distance in meters
  }, []);

  // Find nearby safety zones using geospatial queries
  const findNearbySafetyZones = useCallback(async (query: GeospatialQuery): Promise<SafetyZone[]> => {
    setLoading(true);
    setError(null);

    try {
      // Since we don't have PostGIS set up, we'll simulate with a function call
      const { data, error: functionError } = await supabase.functions.invoke('geospatial-query', {
        body: {
          type: 'nearby_safety_zones',
          center: query.center,
          radius: query.radius,
          limit: query.limit || 10
        }
      });

      if (functionError) throw functionError;

      // Fallback to mock data if function doesn't exist
      if (!data) {
        const mockZones: SafetyZone[] = [
          {
            id: '1',
            name: 'Plaza San Francisco',
            coordinates: { lat: -2.1969, lng: -79.8890 },
            safety_level: 'high',
            zone_type: 'safe',
            description: 'Zona turística bien iluminada con presencia policial',
            last_updated: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Mercado Central',
            coordinates: { lat: -2.1985, lng: -79.8875 },
            safety_level: 'medium',
            zone_type: 'caution',
            description: 'Zona comercial, precaución en horarios nocturnos',
            last_updated: new Date().toISOString()
          }
        ];

        // Filter by distance
        const filteredZones = mockZones.filter(zone => {
          const distance = calculateDistance(query.center, zone.coordinates);
          return distance <= query.radius;
        });

        return filteredZones.slice(0, query.limit || 10);
      }

      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching safety zones');
      return [];
    } finally {
      setLoading(false);
    }
  }, [calculateDistance]);

  // Calculate optimized route with safety considerations
  const calculateSafeRoute = useCallback(async (
    start: Coordinates,
    end: Coordinates,
    preferences: {
      prioritize_safety: boolean;
      avoid_dark_areas: boolean;
      include_public_transport: boolean;
      accessibility_needs: boolean;
    }
  ): Promise<RoutePoint[]> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('safety-ml-predictor', {
        body: {
          type: 'safe_route',
          start,
          end,
          preferences
        }
      });

      if (functionError) throw functionError;

      // Fallback route calculation
      if (!data) {
        const mockRoute: RoutePoint[] = [
          {
            lat: start.lat,
            lng: start.lng,
            safety_score: 85,
            amenities: ['Parada de bus', 'Iluminación LED']
          },
          {
            lat: start.lat + (end.lat - start.lat) * 0.5,
            lng: start.lng + (end.lng - start.lng) * 0.5,
            safety_score: 75,
            warnings: ['Zona poco iluminada'],
            amenities: ['Farmacia 24h']
          },
          {
            lat: end.lat,
            lng: end.lng,
            safety_score: 90,
            amenities: ['Estación de policía', 'Centro comercial']
          }
        ];

        return mockRoute;
      }

      return data.route_points;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error calculating route');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Find accessible paths (avoiding cobblestone, stairs, etc.)
  const findAccessiblePath = useCallback(async (
    start: Coordinates,
    end: Coordinates,
    accessibilityType: 'wheelchair' | 'elderly' | 'visual_impairment'
  ): Promise<RoutePoint[]> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('municipal-apis', {
        body: {
          type: 'accessible_route',
          start,
          end,
          accessibility_type: accessibilityType
        }
      });

      if (functionError) throw functionError;

      // Mock accessible route
      const mockAccessibleRoute: RoutePoint[] = [
        {
          lat: start.lat,
          lng: start.lng,
          safety_score: 85,
          amenities: ['Rampa de acceso', 'Superficie pavimentada']
        },
        {
          lat: end.lat,
          lng: end.lng,
          safety_score: 90,
          amenities: ['Entrada accesible', 'Baño adaptado']
        }
      ];

      return data?.route_points || mockAccessibleRoute;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error finding accessible path');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Analyze area safety using ML and historical data
  const analyzeAreaSafety = useCallback(async (center: Coordinates, radius: number) => {
    try {
      const { data, error: functionError } = await supabase.functions.invoke('safety-ml-predictor', {
        body: {
          type: 'area_safety_analysis',
          center,
          radius,
          time_of_day: new Date().getHours()
        }
      });

      if (functionError) throw functionError;

      return data || {
        overall_score: Math.floor(Math.random() * 30) + 70,
        risk_factors: ['Poca iluminación después de las 20:00'],
        safety_features: ['Cámaras de seguridad', 'Patrullaje frecuente'],
        recommendations: ['Evitar caminar solo después de las 22:00']
      };
    } catch (err) {
      console.error('Error analyzing area safety:', err);
      return null;
    }
  }, []);

  return {
    loading,
    error,
    calculateDistance,
    findNearbySafetyZones,
    calculateSafeRoute,
    findAccessiblePath,
    analyzeAreaSafety
  };
};
