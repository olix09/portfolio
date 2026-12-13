import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const readSrc = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

function listPortfolioFiles() {
  const dir = path.join(ROOT, "src/components/portfolio");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"))
    .map((f) => `src/components/portfolio/${f}`);
}

// ---------------------------------------------------------------------------
// 1. Happy Path: Core UX, Toast Wiring, Performance & Architecture Invariants
// ---------------------------------------------------------------------------
test("Happy Path: layout.tsx renders Sonner Toaster matching Contact toast calls", () => {
  const layout = readSrc("src/app/layout.tsx");
  assert.match(
    layout,
    /@\/components\/ui\/sonner/,
    "layout.tsx must import Toaster from @/components/ui/sonner so sonner toast() calls actually render"
  );
  assert.match(layout, /<Toaster\b/, "layout.tsx must render <Toaster />");
});

test("Happy Path: Hero does not block LCP with initial opacity-0 JS gate and configures Image sizes", () => {
  const hero = readSrc("src/components/portfolio/Hero.tsx");
  assert.doesNotMatch(
    hero,
    /initial=\{\{\s*opacity:\s*0/,
    "Hero must render immediately visible without framer-motion opacity:0 LCP delay"
  );
  assert.match(
    hero,
    /<Image[\s\S]*sizes=/,
    "Hero <Image fill /> must declare a responsive sizes prop for optimal LCP image sizing"
  );
});

test("Happy Path: Navbar uses IntersectionObserver instead of scroll-time getBoundingClientRect", () => {
  const navbar = readSrc("src/components/portfolio/Navbar.tsx");
  assert.match(
    navbar,
    /IntersectionObserver/,
    "Navbar should track active sections with IntersectionObserver to avoid layout thrashing"
  );
  assert.doesNotMatch(
    navbar,
    /getBoundingClientRect/,
    "Navbar must not call getBoundingClientRect() inside scroll listeners"
  );
});

// ---------------------------------------------------------------------------
// 2. Edge Cases & Boundary Conditions: No Gradients, No Badges, No Broken Links
// ---------------------------------------------------------------------------
test("Edge Cases: zero gradient classes or CSS gradient colors in portfolio & globals.css", () => {
  const files = [...listPortfolioFiles(), "src/app/globals.css", "src/app/page.tsx"];
  for (const file of files) {
    const content = readSrc(file);
    assert.doesNotMatch(
      content,
      /bg-gradient-|linear-gradient|radial-gradient|conic-gradient/,
      `${file} must not contain gradient classes or CSS gradients`
    );
  }
});

test("Edge Cases: zero pill badge clutter in portfolio components", () => {
  const files = listPortfolioFiles();
  for (const file of files) {
    const content = readSrc(file);
    assert.doesNotMatch(
      content,
      /rounded-full\s+bg-white\/\[0\.0[0-9]\]/,
      `${file} must not render pill badges`
    );
    assert.doesNotMatch(
      content,
      /Badge/,
      `${file} must not import or render Badge components`
    );
  }
});

test("Edge Cases: no placeholder href='#' paired with target='_blank'", () => {
  const files = listPortfolioFiles();
  for (const file of files) {
    const content = readSrc(file);
    assert.doesNotMatch(
      content,
      /href=["']#["'][\s\S]{0,120}target=["']_blank["']/,
      `${file} must not open placeholder href='#' in a new tab`
    );
  }
});

// ---------------------------------------------------------------------------
// 3. Defensive Error Handling & Accessibility / Reduced Motion
// ---------------------------------------------------------------------------
test("Defensive Error Handling: globals.css respects prefers-reduced-motion and no height:auto animation", () => {
  const css = readSrc("src/app/globals.css");
  assert.match(
    css,
    /prefers-reduced-motion:\s*reduce/,
    "globals.css must disable/minimize animations and smooth scroll for prefers-reduced-motion: reduce"
  );

  const projects = readSrc("src/components/portfolio/Projects.tsx");
  assert.doesNotMatch(
    projects,
    /height:\s*["']auto["']/,
    "Projects.tsx must not animate layout property height: 'auto'"
  );
});

test("Defensive Error Handling: icon-only links and interactive controls have accessible labels", () => {
  const projects = readSrc("src/components/portfolio/Projects.tsx");
  assert.match(
    projects,
    /aria-label=/,
    "Projects.tsx icon-only links/buttons must include aria-label"
  );
});

// ---------------------------------------------------------------------------
// 4 & 5. Contact Validation, Security, Rate Limiting & Concurrency Tests
// ---------------------------------------------------------------------------
test("Contact Validation & Security: happy path, boundaries, CRLF sanitization, honeypot, rate limit, concurrency", async () => {
  const contactLibPath = path.join(ROOT, "src/lib/contact.ts");
  assert.equal(
    fs.existsSync(contactLibPath),
    true,
    "src/lib/contact.ts must exist with pure validation/sanitization/rate-limit helpers"
  );

  const mod = await import(`${contactLibPath}?t=${Date.now()}`);
  const { validateContactPayload, ContactRateLimiter } = mod;

  // 1. Happy path + whitespace trimming + optional subject
  const valid = validateContactPayload({
    name: "  Oli Alemayehu  ",
    email: " oli@example.com ",
    message: "  Let's build something fast and clean.  ",
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data.name, "Oli Alemayehu");
  assert.equal(valid.data.email, "oli@example.com");
  assert.equal(valid.data.subject, "");
  assert.equal(valid.data.message, "Let's build something fast and clean.");

  // 2. Edge cases & boundary limits
  const exactMax = validateContactPayload({
    name: "A".repeat(120),
    email: "a@b.co",
    subject: "S".repeat(200),
    message: "M".repeat(5000),
  });
  assert.equal(exactMax.ok, true);

  const tooLong = validateContactPayload({
    name: "A".repeat(121),
    email: "a@b.com",
    message: "hello",
  });
  assert.equal(tooLong.ok, false);

  const messageTooLong = validateContactPayload({
    name: "Oli",
    email: "a@b.com",
    message: "M".repeat(5001),
  });
  assert.equal(messageTooLong.ok, false);

  const emptyAfterTrim = validateContactPayload({
    name: "   ",
    email: "a@b.com",
    message: "hello",
  });
  assert.equal(emptyAfterTrim.ok, false);

  // 3. Defensive error handling: malformed / wrong types
  assert.equal(validateContactPayload(null).ok, false);
  assert.equal(validateContactPayload({ name: 123, email: "a@b.com", message: "hi" }).ok, false);
  assert.equal(validateContactPayload({ name: "Oli", email: "not-an-email", message: "hi" }).ok, false);

  // 4. Security: CRLF header injection stripped & honeypot detected
  const crlf = validateContactPayload({
    name: "Oli\r\nBcc: evil@attacker.com",
    email: "oli@example.com",
    subject: "Hi\r\nCc: bad@attacker.com",
    message: "Hello there",
  });
  assert.equal(crlf.ok, true);
  assert.equal(/[\r\n]/.test(crlf.data.name), false);
  assert.equal(/[\r\n]/.test(crlf.data.subject), false);

  const bot = validateContactPayload({
    name: "Bot",
    email: "bot@example.com",
    message: "Buy crypto",
    website: "https://spam.example",
  });
  assert.equal(bot.ok, false);
  assert.equal(bot.spam, true);

  // 5. Rate limiting & concurrency isolation across IPs
  const limiter = new ContactRateLimiter({ maxRequests: 3, windowMs: 60_000 });
  const resultsIp1 = await Promise.all([
    limiter.consume("10.0.0.1"),
    limiter.consume("10.0.0.1"),
    limiter.consume("10.0.0.1"),
    limiter.consume("10.0.0.1"),
  ]);
  assert.deepEqual(
    resultsIp1.map((r) => r.allowed),
    [true, true, true, false]
  );
  const resultIp2 = await limiter.consume("10.0.0.2");
  assert.equal(resultIp2.allowed, true);
});

test("Portfolio Data: real CV, email, projects (Epitexe ERP, Epitexe SaaS, Omnisale, Omnicart), and assets exist", async () => {
  const dataPath = path.join(ROOT, "src/data/portfolio.ts");
  const raw = readSrc("src/data/portfolio.ts");

  assert.doesNotMatch(raw, /hello@example\.com/, "Placeholder email must be replaced");
  assert.doesNotMatch(raw, /"Project Title"/, "Placeholder project titles must be replaced");

  const mod = await import(`${dataPath}?t=${Date.now()}`);
  const { siteConfig, projects } = mod;

  assert.equal(siteConfig.email, "hahulu2024@gmail.com");
  assert.equal(siteConfig.resumeUrl, "/Oli_Alemayehu_CV.pdf");
  assert.equal(
    fs.existsSync(path.join(ROOT, "public", siteConfig.resumeUrl.replace(/^\//, ""))),
    true,
    "CV PDF must exist inside public/"
  );

  const titles = projects.map((p) => p.title);
  assert.deepEqual(titles, ["Epitexe ERP", "Epitexe SaaS", "Omnisale", "Omnicart"]);

  const erp = projects[0];
  assert.equal(erp.github, null, "Epitexe ERP is private and must not expose a repo URL");
  assert.ok(erp.image && fs.existsSync(path.join(ROOT, "public", erp.image.replace(/^\//, ""))));
  assert.ok(Array.isArray(erp.gallery) && erp.gallery.length >= 2);
  for (const shot of erp.gallery) {
    assert.equal(
      fs.existsSync(path.join(ROOT, "public", shot.src.replace(/^\//, ""))),
      true,
      `Screenshot ${shot.src} must exist in public/`
    );
  }

  assert.equal(projects[1].github, "https://github.com/olix09/epitexe-saas");
  assert.equal(projects[2].github, "https://github.com/olix09/omnisale");
  assert.ok(projects[3].github && projects[3].github.startsWith("https://github.com/olix09"));
});

test("Database & Env Security: Prisma uses hosted postgresql and .gitignore blocks all .env secret files", () => {
  const schema = readSrc("prisma/schema.prisma");
  assert.match(schema, /provider\s*=\s*"postgresql"/, "Prisma schema must target postgresql");

  const gitignore = readSrc(".gitignore");
  assert.match(gitignore, /^\.env\*$/m, ".gitignore must ignore .env* secret files");
  assert.match(gitignore, /^!\.env\.example$/m, ".gitignore must keep .env.example tracked");

  const dbTs = readSrc("src/lib/db.ts");
  assert.doesNotMatch(
    dbTs,
    /log:\s*\[\s*['"]query['"]\s*\]/,
    "Prisma client must not unconditionally log SQL queries in production"
  );
});

test("Mobile & Casual Polish: borderless hero portrait, compact mobile padding, no crosshair clutter", () => {
  const hero = readSrc("src/components/portfolio/Hero.tsx");
  assert.doesNotMatch(hero, /HeroCrosshair/, "Hero must not render coordinate crosshair clutter");
  assert.doesNotMatch(hero, /01 \/ PROFILE/, "Hero portrait must not render stiff profile stamp");
  assert.doesNotMatch(hero, /border-t border-l/, "Hero portrait must not have corner registration borders");
  assert.doesNotMatch(hero, /\bmin-h-\[100dvh\]/, "Hero must not force full 100dvh height on mobile");

  for (const file of [
    "src/components/portfolio/Services.tsx",
    "src/components/portfolio/About.tsx",
    "src/components/portfolio/Skills.tsx",
    "src/components/portfolio/Projects.tsx",
    "src/components/portfolio/Contact.tsx",
  ]) {
    const content = readSrc(file);
    assert.doesNotMatch(
      content,
      /(?:^|[\s"'])py-24\b/,
      `${file} must use compact mobile vertical padding instead of unprefixed py-24`
    );
  }

  const projects = readSrc("src/components/portfolio/Projects.tsx");
  assert.match(
    projects,
    /snap-x/,
    "Projects.tsx must use horizontal snap scrolling on mobile to prevent long vertical scroll"
  );

  const navbar = readSrc("src/components/portfolio/Navbar.tsx");
  assert.doesNotMatch(
    navbar,
    /Jump to section|paletteOpen/,
    "Navbar.tsx must not render the quick-jump command palette"
  );
});
