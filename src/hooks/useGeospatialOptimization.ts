
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface GeospatialIndex {
  location: { lat: number; lng: number };
  maxDistance: number;
  city: string;
}

interface WalkingPath {
  id: string;
  route: Array<{ lat: number; lng: number }>;
  safetyScore: number;
  accessibility: number;
  congestionLevel: number;
  city: string;
}

interface OptimizedRoute {
  path: Array<{ lat: number; lng: number }>;
  totalDistance: number;
  safetyScore: number;
  accessibilityScore: number;
  estimatedTime: number;
  alternatives: OptimizedRoute[];
}

export const useGeospatialOptimization = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Optimized spatial queries using geospatial indexing
  const findNearbyPaths = useCallback(async (
    userLocation: { lat: number; lng: number },
    maxDistance: number = 1000,
    city: string
  ): Promise<WalkingPath[]> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('geospatial-optimization', {
        body: {
          type: 'find_nearby_paths',
          location: userLocation,
          maxDistance,
          city,
          useIndex: true
        }
      });

      if (error) throw error;
      return data.paths || [];

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error finding nearby paths');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Dynamic route calculation with real-time data
  const calculateOptimizedRoute = useCallback(async (
    start: { lat: number; lng: number },
    end: { lat: number; lng: number },
    preferences: {
      prioritizeSafety: boolean;
      avoidCrowds: boolean;
      accessibilityNeeds: boolean;
      timeOfDay: 'day' | 'night';
      weather: 'clear' | 'rain' | 'cloudy';
    }
  ): Promise<OptimizedRoute | null> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('route-optimizer', {
        body: {
          start,
          end,
          preferences,
          timestamp: new Date().toISOString()
        }
      });

      if (error) throw error;
      return data.optimizedRoute;

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error calculating route');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Calculate accessibility score based on elevation and obstacles
  const calculateAccessibilityScore = useCallback((
    pathData: Array<{ lat: number; lng: number; elevation: number }>
  ): number => {
    if (pathData.length < 2) return 1;

    let totalScore = 0;
    for (let i = 1; i < pathData.length; i++) {
      const elevationChange = Math.abs(pathData[i].elevation - pathData[i-1].elevation);
      const distance = calculateDistance(pathData[i-1], pathData[i]);
      const slope = elevationChange / distance;
      
      // 8% max slope for wheelchair accessibility
      const slopeScore = Math.max(0, 1 - (slope / 0.08));
      totalScore += slopeScore;
    }

    return totalScore / (pathData.length - 1);
  }, []);

  // Haversine distance calculation
  const calculateDistance = useCallback((
    point1: { lat: number; lng: number },
    point2: { lat: number; lng: number }
  ): number => {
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
  }, []);

  return {
    loading,
    error,
    findNearbyPaths,
    calculateOptimizedRoute,
    calculateAccessibilityScore,
    calculateDistance
  };
};
