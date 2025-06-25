export const ecuadorConfig = {
  ciudadesPrioritarias: ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala', 'Santo Domingo', 'Portoviejo', 'Durán', 'Manta', 'Riobamba'],
  
  // Datos clave INEC 2022
  datosNacionales: {
    poblacionUrbana: 73, // % según INEC 2022
    superficieUrbana: {
      Quito: 285, // km²
      Guayaquil: 344, // km² con problemas de inundaciones
      Cuenca: 72
    }
  },
  
  problemasComunes: {
    aceras: 45, // % de problemas en aceras
    alumbrado: 30, // % de problemas de iluminación
    basura: 25, // % de problemas de limpieza
    baches: 40, // % de problemas en calles
    semaforos: 15, // % de problemas en semáforos
    accesibilidad: 60, // % de problemas de accesibilidad
    inundaciones: 35 // % específico para Guayaquil
  },
  
  integracionMunicipios: {
    apisDisponibles: {
      Quito: {
        url: 'https://api.quito.gob.ec',
        datosAbiertos: 'https://quitoabierto.quito.gob.ec',
        endpoints: {
          transporte: '/transporte/rutas',
          incidentes: '/seguridad/incidentes',
          obras: '/obras-publicas/estado',
          movilidad: '/movilidad/tiempo-real'
        }
      },
      Guayaquil: {
        url: 'https://datos.guayaquil.gob.ec',
        datosAbiertos: 'https://datosabiertos.guayaquil.gob.ec',
        endpoints: {
          transporte: '/api/transporte',
          seguridad: '/api/seguridad',
          urbanismo: '/api/urbanismo',
          inundaciones: '/api/clima/inundaciones'
        }
      },
      Cuenca: {
        url: 'https://datos.cuenca.gob.ec',
        movilidadApi: 'https://movilidad.cuenca.gob.ec/api',
        endpoints: {
          movilidad: '/movilidad',
          patrimonio: '/patrimonio-historico',
          transporte: '/transporte-publico'
        }
      }
    },
    
    // Integraciones con datos nacionales
    datosNacionales: {
      INEC: {
        url: 'https://api.ecuadorencifras.gob.ec',
        endpoints: {
          indicadoresUrbanos: '/indicadores/urbanos',
          censoVivienda: '/censo/vivienda',
          seguridadCiudadana: '/seguridad/ciudadana'
        }
      },
      registroInfractores: {
        url: 'https://registro.gob.ec',
        endpoints: {
          ruidoUrbano: '/infracciones/ruido',
          transito: '/infracciones/transito'
        }
      }
    }
  },
  
  coordenadas: {
    Quito: { lat: -0.1807, lng: -78.4678, altitud: 2850 },
    Guayaquil: { lat: -2.1894, lng: -79.8890, altitud: 4 },
    Cuenca: { lat: -2.9001, lng: -79.0059, altitud: 2560 }
  },
  
  configuracionEspecifica: {
    Quito: {
      umbrales: {
        bache: 2.5, // Mayor debido a la altitud
        lluvia: 15, // mm/h que afecta movilidad
        temperatura: { min: 8, max: 24 }
      },
      problemasPrioritarios: ['baches', 'pendientes', 'altitud'],
      areaTotalKm2: 285
    },
    Guayaquil: {
      umbrales: {
        bache: 2.0,
        lluvia: 25, // mm/h
        temperatura: { min: 22, max: 35 },
        humedad: 80, // % de humedad crítica
        inundacion: 50 // mm/h crítico
      },
      problemasPrioritarios: ['inundaciones', 'calor', 'humedad'],
      areaTotalKm2: 344
    },
    Cuenca: {
      umbrales: {
        bache: 2.2,
        lluvia: 12,
        temperatura: { min: 7, max: 22 }
      },
      problemasPrioritarios: ['patrimonio', 'adoquines', 'turismo'],
      areaTotalKm2: 72
    }
  },
  
  // Configuración para integración con APIs nacionales
  integrationKeys: {
    requiresAuth: ['INEC', 'registroInfractores'],
    publicAccess: ['quitoAbierto', 'guayaquilDatos', 'cuencaMovilidad']
  }
};

export const getConfigForCity = (ciudad: string) => {
  return ecuadorConfig.configuracionEspecifica[ciudad as keyof typeof ecuadorConfig.configuracionEspecifica] || null;
};

export const getCityCoordinates = (ciudad: string) => {
  return ecuadorConfig.coordenadas[ciudad as keyof typeof ecuadorConfig.coordenadas] || null;
};

export const getCityArea = (ciudad: string) => {
  const config = getConfigForCity(ciudad);
  return config?.areaTotalKm2 || 0;
};

export const getNationalDataEndpoints = () => {
  return ecuadorConfig.integracionMunicipios.datosNacionales;
};
