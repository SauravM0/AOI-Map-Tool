import React from 'react';
import { MapView } from './MapView';
import { MapControls } from './MapControls';

export const MapArea: React.FC = () => {
  return (
    <div className="flex-1 bg-gray-100 relative flex items-center justify-center overflow-hidden">
      {/* Real Map View */}
      <div className="absolute inset-0 z-0">
        <MapView />
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-6 right-6 z-[1000]">
        <MapControls />
      </div>
    </div>
  );
};
