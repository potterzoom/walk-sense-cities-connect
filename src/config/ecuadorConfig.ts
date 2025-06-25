
export const ecuadorConfig = {
  ciudadesPrioritarias: ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala', 'Santo Domingo', 'Portoviejo', 'Durán', 'Manta', 'Riobamba'],
  
  problemasComunes: {
    aceras: 45, // % de problemas en aceras
    alumbrado: 30, // % de problemas de iluminación
    basura: 25, // % de problemas de limpieza
    baches: 40, // % de problemas en calles
    semaforos: 15, // % de problemas en semáforos
    accesibilidad: 60 // % de problemas de accesibilidad
  },
  
  integracionMunicipios: {
    apisDisponibles: {
      Quito: {
        url: 'https://api.quito.gob.ec',
        endpoints: {
          transporte: '/transporte/rutas',
          incidentes: '/seguridad/incidentes',
          obras: '/obras-publicas/estado'
        }
      },
      Guayaquil: {
        url: 'https://datos.guayaquil.gob.ec',
        endpoints: {
          transporte: '/api/transporte',
          seguridad: '/api/seguridad',
          urbanismo: '/api/urbanismo'
        }
      },
      Cuenca: {
        url: 'https://datos.cuenca.gob.ec',
        endpoints: {
          movilidad: '/movilidad',
          patrimonio: '/patrimonio-historico'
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
      problemasPrioritarios: ['baches', 'pendientes', 'altitud']
    },
    Guayaquil: {
      umbrales: {
        bache: 2.0,
        lluvia: 25, // mm/h
        temperatura: { min: 22, max: 35 },
        humedad: 80
      },
      problemasPrioritarios: ['inundaciones', 'calor', 'humedad']
    },
    Cuenca: {
      umbrales: {
        bache: 2.2,
        lluvia: 12,
        temperatura: { min: 7, max: 22 }
      },
      problemasPrioritarios: ['patrimonio', 'adoquines', 'turismo']
    }
  }
};

export const getConfigForCity = (ciudad: string) => {
  return ecuadorConfig.configuracionEspecifica[ciudad as keyof typeof ecuadorConfig.configuracionEspecifica] || null;
};

export const getCityCoordinates = (ciudad: string) => {
  return ecuadorConfig.coordenadas[ciudad as keyof typeof ecuadorConfig.coordenadas] || null;
};
