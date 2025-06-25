
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SecurityHeatMap } from "@/components/SecurityHeatMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Brain, Camera, Wifi, TrendingUp } from "lucide-react";
import { ecuadorConfig } from "@/config/ecuadorConfig";
import { useComputerVision } from "@/hooks/useComputerVision";
import { useUrbanIoT } from "@/hooks/useUrbanIoT";

const EcuadorDashboard = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { analyzing, analyzeImage } = useComputerVision();
  const { sensorData, anomalies, fetchSensorData } = useUrbanIoT();

  const handleImageAnalysis = async () => {
    if (!selectedFile) return;
    
    const result = await analyzeImage(selectedFile, { lat: -2.1894, lng: -79.8890 });
    if (result) {
      console.log('Analysis result:', result);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50">
      <div className="container mx-auto px-4 py-6">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">WALK+ Ecuador</h1>
          <p className="text-gray-600">Ciudades Inteligentes y Seguras</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
            <div className="flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">Ciudades</p>
                <p className="text-xl font-bold">{ecuadorConfig.ciudadesPrioritarias.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <div className="flex items-center space-x-2">
              <Brain className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">IA Análisis</p>
                <p className="text-xl font-bold">95%</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-orange-500 to-red-600 text-white">
            <div className="flex items-center space-x-2">
              <Camera className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">Computer Vision</p>
                <p className="text-xl font-bold">Activo</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <div className="flex items-center space-x-2">
              <Wifi className="w-6 h-6" />
              <div>
                <p className="text-sm opacity-90">Sensores IoT</p>
                <p className="text-xl font-bold">{sensorData.length}</p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="security" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="security">Seguridad</TabsTrigger>
            <TabsTrigger value="computer-vision">Computer Vision</TabsTrigger>
            <TabsTrigger value="iot">IoT Urbano</TabsTrigger>
            <TabsTrigger value="config">Configuración</TabsTrigger>
          </TabsList>

          <TabsContent value="security" className="mt-6">
            <SecurityHeatMap />
          </TabsContent>

          <TabsContent value="computer-vision" className="mt-6">
            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Análisis de Infraestructura Urbana
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subir Imagen para Análisis
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="w-full p-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  
                  {selectedFile && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Archivo: {selectedFile.name}</p>
                      <p className="text-xs text-gray-500">
                        La IA detectará: baches, semáforos dañados, aceras rotas, basura, obstrucciones
                      </p>
                    </div>
                  )}
                  
                  <Button 
                    onClick={handleImageAnalysis}
                    disabled={!selectedFile || analyzing}
                    className="w-full"
                  >
                    {analyzing ? 'Analizando...' : 'Analizar con IA'}
                  </Button>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
                <h4 className="font-medium text-orange-900 mb-2">Capacidades de Computer Vision</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <Badge variant="outline">Detección de Baches</Badge>
                  <Badge variant="outline">Semáforos Dañados</Badge>
                  <Badge variant="outline">Aceras Rotas</Badge>
                  <Badge variant="outline">Acumulación de Basura</Badge>
                  <Badge variant="outline">Obstrucciones</Badge>
                  <Badge variant="outline">Validación Automática</Badge>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="iot" className="mt-6">
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Wifi className="w-5 h-5 mr-2" />
                    Red de Sensores IoT
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchSensorData('Guayaquil')}
                  >
                    Actualizar Datos
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Baches Detectados</h4>
                    <p className="text-2xl font-bold text-blue-600">{anomalies.baches.length}</p>
                    <p className="text-xs text-blue-700">Últimas 24 horas</p>
                  </div>
                  
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <h4 className="font-medium text-yellow-900 mb-2">Tráfico Anormal</h4>
                    <p className="text-2xl font-bold text-yellow-600">{anomalies.trafico_anormal.length}</p>
                    <p className="text-xs text-yellow-700">Congestiones activas</p>
                  </div>
                  
                  <div className="bg-red-50 p-3 rounded-lg">
                    <h4 className="font-medium text-red-900 mb-2">Ruido Excesivo</h4>
                    <p className="text-2xl font-bold text-red-600">{anomalies.ruido_excesivo.length}</p>
                    <p className="text-xs text-red-700">Zonas afectadas</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                <h4 className="font-medium text-green-900 mb-3 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Procesamiento Específico Ecuador
                </h4>
                <div className="space-y-2 text-sm text-green-800">
                  <div>📍 <strong>Quito:</strong> Umbral baches: 2.5 (ajustado por altitud 2850m)</div>
                  <div>🌊 <strong>Guayaquil:</strong> Monitor humedad: &gt;80% (alerta inundaciones)</div>
                  <div>🏛️ <strong>Cuenca:</strong> Protección patrimonio histórico</div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="config" className="mt-6">
            <div className="space-y-4">
              <Card className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Configuración Ecuador</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Ciudades Prioritarias</h4>
                    <div className="flex flex-wrap gap-2">
                      {ecuadorConfig.ciudadesPrioritarias.map((ciudad) => (
                        <Badge key={ciudad} variant="outline">{ciudad}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Problemas Comunes Identificados</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>Aceras: {ecuadorConfig.problemasComunes.aceras}%</div>
                      <div>Alumbrado: {ecuadorConfig.problemasComunes.alumbrado}%</div>
                      <div>Basura: {ecuadorConfig.problemasComunes.basura}%</div>
                      <div>Baches: {ecuadorConfig.problemasComunes.baches}%</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">APIs Municipales</h4>
                    <div className="space-y-2">
                      {Object.entries(ecuadorConfig.integracionMunicipios.apisDisponibles).map(([ciudad, config]) => (
                        <div key={ciudad} className="bg-gray-50 p-2 rounded text-sm">
                          <strong>{ciudad}:</strong> {config.url}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EcuadorDashboard;
