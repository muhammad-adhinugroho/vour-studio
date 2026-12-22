// export APP_ENV=preview NEXT_PUBLIC_SITE_URL=https://qa.vourdev.id
// pnpm build && pnpm exec next start -p 3391
// ego-browser nodejs < tests/e2e/uat.mjs
/* global createTaskSpace */
import assert from "node:assert/strict";

const task = await createTaskSpace("vourdev UAT " + Date.now());
const page = task.page("p1");
const paths = [
  "/",
  "/kontak",
  "/projects",
  "/projects/rona-coffee",
  "/artikel",
  "/artikel/biaya-website-umkm",
  "/student-pack",
  "/tentang-kami",
  "/kebijakan-privasi",
  "/syarat-ketentuan",
  "/uat-missing",
];

async function resize(width) {
  // A 1440 px display at 200% exposes 720 CSS pixels.
  const scale = width === 720 ? 2 : 1;
  await page.cdp("Emulation.setDeviceMetricsOverride", {
    width,
    height: 900 / scale,
    deviceScaleFactor: scale,
    mobile: false,
  });
}

async function audit(path, scripting, fontSize = 16) {
  await resize(375);
  await page.goto("http://localhost:3391" + path);
  await page.snapshot({ scope: "full_page" });
  const summary = await page.evaluate(async () => {
    await document.fonts.ready;
    const links = [...document.links].filter(
      (a) =>
        a.hostname === "wa.me" ||
        a.hasAttribute("data-order") ||
        /WhatsApp/i.test(a.getAttribute("aria-label") || a.textContent),
    );
    const valid = links.every((a) => {
      const params = new URL(a.href).searchParams;
      const text = params.get("text");
      if (
        a.origin !== "https://wa.me" ||
        a.hash ||
        params.size !== 1 ||
        !text?.trim() ||
        /undefined|null|[{}]|%20|%0A/i.test(text)
      )
        return false;
      if (a.textContent.includes("Bagikan via WhatsApp")) {
        const canonical = document.querySelector('link[rel="canonical"]')?.href;
        return a.pathname === "/" && !!canonical && text.endsWith(canonical);
      }
      // PRD §7, normalized from the default Indonesian business number.
      return (
        a.pathname === "/6287787388296" && /^Halo vourdev!\s+\S/.test(text)
      );
    });
    return {
      fontSize: getComputedStyle(document.documentElement).fontSize,
      title: document.querySelector("h1")?.innerText.trim(),
      contacts: links.filter((a) => a.checkVisibility()).length,
      valid,
      prices: [...document.querySelectorAll(".price")].filter((n) =>
        n.checkVisibility(),
      ).length,
    };
  });
  assert.equal(summary.fontSize, fontSize + "px");
  assert.ok(summary.title && summary.contacts && summary.valid, path);
  assert.equal(
    /tidak ditemukan/i.test(summary.title),
    path === "/uat-missing",
    path,
  );
  if (path === "/") assert.ok(summary.prices >= 6);
  for (const width of [320, 360, 375, 768, 1120, 1440, 720]) {
    await resize(width);
    const failures = await page.evaluate(async (width) => {
      const root = document.documentElement;
      const errors = [];
      if (innerWidth !== width) errors.push("viewport");
      for (const dir of ["ltr", "rtl"]) {
        root.dir = dir;
        await document.fonts.ready;
        if (root.scrollWidth > width) errors.push([dir, root.scrollWidth]);
        for (const selector of [
          "header a[href='/']",
          "header a[href='/kontak']",
        ]) {
          if (
            ![...document.querySelectorAll(selector)].some((a) =>
              a.checkVisibility({ visibilityProperty: true }),
            )
          )
            errors.push([dir, "missing", selector]);
        }
        for (const link of document.querySelectorAll(
          "header a[href='/'], header a[href='/kontak'], #hero a, main a[data-order], main a[href^='/kontak'], main a[href^='https://wa.me/']",
        )) {
          if (
            !link.checkVisibility({ visibilityProperty: true }) ||
            link.closest("dialog")
          )
            continue;
          link.scrollIntoView({ block: "center", behavior: "instant" });
          const box = link.getBoundingClientRect();
          const x = box.left + box.width / 2;
          const y = box.top + box.height / 2;
          if (!link.contains(document.elementFromPoint(x, y)))
            errors.push([dir, "covered", link.innerText]);
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        for (const price of document.querySelectorAll(".price, .numeric")) {
          if (!price.checkVisibility()) continue;
          if (
            (price.matches(".price") &&
              price.scrollWidth > price.clientWidth) ||
            !getComputedStyle(price).fontVariantNumeric.includes(
              "lining-nums",
            ) ||
            !getComputedStyle(price).fontVariantNumeric.includes("tabular-nums")
          )
            errors.push([dir, price.innerText]);
        }
      }
      root.removeAttribute("dir");
      return errors;
    }, width);
    assert.deepEqual(
      failures,
      [],
      path +
        " " +
        width +
        "px JS=" +
        scripting +
        " " +
        JSON.stringify(failures),
    );
  }
  console.log(path, { scripting, ...summary });
}

try {
  await page.cdp("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  for (const scripting of [true, false]) {
    await page.cdp("Emulation.setScriptExecutionDisabled", {
      value: !scripting,
    });
    for (const path of paths) await audit(path, scripting);
    // Browser font preferences also affect rem-based media queries.
    await page.cdp("Page.setFontSizes", { fontSizes: { standard: 32 } });
    try {
      await audit("/", scripting, 32);
    } finally {
      await page.cdp("Page.setFontSizes", { fontSizes: { standard: 16 } });
    }
  }
} finally {
  await page.cdp("Emulation.setScriptExecutionDisabled", { value: false });
  console.log("TaskSpace:", task.name);
}
