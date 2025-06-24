
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface CrimeData {
  incident_id: string;
  location: string;
  incident_type: string;
  severity: string;
  date_occurred: string;
  area_code: string;
}

export interface SafetyAnalysis {
  score: number;
  level: 'low' | 'medium' | 'high';
  total_incidents: number;
  high_severity_incidents: number;
  recommendation: string;
}

export interface MunicipalData {
  pedestrian_flow: string;
  peak_hours: string[];
  safety_level: string;
  infrastructure: string;
}

export const useLocalDataIntegration = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCrimeData = async (location: { lat: number; lng: number }, radius = 5000) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('crime-data-integration', {
        body: {
          action: 'fetch_crime_data',
          location,
          radius
        }
      });

      if (error) throw error;
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching crime data');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const analyzeSafety = async (location: { lat: number; lng: number; area_code?: string }) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('crime-data-integration', {
        body: {
          action: 'analyze_safety',
          location
        }
      });

      if (error) throw error;
      return data.safety_analysis as SafetyAnalysis;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error analyzing safety');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getMunicipalData = async (service: string, location: { lat: number; lng: number }, params = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('municipal-apis', {
        body: {
          service,
          location,
          params
        }
      });

      if (error) throw error;
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching municipal data');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const predictRouteSafety = async (
    routePoints: Array<{ lat: number; lng: number }>,
    timeOfDay: string,
    userPreferences = {}
  ) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('safety-ml-predictor', {
        body: {
          action: 'predict_safety',
          route_points: routePoints,
          time_of_day: timeOfDay,
          user_preferences: userPreferences
        }
      });

      if (error) throw error;
      return data.route_safety;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error predicting route safety');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getSafeAlternatives = async (
    routePoints: Array<{ lat: number; lng: number }>,
    userPreferences = {}
  ) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('safety-ml-predictor', {
        body: {
          action: 'suggest_alternatives',
          route_points: routePoints,
          user_preferences: userPreferences
        }
      });

      if (error) throw error;
      return data.alternatives;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error getting safe alternatives');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchCrimeData,
    analyzeSafety,
    getMunicipalData,
    predictRouteSafety,
    getSafeAlternatives
  };
};
