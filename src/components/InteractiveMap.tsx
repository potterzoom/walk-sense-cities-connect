
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix para los iconos de Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface InteractiveMapProps {
  startCoords: [number, number];
  endCoords: [number, number];
  routeName: string;
  isNavigating: boolean;
  currentPosition?: [number, number];
}

export const InteractiveMap = ({ 
  startCoords, 
  endCoords, 
  routeName, 
  isNavigating,
  currentPosition 
}: InteractiveMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);
  const currentMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Inicializar mapa centrado en Ecuador
    const map = L.map(mapRef.current).setView(startCoords, 13);
    mapInstanceRef.current = map;

    // Agregar tiles de OpenStreetMap (gratuito)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Marcador de inicio (verde)
    const startIcon = L.divIcon({
      className: 'custom-marker',
      html: '<div style="background-color: #10b981; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    // Marcador de destino (rojo)
    const endIcon = L.divIcon({
      className: 'custom-marker',
      html: '<div style="background-color: #ef4444; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    L.marker(startCoords, { icon: startIcon }).addTo(map).bindPopup('Inicio: ' + routeName);
    L.marker(endCoords, { icon: endIcon }).addTo(map).bindPopup('Destino');

    // Crear ruta simulada
    const routeCoords: [number, number][] = [
      startCoords,
      [startCoords[0] + (endCoords[0] - startCoords[0]) * 0.3, startCoords[1] + (endCoords[1] - startCoords[1]) * 0.3],
      [startCoords[0] + (endCoords[0] - startCoords[0]) * 0.7, startCoords[1] + (endCoords[1] - startCoords[1]) * 0.7],
      endCoords
    ];

    const routeLine = L.polyline(routeCoords, {
      color: '#3b82f6',
      weight: 4,
      opacity: 0.7
    }).addTo(map);
    
    routeLineRef.current = routeLine;

    // Ajustar vista para mostrar toda la ruta
    const group = new L.FeatureGroup([
      L.marker(startCoords),
      L.marker(endCoords),
      routeLine
    ]);
    map.fitBounds(group.getBounds().pad(0.1));

    return () => {
      map.remove();
    };
  }, [startCoords, endCoords, routeName]);

  // Actualizar posición actual durante navegación
  useEffect(() => {
    if (!mapInstanceRef.current || !isNavigating) return;

    if (currentPosition) {
      // Remover marcador anterior
      if (currentMarkerRef.current) {
        mapInstanceRef.current.removeLayer(currentMarkerRef.current);
      }

      // Agregar nuevo marcador de posición actual (azul pulsante)
      const currentIcon = L.divIcon({
        className: 'current-position-marker',
        html: `
          <div style="
            background-color: #3b82f6; 
            width: 16px; 
            height: 16px; 
            border-radius: 50%; 
            border: 3px solid white; 
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3);
            animation: pulse 2s infinite;
          "></div>
          <style>
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
              70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
              100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
            }
          </style>
        `,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      const currentMarker = L.marker(currentPosition, { icon: currentIcon }).addTo(mapInstanceRef.current);
      currentMarkerRef.current = currentMarker;

      // Centrar mapa en posición actual
      mapInstanceRef.current.setView(currentPosition, 15);
    }
  }, [currentPosition, isNavigating]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-64 rounded-lg border border-gray-200"
      style={{ minHeight: '256px' }}
    />
  );
};
