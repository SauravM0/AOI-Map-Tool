import React, { useMemo } from 'react';
import { Marker } from 'react-leaflet';
import { DivIcon, LatLng } from 'leaflet';
import { useMapStore } from '../../store/useMapStore';

// Create a small custom icon for the drag handles
const createHandleIcon = () =>
  new DivIcon({
    className: 'bg-white border-2 border-orange-600 rounded-full cursor-move',
    iconSize: [12, 12],
    iconAnchor: [6, 6], // Center the icon
    html: '', // Empty because we style the div itself via className
  });

export const EditController: React.FC = () => {
  const { aois, activeAoiId, drawingMode, updateAoiGeometry } = useMapStore();

  // Get the active AOI
  const activeAoi = useMemo(() => aois.find((a) => a.id === activeAoiId), [aois, activeAoiId]);

  // Don't show handles if drawing or no active AOI
  if (drawingMode !== 'none' || !activeAoi || activeAoi.geometry.type !== 'Polygon') {
    return null;
  }

  const coordinates = activeAoi.geometry.coordinates;

  const handleDrag = (index: number, newLatLng: LatLng) => {
    // Create new coordinates array
    const newCoordinates = [...coordinates];
    newCoordinates[index] = [newLatLng.lat, newLatLng.lng];

    // Update store
    updateAoiGeometry(activeAoi.id, {
      ...activeAoi.geometry,
      coordinates: newCoordinates,
    });
  };

  return (
    <>
      {coordinates.map((coord, index) => (
        <Marker
          key={`${activeAoi.id}-handle-${index}`}
          position={coord}
          icon={createHandleIcon()}
          draggable={true}
          eventHandlers={{
            drag: (e) => {
              const marker = e.target;
              handleDrag(index, marker.getLatLng());
            },
            dragend: (e) => {
              const marker = e.target;
              handleDrag(index, marker.getLatLng());
            },
          }}
        />
      ))}
    </>
  );
};
