
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { ecuadorConfig, getNationalDataEndpoints } from '@/config/ecuadorConfig';
import { useToast } from '@/hooks/use-toast';

interface EcuadorDataOptions {
  ciudad?: string;
  indicador?: string;
  includeINEC?: boolean;
  includeMunicipal?: boolean;
}

interface EcuadorDataResult {
  success: boolean;
  data: any;
  source: 'INEC' | 'Municipal' | 'Registro';
  timestamp: string;
}

export const useEcuadorData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchINECData = useCallback(async (indicador: string, ciudad?: string): Promise<EcuadorDataResult | null> => {
    try {
      const { data, error } = await supabase.functions.invoke('ecuador-data-integration', {
        body: {
          source: 'INEC',
          action: 'get_urban_indicators',
          ciudad,
          indicador,
          endpoint: getNationalDataEndpoints().INEC.endpoints.indicadoresUrbanos
        }
      });

      if (error) throw error;

      return {
        success: true,
        data: data.indicators,
        source: 'INEC',
        timestamp: new Date().toISOString()
      };
    } catch (err) {
      console.error('Error fetching INEC data:', err);
      return null;
    }
  }, []);

  const fetchMunicipalData = useCallback(async (ciudad: string, endpoint: string): Promise<EcuadorDataResult | null> => {
    try {
      const cityConfig = ecuadorConfig.integracionMunicipios.apisDisponibles[ciudad as keyof typeof ecuadorConfig.integracionMunicipios.apisDisponibles];
      
      if (!cityConfig) {
        throw new Error(`No hay configuración disponible para ${ciudad}`);
      }

      const { data, error } = await supabase.functions.invoke('ecuador-data-integration', {
        body: {
          source: 'Municipal',
          action: 'get_municipal_data',
          ciudad,
          endpoint,
          baseUrl: cityConfig.url
        }
      });

      if (error) throw error;

      return {
        success: true,
        data: data.municipal_data,
        source: 'Municipal',
        timestamp: new Date().toISOString()
      };
    } catch (err) {
      console.error('Error fetching municipal data:', err);
      return null;
    }
  }, []);

  const getUrbanStatistics = useCallback(async (options: EcuadorDataOptions = {}): Promise<any> => {
    setLoading(true);
    setError(null);

    try {
      const results: any = {
        nacional: null,
        municipal: [],
        superficie: ecuadorConfig.datosNacionales.superficieUrbana,
        poblacionUrbana: ecuadorConfig.datosNacionales.poblacionUrbana
      };

      // Obtener datos INEC si se solicita
      if (options.includeINEC !== false) {
        const inecData = await fetchINECData(
          options.indicador || 'densidad_poblacional',
          options.ciudad
        );
        results.nacional = inecData;
      }

      // Obtener datos municipales si se solicita
      if (options.includeMunicipal !== false && options.ciudad) {
        const cityConfig = ecuadorConfig.integracionMunicipios.apisDisponibles[options.ciudad as keyof typeof ecuadorConfig.integracionMunicipios.apisDisponibles];
        
        if (cityConfig) {
          const municipalData = await fetchMunicipalData(
            options.ciudad,
            cityConfig.endpoints.transporte
          );
          if (municipalData) {
            results.municipal.push(municipalData);
          }
        }
      }

      return results;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo datos de Ecuador';
      setError(errorMessage);
      toast({
        title: "Error de Datos",
        description: errorMessage,
        variant: "destructive"
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [fetchINECData, fetchMunicipalData, toast]);

  const validateDataQuality = useCallback((data: any, ciudad: string): boolean => {
    // Validar que los datos estén completos según configuración específica
    const cityConfig = ecuadorConfig.configuracionEspecifica[ciudad as keyof typeof ecuadorConfig.configuracionEspecifica];
    
    if (!cityConfig) return false;

    // Verificar que los datos contengan los indicadores mínimos requeridos
    const requiredFields = ['timestamp', 'ciudad', 'valor'];
    return requiredFields.every(field => data && data[field] !== undefined);
  }, []);

  const getCityProblems = useCallback((ciudad: string) => {
    const cityConfig = ecuadorConfig.configuracionEspecifica[ciudad as keyof typeof ecuadorConfig.configuracionEspecifica];
    
    if (!cityConfig) return [];

    return cityConfig.problemasPrioritarios.map(problema => ({
      tipo: problema,
      porcentaje: ecuadorConfig.problemasComunes[problema as keyof typeof ecuadorConfig.problemasComunes] || 0,
      umbral: cityConfig.umbrales[problema as keyof typeof cityConfig.umbrales] || null
    }));
  }, []);

  return {
    loading,
    error,
    fetchINECData,
    fetchMunicipalData,
    getUrbanStatistics,
    validateDataQuality,
    getCityProblems
  };
};
