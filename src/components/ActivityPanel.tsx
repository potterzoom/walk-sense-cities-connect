
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, MapPin, Users, Award, TrendingUp } from "lucide-react";

export const ActivityPanel = () => {
  const weeklyStats = {
    totalWalks: 12,
    totalDistance: 28.6,
    totalTime: "8h 45m",
    calories: 1240,
    avgSpeed: 3.3,
    completedRoutes: 6
  };

  const achievements = [
    { id: 1, name: "Explorador Urbano", description: "Completa 10 rutas diferentes", progress: 80, icon: "🗺️" },
    { id: 2, name: "Eco Caminante", description: "Camina 50km en rutas ecológicas", progress: 65, icon: "🌱" },
    { id: 3, name: "Historiador", description: "Visita 15 puntos históricos", progress: 40, icon: "🏛️" },
    { id: 4, name: "Sensor Master", description: "Registra 100 notas de campo", progress: 95, icon: "📊" }
  ];

  const recentWalks = [
    {
      id: 1,
      route: "Malecón Verde",
      date: "Hoy",
      distance: "3.2 km",
      time: "45 min",
      quality: "Excelente",
      notes: 3
    },
    {
      id: 2,
      route: "Centro Histórico",
      date: "Ayer",
      distance: "2.8 km",
      time: "60 min",
      quality: "Buena",
      notes: 5
    },
    {
      id: 3,
      route: "Parques Wellness",
      date: "2 días",
      distance: "2.1 km",
      time: "30 min",
      quality: "Excelente",
      notes: 2
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Mi Actividad</h2>
        <Badge className="bg-emerald-100 text-emerald-800">
          Nivel: Caminante Activo
        </Badge>
      </div>

      {/* Estadísticas Semanales */}
      <Card className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
        <h3 className="font-medium text-gray-900 mb-3 flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          Esta Semana
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-600">{weeklyStats.totalWalks}</p>
            <p className="text-xs text-gray-600">Caminatas</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{weeklyStats.totalDistance} km</p>
            <p className="text-xs text-gray-600">Distancia</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{weeklyStats.totalTime}</p>
            <p className="text-xs text-gray-600">Tiempo</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">{weeklyStats.calories}</p>
            <p className="text-xs text-gray-600">Calorías</p>
          </div>
        </div>
      </Card>

      {/* Logros y Misiones */}
      <div className="space-y-3">
        <h3 className="font-medium text-gray-900 flex items-center">
          <Award className="w-4 h-4 mr-2" />
          Logros y Misiones
        </h3>
        {achievements.map((achievement) => (
          <Card key={achievement.id} className="p-3 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
            <div className="flex items-center space-x-3">
              <span className="text-lg">{achievement.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900">{achievement.name}</p>
                  <span className="text-xs text-gray-500">{achievement.progress}%</span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{achievement.description}</p>
                <Progress value={achievement.progress} className="h-2" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Caminatas Recientes */}
      <div className="space-y-3">
        <h3 className="font-medium text-gray-900 flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" />
          Caminatas Recientes
        </h3>
        {recentWalks.map((walk) => (
          <Card key={walk.id} className="p-3 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-sm font-medium text-gray-900">{walk.route}</p>
                  <Badge variant="outline" className="text-xs">
                    Calidad: {walk.quality}
                  </Badge>
                </div>
                <div className="flex items-center space-x-3 text-xs text-gray-600">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{walk.distance}</span>
                  </span>
                  <span>{walk.time}</span>
                  <span>{walk.notes} notas</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{walk.date}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
