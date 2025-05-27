
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Mic, Camera, MapPin, Clock, Thermometer, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const FieldNotes = () => {
  const [noteText, setNoteText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const { toast } = useToast();

  const currentSensorData = {
    location: "Malecón 2000, Zona 3",
    temperature: "24°C",
    noise: "42 dB",
    light: "Moderada",
    time: new Date().toLocaleTimeString()
  };

  const recentNotes = [
    {
      id: 1,
      text: "Excelente vista del río desde este punto. Muy tranquilo para caminar.",
      location: "Malecón 2000",
      time: "hace 15 min",
      type: "voice",
      sensors: { temp: "23°C", noise: "38 dB" }
    },
    {
      id: 2,
      text: "Zona con muchas palomas, ideal para fotografía urbana de fauna.",
      location: "Plaza Centenario",
      time: "hace 1 hora",
      type: "photo",
      sensors: { temp: "25°C", noise: "45 dB" }
    }
  ];

  const startVoiceRecording = () => {
    setIsRecording(true);
    toast({
      title: "Grabación iniciada",
      description: "Habla para agregar tu nota de campo...",
    });
    
    // Simular grabación por 3 segundos
    setTimeout(() => {
      setIsRecording(false);
      setNoteText("Nota de voz: Esta zona tiene excelente calidad del aire y es perfecta para caminatas matutinas.");
      toast({
        title: "Nota de voz capturada",
        description: "Tu observación ha sido registrada con datos sensoriales.",
      });
    }, 3000);
  };

  const takePhoto = () => {
    toast({
      title: "Foto capturada",
      description: "Imagen guardada con geolocalización y datos ambientales.",
    });
  };

  const saveNote = () => {
    if (noteText.trim()) {
      toast({
        title: "Nota guardada",
        description: "Tu observación ha sido registrada en el mapa comunitario.",
      });
      setNoteText("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Notas de Campo</h2>
        <Badge className="bg-blue-100 text-blue-800">
          {recentNotes.length} notas registradas
        </Badge>
      </div>

      {/* Datos Sensoriales Actuales */}
      <Card className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
        <h3 className="font-medium text-gray-900 mb-3">Estado Actual del Entorno</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span className="text-gray-700">{currentSensorData.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-gray-700">{currentSensorData.time}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Thermometer className="w-4 h-4 text-orange-600" />
            <span className="text-gray-700">{currentSensorData.temperature}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Volume2 className="w-4 h-4 text-purple-600" />
            <span className="text-gray-700">{currentSensorData.noise}</span>
          </div>
        </div>
      </Card>

      {/* Crear Nueva Nota */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="space-y-4">
          <div className="flex space-x-2">
            <Button
              variant={isRecording ? "destructive" : "outline"}
              size="sm"
              onClick={startVoiceRecording}
              className="flex-1"
            >
              <Mic className={`w-4 h-4 mr-2 ${isRecording ? "animate-pulse" : ""}`} />
              {isRecording ? "Grabando..." : "Nota de Voz"}
            </Button>
            <Button variant="outline" size="sm" onClick={takePhoto} className="flex-1">
              <Camera className="w-4 h-4 mr-2" />
              Foto + GPS
            </Button>
          </div>

          <div className="space-y-2">
            <Input
              placeholder="Escribe tus observaciones del entorno..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="bg-white/80"
            />
            <Button 
              onClick={saveNote} 
              disabled={!noteText.trim()}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
            >
              Guardar Nota con Datos Sensoriales
            </Button>
          </div>
        </div>
      </Card>

      {/* Notas Recientes */}
      <div className="space-y-3">
        <h3 className="font-medium text-gray-900">Mis Notas Recientes</h3>
        {recentNotes.map((note) => (
          <Card key={note.id} className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <p className="text-sm text-gray-800 flex-1">{note.text}</p>
                <Badge variant="outline" className="ml-2">
                  {note.type === "voice" ? "🎤" : "📷"}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{note.location}</span>
                  </span>
                  <span>{note.time}</span>
                </div>
                <div className="flex space-x-2">
                  <span>{note.sensors.temp}</span>
                  <span>{note.sensors.noise}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
