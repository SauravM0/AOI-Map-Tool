export type AoiGeometryType = 'Polygon';

export interface AoiGeometry {
  type: AoiGeometryType;
  // Using simple [lat, lng] array for Leaflet compatibility in this task
  coordinates: [number, number][];
}

export interface Aoi {
  id: string;
  name: string;
  source: 'drawn' | 'uploaded' | 'debug';
  geometry: AoiGeometry;
}
