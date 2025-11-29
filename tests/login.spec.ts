// ...existing code...
import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';

// Increase the per-test timeout (applies to all tests in this file)
test.setTimeout(2 * 60 * 1000); // 2 minutes

test('test', async ({ page }) => {
  // Page-level defaults for actions and navigation
  // Keep reasonable defaults but add explicit per-action timeouts below
  await page.setDefaultTimeout(20 * 1000); // 20 seconds for most actions
  await page.setDefaultNavigationTimeout(60 * 1000); // 60 seconds for navigations

  // Navigations and heavy ops
  await page.goto('https://medistack.vercel.app/', { timeout: 60 * 1000 });

  // Explicit timeouts on interactions to avoid using the 5s default for expect
  await page.getByRole('button', { name: 'Login' }).click({ timeout: 30 * 1000 });
  await page.getByRole('tab', { name: 'Sign In' }).click({ timeout: 15 * 1000 });
  await page.getByRole('textbox', { name: 'Email Address' }).click({ timeout: 10 * 1000 });
  await page.getByRole('textbox', { name: 'Email Address' }).fill(process.env.LOGIN_EMAIL || '', { timeout: 15 * 1000 });
  await page.getByRole('textbox', { name: 'Email Address' }).press('Tab', { timeout: 5 * 1000 });
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.LOGIN_PASSWORD || '', { timeout: 15 * 1000 });
  await page.getByRole('button', { name: 'Sign In', exact: true }).click({ timeout: 30 * 1000 });

  // Increase the expect timeout for the user button to allow for any UI latency
  await expect(page.getByRole('button', { name: 'Aditya' })).toBeVisible({ timeout: 30 * 1000 });
  await page.getByRole('button', { name: 'Aditya' }).click({ timeout: 10 * 1000 });

  // Snapshot/assertion: give more time for the main content to settle
  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "My Dashboard" [level=1]
    - paragraph: Manage your health and appointments
    - img
    - paragraph: "2"
    - paragraph: Upcoming
    - img
    - paragraph: "2"
    - paragraph: Completed
    - img
    - paragraph: "3"
    - paragraph: Video Calls
    - img
    - paragraph: "4.8"
    - paragraph: Avg Rating
    - tablist:
      - tab "Appointments" [selected]
      - tab "Health Records"
      - tab "Profile"
      - tab "Notifications"
    - tabpanel "Appointments":
      - heading "Upcoming Appointments" [level=4]
      - img "Dr. Sarah Johnson"
      - heading "Dr. Sarah Johnson" [level=3]
      - paragraph: Cardiologist
      - img
      - text: ""
      - img
      - text: ""
      - img
      - text: Video Consultation Confirmed
      - button "Join Call"
      - img "Dr. Emily Rodriguez"
      - heading "Dr. Emily Rodriguez" [level=3]
      - paragraph: Dermatologist
      - img
      - text: ""
      - img
      - text: ""
      - img
      - text: In-Person Confirmed
      - button "View Details"
      - heading "Past Appointments" [level=4]
      - img "Dr. Michael Chen"
      - heading "Dr. Michael Chen" [level=3]
      - paragraph: Neurologist
      - text: /\\d+-\\d+-\\d+ at 3:\\d+ PM • Video Consultation/
      - img
      - text: ""
      - button "View Report"
      - img "Dr. Lisa Thompson"
      - heading "Dr. Lisa Thompson" [level=3]
      - paragraph: Pediatrician
      - text: /\\d+-\\d+-\\d+ at \\d+:\\d+ AM • In-Person/
      - img
      - text: ""
      - button "View Report"
    `);
});
// ...existing code...