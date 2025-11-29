# Demo Video Script (3-5 Minutes)

## 1. Introduction (0:00 - 0:30)
- **Speaker**: "Hi, I'm [Name]. This is the AOI Map Tool, a React application for defining and managing Areas of Interest."
- **Visual**: Show the initial view of the application (Map centered on Cologne).
- **Tech Stack**: "It's built with React, TypeScript, Leaflet, and Tailwind CSS. It uses Zustand for state management and supports WMS layers."

## 2. UI & Layout (0:30 - 1:00)
- **Visual**: Hover over the Left Rail, AOI Panel, and Map Controls.
- **Speaker**: "The layout matches the Figma design with a collapsible side panel and custom map controls. Notice the clean, responsive design."
- **Action**: Toggle "Full Screen" mode to show the map maximizing. Toggle it back.

## 3. Map & WMS (1:00 - 1:30)
- **Action**: Zoom in and pan around.
- **Speaker**: "The map is interactive. We're pulling in high-resolution aerial imagery from NRW via WMS."
- **Action**: Use the new "Layers" toggle in the AOI Panel to turn off the WMS layer, showing the base map, then turn it back on.

## 4. Creating AOIs (1:30 - 2:30)
- **Action**: Click "or draw area on map". Draw a polygon on the map. Press Enter to finish.
- **Speaker**: "Drawing is intuitive. I can define a polygon by clicking points. The state is managed locally."
- **Action**: Click "Uploading a shape file" and select a sample GeoJSON file.
- **Speaker**: "I can also upload existing GeoJSON files. They are parsed and added to the list immediately."

## 5. Search & Navigation (2:30 - 3:00)
- **Action**: Type "Berlin" in the search bar. Select the first result.
- **Speaker**: "The search bar uses geocoding to find places. Selecting a result flies the map to that location."
- **Action**: Click "Reset View" in the bottom right.
- **Speaker**: "And I can easily reset the view to the default location."

## 6. Persistence & Polish (3:00 - 3:30)
- **Action**: Refresh the page.
- **Speaker**: "All my data is persisted in local storage, so I don't lose work on refresh."
- **Action**: Show the "Debug Mode" panel (if enabled) or mention the CI setup.
- **Speaker**: "The codebase includes unit tests, E2E tests, and a CI workflow for quality assurance."

## 7. Conclusion (3:30 - End)
- **Speaker**: "That's the AOI Map Tool. It's performant, accessible, and ready for production use. Thanks for watching!"
