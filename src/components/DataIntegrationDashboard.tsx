
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SafetyAnalytics } from "./SafetyAnalytics";
import { RoutePredictor } from "./RoutePredictor";
import { Card } from "@/components/ui/card";
import { Database, Brain, Shield, TrendingUp } from "lucide-react";

export const DataIntegrationDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Integración de Datos Locales</h1>
        <p className="text-gray-600">Análisis inteligente con datos oficiales y predicciones ML</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card className="p-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
          <div className="flex items-center space-x-3">
            <Database className="w-8 h-8" />
            <div>
              <p className="text-sm opacity-90">Fuentes Activas</p>
              <p className="text-xl font-bold">4</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <div className="flex items-center space-x-3">
            <Brain className="w-8 h-8" />
            <div>
              <p className="text-sm opacity-90">Predicciones IA</p>
              <p className="text-xl font-bold">95%</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Análisis de Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="predictor" className="flex items-center space-x-2">
            <Brain className="w-4 h-4" />
            <span>Predictor ML</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="mt-6">
          <SafetyAnalytics />
        </TabsContent>

        <TabsContent value="predictor" className="mt-6">
          <RoutePredictor />
        </TabsContent>
      </Tabs>

      <Card className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
        <div className="flex items-start space-x-3">
          <TrendingUp className="w-5 h-5 text-orange-600 mt-0.5" />
          <div>
            <h3 className="font-medium text-orange-900 mb-1">Fuentes de Datos Integradas</h3>
            <ul className="text-sm text-orange-800 space-y-1">
              <li>• Datos Abiertos Ecuador - Estadísticas de criminalidad</li>
              <li>• APIs Municipales - Flujo peatonal y infraestructura</li>
              <li>• Google Maps Places - Negocios y servicios accesibles</li>
              <li>• Machine Learning - Predicciones de seguridad en tiempo real</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};
