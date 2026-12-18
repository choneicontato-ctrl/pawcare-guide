import fs from 'fs';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('GEMINI_API_KEY not set; skipping article generation.');
  process.exit(0);
}

const file = 'articles.json';
const articles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const topics = [
  '7-Day Puppy Housebreaking Routine: Feeding Windows, Crate Timing, and Patience',
  'How to Stop Cat Furniture Scratching Without Declawing: Practical Home Setup',
  'First-Time Dog Adoption Checklist: Home Prep, Routines, and First-Week Expectations',
  'How to Read a US Dog Food Label: Ingredient Order, Protein Sources, and Red Flags',
  'Understanding Cat Body Language: Tail, Ear, and Posture Signals Explained',
  '10-Minute Daily Dog Obedience Sessions: Building Focus in Busy Households',
  'German Shepherd Puppy & Adult Care Basics: Exercise, Mental Work, and Structure',
  'Multi-Pet Sitter Handover Sheets: What Every Caregiver Needs in Writing',
  'Starting a Backyard Flock Safely: Coop Basics and First-Time Keeper Checklist',
  'Standardizing Policies and Safety Checklists for Small Pet Grooming Salons'
];

const SUBTOPICS = [
  'Puppy Crate Training and Overnight Potty Schedules',
  'Leash Pulling and Calm Neighborhood Walk Habits',
  'Indoor Cat Enrichment, Scratching Posts, and Territory Setup',
  'Reading Dry vs Wet Dog Food Ingredient Panels',
  'Preparing a Multi-Pet Household for Vacation Pet Sitters',
  'High-Energy Working Breed Daily Mental Stimulation',
  'Senior Dog Mobility, Traction Mats, and Comfort Routines',
  'Pet Grooming Salon Hygiene, Check-In Forms, and Client Policies',
  'Positive Reinforcement Timing and Treat Portion Control',
  'Welcoming a Rescue Dog: Decompression Rules for the First 14 Days'
];

const ANGLES = [
  'Beginner Checklist',
  'Common Mistakes to Avoid',
  'Daily Routine Breakdown',
  'Safety & Humane Care Standards',
  'How to Compare Two Approaches'
];

const matrixTopics = SUBTOPICS.flatMap((sub) => ANGLES.map((ang) => `${sub}: ${ang}`));
const scheduledTopic = [...topics, ...matrixTopics].find((t) => !articles.some((a) => a.topic === t));
const isEvergreenMode = !scheduledTopic;
const recentTitles = articles.map((a) => a.title).filter(Boolean).slice(0, 40);
const nextTopic = scheduledTopic || `Evergreen Pet Care & Training Buyer Guide (${new Date().toISOString().split('T')[0]})`;

const prompt = isEvergreenMode
  ? `Choose 1 fresh, specific, non-duplicate educational US English topic (550-700 words) about dog training, puppy housebreaking, cat behavior, pet nutrition label reading, pet sitting checklists, or pet grooming business operations.
Avoid overlapping these recent titles:
${recentTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}
Rules:
- Informational only; NO invented prices, NO fake discounts, NO veterinary/medical claims, NO exaggerated promises.
- Remind pet owners to consult a licensed veterinarian for medical or dietary conditions.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`
  : `Write a neutral, practical educational pet care & training guide in US English (550-700 words) on: "${nextTopic}".
Rules:
- Informational only; NO invented prices, NO fake discounts, NO veterinary/medical claims, NO exaggerated promises.
- Remind pet owners to consult a licensed veterinarian for medical or dietary conditions.
- Return ONLY valid JSON with keys: "title", "slug", "description", "html" (using only <h2>, <p>, <ul>, <li> tags).`;

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

async function fetchGeminiWithRetry(url, options, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Gemini API attempt ${attempt + 1}/${maxRetries + 1}...`);
      const res = await fetch(url, options);
      if (res.ok) return res;

      const errorBody = await res.text();
      if (!RETRYABLE_STATUSES.has(res.status)) {
        console.error(`Gemini API non-retryable error (${res.status}):`, errorBody);
        process.exit(0);
      }
      console.error(`Gemini API transient error (${res.status}) on attempt ${attempt + 1}/${maxRetries + 1}:`, errorBody);
    } catch (err) {
      console.error(`Gemini API network/fetch error on attempt ${attempt + 1}/${maxRetries + 1}:`, err?.message || err);
    }

    if (attempt < maxRetries) {
      const delayMs = 5000 * (2 ** attempt);
      console.log(`Waiting ${delayMs / 1000}s before retry ${attempt + 2}/${maxRetries + 1}...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  console.error(`Gemini API failed after ${maxRetries + 1} attempts. Exiting gracefully without breaking deploy.`);
  process.exit(0);
}

const res = await fetchGeminiWithRetry(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  }
);

const raw = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!raw) {
  console.error('Empty Gemini response text.');
  process.exit(0);
}

const parsed = JSON.parse(raw);
const slug = String(parsed.slug || nextTopic).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!articles.some((a) => a.slug === slug)) {
  articles.unshift({
    topic: nextTopic,
    slug,
    title: parsed.title || nextTopic,
    description: parsed.description || nextTopic,
    html: parsed.html || '',
    publishedAt: new Date().toISOString().split('T')[0]
  });
  fs.writeFileSync(file, JSON.stringify(articles, null, 2));
  console.log('Generated new cloud article:', slug);
}
