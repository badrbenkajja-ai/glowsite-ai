import { SalonInput } from "./types";

const TONE_MAP = {
  luxury: "elevated, aspirational, and refined — evoke exclusivity, prestige, and indulgence",
  modern: "clean, confident, and forward-thinking — use crisp language with a contemporary edge",
  boho: "warm, earthy, and soulful — feel personal, free-spirited, and community-rooted",
  classic: "timeless, elegant, and trustworthy — convey tradition, expertise, and reliability",
};

export function buildPrompt(input: SalonInput): string {
  const { name, city, services, style } = input;
  const tone = TONE_MAP[style];
  const serviceList = services.join(", ");

  return `You are a premium copywriter specializing in luxury salon and beauty brand websites.

Write compelling website copy for a salon with the following details:
- Salon Name: ${name}
- City: ${city}
- Services offered: ${serviceList}
- Brand style/tone: ${tone}

Generate ALL sections and return ONLY a valid JSON object with this exact structure (no markdown, no extra text):

{
  "hero": {
    "headline": "A powerful 5-8 word headline that captures the salon's essence",
    "subheadline": "A compelling 15-20 word subheadline expanding on the headline",
    "tagline": "A memorable 3-6 word brand tagline"
  },
  "about": "3-4 sentence paragraph about the salon's story, mission, and values. Make it personal and authentic. Mention ${city} naturally.",
  "services": [
    ${services.map(s => `{"name": "${s}", "description": "A compelling 1-2 sentence description of this service that sells the experience, not just the task"}`).join(",\n    ")}
  ],
  "testimonials": [
    {"quote": "A glowing 2-3 sentence testimonial that mentions a specific service or result", "author": "First name + last initial, e.g. Sarah M."},
    {"quote": "Another authentic testimonial focusing on the salon atmosphere or staff", "author": "First name + last initial"},
    {"quote": "A third testimonial highlighting transformation or a specific service outcome", "author": "First name + last initial"}
  ],
  "faq": [
    {"question": "A common question about booking or appointments", "answer": "A helpful, friendly answer in 1-2 sentences"},
    {"question": "A question about the services or specialties offered", "answer": "A reassuring answer that highlights expertise"},
    {"question": "A question about pricing or consultations", "answer": "A warm answer that addresses value"},
    {"question": "A question about what to expect on a first visit", "answer": "A welcoming answer that reduces anxiety for new clients"}
  ],
  "cta": {
    "headline": "A 5-8 word call-to-action headline urging booking",
    "buttonText": "2-4 word button text, e.g. Book Your Visit"
  },
  "seo": {
    "title": "SEO page title under 60 characters. Include salon name and top service and ${city}",
    "description": "SEO meta description 140-155 characters. Include ${city}, top services, and a call to action"
  }
}

Rules:
- Match the ${style} brand tone throughout every section
- Make testimonials sound genuine and specific, not generic
- The about section must feel personal and story-driven
- Service descriptions sell the EXPERIENCE, not just the task
- Return ONLY the JSON object, nothing else`;
}
