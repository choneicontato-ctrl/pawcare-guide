import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'PawCare Guide',
  tagline: 'Independent Pet Training, Behavior, Nutrition & Care Reviews (EN-US)',
  url: 'https://pawcare-guide.pages.dev',
  email: 'chonei.contato@gmail.com',
  ga4Id: 'G-Y86P3FFQZV',
  adsenseId: 'ca-pub-9496112845527598',
  gscMeta: 'ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E',
  bingMeta: '088DE7E39F115B8D192E6809D85F0D91',
  pinterestMeta: 'a6828acd65335c6022b7104037225c99',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  updatedAt: new Date().toISOString().split('T')[0],
};

const PRODUCTS = [
  {
    id: '639529',
    slug: 'dog-potty-training-in-7-days-review',
    name: 'Dog Potty Training in 7 Days',
    category: 'Dog Training',
    format: 'Digital Training Guide (eBook)',
    audience: 'Puppies & Adult Dogs',
    highlight: 'Accident-Free 7-Day Method',
    promolink: 'http://www.betterdailyguide.site/ds24/potty-training-in-7-days#aff=EduardoRodrigues',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/Y5SDYKWV.png',
    summary: 'A step-by-step digital guide presenting the Accident-Free Method to housebreak dogs within seven days, created by a certified professional dog trainer.',
    pros: ['Structured 7-day housebreaking schedule', 'Focuses on positive, consistent routines', 'Instant digital access with 60-day refund policy'],
    considerations: ['Requires consistent household timing and crate/break discipline', 'Digital format only; no live 1-on-1 coaching'],
  },
  {
    id: '639524',
    slug: 'scratch-free-in-7-days-cat-guide-review',
    name: 'Scratch-Free in 7 Days: Cat Owner Guide',
    category: 'Cat Behavior',
    format: 'Digital Guide (eBook)',
    audience: 'Indoor Cat Owners',
    highlight: 'Humane 7-Day Redirect Method',
    promolink: 'http://www.betterdailyguide.site/ds24/scratch-free-in-7-days#aff=EduardoRodrigues',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/O5BSTZSM.png',
    summary: 'A science-based digital guide created by a certified feline behaviorist teaching a humane seven-day method to stop cats from scratching furniture.',
    pros: ['Humane behavioral approach without declawing', 'Addresses scratching triggers and post placement', 'Immediate digital download'],
    considerations: ['Still requires providing proper scratching posts/surfaces', 'Results depend on consistent redirection'],
  },
  {
    id: '557533',
    slug: 'dog-trainer-bible-ebook-collection-review',
    name: 'Dog Trainer Bible (eBook Collection)',
    category: 'Dog Training',
    format: 'Digital eBook Collection',
    audience: 'Everyday Dog Owners',
    highlight: 'Broad Obedience Library',
    promolink: 'https://www.digistore24.com/redir/557533/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2604697/image/product/PDBMGM81.jpg',
    summary: 'A comprehensive digital eBook collection focused on dog obedience and training fundamentals for everyday dog owners.',
    pros: ['Covers multiple obedience and behavior fundamentals in one bundle', 'Self-paced reading format', 'Suitable for general household routines'],
    considerations: ['Text-based eBook collection rather than step-by-step video', 'Broad overview rather than single-breed specialization'],
  },
  {
    id: '714780',
    slug: 'the-good-boy-guide-14-day-dog-plan-review',
    name: 'The Good Boy Guide — 14-Day Plan + AI Dog',
    category: 'Dog Training',
    format: 'eBook, Workbook & 24/7 AI Support',
    audience: 'Busy Families & Beginners',
    highlight: '10-Min/Day Plan + AI Helper',
    promolink: 'https://www.checkout-ds24.com/redir/714780/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5704878/image/product/RG2GD3RZ.png',
    summary: 'A beginner-friendly digital eBook and workbook outlining a 14-day plan of short ~10-minute positive training sessions, plus a Quick Start Puppy Routine and 24/7 AI Dog Agent support.',
    pros: ['Short ~10-minute daily sessions fit busy schedules', 'Includes Family Training Tracker and Command Cheat Sheet', '24/7 AI Dog Agent support included'],
    considerations: ['AI support complements, does not replace, real-world vet or trainer care', 'Best for basic obedience rather than severe aggression'],
  },
  {
    id: '764099',
    slug: 'bringing-your-dog-home-toolkit-review',
    name: 'Bringing Your Dog Home – Practical Toolkit',
    category: 'Dog Care & Onboarding',
    format: '18 Lessons, 12 Templates & 6 MP3s',
    audience: 'First-Time Dog Adopters',
    highlight: 'Complete Home Prep Toolkit',
    promolink: 'https://www.digistore24.com/redir/764099/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1833505/image/product/U189T3PF.png',
    summary: 'A practical digital preparation toolkit for adults welcoming their first dog, including 18 written lessons across six modules, 12 fillable templates, and six MP3 audio tracks.',
    pros: ['Combines written lessons, fillable templates, and MP3 audio', 'Covers home setup, care arrangements, and handover', 'Ideal before adoption day'],
    considerations: ['Focused on preparation and onboarding rather than advanced tricks', 'Requires printing or digital editing for templates'],
  },
  {
    id: '741619',
    slug: 'practical-guide-life-with-german-shepherd-review',
    name: 'Practical Guide to Life with a German Shepherd',
    category: 'Dog Breed Care',
    format: '81-Page Digital PDF eBook',
    audience: 'German Shepherd Owners',
    highlight: 'Breed-Specific 81-Page Guide',
    promolink: 'https://www.checkout-ds24.com/redir/741619/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5232742/image/product/M1ZZKUWH.png',
    summary: 'An 81-page digital PDF eBook for current and prospective German Shepherd owners covering breed character, everyday care, training, and exercise.',
    pros: ['Tailored specifically to German Shepherd temperament and energy', 'Concise 81-page PDF easy to reference', 'Covers exercise, care, and trust-building'],
    considerations: ['Single-breed focus only', 'PDF format without video demonstrations'],
  },
  {
    id: '667057',
    slug: 'dog-food-label-review-report',
    name: '24h Dog Food Label Analysis Report',
    category: 'Pet Nutrition',
    format: 'Electronic Digital Report',
    audience: 'Dog Owners Comparing Foods',
    highlight: 'Ingredient Risk & Label Review',
    promolink: 'https://www.digistore24.com/redir/667057/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1745/image/product/GB3Q7FO5.png',
    summary: 'An educational digital report that helps dog owners review dog food labels, understand common ingredient risk patterns and sensitivities, and compare products.',
    pros: ['Helps decode confusing pet food ingredient panels', 'Useful when comparing two commercial kibbles', 'Delivered electronically within 24 hours'],
    considerations: ['Strictly educational information, not veterinary advice', 'Dogs with allergies still need vet diagnosis'],
  },
  {
    id: '571905',
    slug: 'cat-body-language-ebook-review',
    name: 'Cat Body Language',
    category: 'Cat Behavior',
    format: 'Digital eBook',
    audience: 'Cat Parents',
    highlight: 'Decode Feline Signals',
    promolink: 'https://www.checkout-ds24.com/redir/571905/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3431178/image/product/L5TKXOCB.png',
    summary: 'A digital eBook offering straightforward insights into feline behavior and body language to help cat owners recognize everyday emotions and needs.',
    pros: ['Clear breakdown of tail, ear, and posture signals', 'Quick, accessible read for new cat owners', 'Helps reduce stress during handling and play'],
    considerations: ['General behavior guide rather than a medical manual', 'Digital eBook only'],
  },
  {
    id: '713980',
    slug: 'pet-parenting-keepsake-book-puppy-review',
    name: 'Pet Parenting Keepsake Book for New Puppies',
    category: 'Puppy Care',
    format: 'Digital Keepsake Book',
    audience: 'New Puppy Parents',
    highlight: 'Milestone & Memory Journal',
    promolink: 'https://8pw.plannerpack.co#aff=EduardoRodrigues',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5510704/image/product/FMRHSKJT.gif',
    summary: 'A digital keepsake book designed for new puppy parents to document milestones, vet visits, and early memories.',
    pros: ['Dedicated pages for puppy milestones and routines', 'Great giftable digital format for new pet families', 'Easy to print or fill digitally'],
    considerations: ['Memory/journal book, not a training manual', 'Digital download requires self-printing if physical copy desired'],
  },
  {
    id: '595221',
    slug: 'dog-sitting-success-guide-plr-review',
    name: 'Dog Sitting Success Guide (PLR)',
    category: 'Pet Care & Sitting',
    format: 'Digital eBook with PLR Rights',
    audience: 'Pet Sitters & Side Hustlers',
    highlight: 'Routines, Safety + PLR',
    promolink: 'https://www.checkout-ds24.com/redir/595221/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_3510565/image/product/T8JUNJD4.jpg',
    summary: 'A step-by-step digital handbook covering dog sitting setup, feeding and walking routines, emergency management, safety, and enrichment, with PLR rights.',
    pros: ['Covers practical pet sitting safety and emergency prep', 'Includes Private Label Rights (PLR) for content/business use', 'Very low entry cost'],
    considerations: ['Introductory handbook rather than state licensing legal advice', 'PLR content should be customized before republishing'],
  },
  {
    id: '639587',
    slug: 'first-time-chicken-keepers-checklist-review',
    name: "The First-Time Chicken Keeper's Guide",
    category: 'Backyard Animal Care',
    format: 'Digital Checklist & Guide',
    audience: 'Backyard Flock Beginners',
    highlight: 'Step-by-Step Flock Checklist',
    promolink: 'http://www.betterdailyguide.site/ds24/the-first-time-chicken-keepers-checklist#aff=EduardoRodrigues',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4776295/image/product/MH0MXK1G.png',
    summary: 'A step-by-step digital checklist and beginner guide to starting and caring for a backyard flock while avoiding common setup mistakes.',
    pros: ['Clear beginner checklist for coop, feed, and safety', 'Helps avoid costly early setup errors', 'Instant digital access'],
    considerations: ['Backyard poultry niche rather than dogs/cats', 'Local municipal poultry ordinances must be checked separately'],
  },
  {
    id: '714451',
    slug: 'pet-grooming-business-policy-manual-review',
    name: 'Business Policy Manual for Pet Grooming',
    category: 'Pet Grooming Operations',
    format: 'Digital Policy Manual',
    audience: 'Grooming Salons & Mobile Groomers',
    highlight: 'Safety & Client Policy Templates',
    promolink: 'https://www.checkout-ds24.com/redir/714451/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4785511/image/product/170EZX0I.png',
    summary: 'A digital policy and standards manual for pet grooming salons and mobile groomers covering customer service, pet safety, scheduling, and record keeping.',
    pros: ['Ready-to-adapt salon safety and scheduling policies', 'Saves hours drafting client and staff standards', 'Useful for both mobile and storefront groomers'],
    considerations: ['Operational templates, not legal counsel', 'Must be adapted to local state regulations'],
  },
  {
    id: '715830',
    slug: 'pet-grooming-business-foundation-system-review',
    name: 'Pet Grooming Business Foundation System',
    category: 'Pet Grooming Operations',
    format: 'Digital Business System',
    audience: 'New Pet Service Founders',
    highlight: 'Models, Pricing & Standards',
    promolink: 'https://www.checkout-ds24.com/redir/715830/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4785511/image/product/1789L9K2.png',
    summary: 'A business foundation system for small pet grooming, boarding, daycare, and training businesses covering positioning, revenue planning, and operational standards.',
    pros: ['Structured framework for grooming, boarding, or daycare startups', 'Covers service positioning and documentation', 'Clear operational focus'],
    considerations: ['Business planning framework, not hands-on grooming technique training', 'Requires local market execution'],
  },
  {
    id: '723852',
    slug: 'pet-grooming-business-operating-system-review',
    name: 'Pet Grooming Business Operating System',
    category: 'Pet Grooming Operations',
    format: 'Digital Operating System',
    audience: 'Growing Pet Care Teams',
    highlight: 'Full Salon Workflow System',
    promolink: 'https://www.checkout-ds24.com/redir/723852/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_4785511/image/product/IELXIWRO.jpg',
    summary: 'A management framework built for pet grooming salons, mobile groomers, and small pet care businesses covering client acquisition, appointments, team execution, and retention.',
    pros: ['End-to-end workflow for established or scaling grooming teams', 'Covers client retention and appointment systems', 'Complements policy manuals cleanly'],
    considerations: ['Higher-tier operational system best for active businesses', 'Not needed for solo hobbyists'],
  },
  {
    id: '780087',
    slug: 'multi-pet-sitter-handover-sheets-review',
    name: 'Multi-Pet Sitter Handover Sheets',
    category: 'Pet Care & Sitting',
    format: 'Printable PDFs (A4 & US Letter)',
    audience: 'Multi-Pet Households & Sitters',
    highlight: '7-Page Shift & Feeding Sheets',
    promolink: 'https://www.digistore24.com/redir/780087/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_732246/image/product/CVTBSCKT.png',
    summary: 'Printable seven-page PDF handover sheets in A4 and US Letter designed for multi-pet households and sitters to track feeding, walks, routines, and shift handoffs.',
    pros: ['Both A4 and US Letter sizes included', 'Tracks feeding, walks, meds, and shift handoffs clearly', 'Includes completed example and quick-start page'],
    considerations: ['Printable PDF forms only', 'Best paired with clear verbal walkthroughs for sitters'],
  },
];

const VS_PAIRS = [
  ['dog-potty-training-in-7-days-review', 'the-good-boy-guide-14-day-dog-plan-review'],
  ['dog-potty-training-in-7-days-review', 'dog-trainer-bible-ebook-collection-review'],
  ['the-good-boy-guide-14-day-dog-plan-review', 'bringing-your-dog-home-toolkit-review'],
  ['scratch-free-in-7-days-cat-guide-review', 'cat-body-language-ebook-review'],
  ['bringing-your-dog-home-toolkit-review', 'pet-parenting-keepsake-book-puppy-review'],
  ['dog-sitting-success-guide-plr-review', 'multi-pet-sitter-handover-sheets-review'],
  ['pet-grooming-business-policy-manual-review', 'pet-grooming-business-foundation-system-review'],
  ['pet-grooming-business-foundation-system-review', 'pet-grooming-business-operating-system-review'],
].map(([aSlug, bSlug]) => {
  const a = PRODUCTS.find((p) => p.slug === aSlug);
  const b = PRODUCTS.find((p) => p.slug === bSlug);
  return {
    slug: `compare-${a.slug.replace(/-review$/, '')}-vs-${b.slug.replace(/-review$/, '')}`,
    a,
    b,
  };
});

const outDir = path.join(process.cwd(), 'dist');
fs.mkdirSync(outDir, { recursive: true });

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const css = `:root{--color-primary:#0f766e;--color-primary-dark:#115e59;--color-secondary:#0f172a;--color-accent:#f59e0b;--color-background:#f8fafc;--color-surface:#ffffff;--color-text:#1e293b;--color-muted:#64748b;--color-border:#e2e8f0;--color-success:#15803d;--color-highlight:#ecfdf5;}
*{box-sizing:border-box}body{margin:0;font-family:'Inter',system-ui,sans-serif;background:var(--color-background);color:var(--color-text);line-height:1.65;-webkit-font-smoothing:antialiased}
.container{max-width:1160px;margin:0 auto;padding:0 20px}
.site-header{background:var(--color-secondary);border-bottom:3px solid var(--color-accent);position:sticky;top:0;z-index:40}
.header-inner{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;gap:14px;flex-wrap:wrap}
.brand{font-weight:800;font-size:1.35rem;color:#fff;text-decoration:none}.brand span{color:var(--color-accent)}
.nav{display:flex;gap:16px;flex-wrap:wrap}.nav a{color:#e2e8f0;text-decoration:none;font-weight:600;font-size:.92rem}.nav a:hover{color:var(--color-accent)}
.mag-mosaic{display:grid;grid-template-columns:1.5fr 1fr;gap:18px;margin:22px 0}
.mag-lead{background:linear-gradient(135deg,#0f172a,#0f766e);color:#fff;border-radius:12px;padding:28px;display:flex;flex-direction:column;justify-content:space-between}
.mag-lead h1{margin:8px 0 12px;font-size:clamp(1.5rem,2.8vw,2.15rem);line-height:1.18}
.mag-side{display:grid;gap:12px}
.mag-mini{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-primary);border-radius:10px;padding:14px 16px}
.badge{display:inline-block;background:var(--color-accent);color:#0f172a;font-size:.75rem;font-weight:800;padding:4px 10px;border-radius:999px;text-transform:uppercase;letter-spacing:.5px}
.card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;padding:20px;margin:18px 0;box-shadow:0 2px 8px rgba(15,23,42,.04)}
.table-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:.92rem}
th,td{padding:11px 12px;border-bottom:1px solid var(--color-border);text-align:left;vertical-align:middle}
th{background:#f1f5f9;color:var(--color-secondary);font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:18px;margin:18px 0}
.prod-card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;transition:transform .2s,box-shadow .2s}
.prod-card:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(15,23,42,.08)}
.prod-img{width:100%;height:190px;object-fit:contain;background:#f8fafc;padding:12px}
.prod-body{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}
.btn{display:inline-block;background:var(--color-primary);color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;font-size:.9rem;border:0;cursor:pointer;text-align:center}
.btn:hover{background:var(--color-primary-dark)}
.btn-accent{background:var(--color-accent);color:#0f172a}.btn-accent:hover{background:#d97706;color:#fff}
.verdict-box{background:var(--color-highlight);border:1px solid #a7f3d0;border-left:5px solid var(--color-success);border-radius:10px;padding:16px 18px;margin:16px 0}
.pros-cons{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:16px 0}
.finder-box{background:linear-gradient(135deg,#f0fdfa,#ecfeff);border:1px solid #99f6e4;border-radius:12px;padding:20px;margin:20px 0}
.finder-controls{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}
.finder-controls select{padding:10px 12px;border-radius:8px;border:1px solid #cbd5e1;font-size:.95rem;background:#fff}
.sticky-cta{display:none}
.site-footer{background:var(--color-secondary);color:#cbd5e1;margin-top:42px;padding:28px 0;font-size:.9rem}
.footer-inner{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px}
.footer-links{display:flex;gap:14px;flex-wrap:wrap}.footer-links a{color:#e2e8f0;text-decoration:none}
@media(max-width:820px){.mag-mosaic{grid-template-columns:1fr}}
@media(max-width:768px){body{padding-bottom:66px}.sticky-cta{display:flex;position:fixed;bottom:0;left:0;right:0;background:var(--color-secondary);padding:10px 16px;justify-content:space-between;align-items:center;z-index:50;border-top:2px solid var(--color-accent)}}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

const layout = (title, desc, canonicalPath, bodyHtml, extraHead = '') => `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta name="google-site-verification" content="${esc(SITE.gscMeta)}">
  <meta name="msvalidate.01" content="${esc(SITE.bingMeta)}">
  <meta name="p:domain_verify" content="${esc(SITE.pinterestMeta)}">
  <link rel="canonical" href="${esc(SITE.url)}${canonicalPath}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(SITE.url)}${canonicalPath}">
  <meta property="og:locale" content="en_US">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  ${extraHead}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
  <div id="ux-read-bar" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand">PawCare <span>Guide</span></a>
      <nav class="nav">
        <a href="/">Catalog</a>
        <a href="/#finder">Pet Finder</a>
        <a href="/#comparisons">Comparisons</a>
        <a href="/#guides">Care Guides</a>
        <a href="/about">About</a>
      </nav>
    </div>
  </header>
  <main class="container">${bodyHtml}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>${esc(SITE.name)}</strong> — ${esc(SITE.tagline)}<br><small>Commercial transparency: we may earn an affiliate commission at no extra cost to you.</small></div>
      <div class="footer-links">
        <a href="/about">About</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/affiliate-disclosure">Affiliate Disclosure</a>
        <a href="/contact">Contact</a>
      </div>
    </div>
  </footer>

<style id="ux-perf-styles">
@view-transition{navigation:auto}
html{scroll-behavior:smooth}
#ux-read-bar{position:fixed;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#16a34a,#f59e0b);transform-origin:0 50%;transform:scaleX(0);will-change:transform;z-index:9999;pointer-events:none}
.btn,.cta-btn,a.btn{transition:transform .18s cubic-bezier(0.165,0.84,0.44,1),opacity .18s cubic-bezier(0.165,0.84,0.44,1)}
.btn:active,.cta-btn:active{transform:scale(0.98) !important}
#ux-top-btn{position:fixed;right:16px;bottom:74px;width:40px;height:40px;border-radius:999px;border:2px solid #fff;background:#0f172a;color:#fff;font-size:1.05rem;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.22);opacity:0;transform:translateY(10px);pointer-events:none;z-index:990;transition:transform .2s cubic-bezier(0.165,0.84,0.44,1),opacity .2s cubic-bezier(0.165,0.84,0.44,1)}
#ux-top-btn.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}}
</style>
<button type="button" id="ux-top-btn" aria-label="Back to top" title="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">&uarr;</button>
<script>
(function(){
  var rb=document.getElementById('ux-read-bar'),tb=document.getElementById('ux-top-btn'),tk=false;
  function onScroll(){
    var sy=window.scrollY||window.pageYOffset||0;
    var mx=Math.max(1,(document.documentElement.scrollHeight||1)-window.innerHeight);
    if(rb) rb.style.transform='scaleX('+Math.min(1,Math.max(0,sy/mx)).toFixed(4)+')';
    if(tb){if(sy>460)tb.classList.add('is-visible');else tb.classList.remove('is-visible');}
    tk=false;
  }
  window.addEventListener('scroll',function(){if(!tk){tk=true;window.requestAnimationFrame(onScroll);}},{passive:true});
  var pf={};
  function pre(a){
    if(!a||!a.href||a.origin!==window.location.origin||a.pathname===window.location.pathname||pf[a.href])return;
    pf[a.href]=1;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l);
  }
  document.addEventListener('pointerenter',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},true);
  document.addEventListener('touchstart',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},{passive:true});
})();
</script>
</body>
</html>`;

const articles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];
const urls = ['/', '/about', '/privacy', '/terms', '/affiliate-disclosure', '/contact'];

const quickTableRows = PRODUCTS.slice(0, 8)
  .map(
    (p) => `<tr>
      <td><a href="/${p.slug}" style="font-weight:700;color:var(--color-primary);text-decoration:none;">${esc(p.name)}</a></td>
      <td>${esc(p.category)}</td>
      <td>${esc(p.format)}</td>
      <td>${esc(p.audience)}</td>
      <td><a class="btn" style="padding:6px 12px;font-size:.82rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Official Page →</a></td>
    </tr>`
  )
  .join('');

const finderProductsJson = JSON.stringify(
  PRODUCTS.map((p) => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    audience: p.audience,
    highlight: p.highlight,
    promolink: p.promolink,
  }))
);

const homeBody = `
  <section class="mag-mosaic">
    <div class="mag-lead">
      <div>
        <span class="badge">Editorial Pet Care Hub • 2026</span>
        <h1>Independent Pet Training, Behavior &amp; Care Guides</h1>
        <p style="color:#e2e8f0;max-width:60ch;">Compare structured dog potty training plans, cat behavior guides, pet nutrition label tools, and pet grooming business manuals without hype.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
        <a class="btn btn-accent" href="#finder">Use Pet Finder →</a>
        <a class="btn" style="background:rgba(255,255,255,.15);" href="#catalog">Browse All ${PRODUCTS.length} Reviews</a>
      </div>
    </div>
    <div class="mag-side">
      <div class="mag-mini"><strong>🐶 Dog Training &amp; Potty Plans</strong><br><small>Structured 7-day and 14-day humane routines for busy US households.</small></div>
      <div class="mag-mini"><strong>🐱 Cat Behavior &amp; Scratching</strong><br><small>Science-based indoor cat enrichment and body language guides.</small></div>
      <div class="mag-mini"><strong>📋 Nutrition, Sitting &amp; Grooming</strong><br><small>Label analysis reports, multi-pet sitter sheets, and salon manuals.</small></div>
    </div>
  </section>

  <section class="card">
    <h2 style="margin-top:0;">Quick Comparison Matrix (Top Featured Guides)</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Program / Guide</th><th>Category</th><th>Format</th><th>Best For</th><th>Action</th></tr></thead>
        <tbody>${quickTableRows}</tbody>
      </table>
    </div>
  </section>

  <section class="finder-box" id="finder">
    <h2 style="margin-top:0;color:var(--color-secondary);">🔍 Interactive Pet Care &amp; Training Finder</h2>
    <p style="margin:0 0 8px;">Select your pet category to filter matching digital guides and toolkits:</p>
    <div class="finder-controls">
      <select id="finderCat" onchange="runPetFinder()">
        <option value="all">All Categories (${PRODUCTS.length})</option>
        <option value="Dog Training">Dog Training</option>
        <option value="Cat Behavior">Cat Behavior</option>
        <option value="Dog Care & Onboarding">Dog Care & Onboarding</option>
        <option value="Pet Nutrition">Pet Nutrition</option>
        <option value="Pet Care & Sitting">Pet Care & Sitting</option>
        <option value="Pet Grooming Operations">Pet Grooming Operations</option>
        <option value="Dog Breed Care">Dog Breed Care</option>
        <option value="Puppy Care">Puppy Care</option>
        <option value="Backyard Animal Care">Backyard Animal Care</option>
      </select>
    </div>
    <div id="finderOut" class="grid"></div>
  </section>
  <script>
    var _P=${finderProductsJson};
    function runPetFinder(){
      var c=document.getElementById('finderCat').value;
      var list=_P.filter(function(x){return c==='all'||x.category===c;});
      document.getElementById('finderOut').innerHTML=list.slice(0,6).map(function(x){
        return '<div class="card" style="margin:0;"><strong>'+x.name+'</strong><br><small style="color:#64748b;">'+x.category+' • '+x.audience+'</small><p style="margin:8px 0;font-size:.88rem;">'+x.highlight+'</p><a class="btn" style="padding:7px 12px;font-size:.82rem;" href="/'+x.slug+'">Read Review →</a></div>';
      }).join('');
    }
    runPetFinder();
  </script>

  <section id="catalog">
    <h2>All ${PRODUCTS.length} Pet Care &amp; Training Reviews</h2>
    <div class="grid">
      ${PRODUCTS.map(
        (p) => `<article class="prod-card">
          <img class="prod-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
          <div class="prod-body">
            <small style="color:var(--color-primary);font-weight:700;">${esc(p.category)}</small>
            <h3 style="margin:0;font-size:1.05rem;">${esc(p.name)}</h3>
            <p style="margin:0;font-size:.88rem;color:var(--color-muted);">${esc(p.summary)}</p>
            <div style="display:flex;gap:8px;margin-top:auto;padding-top:10px;">
              <a class="btn" style="flex:1;padding:9px 10px;font-size:.84rem;" href="/${p.slug}">Review</a>
              <a class="btn btn-accent" style="flex:1;padding:9px 10px;font-size:.84rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Official →</a>
            </div>
          </div>
        </article>`
      ).join('')}
    </div>
  </section>

  <section class="card" id="comparisons">
    <h2 style="margin-top:0;">Side-by-Side Comparisons</h2>
    <ul>
      ${VS_PAIRS.map((v) => `<li><a href="/${v.slug}">${esc(v.a.name)} vs. ${esc(v.b.name)}</a></li>`).join('')}
    </ul>
  </section>

  <section class="card" id="guides">
    <h2 style="margin-top:0;">Latest Pet Care &amp; Training Articles</h2>
    <ul>
      ${articles.map((a) => `<li><a href="/${a.slug}">${esc(a.title)}</a> <small style="color:var(--color-muted);">(${esc(a.publishedAt)})</small></li>`).join('')}
    </ul>
  </section>
`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${SITE.name} — Pet Training, Cat Behavior & Care Reviews`, SITE.tagline, '/', homeBody));

for (const p of PRODUCTS) {
  urls.push(`/${p.slug}`);
  const schemaProduct = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.summary,
    image: p.image,
    category: p.category,
    url: `${SITE.url}/${p.slug}`,
  };
  const schemaBc = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: p.name, item: `${SITE.url}/${p.slug}` },
    ],
  };
  const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Who is ${p.name} best suited for?`,
        acceptedAnswer: { '@type': 'Answer', text: `${p.name} is designed for ${p.audience} looking for a structured ${p.format}.` },
      },
      {
        '@type': 'Question',
        name: `Does ${p.name} replace veterinary advice?`,
        acceptedAnswer: { '@type': 'Answer', text: 'No. Educational training and care guides never replace diagnosis or treatment from a licensed veterinarian.' },
      },
    ],
  };
  const body = `
    <p style="margin-top:16px;"><a href="/">← Back to ${esc(SITE.name)}</a></p>
    <article class="card">
      <small style="color:var(--color-primary);font-weight:700;">${esc(p.category)} • ${esc(p.format)}</small>
      <h1 style="margin:6px 0 12px;">${esc(p.name)} — Independent Review</h1>
      <img src="${esc(p.image)}" alt="${esc(p.name)}" style="max-width:320px;width:100%;height:auto;border-radius:10px;background:#f8fafc;padding:10px;">
      <div class="verdict-box">
        <strong>Quick Verdict:</strong> ${esc(p.summary)} Best suited for <strong>${esc(p.audience)}</strong>.
      </div>
      <div class="pros-cons">
        <div class="card" style="margin:0;"><h3>Strengths</h3><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="card" style="margin:0;"><h3>Things to Keep in Mind</h3><ul>${p.considerations.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <h2>Technical Overview</h2>
      <table>
        <tbody>
          <tr><th>Product ID</th><td>${esc(p.id)}</td></tr>
          <tr><th>Category</th><td>${esc(p.category)}</td></tr>
          <tr><th>Format</th><td>${esc(p.format)}</td></tr>
          <tr><th>Target Audience</th><td>${esc(p.audience)}</td></tr>
          <tr><th>Key Focus</th><td>${esc(p.highlight)}</td></tr>
        </tbody>
      </table>
      <p style="margin-top:18px;"><a class="btn btn-accent" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Visit Official ${esc(p.name)} Page →</a></p>
    </article>
    <div class="sticky-cta">
      <strong style="color:#fff;font-size:.88rem;">${esc(p.name)}</strong>
      <a class="btn btn-accent" style="padding:8px 14px;font-size:.84rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Official Site →</a>
    </div>
  `;
  const headScripts = `<script type="application/ld+json">${JSON.stringify(schemaProduct)}</script><script type="application/ld+json">${JSON.stringify(schemaBc)}</script><script type="application/ld+json">${JSON.stringify(schemaFaq)}</script>`;
  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} Review | ${SITE.name}`, p.summary, `/${p.slug}`, body, headScripts));
}

for (const v of VS_PAIRS) {
  urls.push(`/${v.slug}`);
  const body = `
    <p style="margin-top:16px;"><a href="/">← Back to ${esc(SITE.name)}</a></p>
    <article class="card">
      <h1>${esc(v.a.name)} vs. ${esc(v.b.name)}</h1>
      <p>Side-by-side comparison to help pet owners and pet care professionals choose the right format and focus.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Feature</th><th>${esc(v.a.name)}</th><th>${esc(v.b.name)}</th></tr></thead>
          <tbody>
            <tr><th>Category</th><td>${esc(v.a.category)}</td><td>${esc(v.b.category)}</td></tr>
            <tr><th>Format</th><td>${esc(v.a.format)}</td><td>${esc(v.b.format)}</td></tr>
            <tr><th>Best For</th><td>${esc(v.a.audience)}</td><td>${esc(v.b.audience)}</td></tr>
            <tr><th>Main Focus</th><td>${esc(v.a.highlight)}</td><td>${esc(v.b.highlight)}</td></tr>
            <tr><th>Official Link</th><td><a class="btn" href="${esc(v.a.promolink)}" rel="nofollow sponsored noopener" target="_blank">View ${esc(v.a.name)} →</a></td><td><a class="btn btn-accent" href="${esc(v.b.promolink)}" rel="nofollow sponsored noopener" target="_blank">View ${esc(v.b.name)} →</a></td></tr>
          </tbody>
        </table>
      </div>
    </article>
  `;
  fs.writeFileSync(path.join(outDir, `${v.slug}.html`), layout(`${v.a.name} vs ${v.b.name} | ${SITE.name}`, `Compare ${v.a.name} and ${v.b.name}.`, `/${v.slug}`, body));
}

for (const a of articles) {
  urls.push(`/${a.slug}`);
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${SITE.name}`, a.description, `/${a.slug}`, `<p style="margin-top:16px;"><a href="/">← Back to ${esc(SITE.name)}</a></p><article class="card"><h1>${esc(a.title)}</h1><p><small>Published ${esc(a.publishedAt)}</small></p>${a.html}</article>`));
}

const staticPages = [
  { slug: 'about', title: `About ${SITE.name}`, body: `<h1>About ${esc(SITE.name)}</h1><p>${esc(SITE.name)} publishes structured, independent overviews of digital pet training, behavior, nutrition label, and grooming business resources.</p>` },
  { slug: 'privacy', title: `Privacy Policy | ${SITE.name}`, body: `<h1>Privacy Policy</h1><p>We use Google Analytics 4 (${esc(SITE.ga4Id)}) to measure aggregate traffic. We do not sell personal data.</p>` },
  { slug: 'terms', title: `Terms of Use | ${SITE.name}`, body: `<h1>Terms of Use</h1><p>All content is informational only and does not replace veterinary diagnosis or treatment. Check pricing and refund terms directly on vendor checkout pages.</p>` },
  { slug: 'affiliate-disclosure', title: `Affiliate Disclosure | ${SITE.name}`, body: `<h1>Affiliate Disclosure</h1><p>${esc(SITE.name)} participates in affiliate programs including Digistore24. Clicking outbound links may earn us a commission at no additional cost to you.</p>` },
  { slug: 'contact', title: `Contact | ${SITE.name}`, body: `<h1>Contact</h1><p>Questions or corrections: <strong>${esc(SITE.email)}</strong></p>` },
];
for (const sp of staticPages) {
  fs.writeFileSync(path.join(outDir, `${sp.slug}.html`), layout(sp.title, sp.title, `/${sp.slug}`, `<article class="card">${sp.body}</article>`));
}

fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url)}${u}</loc><lastmod>${SITE.updatedAt}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00F5FF"/><stop offset="100%" stop-color="#FF10F0"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#09090B"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="url(#g)" stroke-width="4"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="url(#g)">PC</text></svg>\n');
fs.writeFileSync(path.join(outDir, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${SITE.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${esc(SITE.url)}/</link><description>${esc(SITE.tagline)}</description><language>en-us</language></channel></rss>\n`);

console.log(`PawCare Guide v2 (Magazine) generated (${urls.length} URLs, ${VS_PAIRS.length} A vs B pages)!`);
