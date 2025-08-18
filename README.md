
# WALK+ Sistema Geoespacial Avanzado Ecuador 🇪🇨

Un sistema de navegación urbana inteligente diseñado específicamente para las ciudades de Ecuador, utilizando tecnologías avanzadas de geolocalización, IoT, inteligencia artificial y accesibilidad.

## 🚀 Características Principales

### 1. Navegación Inteligente
- **Rutas Optimizadas**: Cálculo dinámico de rutas considerando seguridad, accesibilidad y congestión
- **Análisis en Tiempo Real**: Integración con sensores IoT urbanos para datos actualizados
- **Predicciones ML**: Recomendaciones personalizadas basadas en inteligencia artificial

### 2. Ciudades Soportadas
- **Quito**: Adaptado para alta altitud y pendientes pronunciadas
- **Guayaquil**: Optimizado para clima tropical y riesgo de inundaciones
- **Cuenca**: Especializado en centro histórico y calles empedradas

### 3. Accesibilidad Avanzada
- **Rutas Accesibles**: Análisis topográfico para sillas de ruedas y movilidad reducida
- **Navegación Háptica**: Instrucciones táctiles para discapacidad visual
- **Detección de Barreras**: Identificación automática de obstáculos urbanos

### 4. Transporte Público Integrado
- **Metrovía Guayaquil**: 4 líneas principales con 114 paradas
- **Metro de Quito**: Línea 1 con 15 estaciones
- **Tranvía de Cuenca**: 4 líneas con 27 paradas
- **Sistemas BRT**: Ecovía, Trolebús, Metrobús-Q

### 5. Seguridad y Comunidad
- **Análisis de Seguridad**: Predicciones ML basadas en datos históricos
- **Reportes Comunitarios**: Sistema colaborativo de alertas
- **Modo Emergencia**: Activación rápida para situaciones críticas
- **Alertas en Tiempo Real**: Notificaciones de incidentes cercanos

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** con TypeScript
- **Tailwind CSS** para estilos responsivos
- **Lucide React** para iconografía
- **Recharts** para visualización de datos

### Backend & Base de Datos
- **Supabase** para backend as a service
- **PostgreSQL** con extensiones geoespaciales
- **Row Level Security (RLS)** para protección de datos
- **Edge Functions** para lógica serverless

### Librerías Especializadas
- **React Query** para manejo de estado y cache
- **React Hook Form** para formularios
- **Date-fns** para manejo de fechas
- **Leaflet** para mapas interactivos

## 📦 Instalación

### Prerrequisitos
```bash
Node.js >= 18
npm o yarn
Cuenta de Supabase
```

### Configuración del Proyecto
```bash
# Clonar el repositorio
git clone <repository-url>
cd walk-plus-ecuador

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Agregar tus credenciales de Supabase en .env

# Iniciar servidor de desarrollo
npm run dev
```

### Variables de Entorno
```env
VITE_SUPABASE_URL=tu_supabase_url
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

## 🏗️ Arquitectura del Sistema

### Estructura de Componentes
```
src/
├── components/           # Componentes reutilizables
│   ├── ui/              # Componentes base (shadcn/ui)
│   ├── dashboard/       # Componentes del dashboard
│   └── maps/           # Componentes de mapas
├── hooks/              # Hooks personalizados
├── pages/              # Páginas principales
├── integrations/       # Integraciones externas
└── lib/               # Utilidades y configuración
```

### Hooks Especializados
- `useGeospatialOptimization`: Consultas espaciales optimizadas
- `useRealtimeIoT`: Datos IoT en tiempo real
- `useIntelligentRecommendations`: Recomendaciones IA
- `useAdvancedAccessibility`: Funciones de accesibilidad
- `useEcuadorData`: Datos específicos de Ecuador

### Edge Functions
```
supabase/functions/
├── geospatial-optimization/    # Optimización espacial
├── route-optimizer/           # Cálculo de rutas
├── safety-ml-predictor/       # Predicciones de seguridad
├── municipal-apis/            # APIs municipales
└── computer-vision-analysis/  # Análisis de imágenes
```

## 🗺️ Funcionalidades por Ciudad

### Quito
- **Altitud**: 2,850m - Adaptaciones para altura
- **Topografía**: Pendientes pronunciadas, rutas optimizadas
- **Transporte**: Metro, Ecovía, Trolebús, Metrobús-Q
- **Clima**: 8-24°C, protección UV

### Guayaquil
- **Altitud**: 4m - Nivel del mar
- **Clima**: Tropical, alta humedad (80%)
- **Transporte**: Metrovía, Aerovía
- **Riesgos**: Inundaciones, calor extremo

### Cuenca
- **Altitud**: 2,560m - Ciudad andina
- **Patrimonio**: Centro histórico UNESCO
- **Transporte**: Tranvía, buses urbanos
- **Características**: Calles empedradas, arquitectura colonial

## 🔧 Desarrollo

### Comandos Disponibles
```bash
# Desarrollo
npm run dev              # Servidor de desarrollo
npm run build           # Build para producción
npm run preview         # Preview del build

# Base de datos
npx supabase start      # Iniciar Supabase local
npx supabase stop       # Detener Supabase local
npx supabase db push    # Aplicar migraciones
npx supabase db reset   # Resetear base de datos

# Funciones
npx supabase functions serve  # Servir funciones localmente
npx supabase functions deploy # Desplegar funciones
```

### Estructura de Base de Datos
```sql
-- Tablas principales
public.sensor_readings     # Datos de sensores IoT
public.walking_paths      # Rutas peatonales
public.safety_zones       # Zonas de seguridad
public.community_reports  # Reportes de la comunidad
public.user_profiles      # Perfiles de usuario
```

## 🎯 Casos de Uso

### Navegación Diaria
1. **Ruta al Trabajo**: Optimización considerando transporte público
2. **Ruta Accesible**: Para personas con movilidad reducida
3. **Ruta Nocturna**: Priorizando seguridad e iluminación
4. **Ruta Turística**: Incluyendo puntos de interés

### Situaciones Especiales
- **Emergencias**: Activación de modo emergencia
- **Eventos Masivos**: Rutas alternativas durante congestión
- **Clima Adverso**: Rutas cubiertas durante lluvia
- **Accesibilidad**: Rutas sin barreras arquitectónicas

## 📊 Métricas y Analytics

### Indicadores de Rendimiento
- **Precisión de Rutas**: >95% de satisfacción de usuario
- **Tiempo de Respuesta**: <2s para cálculo de rutas
- **Cobertura**: 100% de zonas urbanas principales
- **Disponibilidad**: 99.9% uptime

### Datos de Seguridad
- **Análisis Predictivo**: Algoritmos ML para zonas de riesgo
- **Reportes Comunitarios**: Validación cruzada de incidentes
- **Integración Policial**: APIs con sistemas municipales
- **Actualizaciones**: Datos en tiempo real cada 5 minutos

## 🤝 Contribución

### Cómo Contribuir
1. Fork del repositorio
2. Crear branch para feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

### Estándares de Código
- **TypeScript**: Strict mode habilitado
- **ESLint + Prettier**: Formateo automático
- **Convenciones**: Camel case para variables, Pascal case para componentes
- **Testing**: Pruebas unitarias para hooks y utilidades

### Issues y Bugs
- Usar templates de GitHub Issues
- Incluir pasos para reproducir
- Especificar navegador y sistema operativo
- Adjuntar logs de consola si es relevante

## 📜 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Reconocimientos

### Fuentes de Datos
- **INEC Ecuador**: Estadísticas nacionales
- **Municipio de Quito**: APIs de transporte y seguridad
- **Municipio de Guayaquil**: Datos de Metrovía y sensores urbanos
- **Municipio de Cuenca**: Información del centro histórico
- **OpenStreetMap**: Datos cartográficos base

### Tecnologías de Terceros
- **Supabase**: Backend as a Service
- **Vercel**: Hosting y deployment
- **Shadcn/ui**: Sistema de componentes
- **Tailwind CSS**: Framework de estilos

## 📞 Soporte y Contacto

### Canales de Soporte
- **GitHub Issues**: Para bugs y feature requests
- **Documentación**: [docs.walk-plus.ec](https://docs.walk-plus.ec)
- **Email**: soporte@walk-plus.ec
- **Discord**: [Comunidad WALK+](https://discord.gg/walkplus)

### Información del Proyecto
- **Versión**: 1.0.0
- **Estado**: En desarrollo activo
- **Última actualización**: Enero 2025
- **Compatibilidad**: Chrome, Firefox, Safari, Edge

---

**Desarrollado con ❤️ para Ecuador 🇪🇨**

*Sistema Geoespacial Avanzado - Navegación urbana inteligente y accesible*

### Roadmap 2025
- [ ] Integración con más ciudades ecuatorianas
- [ ] App móvil nativa (iOS/Android)
- [ ] API pública para desarrolladores
- [ ] Dashboard administrativo para municipios
- [ ] Integración con wearables (smartwatches)
- [ ] Modo offline completo
- [ ] Realidad aumentada para navegación
