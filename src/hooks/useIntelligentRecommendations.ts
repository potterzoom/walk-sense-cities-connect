
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface UserProfile {
  id: string;
  preferences: {
    wellLit: number;
    avoidConstruction: number;
    accessibilityNeeds: boolean;
    preferredWalkingSpeed: number;
    avoidCrowds: number;
  };
  walkingHistory: Array<{
    route: Array<{ lat: number; lng: number }>;
    rating: number;
    timestamp: string;
  }>;
}

interface ContextFactors {
  time: 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night';
  weather: 'clear' | 'rain' | 'cloudy' | 'storm';
  dayOfWeek: string;
  userPreferences: UserProfile['preferences'];
}

interface RouteRecommendation {
  route: Array<{ lat: number; lng: number }>;
  score: number;
  reasoning: string[];
  estimatedTime: number;
  safetyFactors: string[];
  alternativeOptions: number;
}

export const useIntelligentRecommendations = () => {
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Create intelligent route recommendations based on ML predictions
  const generateRecommendations = useCallback(async (
    start: { lat: number; lng: number },
    end: { lat: number; lng: number },
    context: ContextFactors
  ): Promise<RouteRecommendation[]> => {
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('intelligent-router', {
        body: {
          start,
          end,
          context,
          userProfile,
          mlPrediction: true
        }
      });

      if (error) throw error;
      return data.recommendations || [];

    } catch (error) {
      console.error('Error generating recommendations:', error);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userProfile]);

  // Update user profile based on route usage
  const updateUserProfile = useCallback(async (
    routeData: {
      route: Array<{ lat: number; lng: number }>;
      rating: number;
      completionTime: number;
      feedback: string;
    }
  ) => {
    try {
      const { data, error } = await supabase.functions.invoke('profile-updater', {
        body: {
          userId: userProfile?.id,
          routeData,
          action: 'learn_preferences'
        }
      });

      if (error) throw error;
      
      if (data.updatedProfile) {
        setUserProfile(data.updatedProfile);
      }

    } catch (error) {
      console.error('Error updating user profile:', error);
    }
  }, [userProfile]);

  // Calculate contextual route score
  const calculateContextualScore = useCallback((
    routeFeatures: {
      lighting: number;
      crowding: number;
      construction: number;
      accessibility: number;
      safety: number;
    },
    context: ContextFactors
  ): number => {
    let score = 0;
    
    // Time-based adjustments
    if (context.time === 'night' || context.time === 'evening') {
      score += routeFeatures.lighting * context.userPreferences.wellLit;
    }
    
    // Weather adjustments
    if (context.weather === 'rain') {
      score += routeFeatures.accessibility * 0.8; // Prefer covered routes
    }
    
    // User preference weights
    score += routeFeatures.safety * 0.3;
    score += (1 - routeFeatures.construction) * context.userPreferences.avoidConstruction;
    score += (1 - routeFeatures.crowding) * context.userPreferences.avoidCrowds;
    
    if (context.userPreferences.accessibilityNeeds) {
      score += routeFeatures.accessibility * 0.4;
    }

    return Math.min(1, Math.max(0, score));
  }, []);

  // Get personalized route recommendations
  const getPersonalizedRoutes = useCallback(async (
    destination: { lat: number; lng: number },
    currentLocation: { lat: number; lng: number }
  ) => {
    const currentTime = new Date().getHours();
    let timeOfDay: ContextFactors['time'] = 'morning';
    
    if (currentTime >= 5 && currentTime < 8) timeOfDay = 'dawn';
    else if (currentTime >= 8 && currentTime < 12) timeOfDay = 'morning';
    else if (currentTime >= 12 && currentTime < 17) timeOfDay = 'afternoon';
    else if (currentTime >= 17 && currentTime < 20) timeOfDay = 'evening';
    else timeOfDay = 'night';

    const context: ContextFactors = {
      time: timeOfDay,
      weather: 'clear', // This would come from weather API
      dayOfWeek: new Date().toLocaleDateString('es-ES', { weekday: 'long' }),
      userPreferences: userProfile?.preferences || {
        wellLit: 0.8,
        avoidConstruction: 0.7,
        accessibilityNeeds: false,
        preferredWalkingSpeed: 1.2,
        avoidCrowds: 0.6
      }
    };

    return await generateRecommendations(currentLocation, destination, context);
  }, [userProfile, generateRecommendations]);

  return {
    loading,
    userProfile,
    generateRecommendations,
    updateUserProfile,
    calculateContextualScore,
    getPersonalizedRoutes
  };
};
