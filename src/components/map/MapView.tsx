import React, { useEffect, useState, useCallback } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents, Polygon, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useMapStore } from '../../store/useMapStore';
import { EditController } from './EditController';

// Debounce utility
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}

// Component to handle map events and sync with store (Debounced)
const MapEvents = () => {
  const { setCenter, setZoom } = useMapStore();

  // We use a local state to track map moves, then debounce updates to store
  const [viewState, setViewState] = useState<{ center: [number, number]; zoom: number } | null>(null);
  const debouncedViewState = useDebounce(viewState, 300); // 300ms debounce

  useMapEvents({
    moveend: (e) => {
      const m = e.target;
      setViewState({
        center: [m.getCenter().lat, m.getCenter().lng],
        zoom: m.getZoom(),
      });
    },
    zoomend: (e) => {
      const m = e.target;
      setViewState({
        center: [m.getCenter().lat, m.getCenter().lng],
        zoom: m.getZoom(),
      });
    }
  });

  useEffect(() => {
    if (debouncedViewState) {
      setCenter(debouncedViewState.center);
      setZoom(debouncedViewState.zoom);
    }
  }, [debouncedViewState, setCenter, setZoom]);

  return null;
};

// Component to control map view from store updates
const MapController = () => {
  const map = useMap();
  const { center, zoom, activeAoiId, aois, boundsToFit, setBoundsToFit } = useMapStore();

  // Sync center/zoom
  useEffect(() => {
    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();

    const latDiff = Math.abs(currentCenter.lat - center[0]);
    const lngDiff = Math.abs(currentCenter.lng - center[1]);

    // Only update if difference is significant to avoid loops with debounced updates
    if (latDiff > 0.0001 || lngDiff > 0.0001 || currentZoom !== zoom) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);

  // Fit bounds to active AOI
  useEffect(() => {
    if (activeAoiId) {
      const aoi = aois.find((a) => a.id === activeAoiId);
      if (aoi && aoi.geometry.coordinates.length > 0) {
        map.fitBounds(aoi.geometry.coordinates);
      }
    }
  }, [activeAoiId, aois, map]);

  // Fit bounds to all AOIs (triggered by button)
  useEffect(() => {
    if (boundsToFit) {
      map.fitBounds(boundsToFit);
      setBoundsToFit(null);
    }
  }, [boundsToFit, map, setBoundsToFit]);

  return null;
};

// Custom Drawing Controller
const DrawController = () => {
  const { drawingMode, setDrawingMode, addAoi } = useMapStore();
  const [points, setPoints] = useState<[number, number][]>([]);

  useMapEvents({
    click: (e) => {
      if (drawingMode === 'polygon') {
        const newPoint: [number, number] = [e.latlng.lat, e.latlng.lng];
        setPoints((prev) => [...prev, newPoint]);
      }
    },
    dblclick: (e) => {
      if (drawingMode === 'polygon') {
        e.originalEvent.stopPropagation();
      }
    },
  });

  const finishDrawing = useCallback(() => {
    if (points.length >= 3) {
      addAoi({
        id: `drawn-${Date.now()}`,
        name: `Drawn AOI ${new Date().toLocaleTimeString()}`,
        source: 'drawn',
        geometry: {
          type: 'Polygon',
          coordinates: points,
        },
      });
      setPoints([]);
      setDrawingMode('none');
    }
  }, [points, addAoi, setDrawingMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && points.length >= 3) {
        finishDrawing();
      }
      if (e.key === 'Escape') {
        setPoints([]);
        setDrawingMode('none');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [points, drawingMode, setDrawingMode, finishDrawing]);

  if (drawingMode !== 'polygon') return null;

  return (
    <>
      {points.length > 0 && (
        <>
          <Polyline positions={points} color="orange" dashArray="5, 10" />
          {points.map((_, i) => (
            <div key={i} />
          ))}
          {points.length > 2 && <Polygon positions={points} color="orange" fillOpacity={0.2} />}
        </>
      )}
    </>
  );
};

// Memoized AOI Layer for performance
const AoiLayer = React.memo(() => {
  const { aois, activeAoiId, setActiveAoi } = useMapStore();

  return (
    <>
      {aois.map((aoi) => (
        <Polygon
          key={aoi.id}
          positions={aoi.geometry.coordinates}
          pathOptions={{
            color: activeAoiId === aoi.id ? '#ea580c' : '#3b82f6',
            fillColor: activeAoiId === aoi.id ? '#ea580c' : '#3b82f6',
            fillOpacity: 0.2,
            weight: activeAoiId === aoi.id ? 3 : 2,
          }}
          eventHandlers={{
            click: (e) => {
              e.originalEvent.stopPropagation();
              setActiveAoi(aoi.id);
            },
          }}
        />
      ))}
    </>
  );
});

export const MapView: React.FC = () => {
  const { center, zoom, layers } = useMapStore();

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      zoomControl={false}
      className="h-full w-full"
      style={{ background: '#e5e7eb' }}
      doubleClickZoom={false}
    >
      {layers.wmsVisible && (
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
      )}

      {layers.aoiVisible && <AoiLayer />}

      <DrawController />
      <EditController />
      <MapEvents />
      <MapController />

      <div className="absolute bottom-8 right-8 z-[1000] flex flex-col gap-2">
        <button
          onClick={useMapStore.getState().zoomIn}
          className="w-10 h-10 bg-white rounded-md shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-orange-600 font-bold text-xl"
          aria-label="Zoom In"
        >
          +
        </button>
        <button
          onClick={useMapStore.getState().zoomOut}
          className="w-10 h-10 bg-white rounded-md shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:text-orange-600 font-bold text-xl"
          aria-label="Zoom Out"
        >
          -
        </button>
      </div>
    </MapContainer>
  );
};
