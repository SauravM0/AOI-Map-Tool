import React from 'react';
import { useMapStore } from '../../store/useMapStore';

export const MapControls: React.FC = () => {
  const { zoomIn, zoomOut, resetView, toggleFullscreen, isFullscreen } = useMapStore();

  const buttonClass =
    'w-10 h-10 flex items-center justify-center bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:z-10';
  const iconClass = 'w-5 h-5';

  return (
    <div className="flex flex-col gap-3 items-end" role="group" aria-label="Map controls">
      {/* Top Group: Settings/Fullscreen */}
      <div className="flex flex-col gap-0 shadow-md rounded-md overflow-hidden bg-white border border-gray-200">
        <button
          onClick={toggleFullscreen}
          className={buttonClass}
          aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
          title={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
        >
          {isFullscreen ? (
            <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          ) : (
            <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Bottom Group: Zoom & Reset */}
      <div className="flex flex-col gap-0 shadow-md rounded-md overflow-hidden bg-white border border-gray-200 divide-y divide-gray-100">
        <button onClick={zoomIn} className={buttonClass} aria-label="Zoom in" title="Zoom in">
          <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
        </button>
        <button onClick={zoomOut} className={buttonClass} aria-label="Zoom out" title="Zoom out">
          <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <button
          onClick={resetView}
          className={buttonClass}
          aria-label="Reset view"
          title="Reset view"
        >
          <svg className={iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};
