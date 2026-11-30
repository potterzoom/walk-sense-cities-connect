import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, MapPin, Clock, ShieldCheck, CloudSun, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface RouteRecommendation {
  recommendedRouteName: string;
  matchReason: string;
  estimatedMinutes: number;
  difficulty: string;
  safetyAdvice: string;
  weatherTip: string;
  highlights: string[];
  steps: string[];
}

const INTEREST_OPTIONS = [
  "Ecología y parques",
  "Historia y cultura",
  "Bienestar y ejercicio",
  "Vistas panorámicas",
  "Gastronomía local",
  "Zonas tranquilas",
];

const AVAILABLE_ROUTES = [
  {
    name: "Ruta del Malecón Verde - Guayaquil",
    type: "Ecológica",
    durationMinutes: 45,
    distance: "3.2 km",
    difficulty: "Fácil",
    safety: "Muy Segura",
    shade: "Alta",
    startLocation: "Malecón 2000",
    endLocation: "Cerro Santa Ana",
  },
  {
    name: "Centro Histórico Cultural - Quito",
    type: "Cultural",
    durationMinutes: 60,
    distance: "2.8 km",
    difficulty: "Moderada",
    safety: "Segura",
    shade: "Media",
    startLocation: "Plaza de la Independencia",
    endLocation: "La Ronda",
  },
  {
    name: "Sendero del Río Tomebamba - Cuenca",
    type: "Ecológica",
    durationMinutes: 40,
    distance: "2.5 km",
    difficulty: "Fácil",
    safety: "Muy Segura",
    shade: "Alta",
    startLocation: "Puente Roto",
    endLocation: "Parque de la Madre",
  },
];

export const AIRouteRecommender = () => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Ecología y parques"]);
  const [availableMinutes, setAvailableMinutes] = useState("45");
  const [startPoint, setStartPoint] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RouteRecommendation | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { toast } = useToast();

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest],
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    const minutes = Number(availableMinutes);
    if (selectedInterests.length === 0) {
      setErrorMessage("Elige al menos un interés para tu caminata.");
      return;
    }
    if (!Number.isFinite(minutes) || minutes < 10 || minutes > 360) {
      setErrorMessage("Indica un tiempo disponible entre 10 y 360 minutos.");
      return;
    }
    if (!startPoint.trim()) {
      setErrorMessage("Escribe tu punto de partida.");
      return;
    }

    setIsLoading(true);
    try {
      const hour = new Date().getHours();
      const timeOfDay = hour < 12 ? "mañana" : hour < 18 ? "tarde" : "noche";

      const { data, error } = await supabase.functions.invoke("recommend-route", {
        body: {
          interests: selectedInterests,
          availableMinutes: minutes,
          startPoint: startPoint.trim(),
          conditions: {
            temperature: "26°C",
            airQuality: "Buena (ICA 42)",
            weather: "Parcialmente nublado",
            timeOfDay,
          },
          availableRoutes: AVAILABLE_ROUTES,
        },
      });

      if (error) {
        throw new Error(error.message || "No se pudo obtener la recomendación.");
      }

      if (!data?.recommendation) {
        throw new Error(data?.error || "Respuesta inválida del recomendador.");
      }

      setRecommendation(data.recommendation);
      toast({
        title: "Ruta recomendada lista",
        description: data.recommendation.recommendedRouteName,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "No se pudo generar la recomendación.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="p-5 bg-white/90 border-emerald-100 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          Recomendador inteligente de rutas
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Indica tus intereses, tiempo disponible y punto de partida para recibir una ruta adaptada a las condiciones actuales.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label>¿Qué te interesa ver o hacer?</Label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                    active
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-emerald-300"
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="start-point">Punto de partida</Label>
            <Input
              id="start-point"
              placeholder="Ej. Malecón 2000, Parque La Carolina..."
              value={startPoint}
              onChange={(e) => setStartPoint(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="available-minutes">Tiempo disponible (minutos)</Label>
            <Input
              id="available-minutes"
              type="number"
              min={10}
              max={360}
              value={availableMinutes}
              onChange={(e) => setAvailableMinutes(e.target.value)}
            />
          </div>
        </div>

        {errorMessage && (
          <p className="text-sm text-red-600" role="alert">
            {errorMessage}
          </p>
        )}

        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700">
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analizando rutas y condiciones...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Recomendar mi ruta
            </>
          )}
        </Button>
      </form>

      {recommendation && (
        <div className="border-t border-emerald-100 pt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-semibold text-emerald-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              {recommendation.recommendedRouteName}
            </h4>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {recommendation.estimatedMinutes} min
              </Badge>
              <Badge variant="outline">{recommendation.difficulty}</Badge>
            </div>
          </div>

          <p className="text-sm text-gray-700">{recommendation.matchReason}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-emerald-50/70 text-emerald-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-700" />
              <span>{recommendation.safetyAdvice}</span>
            </div>
            <div className="p-3 rounded-lg bg-sky-50/70 text-sky-900 flex items-start gap-2">
              <CloudSun className="w-4 h-4 mt-0.5 flex-shrink-0 text-sky-700" />
              <span>{recommendation.weatherTip}</span>
            </div>
          </div>

          {recommendation.highlights.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
                Puntos destacados
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.highlights.map((item, idx) => (
                  <Badge key={idx} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {recommendation.steps.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">
                Recorrido sugerido
              </p>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                {recommendation.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};