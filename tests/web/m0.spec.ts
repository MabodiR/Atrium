import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test(`landing layout and accessibility at ${width}px`, async ({ page, browserName }) => {
    await page.setViewportSize({width, height: width < 600 ? 844 : 900});
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {if (message.type() === 'error') errors.push(message.text());});
    await page.goto('/');
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
    await expect(page.locator('.cards article')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    await fs.mkdir('artifacts/qa/screenshots', {recursive:true});
    await page.screenshot({path:`artifacts/qa/screenshots/${browserName}-home-${width}.png`,fullPage:true});
    expect(errors).toEqual([]);
    expect(audit.violations.map(v => ({id:v.id, impact:v.impact, targets:v.nodes.map(n=>n.target)}))).toEqual([]);
  });
}

test('keyboard navigation, skip link and account-entry round trips', async ({ page, browserName }) => {
  await page.goto('/');
  // macOS WebKit uses Option-Tab to include links unless full keyboard access is enabled.
  const nextLink = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(nextLink);
  await expect(page.getByRole('link', {name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press(nextLink);
  await expect(page.getByRole('link', {name:'Find your space'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/register$/);
  await expect(page.getByText('No account information is collected', {exact:false})).toBeVisible();
  await page.getByRole('link', {name:'Explore our spaces'}).click();
  await expect(page).toHaveURL('http://127.0.0.1:3000/');
  await page.getByRole('link', {name:'Log in',exact:true}).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.getByRole('link', {name:'Explore our spaces'}).click();
  await page.getByRole('link', {name:'Our spaces'}).click();
  await expect(page).toHaveURL(/#spaces$/);
});

for (const route of ['login','register']) {
  test(`${route} remains accessible and fits 320px`, async ({page, browserName}) => {
    await page.setViewportSize({width:320,height:844});
    await page.goto(`/${route}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.locator('input')).toHaveCount(0);
    const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(audit.violations.map(v=>v.id)).toEqual([]);
    await page.screenshot({path:`artifacts/qa/screenshots/${browserName}-${route}-320.png`,fullPage:true});
  });
}


test.describe('mobile browser interaction', () => {
  test.use({ viewport: {width:390,height:844}, isMobile:true, hasTouch:true });
  test('touch navigation and browser back', async ({page}) => {
    await page.goto('/');
    await page.getByRole('link', {name:'Log in',exact:true}).tap();
    await expect(page).toHaveURL(/\/login$/);
    await page.goBack();
    await expect(page).toHaveURL('http://127.0.0.1:3000/');
    await page.getByRole('link', {name:'Find your space'}).tap();
    await expect(page).toHaveURL(/\/register$/);
    await page.getByRole('link', {name:'Explore our spaces'}).tap();
    await expect(page.getByRole('heading', {level:1})).toBeVisible();
  });
});
