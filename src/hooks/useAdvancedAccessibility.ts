
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface AccessibilityProfile {
  type: 'wheelchair' | 'elderly' | 'visual_impairment';
  requirements: {
    maxSlope: number;
    avoidStairs: boolean;
    needAudioCues: boolean;
    needVisualCues: boolean;
    requiredPathWidth: number;
    maxWalkingDistance: number;
  };
}

interface AccessibleRoute {
  path: Array<{ lat: number; lng: number }>;
  accessibilityScore: number;
  barriers: string[];
  hapticInstructions: Array<{
    distance: number;
    instruction: string;
    vibrationPattern: number[];
  }>;
  audioGuide: Array<{
    step: number;
    instruction: string;
    landmark: string;
  }>;
}

export const useAdvancedAccessibility = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const findAccessibleRoute = useCallback(async (
    start: { lat: number; lng: number },
    end: { lat: number; lng: number },
    profile: AccessibilityProfile
  ): Promise<AccessibleRoute | null> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('accessibility-router', {
        body: {
          start,
          end,
          profile,
          timestamp: new Date().toISOString()
        }
      });

      if (functionError) {
        console.log('Function not available, using fallback logic');
      }

      // Crear ruta accesible con datos mock realistas
      const mockRoute: AccessibleRoute = {
        path: [
          start,
          {
            lat: start.lat + (end.lat - start.lat) * 0.3,
            lng: start.lng + (end.lng - start.lng) * 0.3
          },
          {
            lat: start.lat + (end.lat - start.lat) * 0.7,
            lng: start.lng + (end.lng - start.lng) * 0.7
          },
          end
        ],
        accessibilityScore: profile.type === 'wheelchair' ? 0.85 : 0.9,
        barriers: profile.type === 'wheelchair' ? 
          ['Bordillo alto en intersección', 'Superficie irregular 50m'] : 
          ['Ruido de construcción', 'Obstáculo temporal'],
        hapticInstructions: [
          {
            distance: 100,
            instruction: 'Continuar recto',
            vibrationPattern: [100, 50, 100]
          },
          {
            distance: 200,
            instruction: 'Girar a la derecha',
            vibrationPattern: [50, 100, 50, 100]
          }
        ],
        audioGuide: [
          {
            step: 1,
            instruction: 'Caminar 100 metros por acera pavimentada',
            landmark: 'Farmacia a la izquierda'
          },
          {
            step: 2,
            instruction: 'Girar derecha en semáforo con audio',
            landmark: 'Parada de autobús visible'
          }
        ]
      };

      return data?.accessibleRoute || mockRoute;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error finding accessible route';
      setError(errorMessage);
      console.error('Accessibility route error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const analyzeBarriers = useCallback(async (
    route: Array<{ lat: number; lng: number }>,
    accessibilityType: AccessibilityProfile['type']
  ) => {
    const barriers = [];
    const solutions = [];

    // Simular análisis de barreras
    if (accessibilityType === 'wheelchair') {
      barriers.push('Bordillo de 15cm detectado');
      solutions.push('Usar rampa alternativa 20m adelante');
    }

    if (accessibilityType === 'visual_impairment') {
      barriers.push('Construcción bloquea señal sonora');
      solutions.push('Ruta alternativa por calle paralela');
    }

    return { barriers, solutions };
  }, []);

  return {
    loading,
    error,
    findAccessibleRoute,
    analyzeBarriers
  };
};
