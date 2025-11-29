import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Aoi, AoiGeometry } from '../types/aoi';

interface MapState {
  center: [number, number];
  zoom: number;
  aois: Aoi[];
  activeAoiId: string | null;
  drawingMode: 'none' | 'polygon';
  boundsToFit: [[number, number], [number, number]] | null;
  isFullscreen: boolean;

  layers: {
    wmsVisible: boolean;
    aoiVisible: boolean;
  };

  setCenter: (center: [number, number]) => void;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  setBoundsToFit: (bounds: [[number, number], [number, number]] | null) => void;
  toggleFullscreen: () => void;
  setLayerVisibility: (layerKey: 'wms' | 'aois', visible: boolean) => void;

  addAoi: (aoi: Aoi) => void;
  removeAoi: (id: string) => void;
  clearAois: () => void;
  updateAoiGeometry: (id: string, geometry: AoiGeometry) => void;
  setActiveAoi: (id: string | null) => void;
  setDrawingMode: (mode: 'none' | 'polygon') => void;
}

export const useMapStore = create<MapState>()(
  persist(
    (set) => ({
      center: [50.9375, 6.9603], // Cologne, Germany
      zoom: 13,
      aois: [],
      activeAoiId: null,
      drawingMode: 'none',
      boundsToFit: null,
      isFullscreen: false,
      layers: {
        wmsVisible: true,
        aoiVisible: true,
      },

      setCenter: (center) => set({ center }),
      setZoom: (zoom) => set({ zoom }),
      zoomIn: () => set((state) => ({ zoom: state.zoom + 1 })),
      zoomOut: () => set((state) => ({ zoom: state.zoom - 1 })),
      resetView: () => set({ center: [50.9375, 6.9603], zoom: 13 }),
      setBoundsToFit: (bounds) => set({ boundsToFit: bounds }),
      toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
      setLayerVisibility: (layerKey, visible) =>
        set((state) => ({
          layers: {
            ...state.layers,
            [layerKey === 'wms' ? 'wmsVisible' : 'aoiVisible']: visible,
          },
        })),

      addAoi: (aoi) =>
        set((state) => ({
          aois: [...state.aois, aoi],
          activeAoiId: aoi.id, // Auto-select new AOI
        })),
      removeAoi: (id) =>
        set((state) => ({
          aois: state.aois.filter((a) => a.id !== id),
          activeAoiId: state.activeAoiId === id ? null : state.activeAoiId,
        })),
      clearAois: () => set({ aois: [], activeAoiId: null }),
      updateAoiGeometry: (id, geometry) =>
        set((state) => ({
          aois: state.aois.map((a) => (a.id === id ? { ...a, geometry } : a)),
        })),
      setActiveAoi: (id) => set({ activeAoiId: id }),
      setDrawingMode: (mode) => set({ drawingMode: mode }),
    }),
    {
      name: 'map-storage',
      partialize: (state) => ({
        aois: state.aois,
        center: state.center,
        zoom: state.zoom,
        layers: state.layers,
      }),
    }
  )
);
