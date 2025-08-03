
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, Phone, Mail, MapPin, Shield, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const UserProfile = () => {
  const [profile, setProfile] = useState({
    name: "Usuario Demo",
    phone: "",
    email: "",
    emergencyContacts: [] as Array<{id: string, name: string, phone: string, relation: string}>,
    location: { lat: -2.1969, lng: -79.8890, address: "Guayaquil, Ecuador" },
    medicalInfo: "",
    allergies: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setIsEditing(false);
    toast({
      title: "Perfil actualizado",
      description: "Los datos se han guardado correctamente",
    });
  };

  const addEmergencyContact = () => {
    const newContact = {
      id: Date.now().toString(),
      name: "",
      phone: "",
      relation: ""
    };
    setProfile(prev => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, newContact]
    }));
  };

  const updateEmergencyContact = (id: string, field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.map(contact =>
        contact.id === id ? { ...contact, [field]: value } : contact
      )
    }));
  };

  useEffect(() => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Mi Perfil
        </h2>
        <Button
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          {isEditing ? "Guardar" : "Editar"}
        </Button>
      </div>

      {/* Información Personal */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Información Personal</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Nombre completo</label>
            <Input
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              disabled={!isEditing}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Teléfono</label>
            <Input
              value={profile.phone}
              onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
              disabled={!isEditing}
              placeholder="+593 99 123 4567"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              disabled={!isEditing}
              placeholder="usuario@email.com"
            />
          </div>
        </div>
      </Card>

      {/* Contactos de Emergencia */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-900">Contactos de Emergencia</h3>
          {isEditing && (
            <Button size="sm" onClick={addEmergencyContact} variant="outline">
              Agregar
            </Button>
          )}
        </div>
        <div className="space-y-3">
          {profile.emergencyContacts.map((contact) => (
            <div key={contact.id} className="border rounded-lg p-3 bg-white/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <Input
                  placeholder="Nombre"
                  value={contact.name}
                  onChange={(e) => updateEmergencyContact(contact.id, 'name', e.target.value)}
                  disabled={!isEditing}
                />
                <Input
                  placeholder="Teléfono"
                  value={contact.phone}
                  onChange={(e) => updateEmergencyContact(contact.id, 'phone', e.target.value)}
                  disabled={!isEditing}
                />
                <Input
                  placeholder="Relación"
                  value={contact.relation}
                  onChange={(e) => updateEmergencyContact(contact.id, 'relation', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Información Médica */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Información Médica</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Condiciones médicas</label>
            <Input
              value={profile.medicalInfo}
              onChange={(e) => setProfile(prev => ({ ...prev, medicalInfo: e.target.value }))}
              disabled={!isEditing}
              placeholder="Diabetes, hipertensión, etc."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Alergias</label>
            <Input
              value={profile.allergies}
              onChange={(e) => setProfile(prev => ({ ...prev, allergies: e.target.value }))}
              disabled={!isEditing}
              placeholder="Medicamentos, alimentos, etc."
            />
          </div>
        </div>
      </Card>
    </div>
  );
};
