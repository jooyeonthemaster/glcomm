/**
 * 전수 클릭 스크린샷 — 덱의 모든 슬라이드×스텝을 순회하며 캡처.
 * 사용: node scripts/snap-all.js [baseUrl] [outDir]
 * 사전조건: 덱이 baseUrl 에서 서빙 중 (기본 http://localhost:3801)
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

// registry.ts 와 반드시 일치
const STEPS = [3, 5, 4, 5, 7, 7, 5, 6, 3, 6, 5, 5, 4, 6, 5, 7, 3, 5, 7, 5, 4, 5, 3];

(async () => {
  const base = process.argv[2] || "http://localhost:3801";
  const out = process.argv[3] || path.join(__dirname, "..", "qa");
  fs.mkdirSync(out, { recursive: true });

  let browser;
  for (const channel of ["msedge", "chrome", undefined]) {
    try {
      browser = await chromium.launch({ channel });
      break;
    } catch (e) {
      /* 다음 채널 시도 */
    }
  }
  if (!browser) throw new Error("no browser channel available");

  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });
  await page.goto(`${base}/#0.0`, { waitUntil: "networkidle" });
  await page.waitForTimeout(4200); // 폰트 + 히어로 마운트 연출

  let shot = 0;
  for (let s = 0; s < STEPS.length; s++) {
    for (let k = 0; k < STEPS[s]; k++) {
      if (!(s === 0 && k === 0)) {
        await page.keyboard.press("PageDown");
        await page.waitForTimeout(k === 0 ? 2800 : 1700);
      }
      const name = `s${String(s + 1).padStart(2, "0")}-k${k}.png`;
      await page.screenshot({ path: path.join(out, name) });
      shot++;
      process.stdout.write(`\r${shot}/115 ${name}   `);
    }
  }
  console.log(`\ndone → ${out}`);
  await browser.close();
})();
