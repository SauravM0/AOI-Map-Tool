import React from 'react';
import { useMapStore } from '../../store/useMapStore';

export const DebugPanel: React.FC = () => {
    const { center, zoom, aois, addAoi } = useMapStore();

    const handleCreateSampleAoi = () => {
        const lat = center[0];
        const lng = center[1];
        // Create a small square around current center
        const offset = 0.005;
        addAoi({
            id: `debug-${Date.now()}`,
            name: `Debug AOI ${aois.length + 1}`,
            source: 'debug',
            geometry: {
                type: 'Polygon',
                coordinates: [
                    [lat - offset, lng - offset],
                    [lat + offset, lng - offset],
                    [lat + offset, lng + offset],
                    [lat - offset, lng + offset],
                ],
            },
        });
    };

    return (
        <div className="fixed bottom-4 left-4 bg-black/80 text-white p-3 rounded-md text-xs font-mono z-[2000] shadow-lg backdrop-blur-sm">
            <h3 className="font-bold mb-2 text-orange-400 uppercase tracking-wider">Debug Mode</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                <span className="text-gray-400">Zoom:</span>
                <span>{zoom.toFixed(2)}</span>

                <span className="text-gray-400">Center:</span>
                <span>{center[0].toFixed(4)}, {center[1].toFixed(4)}</span>

                <span className="text-gray-400">AOIs:</span>
                <span>{aois.length}</span>
            </div>

            <div className="mt-3 pt-2 border-t border-gray-700">
                <button
                    onClick={handleCreateSampleAoi}
                    className="w-full px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-center transition-colors"
                >
                    + Sample AOI
                </button>
            </div>
        </div>
    );
};
