// 前進後退與語言：網址路徑（站根＝中文，en/＝英文）、<html lang>、界面三者須一致。
//
//   npm run check:history
//
// 站內切換語言以 replaceState 換路徑，此前諸條歷史記錄仍是舊語言之路徑；前進後退
// 若不重讀路徑，退回舊條目時界面會停在新語言（見 src/i18n/use-language.js）。
// 本檔以 Vite 起臨時開發服務器、用本機 Chrome 走三組前進後退，逐步比對三者；
// 有一步不合即 exit 1。做法同 og-image.js：找不到 Chrome 時以 CHROME_PATH 指定。

import { createServer } from "vite";
import { chromium } from "playwright-core";

const server = await createServer({ logLevel: "error", server: { host: "127.0.0.1", port: 0, strictPort: false } });
await server.listen();
const url = server.resolvedUrls.local[0]; /* 已含 base */
const BASE = new URL(url).pathname;

let browser;
try {
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
} catch (err) {
  await server.close();
  console.error("找不到 Chrome。請安裝 Google Chrome，或以 CHROME_PATH 指向瀏覽器可執行文件。");
  console.error(String(err.message || err).split("\n")[0]);
  process.exit(1);
}

let bad = 0;
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.addInitScript(() => { try { sessionStorage.setItem("cy-landing-seen", "1"); } catch { /* 無妨 */ } });

  const check = async (tag) => {
    const s = await page.evaluate(() => ({
      path: location.pathname, hash: location.hash, lang: document.documentElement.lang,
      h1: document.querySelector("h1")?.textContent || "",
    }));
    const urlLang = s.path.startsWith(`${BASE}en/`) ? "en" : "zh";
    const uiLang = /^Lives and Times$/.test(s.h1.trim()) ? "en" : /人山人海/.test(s.h1) ? "zh" : "unknown";
    const ok = urlLang === uiLang && s.lang === uiLang;
    if (!ok) bad++;
    console.log(`${ok ? "  合" : "✗ 不合"}  ${tag.padEnd(22)} ${s.path.slice(BASE.length - 1)}${s.hash}  網址 ${urlLang} · html ${s.lang} · 界面 ${uiLang}`);
  };
  const settle = () => page.waitForTimeout(500);
  const open = async (path) => { await page.goto(`${url}${path}`, { waitUntil: "networkidle" }); await settle(); };
  const nav = async (tab) => { await page.evaluate((t) => { location.hash = `#/${t}`; }, tab); await settle(); };
  const switchTo = async (label) => {
    await page.locator("button").filter({ hasText: /^(語言|语言|Language)/ }).first().click();
    await page.getByText(label, { exact: true }).first().click();
    await settle();
  };
  const back = async () => { await page.goBack(); await settle(); };
  const forward = async () => { await page.goForward(); await settle(); };

  console.log("一、中文兩頁，第二頁換英文，後退、前進");
  await open("#/chars"); await check("中文 人物");
  await nav("timeline"); await check("中文 年表");
  await switchTo("English"); await check("換英文");
  await back(); await check("後退");
  await forward(); await check("前進");

  console.log("二、英文兩頁，第二頁換中文，後退、前進");
  await open("en/#/chars"); await check("英文 人物");
  await nav("map"); await check("英文 輿圖");
  await switchTo("中文"); await check("換中文");
  await back(); await check("後退");
  await forward(); await check("前進");

  console.log("三、來回換兩次，退到底再進到底，末了刷新");
  await open("#/chars"); await check("中文 人物");
  await switchTo("English"); await check("換英文");
  await nav("network"); await check("英文 行星");
  await switchTo("中文"); await check("換中文");
  await nav("community"); await check("中文 群像");
  for (let i = 1; i <= 2; i++) { await back(); await check(`後退 ${i}`); }
  await page.reload({ waitUntil: "networkidle" }); await settle(); await check("刷新");
  for (let i = 1; i <= 2; i++) { await forward(); await check(`前進 ${i}`); }

  // Footer route: entry, language switch, deep link after reload, and history.
  const checkCopyright = async (locale) => {
    const s = await page.evaluate(() => ({
      path: location.pathname, hash: location.hash, lang: document.documentElement.lang,
      heading: document.querySelector("[data-copyright] h1")?.textContent || "",
      title: document.title,
    }));
    const heading = locale === "en" ? "Copyright & permissions" : "版權與引用";
    const path = locale === "en" ? `${BASE}en/` : BASE;
    const ok = s.path === path && s.hash === "#/copyright" && s.lang === locale && s.heading === heading && s.title.includes(heading);
    if (!ok) bad++;
    console.log(`${ok ? "  合" : "✗ 不合"}  copyright ${locale}  ${s.path}${s.hash}  ${s.heading}`);
  };
  await open("#/chars");
  await page.locator('footer a[href="#/copyright"]').click(); await settle(); await checkCopyright("zh");
  await switchTo("English"); await checkCopyright("en");
  await page.reload({ waitUntil: "networkidle" }); await settle(); await checkCopyright("en");
  await back(); await check("copyright back");
  await forward(); await checkCopyright("en");
  // Yearbook: switch languages without losing the date or the selection.
  await open("#/yearbook");
  const book = page.locator("#book");
  // Verify the yearbook shadow tree uses the same hosted faces as the site.
  const checkType = async (selector, family, sample, maxSize) => {
    const result = await book.locator(selector).first().evaluate(async (el, { family, sample }) => {
      const style = getComputedStyle(el);
      const faces = await document.fonts.load(style.fontSize + ' "' + family + '"', sample);
      return { face: style.fontFamily, size: parseFloat(style.fontSize), loaded: faces.length };
    }, { family, sample });
    if (!result.face.startsWith(family) && !result.face.startsWith('"' + family + '"'))
      throw new Error("Unexpected Yearbook font " + result.face);
    if (!result.loaded || result.size > maxSize) throw new Error("Yearbook type " + JSON.stringify(result));
    console.log("  Yearbook", selector, family, result.size);
  };
  await checkType("h1", "HuiwenZhengKai", "是歲", 36);
  await checkType(".tabs button", "JingHuaLaoSong", "紀事", 15);
  await checkType("article p", "HuiwenZhengKai", "年", 15);
  const expectCounts = async (year, events, echoes) => {
    const bar = book.locator('[data-wave="' + year + '"][aria-current="true"]');
    await bar.waitFor({timeout: 6000});
    const label = await bar.getAttribute("aria-label");
    const counts = label.match(/[0-9]+/g).map(Number);
    if (counts.join() !== [year, events, echoes].join()) throw new Error(label);
    console.log("  Yearbook", label);
  };
  // A slash belongs to the focused Shadow DOM input, but remains a shortcut outside.
  const query = book.locator("#query");
  await query.press("/");
  const search = page.locator(".ss-input");
  if (await query.inputValue() !== "/" || await search.isVisible()) throw new Error("Yearbook slash intercepted");
  await query.blur();
  await page.keyboard.press("/");
  await search.waitFor({timeout: 4000});
  await page.keyboard.press("Escape");
  await search.waitFor({state: "hidden", timeout: 4000});

  // Five distinct provisional terms, including two with approximate dates.
  await book.locator("#follow").selectOption("litingshen");
  await book.locator("#follow").selectOption("chengduo");
  await book.locator('[data-do="tab3"]').click();
  const checkTerms = async (year, notes, flag) => {
    await book.locator("#yearPick").selectOption(String(year));
    for (const area of ["#workspace", "#watch"]) {
      const labels = await book.locator(area + " [data-draft]").allTextContents();
      const content = await book.locator(area).innerText();
      if (labels.length !== notes.length || labels.some(label => label !== flag) ||
          notes.some(note => !content.includes(note))) throw new Error("Yearbook review " + year + area + labels);
    }
  };
  await checkTerms(750, ["入府年待核"], "待核");
  await checkTerms(765, ["年份待核", "年表此条待定；月份待核"], "待核");
  await checkTerms(768, ["年份待核", "衔名可换", "与唐遐同在一面城墙上"], "待核");
  await book.locator("#yearPick").selectOption("765");
  await book.locator('#workspace [data-do="whochengduo"]').first().click();
  await book.locator(".sheet [data-draft]").first().waitFor({timeout: 4000});
  await book.locator('[data-do="clearPins"]').first().click();
  await book.locator('[data-do="minwave"]').click({timeout: 6000});
  await expectCounts(765, 2, 49);
  if (await book.locator(".strip").count() || await book.locator(".origin").count() !== 4 ||
      await book.locator(".origin[open]").count() || await book.locator(".origin article").count() !== 49)
    throw new Error("Source overview");
  if (!(await book.locator(".year-line").innerText()).includes("二十年")) throw new Error("Source distance");
  await book.locator('[data-do="fold"]').click();
  await book.locator('[data-do="fold"]').click();
  await book.locator('[data-do="jump:minsi765"]').click();
  const death = book.locator("#origin-minsi765[open]");
  if (await death.locator(".thread").count() !== 11 || await death.locator("article").count() !== 35)
    throw new Error("Grouped threads");
  await death.locator(".thread summary").first().click();
  await switchTo("English");
  await expectCounts(765, 2, 49);
  await death.locator(".thread[open] article").first().waitFor({timeout: 4000});
  await checkType("article p", "Literata EN", "Yearbook", 14);
  await book.locator('[data-do="clearPins"]').first().click();
  await book.locator("#follow").selectOption("litingshen");
  await book.locator("#follow").selectOption("chengduo");
  await book.locator('[data-do="tab3"]').click();
  await checkTerms(765, ["Years unconfirmed", "month unconfirmed"], "Pending review");
  await book.locator('[data-do="clearPins"]').first().click();
  await book.locator('[data-do="minwave"]').click();
  await page.setViewportSize({width: 390, height: 844});
  await book.locator("#contents > summary").click();
  await book.locator('[data-do="jump:yanmen745"]').click({timeout: 4000});
  await book.locator("#origin-yanmen745 article").waitFor({timeout: 4000});
  await book.locator('[data-wave="766"]').click({timeout: 6000});
  await expectCounts(766, 0, 1);
  await book.locator('[data-do="readB766"]').click({timeout: 6000});
  if (await book.locator("#workspace article").count() !== 1) throw new Error("Echo count");
  if (await book.evaluate(el => el.scrollWidth > el.clientWidth + 1)) throw new Error("Yearbook overflow");
  await nav("timeline");
  await back();
  await book.waitFor({timeout: 6000});
} finally {
  await browser.close();
  await server.close();
}
console.log(bad ? `check:history：${bad} 步不合` : "check:history：前進後退各步，網址、html lang、界面三者一致");
process.exit(bad ? 1 : 0);
