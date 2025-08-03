
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface AccessibilityProfile {
  type: 'wheelchair' | 'visual_impairment' | 'hearing_impairment' | 'mobility_aid' | 'elderly';
  requirements: {
    maxSlope: number;
    avoidStairs: boolean;
    needAudioCues: boolean;
    needVisualCues: boolean;
    requiredPathWidth: number;
    maxWalkingDistance: number;
  };
}

interface HapticInstruction {
  distance: number;
  direction: 'straight' | 'left' | 'right' | 'slight_left' | 'slight_right';
  vibrationPattern: number[];
  audioInstruction: string;
  landmark: string;
}

interface AccessibleRoute {
  path: Array<{ lat: number; lng: number; elevation: number }>;
  accessibilityScore: number;
  barriers: Array<{
    location: { lat: number; lng: number };
    type: 'stairs' | 'curb' | 'narrow_path' | 'construction' | 'steep_slope';
    severity: 'low' | 'medium' | 'high';
    alternativePath?: Array<{ lat: number; lng: number }>;
  }>;
  hapticInstructions: HapticInstruction[];
  audioGuide: string[];
}

export const useAdvancedAccessibility = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Calculate 3D accessibility score using elevation data
  const calculateAccessibilityScore = useCallback((
    elevationData: Array<{ lat: number; lng: number; elevation: number }>,
    accessibilityProfile: AccessibilityProfile
  ): number => {
    if (elevationData.length < 2) return 1;

    let totalScore = 0;
    const maxSlope = accessibilityProfile.requirements.maxSlope;

    for (let i = 1; i < elevationData.length; i++) {
      const current = elevationData[i];
      const previous = elevationData[i - 1];
      
      // Calculate distance between points
      const distance = calculateDistance(previous, current);
      
      if (distance === 0) continue;
      
      // Calculate slope
      const elevationChange = Math.abs(current.elevation - previous.elevation);
      const slope = elevationChange / distance;
      
      // Score based on accessibility requirements
      let segmentScore = 1;
      
      if (slope > maxSlope) {
        segmentScore = Math.max(0, 1 - (slope - maxSlope) / maxSlope);
      }
      
      totalScore += segmentScore;
    }

    return totalScore / (elevationData.length - 1);
  }, []);

  // Generate haptic instructions for visual impairment navigation
  const generateHapticInstructions = useCallback((
    route: Array<{ lat: number; lng: number }>,
    landmarks: Array<{ location: { lat: number; lng: number }; name: string; type: string }>
  ): HapticInstruction[] => {
    const instructions: HapticInstruction[] = [];
    
    for (let i = 1; i < route.length; i++) {
      const current = route[i];
      const previous = route[i - 1];
      const distance = calculateDistance(previous, current);
      
      // Calculate bearing to determine direction
      const bearing = calculateBearing(previous, current);
      let direction: HapticInstruction['direction'] = 'straight';
      
      if (i > 1) {
        const prevBearing = calculateBearing(route[i - 2], previous);
        const angleDiff = bearing - prevBearing;
        
        if (angleDiff > 45) direction = 'right';
        else if (angleDiff > 15) direction = 'slight_right';
        else if (angleDiff < -45) direction = 'left';
        else if (angleDiff < -15) direction = 'slight_left';
      }
      
      // Find nearby landmark
      const nearbyLandmark = landmarks.find(landmark => 
        calculateDistance(landmark.location, current) < 50
      );
      
      // Generate vibration patterns
      let vibrationPattern: number[];
      switch (direction) {
        case 'left': vibrationPattern = [100, 50, 100]; break;
        case 'right': vibrationPattern = [50, 100, 50]; break;
        case 'slight_left': vibrationPattern = [100, 30, 50]; break;
        case 'slight_right': vibrationPattern = [50, 30, 100]; break;
        default: vibrationPattern = [200]; break;
      }
      
      instructions.push({
        distance: Math.round(distance),
        direction,
        vibrationPattern,
        audioInstruction: `En ${Math.round(distance)} metros, ${
          direction === 'straight' ? 'continúe recto' :
          direction === 'left' ? 'gire a la izquierda' :
          direction === 'right' ? 'gire a la derecha' :
          direction === 'slight_left' ? 'gire ligeramente a la izquierda' :
          'gire ligeramente a la derecha'
        }`,
        landmark: nearbyLandmark?.name || 'Sin referencia cercana'
      });
    }
    
    return instructions;
  }, []);

  // Find accessible route with barrier detection
  const findAccessibleRoute = useCallback(async (
    start: { lat: number; lng: number },
    end: { lat: number; lng: number },
    accessibilityProfile: AccessibilityProfile
  ): Promise<AccessibleRoute | null> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('accessibility-router', {
        body: {
          start,
          end,
          accessibilityProfile,
          includeElevation: true,
          detectBarriers: true
        }
      });

      if (error) throw error;

      // Mock elevation data for demonstration
      const elevationData = data.route?.map((point: any, index: number) => ({
        ...point,
        elevation: 10 + Math.sin(index * 0.1) * 5 // Mock elevation variation
      })) || [];

      const accessibilityScore = calculateAccessibilityScore(elevationData, accessibilityProfile);
      
      // Mock landmarks data
      const landmarks = [
        { location: { lat: -2.1969, lng: -79.8890 }, name: 'Malecón 2000', type: 'tourist_attraction' },
        { location: { lat: -2.1985, lng: -79.8875 }, name: 'Mercado Central', type: 'market' }
      ];
      
      const hapticInstructions = generateHapticInstructions(data.route || [], landmarks);

      const accessibleRoute: AccessibleRoute = {
        path: elevationData,
        accessibilityScore,
        barriers: data.barriers || [],
        hapticInstructions,
        audioGuide: hapticInstructions.map(instruction => instruction.audioInstruction)
      };

      return accessibleRoute;

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error finding accessible route');
      return null;
    } finally {
      setLoading(false);
    }
  }, [calculateAccessibilityScore, generateHapticInstructions]);

  // Helper functions
  const calculateDistance = (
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
  };

  const calculateBearing = (
    start: { lat: number; lng: number },
    end: { lat: number; lng: number }
  ): number => {
    const φ1 = start.lat * Math.PI/180;
    const φ2 = end.lat * Math.PI/180;
    const Δλ = (end.lng - start.lng) * Math.PI/180;

    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

    return Math.atan2(y, x) * 180/Math.PI;
  };

  return {
    loading,
    error,
    calculateAccessibilityScore,
    generateHapticInstructions,
    findAccessibleRoute
  };
};
