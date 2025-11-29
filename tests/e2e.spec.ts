import { test, expect } from '@playwright/test';

test.describe('AOI Map Tool E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('App loads & basic layout visible', async ({ page }) => {
    // Check for title
    await expect(page.getByText('Define Area of Interest')).toBeVisible();

    // Check for options
    await expect(page.getByPlaceholder('Search for a city, town...')).toBeVisible();
    await expect(page.getByText('Uploading a shape file')).toBeVisible();

    // Check for map canvas
    const mapContainer = page.locator('.leaflet-container');
    await expect(mapContainer).toBeVisible();
  });

  test('Zoom controls affect map', async ({ page }) => {
    // Wait for map to load
    await page.waitForSelector('.leaflet-container');

    // Click zoom in button
    const zoomInBtn = page.locator('button[aria-label="Zoom in"]');
    await expect(zoomInBtn).toBeVisible();
    await zoomInBtn.click();

    // Wait a bit for animation
    await page.waitForTimeout(500);

    // Click zoom out button
    const zoomOutBtn = page.locator('button[aria-label="Zoom out"]');
    await expect(zoomOutBtn).toBeVisible();
    await zoomOutBtn.click();
  });

  test('AOI persistence via localStorage', async ({ page }) => {
    // Inject a sample AOI into localStorage before loading
    const sampleState = {
      state: {
        aois: [
          {
            id: 'test-aoi-1',
            name: 'Test Persistent AOI',
            source: 'drawn',
            geometry: {
              type: 'Polygon',
              coordinates: [
                [50.9375, 6.9603],
                [50.9375, 6.9703],
                [50.9475, 6.9703],
                [50.9375, 6.9603],
              ],
            },
          },
        ],
        activeAoiId: null,
        center: [50.9375, 6.9603],
        zoom: 13,
      },
      version: 0,
    };

    await page.addInitScript((state) => {
      window.localStorage.setItem('map-storage', JSON.stringify(state));
    }, sampleState);

    await page.reload();

    // Check if AOI appears in the list
    await expect(page.getByText('Test Persistent AOI')).toBeVisible();
  });
});
