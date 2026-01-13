import { test, expect } from '@playwright/test';

test('la page d’accueil affiche le titre GlycAmed', async ({ page }) => {
  await page.goto('/');

  // Adaptable si ton titre est différent
  await expect(page.locator('h1')).toContainText(/glycamed/i);
});
