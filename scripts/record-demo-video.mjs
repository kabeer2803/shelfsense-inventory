/**
 * Records a full ShelfSense demo walkthrough video.
 * Prerequisites: npm run dev (port 5173)
 * Run: npm run record-demo
 */
import { chromium } from "playwright";
import { mkdir, unlink } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const VIDEO_DIR = path.join(ROOT, "videos");
const WEBM = path.join(VIDEO_DIR, "shelfsense-demo-walkthrough.webm");
const MP4 = path.join(VIDEO_DIR, "shelfsense-demo-walkthrough.mp4");
const BASE = "http://localhost:5173";

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function loginDemo(page) {
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".login-page, .app, .boot-screen", { timeout: 20000 });
  await pause(1200);

  if (await page.locator(".app").isVisible().catch(() => false)) {
    await page.getByRole("button", { name: /Sign out/i }).click();
    await page.waitForSelector(".login-page", { timeout: 10000 });
    await pause(1000);
  }

  await page.waitForSelector(".login-page", { timeout: 10000 });

  await page.fill("#login-email", "wrong@test.com");
  await page.fill("#login-password", "badpass");
  await page.click('button[type="submit"]');
  await pause(1500);

  await page.fill("#login-email", "admin@shelfsense.com");
  await page.fill("#login-password", "demo123");
  await page.click('button[type="submit"]');
  await page.waitForSelector(".app", { timeout: 15000 });
  await pause(2000);
}

async function clickNav(page, label) {
  await page.getByRole("button", { name: new RegExp(label, "i") }).first().click();
  await pause(1600);
}

async function main() {
  await mkdir(VIDEO_DIR, { recursive: true });
  try {
    await unlink(WEBM);
  } catch {
    /* ok */
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: VIDEO_DIR, size: { width: 1280, height: 720 } },
  });
  const page = await context.newPage();

  console.log("Recording ShelfSense demo (~60 seconds)…");

  try {
    await loginDemo(page);
    await pause(1000);

    for (const view of ["Analytics", "Inventory", "AI Forecast", "Alerts", "Reorder", "Scenarios", "Dashboard"]) {
      await clickNav(page, view);
    }

    await clickNav(page, "Dashboard");
    const viewAll = page.getByRole("button", { name: /View all/i });
    if (await viewAll.isVisible().catch(() => false)) {
      await viewAll.click();
      await pause(1400);
    }

    await clickNav(page, "Inventory");
    await page.getByRole("button", { name: "Low / Critical" }).click();
    await pause(900);
    await page.getByRole("button", { name: "All Products" }).click();
    await pause(700);
    await page.getByRole("textbox", { name: /Search products/i }).fill("cola");
    await pause(1400);
    await page.getByRole("textbox", { name: /Search products/i }).fill("");
    await pause(700);

    const row = page.locator("tbody tr").first();
    if (await row.isVisible().catch(() => false)) {
      await row.click();
      await pause(2000);
      await page.keyboard.press("Escape");
      await pause(900);
    }

    await clickNav(page, "Scenarios");
    await page.getByRole("button", { name: /Holiday Spike/i }).click();
    await pause(2200);
    await page.getByRole("button", { name: /Normal Period/i }).click();
    await pause(1600);

    await clickNav(page, "Reorder");
    const createPo = page.getByRole("button", { name: /Create PO/i }).first();
    if (await createPo.isVisible().catch(() => false)) {
      await createPo.click();
      await pause(1400);
    }
    const approveAll = page.getByRole("button", { name: /Approve All/i });
    if (await approveAll.isEnabled().catch(() => false)) {
      await approveAll.click();
      await pause(1400);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await pause(900);
    await page.getByRole("button", { name: /Toggle menu/i }).click();
    await pause(1100);
    await clickNav(page, "Dashboard");
    await pause(900);

    await page.setViewportSize({ width: 1280, height: 720 });
    await pause(600);
    await page.getByRole("button", { name: /Sign out/i }).click();
    await page.waitForSelector(".login-page", { timeout: 10000 });
    await pause(2000);

    console.log("Walkthrough complete — saving video…");
  } catch (err) {
    console.error("Recording error:", err.message);
  }

  const video = page.video();
  await page.close();
  if (video) {
    await video.saveAs(WEBM);
    console.log(`WebM saved: ${WEBM}`);
  } else {
    console.error("No video object — recording may have failed.");
    await context.close();
    await browser.close();
    process.exit(1);
  }
  await context.close();
  await browser.close();

  // MP4 conversion
  const { execFileSync } = await import("child_process");
  const { existsSync } = await import("fs");
  try {
    const ff = path.join(ROOT, "node_modules", "@ffmpeg-installer", "win32-x64", "ffmpeg.exe");
    if (existsSync(ff) && existsSync(WEBM)) {
      execFileSync(ff, ["-y", "-i", WEBM, "-c:v", "libx264", "-pix_fmt", "yuv420p", MP4], { stdio: "inherit" });
      console.log(`MP4 saved: ${MP4}`);
    }
  } catch {
    console.log("MP4 conversion skipped — WebM available in videos/ folder.");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
