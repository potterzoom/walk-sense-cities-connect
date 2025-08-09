
import { useEffect, useRef, useCallback } from 'react';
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
  const markersRef = useRef<L.Marker[]>([]);

  const cleanupMap = useCallback(() => {
    if (mapInstanceRef.current) {
      try {
        // Limpiar marcadores
        markersRef.current.forEach(marker => {
          if (mapInstanceRef.current?.hasLayer(marker)) {
            mapInstanceRef.current.removeLayer(marker);
          }
        });
        markersRef.current = [];

        // Limpiar línea de ruta
        if (routeLineRef.current && mapInstanceRef.current.hasLayer(routeLineRef.current)) {
          mapInstanceRef.current.removeLayer(routeLineRef.current);
        }

        // Limpiar marcador actual
        if (currentMarkerRef.current && mapInstanceRef.current.hasLayer(currentMarkerRef.current)) {
          mapInstanceRef.current.removeLayer(currentMarkerRef.current);
        }

        // Remover mapa
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      } catch (error) {
        console.warn('Error cleaning up map:', error);
      }
    }
  }, []);

  const initializeMap = useCallback(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      // Verificar que las coordenadas sean válidas
      if (!startCoords || !endCoords || startCoords.length !== 2 || endCoords.length !== 2) {
        console.error('Invalid coordinates provided');
        return;
      }

      // Crear mapa con configuración estable
      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        dragging: true,
        attributionControl: false
      }).setView(startCoords, 13);
      
      mapInstanceRef.current = map;

      // Agregar tiles de OpenStreetMap con mejor configuración
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        minZoom: 3,
        updateWhenIdle: false,
        updateWhenZooming: true,
        keepBuffer: 2
      }).addTo(map);

      // Iconos personalizados más estables
      const startIcon = L.divIcon({
        className: 'custom-marker-start',
        html: `<div style="
          background-color: #10b981; 
          width: 20px; 
          height: 20px; 
          border-radius: 50%; 
          border: 3px solid white; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          position: relative;
        "></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      const endIcon = L.divIcon({
        className: 'custom-marker-end',
        html: `<div style="
          background-color: #ef4444; 
          width: 20px; 
          height: 20px; 
          border-radius: 50%; 
          border: 3px solid white; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          position: relative;
        "></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      // Agregar marcadores
      const startMarker = L.marker(startCoords, { icon: startIcon })
        .addTo(map)
        .bindPopup(`<strong>Inicio:</strong><br>${routeName}`, { 
          closeButton: false,
          autoClose: false 
        });
      
      const endMarker = L.marker(endCoords, { icon: endIcon })
        .addTo(map)
        .bindPopup('<strong>Destino</strong>', { 
          closeButton: false,
          autoClose: false 
        });

      markersRef.current = [startMarker, endMarker];

      // Crear ruta más realista
      const midLat = (startCoords[0] + endCoords[0]) / 2;
      const midLng = (startCoords[1] + endCoords[1]) / 2;
      
      const routeCoords: [number, number][] = [
        startCoords,
        [midLat + (Math.random() - 0.5) * 0.005, midLng + (Math.random() - 0.5) * 0.005],
        [midLat + (Math.random() - 0.5) * 0.005, midLng + (Math.random() - 0.5) * 0.005],
        endCoords
      ];

      const routeLine = L.polyline(routeCoords, {
        color: '#3b82f6',
        weight: 4,
        opacity: 0.8,
        smoothFactor: 1
      }).addTo(map);
      
      routeLineRef.current = routeLine;

      // Ajustar vista de manera más estable
      setTimeout(() => {
        if (mapInstanceRef.current) {
          const group = new L.FeatureGroup([startMarker, endMarker, routeLine]);
          mapInstanceRef.current.fitBounds(group.getBounds(), { 
            padding: [20, 20],
            maxZoom: 16
          });
        }
      }, 100);

    } catch (error) {
      console.error('Error initializing map:', error);
      cleanupMap();
    }
  }, [startCoords, endCoords, routeName, cleanupMap]);

  // Inicializar mapa
  useEffect(() => {
    // Limpiar mapa anterior si existe
    cleanupMap();
    
    // Pequeño delay para asegurar que el DOM esté listo
    const timeoutId = setTimeout(initializeMap, 100);
    
    return () => {
      clearTimeout(timeoutId);
      cleanupMap();
    };
  }, [startCoords, endCoords, routeName, initializeMap, cleanupMap]);

  // Actualizar posición actual durante navegación
  useEffect(() => {
    if (!mapInstanceRef.current || !isNavigating || !currentPosition) return;

    try {
      // Remover marcador anterior
      if (currentMarkerRef.current && mapInstanceRef.current.hasLayer(currentMarkerRef.current)) {
        mapInstanceRef.current.removeLayer(currentMarkerRef.current);
      }

      // Crear nuevo marcador de posición actual
      const currentIcon = L.divIcon({
        className: 'current-position-marker',
        html: `<div style="
          background-color: #3b82f6; 
          width: 16px; 
          height: 16px; 
          border-radius: 50%; 
          border: 3px solid white; 
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.3);
          animation: pulse 2s infinite;
          position: relative;
        "></div>
        <style>
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
            70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
            100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
          }
        </style>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });

      const currentMarker = L.marker(currentPosition, { icon: currentIcon }).addTo(mapInstanceRef.current);
      currentMarkerRef.current = currentMarker;

      // Centrar mapa en posición actual de manera suave
      mapInstanceRef.current.setView(currentPosition, 15, { animate: true, duration: 0.5 });

    } catch (error) {
      console.warn('Error updating current position:', error);
    }
  }, [currentPosition, isNavigating]);

  // Redimensionar mapa cuando el contenedor cambie
  useEffect(() => {
    const resizeMap = () => {
      if (mapInstanceRef.current) {
        setTimeout(() => {
          mapInstanceRef.current?.invalidateSize();
        }, 200);
      }
    };

    window.addEventListener('resize', resizeMap);
    
    // También redimensionar después del montaje
    setTimeout(resizeMap, 300);

    return () => {
      window.removeEventListener('resize', resizeMap);
    };
  }, []);

  return (
    <div className="w-full h-64 rounded-lg border border-gray-200 bg-gray-100 relative overflow-hidden">
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-lg"
        style={{ minHeight: '256px' }}
      />
      {!mapInstanceRef.current && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
          Cargando mapa...
        </div>
      )}
    </div>
  );
};
