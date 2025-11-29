import React from 'react';
import { LeftRail } from './LeftRail';
import { AOIPanel } from '../aoi/AOIPanel';
import { MapArea } from '../map/MapArea';

import { useMapStore } from '../../store/useMapStore';

import { DebugPanel } from '../debug/DebugPanel';

export const AppLayout: React.FC = () => {
  const { isFullscreen } = useMapStore();
  const showDebug = import.meta.env.VITE_DEBUG_MODE === 'true';

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
      {/* Left Rail - Fixed */}
      {!isFullscreen && <LeftRail />}

      {/* Main Content Area - Flex Row */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* AOI Panel - Fixed Width */}
        {!isFullscreen && <AOIPanel />}

        {/* Map Area - Flexible */}
        <MapArea />

        {/* Debug Panel Overlay */}
        {showDebug && <DebugPanel />}
      </div>
    </div>
  );
};
