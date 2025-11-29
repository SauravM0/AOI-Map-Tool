# AOI Map Tool

A single-page application for defining, managing, and exporting Areas of Interest (AOI) on an interactive map. Built with React, TypeScript, Leaflet, and Tailwind CSS.

## Project Overview

This tool allows users to define Areas of Interest (AOIs) on a map using polygon drawing tools or by uploading GeoJSON files. It features a responsive UI, persistent state management, geocoding search, and export capabilities, designed for high usability and performance.

## Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Map Library**: Leaflet (via `react-leaflet`)
- **State Management**: Zustand (with persistence middleware)
- **Testing**: Playwright (E2E), Vitest + React Testing Library (Unit)
- **Linting/Formatting**: ESLint, Prettier

## Setup & Run

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Run development server**:

    ```bash
    npm run dev
    ```

3.  **Build for production**:

    ```bash
    npm run build
    npm run preview
    ```

4.  **Run Tests**:
    - Unit Tests: `npm run test`
    - E2E Tests: `npm run test:e2e`

5.  **Linting & Formatting**:
    ```bash
    npm run lint
    npm run format
    ```

## Map Library Choice: Leaflet

**Why Leaflet?**
Leaflet was chosen for its lightweight nature, maturity, and excellent support for WMS layers (required for the NRW aerial imagery). It integrates seamlessly with React via `react-leaflet` and provides a simple API for handling polygon geometries.

**Alternatives Considered:**

- **OpenLayers**: More powerful but significantly heavier and has a steeper learning curve. Overkill for this specific set of requirements.
- **MapLibre GL**: Excellent for vector tiles, but WMS support is less "native" and requires more configuration than Leaflet's simple `L.tileLayer.wms`.

## Architecture Decisions

The project follows a feature-based folder structure for scalability and maintainability:

- `src/components/layout/`: Core layout components (`AppLayout`, `LeftRail`).
- `src/components/aoi/`: AOI management components (`AOIPanel`, `AOIOptionCard`).
- `src/components/map/`: Map-related components (`MapArea`, `MapControls`).
- `src/store/`: Global state management using Zustand (`useMapStore`).
- `src/utils/`: Pure utility functions (`geoUtils`).
- `src/types/`: TypeScript definitions.

**State Flow:**

- **Zustand Store**: Acts as the single source of truth for map state (center, zoom), AOI data, and UI modes (drawing, fullscreen).
- **Persistence**: The store uses `persist` middleware to save state to `localStorage`, ensuring data survives page reloads.
- **Component Interaction**: Components subscribe to specific slices of the store to minimize re-renders.

## Performance Considerations

- **State Management**: Zustand allows for atomic state updates and selective subscriptions, preventing unnecessary re-renders of the map or list when unrelated state changes.
- **Map Rendering**: Leaflet efficiently handles hundreds of polygon overlays. For scaling to thousands of AOIs, we would consider:
  - **Clustering**: Grouping nearby AOIs at low zoom levels.
  - **Canvas Renderer**: Switching Leaflet to use Canvas instead of SVG for vector layers.
  - **Simplification**: Simplifying polygon geometries at lower zoom levels.
- **Debouncing**: Search input and map move events (if tracked) are debounced to reduce API calls and state updates.

## Testing Strategy

- **E2E Tests (Playwright)**: Cover critical user flows such as loading the app, verifying layout, zoom controls, and data persistence. These ensure the app works as a whole.
- **Unit Tests (Vitest)**: Focus on pure utility functions (`geoUtils`) and isolated component logic (`AOIOptionCard`). This ensures individual building blocks are robust.
- **Future Improvements**: With more time, I would add integration tests for the `MapArea` component (mocking Leaflet context) and more comprehensive coverage for the `AOIPanel` interactions.

## Tradeoffs & Limitations

- **GeoJSON Only**: The upload feature currently supports GeoJSON. Shapefiles (.shp) were not implemented to avoid heavy client-side parsing libraries, but could be added using `shpjs`.
- **Drawing Mode**: Currently supports simple Polygons. Complex geometries (holes, multi-polygons) are supported via upload but not drawing.
- **Geocoding**: Uses the free Nominatim API, which has rate limits. For production, a paid geocoding service or a dedicated backend proxy would be preferred.

## Production Readiness

To make this application truly production-ready, the following would be addressed:

1.  **Error Boundaries**: Wrap components in Error Boundaries to gracefully handle crashes.
2.  **Env Configuration**: Move API endpoints (WMS URL, Geocoding URL) to environment variables.
3.  **CI/CD**: Set up a pipeline (e.g., GitHub Actions) to run lint, test, and build on every push.
4.  **Accessibility**: While basic A11Y is implemented (ARIA labels, keyboard nav), a full audit with screen readers (NVDA/VoiceOver) is recommended.
5.  **Logging**: Integrate a frontend logging service (e.g., Sentry) for monitoring errors in the wild.

## How to Demo

1.  **Open the App**: `npm run dev` and visit `http://localhost:5173`.
2.  **Draw an AOI**: Click "or draw area on map", click points on the map, and press **Enter** to finish.
3.  **Upload**: Click "Uploading a shape file" and select a valid GeoJSON file.
4.  **Search**: Type "Cologne" in the search bar and select a result to fly to that location.
5.  **Persistence**: Refresh the page. Notice your AOIs and map view are restored.
6.  **Full Screen**: Click the expand icon in the bottom right to toggle full-screen map mode.
7.  **Export**: Click "Export GeoJSON" to download your created areas.

## Time Spent

- **Setup & Layout**: ~1 hour
- **Map & WMS Integration**: ~1.5 hours
- **AOI Drawing & Upload**: ~2 hours
- **Search, Persistence, Tests**: ~2 hours
- **Final Polish & Documentation**: ~1.5 hours
- **Bonus Features (Task 6)**: ~1 hour

## Bonus Features (Task 6)

### Layer Management
- **Toggle Layers**: Users can toggle the visibility of the "Aerial Imagery (WMS)" and "Areas of Interest (AOIs)" layers independently via the "Layers" section in the side panel.
- **State Persistence**: Layer visibility preferences are persisted in local storage.

### Performance Optimizations
- **Memoized Rendering**: AOI rendering is isolated in a memoized `AoiLayer` component to prevent unnecessary re-renders.
- **Debounced Events**: Map move and zoom events are debounced (300ms) to reduce store updates and potential API calls.
- **Scalability**: The architecture is designed to support hundreds of AOIs. For thousands, further optimizations like clustering or canvas rendering (Leaflet) would be straightforward to integrate.

### Debug Mode
- **Enable**: Set `VITE_DEBUG_MODE=true` in your `.env` or `.env.local` file.
- **Features**: Displays a floating panel with real-time map stats (Zoom, Center, AOI Count) and a "Sample AOI" button for quick testing.

### CI/CD
- **GitHub Actions**: A `.github/workflows/ci.yml` workflow is included to automatically run linting and unit tests on every push and pull request to `main`.

## Demo Checklist

Use this checklist to demonstrate the application's features:

Demo Video Link: https://drive.google.com/file/d/1ou1LQJVvNF9KcXEMmkp4RGygxP3wzCPx/view?usp=sharing

- [ ] **Layout**: Show the responsive layout (Left Rail, Panel, Map).
- [ ] **Map Interaction**: Pan, zoom, and toggle "Full Screen" mode.
- [ ] **Layer Management**: Toggle WMS and AOI layers off/on.
- [ ] **Drawing**: Draw a polygon using the "draw area" tool.
- [ ] **Upload**: Upload a valid GeoJSON file.
- [ ] **Search**: Search for "Berlin" and see the map fly to it.
- [ ] **Persistence**: Refresh the page and verify data remains.
- [ ] **Debug Mode**: Show the debug panel (if enabled).

