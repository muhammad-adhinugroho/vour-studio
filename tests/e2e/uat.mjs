// APP_ENV=preview pnpm build && pnpm exec next start -p 3391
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

async function audit(path, scripting) {
  await resize(375);
  await page.goto("http://localhost:3391" + path);
  await page.snapshot({ scope: "full_page" });
  const summary = await page.evaluate(async () => {
    await document.fonts.ready;
    const links = [...document.links].filter((a) => a.hostname === "wa.me");
    const valid = links.every((a) => {
      const text = new URL(a.href).searchParams.get("text");
      return (
        /^\/[1-9]\d{7,14}$/.test(a.pathname) &&
        text?.trim() &&
        !/undefined|null|[{}]|%20|%0A/i.test(text)
      );
    });
    return {
      title: document.querySelector("h1")?.innerText.trim(),
      contacts: links.filter((a) => a.checkVisibility()).length,
      valid,
      prices: [...document.querySelectorAll(".price")].filter((n) =>
        n.checkVisibility(),
      ).length,
    };
  });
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
        for (const link of document.querySelectorAll(
          "header a[href='/'], #hero a",
        )) {
          if (!link.checkVisibility() || link.closest("dialog")) continue;
          const box = link.getBoundingClientRect();
          const x = box.left + box.width / 2;
          const y = box.top + box.height / 2;
          if (
            y > 0 &&
            y < innerHeight &&
            !link.contains(document.elementFromPoint(x, y))
          )
            errors.push([dir, "covered", link.innerText]);
        }
        for (const price of document.querySelectorAll(".price")) {
          if (!price.checkVisibility()) continue;
          if (
            price.scrollWidth > price.clientWidth ||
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
  }
} finally {
  await page.cdp("Emulation.setScriptExecutionDisabled", { value: false });
  console.log("TaskSpace:", task.name);
}
