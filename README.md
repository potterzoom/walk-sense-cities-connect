
# Sistema Geoespacial Avanzado Ecuador 🇪🇨

Un sistema de navegación urbana inteligente diseñado específicamente para las ciudades de Ecuador, utilizando tecnologías avanzadas de geolocalización, IoT, inteligencia artificial y accesibilidad.

## 🚀 Características Principales

### 1. Arquitectura de Datos Geoespaciales
- **Optimización de Consultas Espaciales**: Índices geoespaciales optimizados para consultas de proximidad
- **Partición por Ciudad**: Datos organizados por ciudades ecuatorianas (Quito, Guayaquil, Cuenca)
- **Cálculo de Rutas Dinámico**: Algoritmos avanzados para encontrar las mejores rutas en tiempo real

### 2. Procesamiento en Tiempo Real
- **Streaming IoT**: Integración con sensores urbanos para monitoreo en tiempo real
- **Datos de Congestión**: Análisis dinámico del flujo peatonal y vehicular
- **Actualización Automática**: Sistema de suscripciones para cambios en las rutas

### 3. Accesibilidad Avanzada
- **Modelo 3D de Accesibilidad**: Análisis topográfico para rutas accesibles
- **Navegación Háptica**: Instrucciones táctiles para discapacidad visual
- **Detección de Barreras**: Identificación automática de obstáculos
- **Múltiples Perfiles**: Soporte para silla de ruedas, adulto mayor, discapacidad visual

### 4. Sistema de Recomendación Inteligente
- **Machine Learning**: Recomendaciones basadas en patrones de uso
- **Contexto Dinámico**: Considera hora, clima y preferencias del usuario
- **Perfiles Personalizados**: Aprendizaje adaptativo de comportamiento

### 5. Integración con Infraestructura Urbana
- **APIs Municipales**: Conexión con sistemas de Quito, Guayaquil y Cuenca
- **Transporte Público**: Integración con Metrovía y buses urbanos
- **Datos INEC**: Incorporación de estadísticas nacionales

## 🏗️ Arquitectura del Sistema

### Frontend (React + TypeScript)
```typescript
// Componentes principales
- AdvancedGeospatialDashboard: Panel principal
- GeospatialRoutes: Calculador de rutas
- AccessibilityFeatures: Funciones de accesibilidad
- PublicTransportIntegration: Transporte público
```

### Backend (Supabase Edge Functions)
```typescript
// Funciones especializadas
- geospatial-optimization: Optimización espacial
- route-optimizer: Cálculo dinámico de rutas
- urban-iot-processor: Procesamiento IoT
- accessibility-router: Rutas accesibles
```

### Hooks Personalizados
```typescript
// Hooks especializados
- useGeospatialOptimization: Consultas espaciales
- useRealtimeIoT: Datos IoT en tiempo real
- useIntelligentRecommendations: IA para recomendaciones
- useAdvancedAccessibility: Funciones de accesibilidad
- useUrbanIoT: Sensores urbanos
- useEcuadorData: Datos específicos de Ecuador
```

## 🛠️ Tecnologías Utilizadas

### Core Technologies
- **React 18** con TypeScript
- **Supabase** para backend y base de datos
- **Tailwind CSS** para estilos
- **Lucide React** para iconografía

### Algoritmos Avanzados
- **Haversine**: Cálculo de distancias geográficas
- **Geospatial Indexing**: Optimización de consultas espaciales
- **Machine Learning**: TensorFlow.js para recomendaciones
- **Pathfinding**: Algoritmos de rutas optimizadas

### APIs e Integraciones
- **OpenStreetMap**: Datos cartográficos
- **INEC**: Datos estadísticos nacionales
- **APIs Municipales**: Quito, Guayaquil, Cuenca
- **Sensores IoT**: MQTT para datos en tiempo real

## 📊 Ciudades Soportadas

### Quito
- **Coordenadas**: -0.1807°, -78.4678°
- **Altitud**: 2,850m
- **Características**: Adaptado para alta altitud, pendientes pronunciadas
- **Umbrales específicos**: Baches 2.5, temperatura 8-24°C

### Guayaquil
- **Coordenadas**: -2.1894°, -79.8890°
- **Altitud**: 4m
- **Características**: Clima tropical, riesgo de inundaciones
- **Umbrales específicos**: Humedad 80%, inundación 50mm/h

### Cuenca
- **Coordenadas**: -2.9001°, -79.0059°
- **Altitud**: 2,560m
- **Características**: Centro histórico, calles empedradas
- **Umbrales específicos**: Patrimonio histórico, turismo

## 🔧 Instalación y Configuración

### Prerrequisitos
```bash
Node.js >= 18
npm o yarn
Cuenta de Supabase
```

### Instalación
```bash
# Clonar el repositorio
git clone [repository-url]
cd geospatial-ecuador

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Configurar SUPABASE_URL y SUPABASE_ANON_KEY

# Ejecutar migraciones de base de datos
npx supabase db push

# Iniciar servidor de desarrollo
npm run dev
```

### Configuración de Supabase
1. Crear proyecto en Supabase
2. Ejecutar migraciones SQL
3. Configurar Edge Functions
4. Habilitar Real-time para tablas relevantes

## 🧭 Uso del Sistema

### 1. Navegación Básica
```typescript
// Encontrar rutas cercanas
const paths = await findNearbyPaths(
  { lat: -2.1969, lng: -79.8890 }, // Ubicación actual
  1000, // Radio en metros
  'Guayaquil' // Ciudad
);
```

### 2. Rutas Accesibles
```typescript
// Configurar perfil de accesibilidad
const profile = {
  type: 'wheelchair',
  requirements: {
    maxSlope: 0.08,
    avoidStairs: true,
    requiredPathWidth: 1.2
  }
};

const accessibleRoute = await findAccessibleRoute(start, end, profile);
```

### 3. Recomendaciones Inteligentes
```typescript
// Obtener recomendaciones personalizadas
const recommendations = await getPersonalizedRoutes(destination, currentLocation);
```

## 🎯 Funcionalidades Específicas

### Análisis de Sensores IoT
- **Detección de baches** usando acelerómetros
- **Monitoreo de calidad del aire**
- **Medición de ruido urbano**
- **Análisis de flujo peatonal**

### Gamificación Sostenible
- **Sistema de puntos** por caminar
- **Cálculo de CO2 ahorrado**
- **Competiciones urbanas**
- **Leaderboards por ciudad**

### Visualización Avanzada
- **Mapas 3D interactivos**
- **Indicadores de congestión**
- **Códigos de color para seguridad**
- **Marcadores de accesibilidad**

## 📈 Análisis Predictivo

### Modelos Implementados
- **Congestión Peatonal**: Predicción basada en patrones históricos
- **Detección de Peligros**: Análisis de reportes de accidentes
- **Optimización de Rutas**: ML para mejores recomendaciones
- **Clima y Movilidad**: Impacto meteorológico en las rutas

## 🔒 Seguridad y Privacidad

### Protección de Datos
- **RLS (Row Level Security)** en Supabase
- **Encriptación** de datos sensibles
- **Anonimización** de ubicaciones
- **GDPR Compliance**

### Autenticación
- **Auth con Supabase**
- **Perfiles de usuario**
- **Sesiones seguras**
- **Tokens JWT**

## 🚀 Despliegue

### Producción
```bash
# Build para producción
npm run build

# Deploy en Supabase
npx supabase functions deploy

# Configurar dominio personalizado
# Via Supabase Dashboard
```

### Variables de Entorno
```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
MAPBOX_ACCESS_TOKEN=your_mapbox_token (opcional)
```

## 🤝 Contribución

### Cómo Contribuir
1. Fork del repositorio
2. Crear branch para feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

### Estándares de Código
- **TypeScript strict mode**
- **ESLint + Prettier**
- **Convenciones de nomenclatura**
- **Documentación de funciones**

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- **INEC Ecuador** por los datos estadísticos
- **Municipios de Quito, Guayaquil y Cuenca** por las APIs abiertas
- **OpenStreetMap** por los datos cartográficos
- **Comunidad Open Source** por las librerías utilizadas

## 📞 Contacto

Para consultas, sugerencias o colaboraciones:
- **Email**: [tu-email@ejemplo.com]
- **GitHub Issues**: Para reportar bugs o solicitar features
- **Discord**: [Link a servidor de Discord si aplica]

---

**Desarrollado con ❤️ para Ecuador 🇪🇨**

*Sistema Geoespacial Avanzado - Navegación urbana inteligente y accesible*
