import { chromium } from 'playwright';

async function testApp() {
  console.log('Starting Playwright automated browser test...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });

  await page.setViewportSize({ width: 1280, height: 800 });

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });

  // 1. Tab 1: Slide Belajar Deck
  console.log('Checking Tab 1: Slide Belajar (Interactive Deck)...');
  await page.screenshot({ path: 'shot-slides-deck.png' });

  // Click Next Slide in Deck
  const nextSlideBtn = page.getByRole('button', { name: 'Berikutnya' });
  if (await nextSlideBtn.isVisible()) {
    await nextSlideBtn.click();
    await page.waitForTimeout(500);
  }

  // Switch to PDF View
  const pdfModeBtn = page.getByRole('button', { name: '📄 File PDF Direct' });
  if (await pdfModeBtn.isVisible()) {
    await pdfModeBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'shot-slides-pdf.png' });
  }

  // 2. Tab 2: Tonton Video
  console.log('Checking Tab 2: Tonton Video...');
  await page.getByRole('button', { name: /Tonton Video/i }).click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'shot-video.png' });

  // 3. Tab 3: Kuis Game
  console.log('Checking Tab 3: Kuis Game...');
  await page.getByRole('button', { name: /Kuis Game/i }).click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'shot-quiz.png' });

  // Answer first question
  const optionB = page.getByRole('button', { name: /Sedih/i });
  if (await optionB.isVisible()) {
    await optionB.click();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: 'shot-quiz-answered.png' });
  }

  // 4. Tab 4: Perasaanku (Refleksi)
  console.log('Checking Tab 4: Perasaanku...');
  await page.getByRole('button', { name: /Perasaanku/i }).click();
  await page.waitForTimeout(1000);

  // Click Senang
  const feelingSenang = page.getByRole('button', { name: /Senang/i });
  if (await feelingSenang.isVisible()) {
    await feelingSenang.click();
    await page.waitForTimeout(500);
  }

  // Fill text
  const textarea = page.locator('textarea');
  if (await textarea.isVisible()) {
    await textarea.fill('Hari ini aku senang karena belajar bersama Bu Guru Risa!');
  }

  // Click Send
  const sendBtn = page.getByRole('button', { name: /Kirim Cerita/i });
  if (await sendBtn.isVisible()) {
    await sendBtn.click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: 'shot-feeling.png' });
  }

  await browser.close();

  console.log('Test completed successfully!');
  console.log('Console Errors:', consoleErrors.length);
  console.log('Page Errors:', pageErrors.length);
}

testApp().catch(err => {
  console.error('Test script failed:', err);
  process.exit(1);
});
