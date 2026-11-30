import { GatewayError, streamResponse } from "npm:@lovable.dev/ai-gateway";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface RecommendRequest {
  interests: string[];
  availableMinutes: number;
  startPoint: string;
  conditions?: {
    temperature?: string;
    airQuality?: string;
    weather?: string;
    timeOfDay?: string;
  };
  availableRoutes?: Array<{
    name: string;
    type: string;
    durationMinutes: number;
    distance: string;
    difficulty: string;
    safety: string;
    shade: string;
    startLocation: string;
    endLocation: string;
  }>;
}

const RECOMMENDATION_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "recommendedRouteName",
    "matchReason",
    "estimatedMinutes",
    "difficulty",
    "safetyAdvice",
    "weatherTip",
    "highlights",
    "steps",
  ],
  properties: {
    recommendedRouteName: { type: "string" },
    matchReason: { type: "string" },
    estimatedMinutes: { type: "number" },
    difficulty: { type: "string" },
    safetyAdvice: { type: "string" },
    weatherTip: { type: "string" },
    highlights: {
      type: "array",
      items: { type: "string" },
    },
    steps: {
      type: "array",
      items: { type: "string" },
    },
  },
} as const;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Método no permitido." }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = (await req.json()) as Partial<RecommendRequest>;

    const interests = Array.isArray(body.interests)
      ? body.interests.map((item) => String(item).trim()).filter(Boolean).slice(0, 8)
      : [];
    const availableMinutes = Number(body.availableMinutes);
    const startPoint = typeof body.startPoint === "string" ? body.startPoint.trim() : "";

    if (interests.length === 0) {
      return new Response(
        JSON.stringify({ error: "Selecciona al menos un interés para tu caminata." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!Number.isFinite(availableMinutes) || availableMinutes < 10 || availableMinutes > 360) {
      return new Response(
        JSON.stringify({ error: "El tiempo disponible debe estar entre 10 y 360 minutos." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!startPoint || startPoint.length > 140) {
      return new Response(
        JSON.stringify({ error: "Indica un punto de partida válido." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const prompt = [
      "Eres un asistente urbano de caminatas en Ecuador (WALK+).",
      "Recomienda la mejor ruta personalizada en español según los datos del caminante, las rutas disponibles y las condiciones actuales.",
      "Si ninguna ruta disponible coincide exactamente con el tiempo o punto de partida, adapta la más cercana y explica cómo ajustarla.",
      "",
      `Punto de partida: ${startPoint}`,
      `Tiempo disponible: ${availableMinutes} minutos`,
      `Intereses: ${interests.join(", ")}`,
      `Condiciones actuales: ${JSON.stringify(body.conditions ?? {})}`,
      `Rutas disponibles: ${JSON.stringify(body.availableRoutes ?? [])}`,
    ].join("\n");

    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      reasoning: { effort: "low" },
      input: [{ role: "user", content: prompt }],
      text: {
        format: {
          type: "json_schema",
          name: "route_recommendation",
          strict: true,
          schema: RECOMMENDATION_SCHEMA,
        },
      },
    });

    let outputText = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
        outputText += event.delta;
      }
    }

    const recommendation = JSON.parse(outputText);
    return new Response(JSON.stringify({ recommendation }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("AI Gateway error:", error.code, error.httpStatus, error.ids);
      const status = error.httpStatus && error.httpStatus >= 400 ? error.httpStatus : 502;
      return new Response(
        JSON.stringify({
          error: error.recovery?.message || "No se pudo generar la recomendación en este momento.",
        }),
        { status, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    console.error("recommend-route error:", error);
    return new Response(
      JSON.stringify({ error: "Ocurrió un error al procesar tu recomendación de ruta." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});