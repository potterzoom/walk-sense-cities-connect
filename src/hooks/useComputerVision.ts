
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ImageAnalysisResult {
  confidence: number;
  detections: Array<{
    type: 'bache' | 'semaforo_dañado' | 'acera_rota' | 'basura' | 'obstruccion';
    bbox: { x: number; y: number; width: number; height: number };
    confidence: number;
    description: string;
  }>;
  recommendations: string[];
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export const useComputerVision = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const analyzeImage = async (imageFile: File, location?: { lat: number; lng: number }): Promise<ImageAnalysisResult | null> => {
    setAnalyzing(true);
    setError(null);

    try {
      // Convert image to base64
      const base64Image = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(imageFile);
      });

      // Call computer vision edge function
      const { data, error } = await supabase.functions.invoke('computer-vision-analysis', {
        body: {
          image: base64Image,
          location,
          analysis_type: 'urban_infrastructure'
        }
      });

      if (error) throw error;

      return data.analysis_result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error analyzing image';
      setError(errorMessage);
      toast({
        title: "Error en análisis",
        description: errorMessage,
        variant: "destructive"
      });
      return null;
    } finally {
      setAnalyzing(false);
    }
  };

  const validateReport = async (reportId: string, imageFile: File): Promise<boolean> => {
    try {
      const analysis = await analyzeImage(imageFile);
      
      if (!analysis) return false;

      // Update report with validation
      const { error } = await supabase
        .from('community_reports')
        .update({
          ai_validation: {
            confidence: analysis.confidence,
            detections: analysis.detections,
            validated_at: new Date().toISOString(),
            severity: analysis.severity
          }
        })
        .eq('id', reportId);

      if (error) throw error;

      toast({
        title: "Reporte validado",
        description: `Confianza: ${Math.round(analysis.confidence * 100)}%`,
      });

      return analysis.confidence > 0.7;
    } catch (err) {
      console.error('Error validating report:', err);
      return false;
    }
  };

  return {
    analyzing,
    error,
    analyzeImage,
    validateReport
  };
};
