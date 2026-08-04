/* Waypost static-site builder helpers.
   Used by the generator scripts to emit each page with an identical
   <head>, header, and footer. This folder is a BUILD TOOL — do not
   upload _build/ to the server. */

const SITE = "https://waypostsd.org";
const CRISIS = "(605) 665-1448";
const CRISIS_TEL = "+16056651448";
const OFFICE = "(605) 665-4811";
const FB = "https://www.facebook.com/waypost/";
const IG = "https://www.instagram.com/waypostsd/?hl=en";
const DONATE_URL = "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-15831";
const DROPOFF_URL = "https://script.google.com/macros/s/AKfycbzPuA37aD4au9IOI3NJ17qrp0ktmW7QFTZfqptbWs4E0rcLBuc4GmnTE3leGfy543X7/exec";
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbxB_GWQ5-tcrdpwVf1sLnL9kOMaWpycQLoC_s815XEAQ3YvzENAjVruRJIVrw19bp8c/exec";

/* route id -> filename (verbatim from the approved ROUTES map) */
const ROUTES = {
  home: "index.html", about: "about.html", contact: "contact.html", "board-member": "board-member.html",
  "get-help": "get-help.html", safety: "safety.html", legal: "legal.html", family: "family.html",
  "family-parenting-resources": "family-parenting-resources.html",
  "advocacy-counseling": "advocacy-counseling.html",
  "protection-order-safety-planning": "protection-order-safety-planning.html",
  "get-involved": "get-involved.html", "guardian-angel": "guardian-angel.html", donate: "donate.html",
  volunteer: "volunteer.html", wishlist: "wishlist.html", "business-impact": "business-impact.html",
  education: "education.html", "what-is-abuse": "what-is-abuse.html", "parenting-class": "parenting-class.html",
  "request-presentation": "request-presentation.html", "request-materials": "request-materials.html",
  resources: "resources.html", newsletter: "newsletter.html",
  awareness: "awareness-months.html", "january-awareness": "january-awareness.html",
  "human-trafficking": "human-trafficking.html", "stalking-awareness": "stalking-awareness.html",
  "february-awareness": "february-awareness.html", "april-awareness": "april-awareness.html",
  saam: "saam.html", "sexual-assault": "sexual-assault.html",
  "child-abuse-awareness": "child-abuse-awareness.html", "may-awareness": "may-awareness.html",
  "october-awareness": "october-awareness.html",
  "domestic-violence-awareness": "domestic-violence-awareness.html",
  "servicios-es": "servicios-es.html", "ayuda-es": "ayuda-es.html",
  "your-safety-online": "your-safety-online.html"
};
const href = (id) => ROUTES[id] || "index.html";

/* image intrinsic sizes, for width/height (prevents layout shift) */
const IMG = {
  "photos/building_sunny": [1100, 825], "photos/building_exterior": [1100, 733],
  "photos/courtyard": [1100, 828], "photos/color_run": [900, 1200],
  "photos/saam_window_art": [900, 1200], "photos/october_purple_trees": [960, 1200],
  "photos/benedictine_sisters_trafficking": [1200, 800],
  "photos/teen-dating-violence-staff": [1200, 936], "photos/child-abuse-streamers": [900, 1200],
  "photos/supervised-visitation-staff": [900, 1200], "photos/ribbon_cutting": [320, 240],
  "photos/renovation": [903, 1200], "photos/painting": [240, 320],
  "photos/restore_church_donation": [512, 683], "photos/board_member_event": [1200, 895],
  "photos/czech_days_2026": [1200, 900], "photos/all_staff": [1200, 800]
};
const teamNames = ["cassie", "kim", "anna", "morgan", "alissa", "rae", "michelle", "beryl"];
teamNames.forEach((n) => { IMG["team/" + n] = [400, 400]; });

function icon(name, cls) {
  return `<i class="icon${cls ? " " + cls : ""}" data-lucide="${name}" aria-hidden="true"></i>`;
}

/* <picture> with WebP first, JPEG fallback, explicit dimensions */
function pic(key, alt, opts) {
  const o = opts || {};
  const [w, h] = IMG[key] || [1200, 800];
  return `<picture>
<source srcset="assets/img/${key}.webp" type="image/webp">
<img src="assets/img/${key}.jpg" alt="${alt}" width="${w}" height="${h}" ${o.eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ""}${o.style ? ` style="${o.style}"` : ""}>
</picture>`;
}

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["get-involved", "Get Involved", [["board-member", "Become a Board Member"], ["donate", "Donate"], ["guardian-angel", "Guardian Angel"], ["volunteer", "Volunteer"], ["wishlist", "Wish List"]]],
  ["get-help", "Get Help", [["advocacy-counseling", "Advocacy &amp; Counseling"], ["safety", "Immediate Safety"], ["legal", "Legal Protection"], ["protection-order-safety-planning", "Protection Order &amp; Safety Planning"], ["resources", "Resources"]]],
  ["education", "Education", [["awareness", "Awareness Months"], ["parenting-class", "Common Sense Parenting"], ["newsletter", "Newsletter"], ["request-presentation", "Request a Presentation"], ["what-is-abuse", "What is Abuse?"], ["business-impact", "Workplace Training"]]],
  ["family", "Family Connections"],
  ["espanol", "Español", [["ayuda-es", "Ayuda de violencia doméstica"], ["servicios-es", "Servicios"]]],
  ["contact", "Contact"]
];

function header(route) {
  const items = NAV.map(([id, label, children]) => {
    if (!children) {
      const cur = route === id ? ' aria-current="page"' : "";
      return `<div class="nav-item"><a class="nav-link" href="${href(id)}"${cur}>${label}</a></div>`;
    }
    const active = children.some(([cid]) => cid === route);
    return `<details class="nav-item${active ? " nav-item--active" : ""}">
<summary class="nav-link">${label} ${icon("chevron-down")}</summary>
<div class="nav-panel">
${children.map(([cid, clabel]) => `<a href="${href(cid)}"${route === cid ? ' aria-current="page"' : ""}>${clabel}</a>`).join("\n")}
</div>
</details>`;
  }).join("\n");

  return `<header class="site-header">
<p class="crisis-bar">24/7 Help Line · <a href="tel:${CRISIS_TEL}">${CRISIS}</a> · Free &amp; confidential</p>
<div class="header-inner">
<a class="brand" href="${href("home")}" aria-label="Waypost — home"><img src="assets/img/logos/waypost-green.png" alt="Waypost" width="460" height="120"></a>
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${icon("menu")} Menu</button>
<nav class="nav" id="site-nav" aria-label="Main">
${items}
</nav>
<div class="header-actions">
<a class="btn btn--outline btn--sm" href="${href("donate")}">Donate</a>
<a class="btn btn--primary btn--sm" href="${href("get-help")}">Get Help Now</a>
<button class="quick-exit" type="button" data-quick-exit title="Quickly leave this site">${icon("x")} Quick exit</button>
</div>
</div>
</header>`;
}

function footer() {
  const cols = [
    ["Get Help", [["safety", "Immediate Safety"], ["legal", "Legal Protection"], ["advocacy-counseling", "Advocacy &amp; Counseling"], ["protection-order-safety-planning", "Protection Order &amp; Safety Planning"]]],
    ["Explore", [["about", "About Waypost"], ["get-involved", "Get Involved"], ["donate", "Donate"], ["family", "Family Connections"]]]
  ];
  return `<footer class="site-footer">
<div class="footer-signup">
<div class="footer-signup__inner">
<div>
<div class="footer-signup__title">Get our newsletter</div>
<div class="footer-signup__sub">Occasional updates on events, resources, and ways to help.</div>
</div>
<div class="ctct-inline-form" data-form-id="d265691d-ac0e-47c4-802a-d10aea869955" style="min-width:280px"></div>
<script>var _ctct_m = "a8b8af525729f4cf0508d58e962240ec";</script>
<script id="signupScript" src="//static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js" async defer></script>
</div>
</div>
<div class="footer-cols">
<div>
<img src="assets/img/logos/waypost-cream.png" alt="Waypost" width="460" height="120">
<p class="footer-about">Empowering people on their path to safe and healthy relationships. Formerly River City Domestic Violence Center.</p>
<div class="footer-social">
<a href="${IG}" target="_blank" rel="noopener">Instagram</a>
<a href="${FB}" target="_blank" rel="noopener">Facebook</a>
</div>
</div>
${cols.map(([title, links]) => `<div class="footer-col">
<div class="footer-col__title">${title}</div>
<ul>
${links.map(([id, l]) => `<li><a href="${href(id)}">${l}</a></li>`).join("\n")}
</ul>
</div>`).join("\n")}
<div class="footer-col">
<div class="footer-col__title">Contact</div>
<ul>
<li><a href="tel:${CRISIS_TEL}">24/7: ${CRISIS}</a></li>
<li><a href="tel:+16056654811">Office: ${OFFICE}</a></li>
<li>Yankton, SD</li>
<li>Mon–Fri, 9am–4:30pm</li>
</ul>
</div>
</div>
<div class="footer-bottom">
<span>© <span data-year>2026</span> by Waypost. A nonprofit organization.</span>
<span class="footer-links">
<a href="${href("your-safety-online")}">Privacy</a>
<a href="${href("your-safety-online")}">Your safety online</a>
</span>
</div>
</footer>`;
}

const ORG_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Waypost",
  alternateName: "River City Domestic Violence Center",
  url: SITE + "/",
  logo: SITE + "/assets/img/logos/waypost-green.png",
  image: SITE + "/assets/img/logos/share-card.jpg",
  description: "Waypost provides free, confidential support for people affected by domestic violence and sexual assault in Yankton, South Dakota and the surrounding six-county region.",
  email: "info@waypost.org",
  telephone: "+1-605-665-4811",
  address: { "@type": "PostalAddress", addressLocality: "Yankton", addressRegion: "SD", addressCountry: "US" },
  areaServed: ["Yankton County, SD", "Bon Homme County, SD", "Clay County, SD", "Turner County, SD", "Charles Mix County, SD", "Douglas County, SD"],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "16:30" }],
  sameAs: [FB, IG],
  contactPoint: [{
    "@type": "ContactPoint", contactType: "emergency", name: "24/7 Help Line",
    telephone: "+1-605-665-1448", availableLanguage: ["English", "Spanish"],
    hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }
  }]
}, null, 0);

function page(o) {
  const file = o.file;
  const url = SITE + "/" + (file === "index.html" ? "" : file);
  return `<!DOCTYPE html>
<html lang="${o.lang || "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${o.title}</title>
<meta name="description" content="${o.desc}">
<link rel="canonical" href="${url}">
${o.noindex ? '<meta name="robots" content="noindex, follow">\n' : ""}<meta name="theme-color" content="#fff8ea">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Waypost">
<meta property="og:title" content="${o.title}">
<meta property="og:description" content="${o.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/logos/share-card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/logos/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/img/logos/favicon-180.png">
<link rel="preload" href="assets/fonts/MuseoSansRounded-900.otf" as="font" type="font/otf" crossorigin>
<link rel="preload" href="assets/fonts/MuseoSans-500.otf" as="font" type="font/otf" crossorigin>
<link rel="stylesheet" href="assets/css/waypost.css">
<script src="assets/js/analytics.js" defer></script>
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" defer></script>
<script src="assets/js/waypost.js" defer></script>
${o.jsonld ? `<script type="application/ld+json">${o.jsonld}</script>\n` : ""}</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(o.route)}
<main id="main">
${o.body}
</main>
${footer()}
</body>
</html>
`;
}

/* ---- small content builders shared by several pages ---- */

function hero(o) {
  return `<section class="band--cream">
<div class="wrap wrap--sm center" style="padding-top:68px;padding-bottom:68px">
${o.badge ? `<p><span class="badge${o.badgeTone ? " badge--" + o.badgeTone : ""}">${o.badge}</span></p>` : ""}
<h1 class="display-lg" style="margin:16px 0 12px">${o.title}</h1>
<p class="lead">${o.intro}</p>
</div>
</section>`;
}

function ctaBrand(o) {
  return `<section class="wrap sect">
<div class="card card--brand card--pad-xl grid grid--cta">
<div>
<h2 class="display-xs on-brand-strong" style="margin:0 0 10px">${o.title}</h2>
<p class="lead--sm on-brand" style="max-width:540px">${o.body}</p>
</div>
<div class="row row--tight">
<a class="btn btn--secondary btn--lg" href="tel:${CRISIS_TEL}">${icon("phone")} ${CRISIS}</a>
${o.second || ""}
</div>
</div>
${o.note ? `<p class="muted center" style="margin-top:18px">${o.note}</p>` : ""}
</section>`;
}

/* generic hub page (Education / Awareness months) */
function hubPage(o) {
  const cols = Math.min(o.cards.length, 3);
  return `${o.badge !== false ? `<section class="band--cream">
<div class="wrap wrap--sm center" style="padding-top:68px;padding-bottom:68px">
<p><span class="badge">${o.badge}</span></p>
<h1 class="display-lg" style="margin:16px 0 12px">${o.title}</h1>
<p class="lead--sm lead">${o.intro}</p>
</div>
</section>` : ""}
${o.photo ? `<section class="wrap wrap--900 sect--flush-t" style="padding-top:0">
<div class="figure figure--overlap figure--cap-380">${pic(o.photo, o.photoAlt || o.title, { eager: true })}</div>
</section>` : ""}
<section class="wrap sect">
<div class="grid grid--${cols}">
${o.cards.map(([ic, title, body, route]) => `<a class="card-link" href="${href(route)}">
<div class="card">
<span class="chip chip-mb">${icon(ic)}</span>
<h2 class="h-card h-card--sm">${title}</h2>
<p class="body--sm" style="flex:1">${body}</p>
<span class="card-more">Learn more ${icon("arrow-right")}</span>
</div>
</a>`).join("\n")}
</div>
</section>`;
}

/* generic topic page */
function topicPage(o) {
  const secs = o.sections.map((s) => `<div class="card card--outlined">
<h2 class="h-card" style="font-size:20px;margin-bottom:10px">${s.heading}</h2>
${s.body ? `<p class="body"${s.list || s.wheel ? ' style="margin-bottom:12px"' : ""}>${s.body}</p>` : ""}
${s.wheel ? wheel() : ""}
${s.list ? `<div class="checklist">
${s.list.map((i) => `<p class="checklist__item">${icon("check")} <span>${i}</span></p>`).join("\n")}
</div>` : ""}
</div>`).join("\n");

  let cta = "";
  if (o.cta) {
    cta = o.cta.route
      ? `<section class="wrap wrap--xs center" style="padding-bottom:80px"><a class="btn btn--primary btn--lg" href="${href(o.cta.route)}">${o.cta.label} ${icon("arrow-right")}</a></section>`
      : `<section class="wrap wrap--xs center" style="padding-bottom:80px"><a class="btn btn--primary btn--lg" href="${o.cta.href}" target="_blank" rel="noopener">${o.cta.label} ${icon("arrow-up-right")}</a></section>`;
  }

  return `<section class="band--cream">
<div class="wrap wrap--sm center" style="padding-top:68px;padding-bottom:68px">
<p><span class="badge">${o.badge}</span></p>
<h1 class="display-lg" style="font-size:42px;margin:16px 0 12px">${o.title}</h1>
<p class="lead lead--sm">${o.intro}</p>
</div>
</section>
${o.photo ? `<section class="wrap wrap--xs">
<div class="figure figure--overlap figure--cap-340">${pic(o.photo, o.photoAlt || o.title, { eager: true })}</div>
</section>` : ""}
<section class="wrap wrap--xs sect">
<div class="stack stack--lg">
${secs}
</div>
</section>
${cta}`;
}

/* Power & Control wheel, laid out with the same geometry as the approved prototype */
/* expose helpers to the generator scope */
try {
  Object.assign(globalThis, {
    SITE, CRISIS, CRISIS_TEL, OFFICE, FB, IG, DONATE_URL, DROPOFF_URL, FORM_ENDPOINT,
    ROUTES, href, IMG, teamNames, icon, pic, NAV, header, footer, ORG_JSONLD,
    page, hero, ctaBrand, hubPage, topicPage, wheel
  });
} catch (e) {}

function wheel() {
  const segs = [
    ["Coercion &amp; Threats", "hand", "Making or carrying out threats to hurt a partner, leave them, report them, or hurt oneself. Forcing a partner to do illegal things."],
    ["Intimidation", "alert-triangle", "Instilling fear through looks, actions, or gestures. Smashing things, destroying property, displaying weapons."],
    ["Emotional Abuse", "heart-crack", "Putting a partner down, making them feel bad about themselves, calling them names, playing mind games, humiliating them."],
    ["Isolation", "eye-off", "Controlling who a partner sees, what they do, and where they go. Limiting outside involvement, using jealousy to justify control."],
    ["Minimizing, Denying, Blaming", "message-circle-x", "Making light of the abuse, denying it happened, or shifting responsibility for it onto the partner."],
    ["Using Children", "baby", "Using visitation to harass a partner, threatening to take the children away, or using children to relay messages."],
    ["Economic Abuse", "wallet", "Controlling access to money, preventing a partner from getting or keeping a job, making them ask for money."],
    ["Using Privilege", "scale", "Treating a partner like a servant, making all the decisions, and defining roles based on gender or status."]
  ];
  const n = segs.length, center = 240, labelR = 145;
  const labels = segs.map(([label, ic], i) => {
    const a = ((i + 0.5) * 360) / n - 90;
    const x = center + labelR * Math.cos((a * Math.PI) / 180);
    const y = center + labelR * Math.sin((a * Math.PI) / 180);
    return `<div class="wheel__seg" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${icon(ic)}<span>${label}</span></div>`;
  }).join("\n");

  const arc = (text, centerAngle, span) => {
    const chars = text.split("");
    const step = chars.length > 1 ? span / (chars.length - 1) : 0;
    const start = centerAngle - span / 2;
    return `<div class="wheel__arc" aria-hidden="true">${chars.map((ch, i) =>
      `<span style="transform:rotate(${(start + i * step).toFixed(2)}deg) translate(219px,0) rotate(90deg)">${ch}</span>`).join("")}</div>`;
  };

  return `<div class="wheel">
<div class="wheel__disc" role="img" aria-label="The Power and Control Wheel: physical and sexual violence surround eight tactics — coercion and threats, intimidation, emotional abuse, isolation, minimizing and blaming, using children, economic abuse, and using privilege. Each tactic is described in the list below.">
<div class="wheel__ring"><div class="wheel__pie"></div></div>
${arc("PHYSICAL", 180, 70)}
${arc("VIOLENCE", 270, 70)}
${arc("SEXUAL", 0, 55)}
${labels}
<div class="wheel__hub"><span>Power<br>&amp; Control</span></div>
</div>
<p class="wheel__credit">Waypost <span aria-hidden="true">·</span> <a href="tel:${CRISIS_TEL}">${CRISIS}</a></p>
<div class="wheel__key">
${segs.map(([label, ic, desc]) => `<div><span class="chip chip--sm">${icon(ic)}</span><div><strong>${label}</strong><p>${desc}</p></div></div>`).join("\n")}
</div>
</div>
<p class="center" style="font-size:13px;margin-top:8px"><a href="https://www.thehotline.org/identify-abuse/power-and-control/" target="_blank" rel="noopener">View the official Power and Control Wheel diagram at The Hotline →</a></p>`;
}
