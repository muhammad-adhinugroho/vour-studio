// Run against a production build on port 3391:
//   APP_ENV=preview pnpm build && pnpm exec next start -p 3391
//   ego-browser nodejs < tests/e2e/motion.mjs
// Values are sampled per frame, so a declared but idle animation fails.
/* global createTaskSpace, listTaskSpaces, useTaskSpace */
const BASE = "http://localhost:3391";
const SPACE = "vourdev motion e2e";
const results = [];
const check = (name, pass, detail) => results.push({ name, pass, detail });

// eslint-disable-next-line react-hooks/rules-of-hooks -- ego-browser API, not a hook
const reuse = (name) => useTaskSpace(name);
const known = (await listTaskSpaces()).some((space) => space.name === SPACE);
const task = known ? await reuse(SPACE) : await createTaskSpace(SPACE);

async function open(page, { width = 1440, reduced = false, path = "/" } = {}) {
  await page.cdp("Emulation.setDeviceMetricsOverride", {
    width,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  // Frames keep coming while another page or window is in front.
  await page.cdp("Emulation.setFocusEmulationEnabled", { enabled: true });
  await media(page, reduced);
  await page.goto(BASE + path);
  await page.waitForSelector("header button[aria-label='Buka menu']");
}
const media = (page, reduced) =>
  page.cdp("Emulation.setEmulatedMedia", {
    features: [
      {
        name: "prefers-reduced-motion",
        value: reduced ? "reduce" : "no-preference",
      },
    ],
  });

// Samples computed values on every frame from before `act` until `ms` after it.
async function record(page, targets, act, ms = 800) {
  await page.evaluate((targets) => {
    window.__frames = new Promise((resolve) => {
      const frames = [];
      window.__until = Infinity;
      (function tick() {
        frames.push(
          targets.map(([selector, prop, pseudo]) => {
            const node = document.querySelector(selector);
            if (!node) return null;
            if (prop === "x") return node.getBoundingClientRect().x;
            if (prop === "height") return node.getBoundingClientRect().height;
            return getComputedStyle(node, pseudo)[prop];
          }),
        );
        if (performance.now() < window.__until) requestAnimationFrame(tick);
        else resolve(frames);
      })();
    });
  }, targets);
  await act();
  await page.evaluate((ms) => {
    window.__until = performance.now() + ms;
  }, ms);
  const frames = await page.evaluate(() => window.__frames);
  return targets.map((_, i) => frames.map((frame) => frame[i]));
}
const distinct = (values) => new Set(values).size;
const last = (values) => values[values.length - 1];
const show = (page, selector) =>
  page.evaluate((selector) => {
    document
      .querySelector(selector)
      .scrollIntoView({ block: "center", behavior: "instant" });
  }, selector);
const settle = (page, ms = 1700) => page.waitForTimeout(ms);
const away = (page) => page.mouse.move(700, 4);
const style = (page, selector, prop, pseudo) =>
  page.evaluate(
    ({ selector, prop, pseudo }) =>
      getComputedStyle(document.querySelector(selector), pseudo)[prop],
    { selector, prop, pseudo },
  );
const press = (page, selector) =>
  page.evaluate(
    (selector) => document.querySelector(selector).click(),
    selector,
  );

const DRAWER = "dialog[aria-label='Menu utama']";
const CHAT = "#hero figure a[href^='https://wa.me/']";
const DETAILS = "#harga-custom article button[aria-haspopup=dialog]";
const MODAL = "#harga-custom article dialog";
const ROW = "#layanan li:nth-child(2) > div";
const PROJECT = "#projects li:nth-child(1) a";
const FAQ = "#faq details:nth-of-type(2)";
const BUBBLE = "[aria-hidden=true] > [class*=disc]";
const RING = "svg text:has(textPath)";
const STAMP = "svg:has(textPath)";
const ARROW = "a[href='#brief'] svg";

async function heroAndMenu(page) {
  await page.cdp("Page.addScriptToEvaluateOnNewDocument", {
    source: `window.__hero = [];
      (function tick() {
        const parts = document.querySelectorAll("#hero > div, #hero h1 > span, #hero > p");
        if (parts.length) window.__hero.push([...parts].map((n) => +getComputedStyle(n).opacity));
        if (window.__hero.length < 150) requestAnimationFrame(tick);
      })();`,
  });
  await open(page);
  await settle(page);
  const hero = await page.evaluate(() => window.__hero);
  const arrived = hero[0].map((_, i) => hero.findIndex((f) => f[i] > 0.5));
  check(
    "hero parts fade in one after another",
    arrived.length === 5 &&
      last(hero).every((v) => v === 1) &&
      Math.max(...arrived) - Math.min(...arrived) >= 4,
    arrived,
  );

  const [tint, spot] = await record(
    page,
    [
      [CHAT, "backgroundColor"],
      [CHAT, "x"],
    ],
    () => page.hover(CHAT),
  );
  check(
    "chat tab only changes color on hover",
    distinct(tint) > 4 &&
      last(tint) === "rgb(160, 16, 255)" &&
      distinct(spot) === 1,
    last(tint),
  );
  await away(page);

  const line = `${DRAWER} svg line`;
  const trigger = "header button[aria-label='Buka menu'] line";
  const [reveal, bar, slide, twin, late] = await record(
    page,
    [
      [DRAWER, "clipPath"],
      [line, "transform"],
      [line, "x"],
      [trigger, "x"],
      [`${DRAWER} li:nth-child(7)`, "opacity"],
    ],
    () => press(page, "header button[aria-label='Buka menu']"),
    1200,
  );
  check(
    "menu panel unrolls from its top edge",
    distinct(reveal) > 6 && last(reveal) === "inset(0px)",
    [distinct(reveal), last(reveal)],
  );
  check(
    "menu icon closes from two bars to one",
    distinct(bar) > 4 && last(bar).endsWith("-1)"),
    last(bar),
  );
  // The first drawer frames are not laid out yet, so x is 0.
  const pairs = slide.map((x, i) => [x, twin[i]]).filter(([x]) => x > 0);
  check(
    "menu icon slides 26px as one object",
    distinct(slide) > 4 &&
      Math.abs(last(slide) - twin[0] - 26) < 0.1 &&
      pairs.every(([a, b]) => Math.abs(a - b) < 0.1),
    [twin[0], last(slide), distinct(slide)],
  );
  check(
    "menu items arrive in sequence",
    distinct(late) > 4 && last(late) === "1",
    distinct(late),
  );
  const [back, icon] = await record(
    page,
    [
      [DRAWER, "clipPath"],
      ["header button[aria-label='Buka menu'] line", "transform"],
    ],
    () => press(page, `${DRAWER} button[aria-label='Tutup menu']`),
  );
  check(
    "menu panel rolls up before it is removed",
    distinct(back) > 5,
    distinct(back),
  );
  check(
    "header icon opens back into two bars",
    distinct(icon) > 4 && last(icon).endsWith("-3)"),
    last(icon),
  );
  check(
    "closed drawer leaves the page",
    (await style(page, DRAWER, "display")) === "none",
  );

  const [fade, shift] = await record(
    page,
    [
      [MODAL, "opacity"],
      [MODAL, "transform"],
    ],
    () => press(page, DETAILS),
  );
  check(
    "package details fade and rise",
    distinct(fade) > 4 && distinct(shift) > 4 && last(fade) === "1",
    distinct(fade),
  );
  const [leave] = await record(page, [[MODAL, "opacity"]], () =>
    press(page, `${MODAL} header button`),
  );
  check("package details fade out", distinct(leave) > 3, distinct(leave));

  const advice = () =>
    page.evaluate(
      () => document.querySelector("#konsultasi [role=status]").textContent,
    );
  const pick = (name) =>
    page.evaluate((name) => {
      [...document.querySelectorAll("#konsultasi label")]
        .find((label) => label.textContent === name)
        .click();
    }, name);
  const [pill] = await record(
    page,
    [["#konsultasi [class*=pill]", "left", "::before"]],
    () => pick("Landing Page"),
  );
  check(
    "chosen tab slides to its neighbour",
    distinct(pill) > 4,
    distinct(pill),
  );
  await pick("Company Profile");
  await page.waitForTimeout(500);
  const before = await advice();
  await pick("Toko Online");
  await page.waitForTimeout(80);
  const store = await advice();
  check(
    "consultation updates its recommendation in place",
    before.includes("Company Profile") &&
      store.includes("Toko Online") &&
      store.includes("5.500.000") &&
      store.includes("2.200.000") &&
      store.includes("kamu siapkan sendiri"),
    [before, store, await advice()],
  );
}

async function edges(page) {
  await open(page);
  const edge = () => style(page, "header", "opacity", "::after");
  const top = await edge();
  await page.evaluate(() => scrollTo({ top: 600, behavior: "instant" }));
  await page.waitForTimeout(100);
  check(
    "header shows its lower edge only after scrolling",
    top === "0" && (await edge()) === "1",
    [top, await edge()],
  );

  const hidden = await style(page, STAMP, "visibility");
  const [fall] = await record(
    page,
    [[STAMP, "translate"]],
    () => show(page, STAMP),
    2600,
  );
  const heights = fall.map((value) => -parseFloat(value.split(" ")[1] ?? 0));
  // A peak is a frame higher than the ones around it, after the first landing.
  const peaks = heights.filter(
    (h, i) => i > 2 && h > 5 && h > heights[i - 1] && h >= heights[i + 1],
  );
  check(
    "closing stamp falls, bounces lower each time and rests",
    hidden === "hidden" &&
      Math.max(...heights) > 500 &&
      peaks.length === 3 &&
      peaks[0] > peaks[1] &&
      peaks[1] > peaks[2] &&
      last(heights) === 0,
    [hidden, Math.max(...heights), peaks, last(heights)],
  );

  await open(page, { path: "/kontak" });
  const [hop] = await record(page, [[ARROW, "translate"]], () => {}, 2000);
  check(
    "contact arrow bounces",
    distinct(hop) > 10 &&
      hop.some((value) => parseFloat(value.split(" ")[1]) < -7),
    distinct(hop),
  );
}

async function sections(page) {
  await open(page);
  check(
    "sections below the fold wait for the reveal",
    (await page.evaluate(
      () => document.querySelectorAll("[data-reveal=waiting]").length,
    )) > 20,
  );

  await open(page, { path: "/projects" });
  await settle(page, 600);
  const [line, width] = await record(
    page,
    [
      ["fieldset > div", "left", "::before"],
      ["fieldset > div", "width", "::before"],
    ],
    () => press(page, "input[name=layanan][value=mobile]"),
  );
  check(
    "project filter line slides and resizes to the chosen tab",
    distinct(line) > 4 && distinct(width) > 4,
    [distinct(line), distinct(width)],
  );
  await open(page);

  await show(page, ROW);
  await settle(page);
  await away(page);
  const [fill, info, color] = await record(
    page,
    [
      [ROW, "transform", "::before"],
      [`${ROW} h3 + p`, "opacity"],
      [ROW, "color"],
    ],
    () => page.hover(ROW),
  );
  check(
    "service row fills upward and reveals its description",
    distinct(fill) > 4 &&
      last(fill) === "none" &&
      info[0] === "0" &&
      last(info) === "1" &&
      last(color) === "rgb(255, 255, 255)",
    [last(fill), info[0], last(info), last(color)],
  );

  const order = "#harga a[data-order=company-profile]";
  const dialog = "[data-order-dialog]";
  await show(page, order);
  await settle(page);
  const [appear] = await record(page, [[dialog, "opacity"]], () =>
    press(page, order),
  );
  check(
    "ordering opens the add-on dialog with a fade",
    distinct(appear) > 4 && last(appear) === "1",
    distinct(appear),
  );
  const total = () =>
    page.evaluate(
      (selector) => document.querySelector(selector).getAttribute("data-price"),
      dialog,
    );
  const base = await total();
  await press(page, `${dialog} input[type=checkbox]`);
  await page.waitForTimeout(100);
  const quote = await page.evaluate(
    (selector) => document.querySelector(selector).innerText,
    dialog,
  );
  check(
    "Care requests a quote without adding hosting charges",
    base === "1500000" &&
      (await total()) === null &&
      quote.includes("Care Business 6 bulan") &&
      quote.includes("1.800.000") &&
      quote.includes("Menunggu penawaran") &&
      quote.includes("Domain dan hosting kamu siapkan sendiri."),
    [base, quote],
  );
  await press(page, `${dialog} header button`);

  await show(page, PROJECT);
  await settle(page);
  await away(page);
  const [grow] = await record(page, [[`#projects ${BUBBLE}`, "scale"]], () =>
    page.hover(PROJECT),
  );
  check(
    "project cursor grows into Explore Portfolios",
    distinct(grow) > 4 && grow[0] === "0" && last(grow) === "1",
    [grow[0], last(grow)],
  );

  await page.evaluate(() => {
    window.__route = [];
    const steps = [...document.querySelectorAll("#proses ol > li")];
    const draw = document.querySelector("#proses mask rect");
    (function tick() {
      window.__route.push([
        ...steps.map((n) => +getComputedStyle(n).opacity),
        parseFloat(getComputedStyle(draw).strokeDashoffset),
      ]);
      if (window.__route.length < 210) requestAnimationFrame(tick);
    })();
  });
  await show(page, "#proses ol > li:nth-child(2)");
  await page.waitForTimeout(700);
  await show(page, "#proses ol > li:nth-child(5)");
  await settle(page, 2600);
  const route = await page.evaluate(() => window.__route);
  const shown = [0, 1, 2].map((i) => route.findIndex((f) => f[i] > 0.5));
  const drawn = route.map((f) => f[6]);
  check(
    "route steps appear in order",
    shown[0] >= 0 && shown[0] < shown[1] && shown[1] < shown[2],
    shown,
  );
  check(
    "route connector draws itself",
    distinct(drawn) > 10 && last(drawn) === 0,
    distinct(drawn),
  );
  const [dash, card] = await record(
    page,
    [
      ["#proses g rect", "strokeDashoffset"],
      ["#proses ol > li:nth-child(5) > div", "translate"],
    ],
    () => page.hover("#proses ol > li:nth-child(5) h3"),
  );
  check(
    "dashes flow and the card lifts on hover",
    distinct(dash) > 10 && last(card) === "0px -6px",
    [distinct(dash), last(card)],
  );

  await page.evaluate(() =>
    document
      .querySelector("#testimoni ul")
      .scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await settle(page);
  const [left, knob] = await record(
    page,
    [
      ["#testimoni li", "x"],
      [`#testimoni ${BUBBLE}`, "scale"],
    ],
    async () => {
      await page.mouse.move(900, 420);
      await page.mouse.down();
      for (let i = 1; i <= 10; i++) await page.mouse.move(900 - i * 40, 420);
      await page.waitForTimeout(350);
      await page.mouse.up();
    },
    1800,
  );
  check(
    "testimonials follow the drag and settle on a quote",
    distinct(left) > 6 && last(left) < left[0] - 300 && knob.includes("0.88"),
    [left[0], last(left)],
  );

  await show(page, FAQ);
  await settle(page);
  const [height, turn] = await record(
    page,
    [
      [FAQ, "height"],
      [`${FAQ} summary svg`, "rotate"],
    ],
    () => press(page, `${FAQ} summary`),
  );
  check(
    "FAQ answer grows and its chevron turns 180deg",
    distinct(height) > 5 &&
      last(height) > height[0] + 40 &&
      distinct(turn) > 5 &&
      last(turn) === "180deg",
    [height[0], last(height), last(turn)],
  );
  const [shrink] = await record(page, [[FAQ, "height"]], () =>
    press(page, `${FAQ} summary`),
  );
  check(
    "FAQ answer shrinks when closed",
    distinct(shrink) > 5 && last(shrink) === height[0],
    distinct(shrink),
  );

  const article = "#faq + section li:first-child a";
  await show(page, article);
  await settle(page);
  await away(page);
  const [cover] = await record(page, [[`${article} img`, "scale"]], () =>
    page.hover(article),
  );
  check(
    "article cover zooms",
    distinct(cover) > 4 && last(cover) === "1.04",
    last(cover),
  );

  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await open(page);
  await show(page, RING);
  await settle(page, 500);
  check(
    "a jump to the end leaves nothing hidden above",
    (await page.evaluate(
      () =>
        [...document.querySelectorAll("[data-reveal=waiting]")].filter(
          (node) => node.getBoundingClientRect().top < 0,
        ).length,
    )) === 0,
  );
  const angle = () =>
    page.evaluate((selector) => {
      const { a, b } = new DOMMatrix(
        getComputedStyle(document.querySelector(selector)).transform,
      );
      return [(Math.atan2(b, a) * 180) / Math.PI, performance.now()];
    }, RING);
  const [from, start] = await angle();
  await page.waitForTimeout(1000);
  const [to, end] = await angle();
  const speed = (((to - from + 360) % 360) / (end - start)) * 1000;
  check(
    "closing stamp turns once every 18s",
    Math.abs(speed - 20) < 1,
    `${speed.toFixed(1)}deg/s`,
  );
}

async function still(page) {
  await open(page, { reduced: true });
  const state = await page.evaluate(() => ({
    running: document
      .getAnimations()
      .filter((animation) => animation.playState === "running").length,
    waiting: document.querySelectorAll("[data-reveal]").length,
  }));
  check(
    "reduced motion: nothing runs and nothing hides",
    state.running === 0 && state.waiting === 0,
    state,
  );
  const [clip] = await record(
    page,
    [[DRAWER, "clipPath"]],
    () => press(page, "header button[aria-label='Buka menu']"),
    300,
  );
  check(
    "reduced motion: drawer opens at once",
    clip.every((v) => v === "none"),
    distinct(clip),
  );
  await press(page, `${DRAWER} button[aria-label='Tutup menu']`);
  check(
    "reduced motion: drawer closes at once",
    (await style(page, DRAWER, "display")) === "none",
  );
  await show(page, FAQ);
  const [height, turn] = await record(
    page,
    [
      [FAQ, "height"],
      [`${FAQ} summary svg`, "rotate"],
    ],
    () => press(page, `${FAQ} summary`),
    300,
  );
  check(
    "reduced motion: FAQ opens and turns at once",
    distinct(height) === 2 && distinct(turn) === 2 && last(turn) === "180deg",
    [distinct(height), distinct(turn)],
  );
  await show(page, PROJECT);
  const [disc] = await record(
    page,
    [[`#projects ${BUBBLE}`, "scale"]],
    () => page.hover(PROJECT),
    300,
  );
  check(
    "reduced motion: project cursor appears at once",
    distinct(disc) === 2 && last(disc) === "1",
    distinct(disc),
  );
  await show(page, RING);
  const spin = () => style(page, RING, "animationName");
  const before = await spin();
  await media(page, false);
  await page.waitForTimeout(200);
  const during = await spin();
  await media(page, true);
  await page.waitForTimeout(200);
  check(
    "stamp follows a preference changed while the page is open",
    before === "none" && during !== "none" && (await spin()) === "none",
    [before, during],
  );
}

async function phone(page) {
  await open(page, { width: 375 });
  await show(page, "#proses ol > li:nth-child(1)");
  await settle(page, 2200);
  const layout = await page.evaluate(() => {
    const steps = [...document.querySelectorAll("#proses ol > li")];
    return {
      vertical: steps.every(
        (step, i) => !i || step.offsetTop > steps[i - 1].offsetTop,
      ),
      drops: steps.filter(
        (step) =>
          step.querySelector("line")?.getBoundingClientRect().height > 40,
      ).length,
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  check(
    "phone: six vertical steps joined by five dashed lines",
    layout.vertical && layout.drops === 5 && layout.overflow === 0,
    layout,
  );
}

async function run(name, scenario) {
  const page = await task.newPage();
  try {
    await scenario(page);
  } catch (error) {
    check(name, false, String(error).slice(0, 300));
  }
  await page.close();
}
await Promise.all([
  run("hero and menu", heroAndMenu),
  run("edges", edges),
  run("sections", sections),
  run("reduced motion", still),
  run("phone", phone),
]);
for (const { name, pass, detail } of results)
  console.log(pass ? "PASS" : "FAIL", name, JSON.stringify(detail ?? ""));
const failed = results.filter(({ pass }) => !pass).length;
console.log(`${results.length - failed} passed, ${failed} failed`);
if (failed) throw new Error(`${failed} motion checks failed`);
