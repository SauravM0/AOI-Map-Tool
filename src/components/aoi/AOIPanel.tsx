import React, { useRef } from 'react';
import { AOIOptionCard } from './AOIOptionCard';
import { useMapStore } from '../../store/useMapStore';
import { parseGeoJSON } from '../../utils/geoUtils';
import { SearchLocationInput } from './SearchLocationInput';

export const AOIPanel: React.FC = () => {
  const {
    aois,
    activeAoiId,
    drawingMode,
    setActiveAoi,
    setDrawingMode,
    addAoi,
    removeAoi,
    setCenter,
    setZoom,
  } = useMapStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const newAois = await parseGeoJSON(file);
        newAois.forEach(addAoi);
      } catch (error) {
        console.error('Failed to parse GeoJSON', error);
        alert('Invalid GeoJSON file');
      }
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleLocationSelect = (lat: number, lon: number) => {
    setCenter([lat, lon]);
    setZoom(13);
  };

  return (
    <div className="w-[320px] md:w-[360px] bg-white h-full flex flex-col border-r border-gray-200 shrink-0 z-10 shadow-xl">
      {/* Header */}
      <div className="bg-[#F5F5F0] px-4 py-3 flex items-center gap-3 border-b border-gray-200">
        <button className="text-gray-600 hover:text-gray-900">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
          Define Area of Interest
        </h2>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-6 overflow-y-auto flex-1">
        <div>
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            Define the area(s) where you will apply your object count & detection model
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Options:
          </label>

          <div className="flex flex-col gap-3">
            <div className="relative">
              {/* Search Input styled like the card */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors bg-white shadow-sm">
                <SearchLocationInput onSelectLocation={handleLocationSelect} />

                <div className="pl-8 mt-2">
                  <button
                    className={`text-xs font-medium hover:underline ${drawingMode === 'polygon' ? 'text-orange-600' : 'text-blue-600'}`}
                    onClick={() => setDrawingMode(drawingMode === 'polygon' ? 'none' : 'polygon')}
                  >
                    {drawingMode === 'polygon' ? 'Cancel drawing' : 'or draw area on map'}
                  </button>
                </div>
              </div>
            </div>

            <AOIOptionCard
              title="Uploading a shape file"
              onClick={() => fileInputRef.current?.click()}
            />
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".geojson,application/geo+json,application/json"
              onChange={handleFileUpload}
            />
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".geojson,application/geo+json,application/json"
              onChange={handleFileUpload}
            />
          </div>
        </div>

        {/* Layers Section */}
        <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Layers
          </label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-50 rounded-md">
              <input
                type="checkbox"
                checked={useMapStore((state) => state.layers.wmsVisible)}
                onChange={(e) => useMapStore.getState().setLayerVisibility('wms', e.target.checked)}
                className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
              />
              <span className="text-sm text-gray-700">Aerial Imagery (WMS)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-50 rounded-md">
              <input
                type="checkbox"
                checked={useMapStore((state) => state.layers.aoiVisible)}
                onChange={(e) => useMapStore.getState().setLayerVisibility('aois', e.target.checked)}
                className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
              />
              <span className="text-sm text-gray-700">Areas of Interest (AOIs)</span>
            </label>
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Actions
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => {
                import('../../utils/geoUtils').then(({ exportToGeoJSON }) => {
                  exportToGeoJSON(aois);
                });
              }}
              disabled={aois.length === 0}
              className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear All
            </button>
          </div>
          <button
            onClick={() => {
              import('../../utils/geoUtils').then(({ getAoisBounds }) => {
                const bounds = getAoisBounds(aois);
                if (bounds) {
                  useMapStore.getState().setBoundsToFit(bounds);
                }
              });
            }}
            disabled={aois.length === 0}
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded text-xs font-medium text-blue-600 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Zoom to All Areas
          </button>
        </div>

        {/* AOI List */}
        {aois.length > 0 && (
          <div className="flex flex-col gap-3 mt-4 border-t border-gray-100 pt-4">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              My Areas ({aois.length})
            </label>
            <div className="flex flex-col gap-2">
              {aois.map((aoi) => (
                <div
                  key={aoi.id}
                  className={`p-3 rounded-md border cursor-pointer transition-colors flex items-center justify-between group ${activeAoiId === aoi.id
                      ? 'bg-orange-50 border-orange-200'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  onClick={() => setActiveAoi(aoi.id)}
                >
                  <div className="flex flex-col">
                    <span
                      className={`text-sm font-medium ${activeAoiId === aoi.id ? 'text-orange-900' : 'text-gray-700'}`}
                    >
                      {aoi.name}
                    </span>
                    <span className="text-xs text-gray-400 capitalize">{aoi.source}</span>
                  </div>
                  <button
                    className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Are you sure you want to delete this area?')) {
                        removeAoi(aoi.id);
                      }
                    }}
                    title="Delete Area"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
