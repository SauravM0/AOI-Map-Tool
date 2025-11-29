import type { Aoi, AoiGeometry } from '../types/aoi';

export const parseGeoJSON = async (file: File): Promise<Aoi[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const json = JSON.parse(text);
        const aois: Aoi[] = [];

        const features = json.type === 'FeatureCollection' ? json.features : [json];

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        features.forEach((feature: any, index: number) => {
          if (
            feature.geometry &&
            (feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon')
          ) {
            // Simplify: Handle Polygon only for MVP, or take first polygon of MultiPolygon
            let coordinates: [number, number][] = [];

            if (feature.geometry.type === 'Polygon') {
              // GeoJSON is [lng, lat], Leaflet wants [lat, lng]
              coordinates = feature.geometry.coordinates[0].map((coord: number[]) => [
                coord[1],
                coord[0],
              ]);
            } else if (feature.geometry.type === 'MultiPolygon') {
              coordinates = feature.geometry.coordinates[0][0].map((coord: number[]) => [
                coord[1],
                coord[0],
              ]);
            }

            if (coordinates.length > 0) {
              const geometry: AoiGeometry = {
                type: 'Polygon',
                coordinates,
              };

              aois.push({
                id: `uploaded-${Date.now()}-${index}`,
                name: feature.properties?.name || `Uploaded AOI ${index + 1}`,
                source: 'uploaded',
                geometry,
              });
            }
          }
        });

        resolve(aois);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

export const exportToGeoJSON = (aois: Aoi[]) => {
  const features = aois.map((aoi) => ({
    type: 'Feature',
    properties: {
      name: aoi.name,
      source: aoi.source,
    },
    geometry: {
      type: 'Polygon',
      // Leaflet is [lat, lng], GeoJSON is [lng, lat]
      coordinates: [aoi.geometry.coordinates.map((coord) => [coord[1], coord[0]])],
    },
  }));

  const geoJSON = {
    type: 'FeatureCollection',
    features,
  };

  const blob = new Blob([JSON.stringify(geoJSON, null, 2)], { type: 'application/geo+json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `aois-${new Date().toISOString().slice(0, 10)}.geojson`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const getAoisBounds = (aois: Aoi[]): [[number, number], [number, number]] | null => {
  if (aois.length === 0) return null;

  let minLat = 90;
  let maxLat = -90;
  let minLng = 180;
  let maxLng = -180;

  aois.forEach((aoi) => {
    aoi.geometry.coordinates.forEach(([lat, lng]) => {
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
      if (lng < minLng) minLng = lng;
      if (lng > maxLng) maxLng = lng;
    });
  });

  return [
    [minLat, minLng],
    [maxLat, maxLng],
  ];
};
