import { SalonInput, GeneratedOutput, ServiceItem, Testimonial, FAQItem, BusinessType } from "./types";

type Style = "luxury" | "modern" | "boho" | "classic";
type BT = BusinessType;

// ─── Utilities ────────────────────────────────────────────

function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h) ^ s.charCodeAt(i);
    h = h >>> 0;
  }
  return h;
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[Math.abs(seed + offset * 137) % arr.length];
}

function pickN<T>(arr: T[], n: number, seed: number, offset = 0): T[] {
  const result: T[] = [];
  const seen = new Set<number>();
  let i = 0;
  while (result.length < n && i < arr.length * 3) {
    const idx = Math.abs(seed + (offset + i) * 137) % arr.length;
    if (!seen.has(idx)) { seen.add(idx); result.push(arr[idx]); }
    i++;
  }
  return result;
}

function fill(template: string, v: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? `{${k}}`);
}

// ─── Business type metadata ───────────────────────────────

const BIZ_META: Record<BT, { term: string; clientTerm: string; expTerm: string }> = {
  "salon":         { term: "salon",      clientTerm: "client", expTerm: "appointment" },
  "spa":           { term: "spa",        clientTerm: "guest",  expTerm: "session"     },
  "barbershop":    { term: "barbershop", clientTerm: "client", expTerm: "appointment" },
  "beauty-clinic": { term: "clinic",     clientTerm: "client", expTerm: "treatment"   },
  "nail-studio":   { term: "studio",     clientTerm: "client", expTerm: "appointment" },
};

// ─── KEYWORDS ─────────────────────────────────────────────

const KEYWORDS: Record<string, string[]> = {
  // Salon
  balayage:         ["balayage", "balyage", "hand painted", "sun-kissed", "babylights"],
  color:            ["color", "colour", "coloring", "colouring", "dye", "tint", "toning"],
  highlights:       ["highlight", "foil", "partial highlight", "full highlight"],
  haircut:          ["haircut", "cut", "trim", "hair cut"],
  blowout:          ["blowout", "blow dry", "blowdry", "blow out", "style", "styling"],
  extensions:       ["extension", "extensions", "hair extension", "weft", "tape-in"],
  keratin:          ["keratin", "brazilian", "smoothing", "straightening"],
  makeup:           ["makeup", "make-up", "bridal makeup", "airbrush"],
  // Shared
  facial:           ["facial", "skin treatment", "deep cleanse", "hydrating facial", "skin care"],
  waxing:           ["wax", "waxing", "brow wax", "eyebrow wax"],
  massage:          ["massage", "deep tissue", "swedish", "hot stone", "relaxation massage", "therapeutic massage"],
  brows:            ["brow", "eyebrow", "lamination", "brow tint", "henna brow", "brow shape"],
  lashes:           ["lash", "lashes", "eyelash", "lash lift", "lash extension", "lash tint"],
  manicure:         ["manicure", "mani", "hand treatment"],
  pedicure:         ["pedicure", "pedi", "foot treatment", "foot care"],
  // Spa
  body:             ["body wrap", "body treatment", "body scrub", "scrub", "exfoliation", "detox wrap", "body polish"],
  hydrotherapy:     ["hydrotherapy", "hydro therapy", "soak", "bath", "float", "flotation", "water therapy"],
  sauna:            ["sauna", "steam", "infrared", "steam room", "infrared sauna"],
  aromatherapy:     ["aromatherapy", "essential oil", "aroma therapy"],
  reflexology:      ["reflexology", "foot massage", "foot therapy", "pressure point"],
  // Barbershop
  fade:             ["fade", "skin fade", "taper", "high fade", "mid fade", "low fade", "bald fade", "taper fade"],
  beard:            ["beard", "beard trim", "beard shape", "beard design", "facial hair", "goatee", "mustache"],
  shave:            ["shave", "straight razor", "hot towel", "traditional shave", "razor shave", "wet shave"],
  lineup:           ["lineup", "edge up", "edge-up", "shape-up", "shapeup", "clean-up", "line up"],
  // Beauty Clinic
  hydrafacial:      ["hydrafacial", "hydra facial", "hydradermabrasion", "hydrafacial md"],
  peel:             ["chemical peel", "peel", "aha peel", "bha peel", "enzyme peel", "glycolic peel", "lactic peel"],
  microneedling:    ["microneedling", "micro needling", "collagen induction", "dermapen", "skin needling"],
  dermaplaning:     ["dermaplaning", "dermaplane", "derma planing"],
  led:              ["led", "light therapy", "phototherapy", "led facial", "led light", "red light"],
  microdermabrasion:["microdermabrasion", "crystal peel", "diamond tip", "micro dermabrasion"],
  // Nail Studio
  gel:              ["gel", "shellac", "uv gel", "gel polish", "hard gel", "gel nails"],
  acrylic:          ["acrylic", "acrylics", "acrylic nails", "acrylic set", "acrylic full set"],
  dip:              ["dip powder", "sns", "dipping powder", "powder nails", "dip nails"],
  nailart:          ["nail art", "nail design", "hand painted nails", "stamping", "freehand nail art"],
  chrome:           ["chrome", "mirror nail", "metallic nail", "chrome powder", "chrome finish"],
  french:           ["french", "french tip", "french manicure", "french nails"],
};

function matchKey(service: string): string {
  const lower = service.toLowerCase();
  for (const [key, words] of Object.entries(KEYWORDS)) {
    if (words.some((w) => lower.includes(w))) return key;
  }
  return "default";
}

// ─── HEADLINES ────────────────────────────────────────────

const HEADLINES: Record<BT, Record<Style, string[]>> = {
  salon: {
    luxury: [
      "{name} — Where Every Detail Is an Art Form",
      "Indulge in {city}'s Most Elevated Salon Experience",
      "The Gold Standard of Beauty in {city}",
      "Uncompromising Luxury. Unmatched Results.",
      "Refined Beauty for the Most Discerning Client",
    ],
    modern: [
      "Your Best Hair. Delivered — {name}",
      "Precision. Innovation. {city}'s Premier Salon.",
      "Step In Different. Walk Out Unforgettable.",
      "Modern Techniques. Transformative Results.",
      "{name} — {city}'s Most Forward-Thinking Salon",
    ],
    boho: [
      "Beauty That Moves With You — {name}",
      "Where Free Spirits Come to Flourish",
      "Naturally Gorgeous. Authentically You.",
      "{city}'s Most Spirited Salon Experience",
      "Color as Unique as Your Story",
    ],
    classic: [
      "{name} — The Salon {city} Has Always Trusted",
      "Timeless Beauty. Generations of Excellence.",
      "Classic Craft. Flawless Finish. Every Time.",
      "Where Tradition and Expertise Meet",
      "Quality That Speaks for Itself — {name}",
    ],
  },
  spa: {
    luxury: [
      "Surrender to Serenity — {name}",
      "{city}'s Most Extraordinary Wellness Sanctuary",
      "Where Luxury and Healing Converge",
      "A World Apart From the Everyday — {name}",
      "The Most Exclusive Spa Experience in {city}",
    ],
    modern: [
      "Science-Backed Wellness at {name}",
      "Proven Treatments. Real Results. {city}.",
      "Your Wellness, Optimized — {name}",
      "Evidence-Based Relaxation and Renewal",
      "{name} — {city}'s Premier Results-Driven Spa",
    ],
    boho: [
      "Reconnect With What Your Body Already Knows",
      "Ancient Rituals. Modern Sanctuary. {name}.",
      "Healing From the Inside Out — {name}",
      "{city}'s Most Soulful Wellness Experience",
      "Where Earthly Wisdom Meets Deep Rest",
    ],
    classic: [
      "{name} — A Wellness Tradition {city} Trusts",
      "Timeless Healing. Enduring Calm.",
      "The Art of Rest, Mastered at {name}",
      "Consistent Excellence in Every Treatment",
      "Trusted Wellness. Proven Results. {city}.",
    ],
  },
  barbershop: {
    luxury: [
      "The Gentleman's Sanctuary — {name}",
      "Precision Grooming for the Discerning Man in {city}",
      "Where Every Cut Is a Statement — {name}",
      "Excellence in Craft. Elegance in Every Detail.",
      "{city}'s Finest Gentleman's Grooming Destination",
    ],
    modern: [
      "Sharp Cuts. Clean Fades. Zero Compromise.",
      "{name} — {city}'s Most Skilled Barbershop",
      "Your Best Fade Starts Here",
      "Precision Cuts for the Modern Man",
      "Built for Results. Designed for Men.",
    ],
    boho: [
      "Your Style, Your Rules — {name}",
      "Where Self-Expression Gets a Sharper Edge",
      "Grooming That Keeps Up With Your Spirit",
      "Bold Cuts for Those Who Color Outside the Lines",
      "Find Your Look. Own It — {name}",
    ],
    classic: [
      "{name} — {city}'s Most Trusted Barbershop",
      "Traditional Craft. Timeless Results.",
      "Where Men Have Always Come to Look Their Best",
      "The Craft of Barbering, Done Right — {name}",
      "Honest Work. Consistent Excellence.",
    ],
  },
  "beauty-clinic": {
    luxury: [
      "{name} — Where Science Elevates Beauty",
      "Advanced Skincare for the Discerning Client in {city}",
      "Precision Treatments. Radiant Transformations.",
      "The Gold Standard of Aesthetic Care in {city}",
      "Your Skin's Most Extraordinary Journey Starts Here",
    ],
    modern: [
      "Skin Transformation Backed by Science — {name}",
      "Clinically Proven. Visibly Different.",
      "{name} — {city}'s Results-Driven Beauty Clinic",
      "Evidence-Based Skincare That Actually Works",
      "Your Skin, Optimized — {name}",
    ],
    boho: [
      "Glow From Within. Radiate Without — {name}",
      "Clean Beauty, Clinical Results in {city}",
      "Where Wellness and Skin Science Meet",
      "Honor Your Skin's Natural Brilliance — {name}",
      "Natural Ingredients. Professional Outcomes.",
    ],
    classic: [
      "{name} — Trusted Skincare Excellence in {city}",
      "Decades of Expertise. Lasting Results.",
      "Professional Care, Personal Attention — {name}",
      "Consistent Excellence in Skin Health",
      "The Clinic {city} Has Always Relied On",
    ],
  },
  "nail-studio": {
    luxury: [
      "Where Nails Become Wearable Art — {name}",
      "{city}'s Most Exquisite Nail Experience",
      "Elevated Nail Artistry for the Most Refined Client",
      "{name} — Luxury at Your Fingertips",
      "The Art of the Perfect Nail, Mastered",
    ],
    modern: [
      "Precision Nails. Bold Expression — {name}",
      "{city}'s Go-To Studio for Flawless Nails",
      "Your Best Nails Start Here",
      "Clean Lines. Statement Nails. {name}.",
      "Designed to Be Noticed — {name}",
    ],
    boho: [
      "Creative Expression at Your Fingertips — {name}",
      "Wild Nails for the Free-Spirited",
      "Your Nails, Your Canvas — {name}",
      "Art That Goes Wherever You Go",
      "Colorful. Creative. Completely You.",
    ],
    classic: [
      "Flawless Nails, Every Single Time — {name}",
      "The Nail Studio {city} Has Always Trusted",
      "Classic Manicures, Expertly Done",
      "Precision, Polish, and Lasting Quality",
      "Timeless Nails at {name} in {city}",
    ],
  },
};

// ─── SUBHEADLINES ─────────────────────────────────────────

const SUBHEADLINES: Record<BT, Record<Style, string[]>> = {
  salon: {
    luxury: [
      "Step into a world of curated beauty in the heart of {city}. From bespoke {service1} to transformative {service2}, every appointment is a signature experience crafted around you.",
      "At {name}, we believe beauty is personal. Our master stylists craft each look with precision, intention, and an unwavering commitment to excellence that never compromises.",
      "Discover why {city}'s most discerning clients trust {name} for their most important beauty moments — from everyday refinement to milestone occasions.",
    ],
    modern: [
      "Cutting-edge techniques meet clean, confident results at {name}. Specializing in {service1} and {service2} for the modern {city} client who knows exactly what they want.",
      "We don't follow trends — we set them. {name} combines the latest techniques with expert precision to give you the look you've always wanted, delivered with zero guesswork.",
      "At {name}, bold results start with a great conversation. Our stylists listen first, then deliver exactly what you envisioned — and better.",
    ],
    boho: [
      "At {name}, we celebrate individuality. Whether you're here for {service1} or a full transformation, your unique energy guides every creative decision we make.",
      "Beauty doesn't have to be rigid. We bring a free-spirited, collaborative approach to every client — rooted in craft, inspired by nature, driven by authenticity.",
      "Nestled in {city}, {name} is the salon where your authentic self feels most at home. Organic techniques, vibrant color, real connection — no pretense.",
    ],
    classic: [
      "Serving {city} with the same dedication and care we always have. At {name}, your trust is our most valued appointment, and consistency is our highest compliment.",
      "{name} has long been the cornerstone of beauty in {city}. Our experienced stylists bring deep knowledge to every chair — and remember what works for you.",
      "Great hair never goes out of style. At {name}, we perfect the classics and make sure you leave looking and feeling your absolute best, every single visit.",
    ],
  },
  spa: {
    luxury: [
      "Step into {name} and leave the world behind. Our {city} sanctuary offers bespoke {service1} and {service2} experiences that restore the body, calm the mind, and renew the spirit.",
      "At {name}, every detail of your wellness journey is considered with care. From arrival to departure, our spa team ensures an experience as restorative as it is exceptional.",
      "We believe true luxury is felt from the inside out. {name} crafts each session as a private ritual — unhurried, deeply personal, and unlike anything else in {city}.",
    ],
    modern: [
      "At {name}, science guides every service. Our {city} spa delivers evidence-based {service1} and {service2} — real treatments with measurable outcomes and zero fluff.",
      "We've stripped wellness down to what actually works. {name} offers {city}'s most results-focused spa experience: expert therapists, clinical techniques, honest outcomes.",
      "Modern wellness doesn't mean complicated. {name} makes it simple — the right treatments, the right technique, the right result. Every single session.",
    ],
    boho: [
      "At {name}, healing is a deeply personal journey. Our {city} sanctuary blends ancient wisdom with organic therapies — from grounding {service1} to restorative {service2} — crafted for your unique energy.",
      "We believe the body knows what it needs. {name} creates space for that wisdom — a holistic refuge in {city} where every guest leaves feeling genuinely restored.",
      "Nestled in {city}, {name} is your sanctuary away from the noise. Earth-inspired rituals, intention-filled space, therapists who listen with their hands and their hearts.",
    ],
    classic: [
      "For years, {name} has been {city}'s most trusted destination for genuine rest and renewal. Our experienced therapists deliver {service1} and {service2} with a consistency that keeps guests returning.",
      "At {name}, wellness is a practice — not a trend. Our spa has guided guests through rest, recovery, and renewal with the same expertise and warmth we've always offered.",
      "We believe in the lasting value of proper rest. {name} has offered {city} a reliable sanctuary where skilled therapists and time-honored techniques restore what daily life takes away.",
    ],
  },
  barbershop: {
    luxury: [
      "At {name}, a haircut is never just a haircut. Every appointment is a refined grooming ritual — from the consultation through the final finish — executed at the highest level {city} has to offer.",
      "We've created {city}'s most distinguished barbershop. {name} brings together master craftsmen and premium products for {service1} and {service2} experiences worthy of the modern gentleman.",
      "{name} is where standards meet. A space crafted for men who appreciate precision, ceremony, and results that speak for themselves — {city}'s finest grooming destination.",
    ],
    modern: [
      "No fluff. No wasted time. Just clean fades and sharp results. {name} is {city}'s most skills-forward barbershop — where every appointment starts with a clear conversation and ends with exactly what you asked for.",
      "We built {name} for men who know what they want. Specializing in {service1} and {service2}, our team delivers precision grooming with honest communication and zero guesswork.",
      "At {name}, a great cut should be repeatable. We document your preferences, use consistent technique, and deliver results you can count on — because consistency is the highest form of skill.",
    ],
    boho: [
      "At {name}, your look is your statement. Whether you're after a clean {service1} or an expressive {service2}, our {city} barbers listen to your vibe and bring it to life without compromise.",
      "We believe grooming is self-expression. {name} is {city}'s most creatively spirited barbershop — a laid-back space where the work is serious but the atmosphere never is.",
      "{name} was built for men who color outside the lines. Great cuts, experimental styles, relaxed energy — a barbershop in {city} that gets you, whatever your look may be.",
    ],
    classic: [
      "A proper barbershop for men who appreciate the real thing. {name} has served {city} with traditional craft and genuine hospitality — the kind of barbershop that never needed to reinvent itself.",
      "We do things the right way because it's the only way worth doing. {name} delivers {service1} and {service2} with a consistency and care that {city} has come to rely on.",
      "{name} is the kind of barbershop that shaped generations of men in {city}. Classic techniques, personal service, and an unshakeable commitment to the craft that defines us.",
    ],
  },
  "beauty-clinic": {
    luxury: [
      "At {name}, advanced aesthetics and personal care converge. Our {city} clinic offers elite {service1} and {service2} — clinically precise treatments delivered in a refined, deeply attentive environment.",
      "We believe your skin deserves the very best science has to offer. {name} pairs cutting-edge protocols with an uncompromising focus on your individual skin story — and extraordinary results.",
      "Your skin is unique. Your treatment plan should be too. {name} designs every treatment around your specific needs, using premium techniques and protocols to deliver outcomes worth celebrating.",
    ],
    modern: [
      "At {name}, every decision is evidence-based. We combine the latest clinical protocols with honest consultations to build {service1} and {service2} treatment plans that deliver measurable skin improvement.",
      "We don't sell treatments — we solve skin concerns. {name} in {city} analyzes your skin carefully and prescribes only what's needed to move the needle. Clear skin, clear process.",
      "{name} exists because skincare should be scientific. Our {city} team uses clinical-grade technology and proven protocols to deliver {service1} and {service2} results you can actually photograph.",
    ],
    boho: [
      "At {name}, radiant skin begins with honoring your body's natural intelligence. Our {city} clinic combines clean, high-performance treatments with a holistic approach that heals from within.",
      "We believe beautiful skin is healthy skin. {name} offers {city} a nature-forward aesthetic clinic — where clean formulations and thoughtful treatment plans create lasting, natural glow.",
      "{name} blends botanical expertise with clinical precision. We help clients achieve {service1} and {service2} results using treatments that work with your skin's natural rhythms — not against them.",
    ],
    classic: [
      "For years, {name} has been one of {city}'s most trusted aesthetic clinics — built on consistency, professional expertise, and the kind of personal care that turns first-time clients into long-term patients.",
      "Trust matters in skincare. {name} has earned it in {city} through steady results, honest recommendations, and a team whose depth of experience shows in every treatment outcome.",
      "At {name}, we've guided {city} clients through {service1} and {service2} journeys with the steady hand that only experience provides. Our results speak for themselves — and so do our returning clients.",
    ],
  },
  "nail-studio": {
    luxury: [
      "At {name}, nails are never an afterthought. Every set, every design, every finish is conceived and executed as wearable art — curated for clients who see their fingertips as a canvas.",
      "{name} brings a couture sensibility to nail care in {city}. From bespoke {service1} to intricate {service2}, each appointment is a private creative experience elevated to its finest expression.",
      "We believe nails are a signature. At {name}, our master nail artists craft each set with the patience, precision, and artistry that only true luxury demands — and our clients expect.",
    ],
    modern: [
      "Precision application, long-wear formulas, design that turns heads. {name} is {city}'s most technically skilled nail studio — where clean nails and creative vision aren't competing ideas.",
      "At {name}, we've engineered the nail appointment you actually deserve. Our {city} studio delivers {service1} and {service2} with flawless prep, exact technique, and results that hold up to your life.",
      "We skip the parts that don't serve you. {name} runs efficient, skilled appointments that get your nails exactly right — clean edges, perfect color, lasting finish — every single time.",
    ],
    boho: [
      "Your nails are a creative outlet — so treat them that way. At {name} in {city}, our free-spirited nail artists create {service1} and {service2} designs that reflect who you are, not just what's trending.",
      "{name} is a studio for the creatively inclined. We celebrate bold colors, unexpected combinations, and handpainted designs that feel as expressive as a work of art — and look even better.",
      "At {name}, no two sets look alike. Our {city} nail artists draw from nature, culture, and your own imagination to design something that's entirely, beautifully yours.",
    ],
    classic: [
      "A proper manicure done the right way, every time. {name} has been {city}'s trusted nail studio for clients who want flawless nails without gimmicks — just expert hands and lasting quality.",
      "At {name}, the classics never go out of style. Our experienced nail technicians deliver {service1} and {service2} with meticulous attention to detail that keeps clients coming back every visit.",
      "We believe beautiful nails are a result of care, not shortcuts. {name} takes every appointment seriously — proper prep, quality product, and a finished result that holds exactly as promised.",
    ],
  },
};

// ─── TAGLINES ─────────────────────────────────────────────

const TAGLINES: Record<BT, Record<Style, string[]>> = {
  salon: {
    luxury:  ["Beauty Elevated", "The Art of You", "Excellence, Always", "Where Beauty Begins"],
    modern:  ["Style Forward", "Precision & Purpose", "Your Look, Perfected", "Own the Room"],
    boho:    ["Be Beautifully You", "Wild & Wonderful", "Natural Beauty, Amplified", "Radiate Freely"],
    classic: ["Trusted. Timeless. True.", "Classic Never Fades", "Heritage & Craft", "Beautifully Yours"],
  },
  spa: {
    luxury:  ["Rest Elevated", "Wellness, Perfected", "Serenity, Refined", "The Art of Stillness"],
    modern:  ["Wellness That Works", "Rest, Optimized", "Renew With Purpose", "Science Meets Calm"],
    boho:    ["Breathe. Be. Bloom.", "Rooted in Rest", "Heal Naturally", "Find Your Still"],
    classic: ["Rest as It Should Be", "Timeless Serenity", "Trusted Wellness", "Always Welcome Here"],
  },
  barbershop: {
    luxury:  ["Groomed to Perfection", "The Gentleman's Standard", "Crafted With Precision", "Sharp. Always."],
    modern:  ["Cut Above the Rest", "Precision Every Time", "Sharp Results. Zero Waste.", "Your Best Look, Delivered"],
    boho:    ["Your Cut, Your Story", "Bold Cuts for Bold Men", "Express. Groom. Repeat.", "Sharp on Your Own Terms"],
    classic: ["Tried. Trusted. True.", "Barbering Done Right", "Time-Honored Craft", "Every Man, Every Time"],
  },
  "beauty-clinic": {
    luxury:  ["Skin, Elevated", "Science Meets Beauty", "Results Worth Celebrating", "Your Skin's Best Chapter"],
    modern:  ["Results, Not Promises", "Skin Science, Applied", "Visible. Measurable. Yours.", "Evidence-Based Beauty"],
    boho:    ["Glow From Within", "Natural. Scientific. Beautiful.", "Skin in Harmony", "Honor Your Glow"],
    classic: ["Trusted Skin Care", "Consistent Excellence", "Your Skin, In Good Hands", "Beauty Through Expertise"],
  },
  "nail-studio": {
    luxury:  ["Art at Your Fingertips", "Nails as Couture", "The Finest Finish", "Crafted for Perfection"],
    modern:  ["Nails, Engineered", "Precise. Bold. Yours.", "Designed to Last", "Every Nail, Perfect"],
    boho:    ["Your Canvas, Your Rules", "Wild at Heart, Perfect at Hand", "Free Spirit Nails", "Painted With Soul"],
    classic: ["Timeless Polish", "Flawless, Every Time", "Classic Nails, Done Right", "Trusted Hands, Beautiful Nails"],
  },
};

// ─── ABOUT ────────────────────────────────────────────────

const ABOUT: Record<BT, Record<Style, string[]>> = {
  salon: {
    luxury: [
      "{name} was born from a belief that beauty services should feel as exceptional as the results they deliver. Founded in the heart of {city}, our salon was designed with intention — from the curated interiors to our handpicked team of master stylists who share a single standard: perfection. Specializing in {serviceList}, we offer a private, unhurried experience where every detail is considered and every client leaves feeling like the best version of themselves. Because at {name}, beauty isn't a service — it's a philosophy.",
      "Nestled in {city}, {name} is more than a salon — it's a destination. We created a space where luxury isn't a price point, it's a promise. Our team of elite stylists brings decades of combined expertise across {serviceList}, ensuring that every visit is as transformative as it is memorable. We believe that when you feel truly seen and cared for, the results show in ways no mirror can fully capture.",
      "At {name}, we've reimagined what a salon experience can be. Located in {city}, we built a space where premium craft and personal attention coexist — where {serviceList} are elevated from services to experiences. Our clients come seeking results. They stay because of how we make them feel. That's the standard we've set, and the standard we protect in every single appointment.",
    ],
    modern: [
      "{name} was built for a new generation of beauty clients who expect more — more precision, more transparency, more results. Located in {city}, we've assembled a team of passionate stylists who stay at the cutting edge of technique, specializing in {serviceList}. Our approach is direct and honest: we listen to what you want, we tell you what's achievable, and then we deliver it. No fluff — just great hair and great service, every single time.",
      "We opened {name} with one mission: to raise the bar in {city}'s salon scene. Specializing in {serviceList}, our team blends technical mastery with a clean, client-first experience. Every appointment is a collaboration — we ask the right questions, then execute with precision. Modern beauty is about efficiency without sacrifice, and that's exactly what {name} delivers.",
      "{name} exists because we were tired of salons that overpromise and underdeliver. Located in {city}, we built something different — a salon where the work speaks for itself. Our stylists specialize in {serviceList} and bring an obsessive attention to detail that shows in every finished look. Great results, honest communication, fair pricing. That's the whole model.",
    ],
    boho: [
      "{name} grew from a love of color, creativity, and genuine human connection. Our salon in {city} is a space where clients feel like themselves from the moment they walk in — no pretense, no pressure, just inspired work and real care. We specialize in {serviceList}, drawing from both nature and artistry to create looks that feel as authentic as the people wearing them. At {name}, your hair tells your story. We're here to make sure it sounds beautiful.",
      "Born from a passion for organic beauty and creative freedom, {name} is {city}'s go-to destination for those who see beauty as self-expression. Our talented team specializes in {serviceList}, blending earthy techniques with modern artistry to create something entirely unique to each client. We believe the best beauty experiences feel effortless — and that's exactly what you'll find when you sit in our chair.",
      "At {name}, we don't do cookie-cutter. Our {city} studio was built for the client who wants something real — a space rooted in creativity, community, and care. Specializing in {serviceList}, our team of spirited artists works with you, not on you. We listen deeply, collaborate honestly, and create work we're genuinely proud of. Come as you are. Leave as the best version of yourself.",
    ],
    classic: [
      "{name} has been a cornerstone of beauty in {city} for years, built on a foundation of trust, skill, and the kind of service that keeps clients coming back generation after generation. Our experienced team specializes in {serviceList}, combining time-honored techniques with a warm, personal touch that's increasingly rare. At {name}, you're not just a client — you're a familiar face we look forward to seeing.",
      "At {name}, we believe in doing things right. Located in {city}, our salon has always been defined by the consistency of our work and the warmth of our welcome. We've built our reputation on the mastery of {serviceList} — services that require patience, precision, and a genuine understanding of what each client needs. Walk in. Relax. Trust us. That's the {name} way.",
      "Some things don't need to change. The trust our clients place in {name}, the quality of work our team delivers, and the genuine warmth of our {city} salon — these are constants we've never taken for granted. Specializing in {serviceList}, our experienced stylists bring a depth of knowledge that only comes with years of focused, dedicated practice. We're proud of our consistency. And our clients are, too.",
    ],
  },
  spa: {
    luxury: [
      "{name} was conceived as {city}'s answer to a world that never stops asking more of you. Our sanctuary was designed with one purpose: to provide a reprieve so complete, so considered, and so beautifully realized that guests leave genuinely different from how they arrived. Offering {serviceList}, we curate each journey individually — because true luxury in wellness means your experience belongs to no one else.",
      "We believe the finest wellness experience is one you never want to leave. {name} was built in {city} to be precisely that — a space where premium {serviceList} meet impeccable service in an environment designed to engage every sense. From the scent in the air to the weight of your robe, every detail is a considered choice. Rest, for us, is a serious pursuit.",
      "At {name}, we hold a simple conviction: great wellness should be felt for days. Our {city} spa brings together expert therapists, the finest therapeutic products, and a curated environment to deliver {serviceList} experiences that go far beyond surface-level relaxation. We don't offer spa days — we offer genuine restoration.",
    ],
    modern: [
      "{name} was built on a straightforward premise: wellness should produce real, measurable outcomes. Our {city} spa offers {serviceList} guided by evidence-based protocols and delivered by therapists trained in current clinical techniques. We believe in transparent results, honest consultations, and a spa experience that keeps pace with your high-performance life.",
      "Forget what you think a spa is. {name} has stripped away the ceremony and kept only what works. Our {city} team combines therapeutic expertise with a direct, no-nonsense approach to {serviceList} — resulting in an efficient, effective wellness experience that actually moves the needle on how you feel.",
      "We opened {name} for clients who want results, not just relaxation. Our {city} facility offers {serviceList} with clinically informed technique, contemporary design, and a commitment to making every session measurably worth your time. Great wellness shouldn't require a vacation — just the right practice.",
    ],
    boho: [
      "{name} grew from a deep reverence for nature's healing intelligence. Our sanctuary in {city} was created to honor the body's inherent capacity for restoration — using {serviceList} grounded in earth-based traditions and guided by therapists who bring genuine intuition and care to every session. We don't just treat the surface. We tend to the whole of you.",
      "We believe healing is a conversation between you and your body — and our role at {name} is simply to create the conditions for that conversation to happen. Located in {city}, our sanctuary offers {serviceList} inspired by global wellness traditions, delivered in a space designed to feel like a breath of fresh air. Come as you are. Leave restored.",
      "At {name}, every treatment is a ritual and every ritual is a gift to yourself. Nestled in {city}, our holistic spa specializes in {serviceList} using organic, plant-derived therapies that nourish as they heal. We believe the most profound transformations begin with the simplest act: giving yourself permission to rest.",
    ],
    classic: [
      "{name} has been {city}'s most trusted wellness sanctuary for years, built on a foundation of expertise, hospitality, and an unwavering commitment to genuine care. Offering {serviceList} delivered by our experienced team, we provide the kind of consistent, deeply restorative experience that has kept our guests returning season after season. At {name}, wellness is a practice — and we're honored to be part of yours.",
      "There is something irreplaceable about a spa that knows you. At {name}, our {city} team has spent years building real relationships with the guests in their care — remembering preferences, understanding needs, and providing {serviceList} with a personal warmth that no new spa can simply replicate. We're proud of our legacy, and even prouder of our consistency.",
      "At {name}, we've never needed to reinvent ourselves — because we got it right from the beginning. Our {city} wellness sanctuary has offered {serviceList} with professional excellence and heartfelt hospitality since we opened, and that commitment has never wavered. Come to rest. Stay because we've earned your trust.",
    ],
  },
  barbershop: {
    luxury: [
      "{name} was built for men who understand that the right cut changes how you carry yourself. Our {city} barbershop was designed as a true gentleman's sanctuary — unhurried, impeccably appointed, and staffed by master barbers who treat every appointment as a private grooming ritual. Specializing in {serviceList}, we hold a standard that the discerning man in {city} has come to expect and rely upon.",
      "We created {name} because we believe men deserve a grooming experience equal to their ambitions. Located in {city}, our barbershop offers premium {serviceList} in a space designed to feel like a private club — one where craft and care are the only currencies that matter. Every client leaves not just looking their best, but feeling it.",
      "At {name}, barbering is practiced as it was meant to be — with patience, precision, and pride in the result. Our {city} team brings deep technical mastery to {serviceList}, elevating each service from routine to ritual. The difference shows in every finished cut, every shaped beard, every satisfied client who walks out the door.",
    ],
    modern: [
      "{name} was opened because great barbershops shouldn't be hard to find in {city}. We assembled a team of technically exceptional barbers who take {serviceList} seriously, communicate openly, and deliver repeatable results without the noise. Our philosophy is simple: your time matters, your appearance matters, and we treat both accordingly.",
      "We built {name} around one idea: a great haircut should be easy to achieve and easier to repeat. Our {city} team documents your preferences, applies consistent technique, and checks in at every visit to make sure the result is exactly right. Great {serviceList} — reliably, efficiently, every time.",
      "At {name}, we've cultivated a team that approaches {serviceList} with the same sharp focus a client brings to their own work. Clean lines, honest conversation, zero guesswork — just the best grooming experience you've had in {city}. We keep it simple. The results speak.",
    ],
    boho: [
      "{name} was created for men who see their appearance as an extension of their identity. Our {city} barbershop is a laid-back, creative space where {serviceList} is more about expression than conformity — and our barbers are artists who genuinely enjoy figuring out what makes you you. Come for the cut. Stay for the conversation.",
      "At {name}, grooming is personal and so is the experience. Our {city} shop attracts clients who value creativity, connection, and a barber who actually listens. Specializing in {serviceList}, our team builds real relationships and creates cuts that reflect the individual in the chair — not the template on the wall.",
      "We built {name} as a place where men could get great {serviceList} without the stuffiness or the sales pitch. Our {city} barbershop is about authenticity — real barbers, real conversations, and looks that are genuinely, unmistakably yours.",
    ],
    classic: [
      "{name} has been {city}'s neighborhood barbershop for years — a place where men bring their sons, return for decades, and trust completely. Our experienced barbers have perfected {serviceList} through thousands of chairs and genuine care for each client. At {name}, the community we've built matters as much as the craft we practice.",
      "We believe a great barbershop is part of the fabric of its city. {name} has served {city} with consistent skill, honest prices, and genuine hospitality — offering {serviceList} in an atmosphere that feels familiar from the moment you walk in. We remember your cut. We remember you.",
      "At {name}, the old ways are the right ways. Our {city} barbershop delivers {serviceList} with the patience, attention, and time-tested technique that modern salons often sacrifice for speed. We've been doing this for years because we never stopped caring about doing it right.",
    ],
  },
  "beauty-clinic": {
    luxury: [
      "{name} was established in {city} with a clear purpose: to offer {serviceList} at the absolute pinnacle of what aesthetic medicine and premium skincare can achieve. Our clinical team combines advanced certification with an individual approach that treats your skin not as a category, but as a story — one we're privileged to help write beautifully.",
      "We believe aesthetics at its finest is indistinguishable from art. {name} offers {city}'s most refined skincare clinic experience — where {serviceList} are delivered by experts who see each client as an opportunity for genuine transformation. Our results are clinical. Our care is personal. The combination is remarkable.",
      "At {name}, luxury and science are not in conflict — they are the same thing. Our {city} clinic delivers {serviceList} using the most advanced protocols, the highest-grade products, and a therapist team selected for both clinical excellence and their ability to make every client feel truly cared for. The experience is exquisite. The results are lasting.",
    ],
    modern: [
      "{name} exists to close the gap between what skincare promises and what it actually delivers. Our {city} clinic specializes in {serviceList} using evidence-based techniques and clinical-grade tools that produce outcomes you can photograph before and after. No guesswork — just results-driven protocols and skin that genuinely changes.",
      "We built {name} for the client who's done settling for surface-level skincare. Our {city} team assesses your skin with clinical precision, identifies the root causes of your concerns, and prescribes {serviceList} treatment plans built to move the needle — not just feel good in the moment. Real results. Real expertise.",
      "At {name}, every treatment is justified. We don't offer services we don't believe will work for you. Our {city} clinic's strength lies in honest clinical assessment, {serviceList} delivered with technical excellence, and a follow-up culture that makes sure the results we promise are the results you see.",
    ],
    boho: [
      "{name} was founded on the belief that the most effective skincare honors the skin's natural intelligence. Our {city} clinic offers {serviceList} using clean, high-performance formulations alongside professional techniques that work with your biology — not against it. We believe glowing skin is healthy skin, and healthy skin starts with care rooted in respect.",
      "We created {name} as {city}'s bridge between clean beauty and clinical results. Our team brings a holistic perspective to {serviceList} — assessing your lifestyle, your environment, and your skin together, because everything is connected. The result: treatments that feel aligned and outcomes that feel earned.",
      "At {name}, we believe in radiance from within. Our {city} clinic pairs botanical and natural-derived treatments with professional skincare techniques to deliver {serviceList} that heals deeply and glows naturally. Sustainable beauty, clinical results, and a practice rooted in genuine care for your long-term skin health.",
    ],
    classic: [
      "{name} has been a cornerstone of professional skincare in {city} for years. Built on a foundation of clinical expertise and personal care, our team has guided clients through {serviceList} journeys with a consistency and compassion that speaks for itself. We are proud of the relationships we've built — and even more proud of the skin transformations we've helped achieve.",
      "At {name}, trust is the treatment. Our {city} clinic has earned a reputation for delivering {serviceList} with the kind of steady, experienced hand that only comes from years of focused clinical practice. We know skin. We know our clients. And we know that the best results come from both.",
      "For years, {name} has offered {city} a clinic built on results, reliability, and real relationships. Our experienced team specializes in {serviceList} — and because we treat every client as an individual, not a condition, our outcomes are as personal as they are effective.",
    ],
  },
  "nail-studio": {
    luxury: [
      "{name} was founded on the belief that nails are a form of wearable art — and deserve to be treated as such. Our {city} studio brings together master nail artists and luxury nail care products to offer {serviceList} at the very highest level. Every set is an original, every detail intentional, every client treated as the individual they are. This is nail care elevated beyond routine.",
      "At {name}, we take the art of nails as seriously as any fine craftsperson takes their medium. Our {city} studio specializes in {serviceList} — with appointments structured around your vision, unhurried execution, and a finished result that earns its place on your hand. We don't rush excellence. Our clients don't expect us to.",
      "We created {name} because {city} deserved a nail experience that matched its ambitions. Our studio brings luxury nail products, master-level technique, and a beautifully considered environment to every appointment. Offering {serviceList} with an eye for couture-level detail, {name} has become the trusted choice for clients who expect the very best.",
    ],
    modern: [
      "{name} was built for clients who want beautiful nails and a seamless experience getting them. Our {city} studio specializes in {serviceList} — using high-performance formulas, precision application techniques, and efficient appointments that respect your time without cutting corners. The result is always the same: clean, lasting, exactly what you came in for.",
      "At {name}, great nails aren't complicated — they're just done right. Our {city} nail studio has built its reputation on technical excellence and a client-first process that works: proper prep, correct application, and the kind of attention to detail that means your nails genuinely last. We're proud of what our work looks like on day one and day fourteen.",
      "We opened {name} because nails deserved better. Better technique, better products, better longevity. Our {city} studio specializes in {serviceList} with a no-nonsense focus on what actually matters: prep, application, finish. Clean, sharp, exactly as planned. That's our standard — and we hold it at every appointment.",
    ],
    boho: [
      "{name} was born from a love of nail art as genuine self-expression. Our {city} studio is a creative space where clients come to collaborate — not just choose from a menu. We specialize in {serviceList} with a design process rooted in conversation, imagination, and a deep belief that your nails should be as individual as you are. Every set tells a story. Yours will too.",
      "We created {name} as {city}'s most creatively expressive nail studio — a place where bold palettes, handpainted designs, and unexpected combinations are celebrated, not just tolerated. Our nail artists specialize in {serviceList} and bring genuine artistry to every set. Come in with an idea, a feeling, or nothing at all — we'll make it beautiful.",
      "At {name}, every nail is a canvas. Our {city} studio attracts clients who value creativity as much as craft — and our nail artists deliver both, with {serviceList} designed to reflect the vibrancy and individuality of each person in our chair. Expect something unexpected. Expect something completely yours.",
    ],
    classic: [
      "{name} has been {city}'s most trusted nail studio for years — built on a foundation of expert technique, quality products, and the kind of consistency that turns first-time clients into loyal regulars. Specializing in {serviceList}, our experienced team delivers flawless results time and again, because we believe the best nail appointment is one you can rely on completely.",
      "At {name}, we do one thing: nails, done right. Our {city} studio has earned its reputation through years of meticulous work, loyal clients, and a team that never takes a shortcut. Specializing in {serviceList}, we bring the same care and attention to every appointment — whether you're a first-time visitor or a client of ten years.",
      "The simplest compliment our clients give us is that they keep coming back. At {name}, that's the standard we work toward every day. Our {city} studio offers {serviceList} with the experienced precision and personal attention that builds real trust — and we've earned ours appointment by appointment, set by set.",
    ],
  },
};

// ─── SERVICE DESCRIPTIONS ─────────────────────────────────

const SERVICE_DESC: Record<BT, Record<string, string>> = {
  salon: {
    balayage:         "Our signature hand-painted balayage creates luminous, dimensional color that catches every light. Each placement is custom-designed for your bone structure, skin tone, and lifestyle — resulting in a naturally radiant finish that grows out seamlessly.",
    color:            "Color at {name} is a full sensory experience. Our senior colorists use premium, low-toxicity formulas to achieve the exact hue you envision — with extraordinary depth, richness, and long-lasting vibrancy that holds between visits.",
    highlights:       "Precision-foiled highlights crafted to enhance your natural beauty. We select tones that harmonize with your skin and existing color, creating multi-dimensional luminosity that looks naturally sun-kissed — never artificial.",
    haircut:          "Every cut begins with a thorough consultation and concludes with a flawless finish. Our master stylists sculpt each haircut around your face shape, texture, and vision — delivering a silhouette that's elevated and effortlessly wearable.",
    blowout:          "Leave looking camera-ready with our signature blowout. Whether sleek and polished or voluminous and bouncy, we tailor every finish to your hair type and personal aesthetic — and it holds.",
    extensions:       "Our extension services are sourced from premium human hair and applied with invisible, scalp-friendly methods. The result? Seamless length and volume that no one needs to know isn't naturally yours.",
    keratin:          "Reclaim smooth, frizz-free hair with our professional keratin treatment. Using high-quality formulas that nourish as they smooth, we restore your hair's natural shine while dramatically reducing your daily styling time.",
    facial:           "Our signature facials are personalized to your skin's unique needs — targeting hydration, clarity, or luminosity with premium skincare lines. Visible results that last well beyond your appointment.",
    makeup:           "From editorial glamour to flawless everyday looks, our makeup artists work with luxury performance-grade products to ensure your look photographs beautifully and holds from morning to midnight.",
    waxing:           "Precise and gentle, our waxing services use premium formulas kind to sensitive skin. Perfectly defined brows and silky-smooth results — every single visit, without exception.",
    manicure:         "Immaculate, carefully applied nails using quality formulas and meticulous technique. Whether a classic buff or a bold color, every manicure is finished with the precision and care your hands deserve.",
    pedicure:         "A proper pedicure that goes beyond polish. Our therapists take care of every detail — cuticles, calluses, hydration, and a flawless finish — so your feet look and feel their very best.",
    massage:          "A restorative scalp massage that melts tension and stimulates circulation — the perfect complement to any appointment. Expert, purposeful pressure that leaves you feeling profoundly relaxed.",
    brows:            "Beautifully shaped brows frame the face like nothing else. Our brow specialists sculpt and define using premium techniques, creating an arch perfectly calibrated to your features and personal style.",
    lashes:           "Luscious lash services applied with precision and care — from natural enhancement to full, dramatic volume. Our specialist blends seamlessly for a look that's undeniably beautiful and entirely yours.",
    default:          "Experience this service elevated to its finest expression at {name}. Our specialists bring deep expertise and a meticulous eye for detail, ensuring results that exceed every expectation.",
  },
  spa: {
    massage:          "Our therapeutic massage treatments combine expert technique with intuitive touch to release tension held deep in muscle and tissue. Whether you choose a restorative Swedish, a targeted deep tissue, or a warming hot stone session, each treatment is tailored to your body's specific needs on the day.",
    facial:           "Our facial treatments are designed to transform your skin in a single session. Using a careful skin analysis, your therapist selects premium formulations and targeted techniques to address your exact concerns — hydration, clarity, brightness, or anti-aging — leaving your complexion visibly radiant.",
    body:             "Our body treatment rituals combine exfoliation, nourishment, and relaxation into one deeply satisfying experience. From detoxifying mineral wraps to silky sugar scrubs, each treatment renews the skin from head to toe, restoring softness, glow, and a sense of complete renewal.",
    hydrotherapy:     "Our hydrotherapy experiences harness the ancient healing power of water to restore, detoxify, and deeply relax the body. From mineral-rich therapeutic soaks to float therapy, these treatments reduce inflammation, ease tension, and reset the nervous system in ways no other modality can match.",
    sauna:            "Our sauna and steam experiences offer a powerful tool for detoxification, circulation, and deep muscle relaxation. The therapeutic heat draws out impurities, loosens tight muscles, and promotes the kind of calm that stays with you long after your session ends.",
    aromatherapy:     "Our aromatherapy treatments use expertly blended essential oils to engage the senses, calm the mind, and nourish the body. Each session is customized to your emotional and physical needs — from energizing citrus blends to deeply grounding botanicals that restore complete tranquility.",
    reflexology:      "Our reflexology treatments apply precise, therapeutic pressure to specific points on the feet that correspond to organs and systems throughout the body. The result is a deeply balancing, profoundly relaxing experience that restores energy flow and promotes whole-body wellbeing.",
    brows:            "Beautifully groomed brows that complement your features and enhance your natural expression. Our therapists shape with skill and care, using premium techniques to create the most flattering arch for your face.",
    lashes:           "Lash treatments that open the eye and brighten your whole appearance. From natural lifts to nourishing tints, our therapists enhance what you have with precision and care.",
    waxing:           "Gentle, precise waxing using formulas kind to sensitive skin. Our therapists deliver consistently smooth results with a careful technique that minimizes discomfort and maximizes results.",
    default:          "A deeply restorative treatment delivered with expert hands and genuine care. At {name}, every service is tailored to where you are today — leaving you relaxed, renewed, and genuinely restored.",
  },
  barbershop: {
    fade:             "A precision fade executed with sharp clipper work, seamless blending, and the kind of clean tapering that holds its shape for weeks. We dial in every transition point to your preference — high, mid, or low — and deliver a result that photographs as good as it looks in the mirror.",
    haircut:          "A proper barbershop cut done with genuine skill and attention. We take the time to understand how your hair grows, how you wear it, and what will work hardest for your lifestyle — then cut with confidence and precision that shows in the finished shape.",
    beard:            "Our expert beard services go far beyond a trim. Whether you want a precise shape-up, a full beard sculpt, or a complete style overhaul, our barbers work with your facial structure and natural growth to create a beard that looks intentional and always well-maintained.",
    shave:            "Our traditional straight-razor shave is an experience as much as a service. Warm pre-shave towels, premium shaving cream, expert blade work, and a cooling finish combine to deliver the closest, most comfortable shave you'll ever experience — and a ritual worth repeating.",
    lineup:           "A clean, sharp lineup that redefines your haircut's freshness. Our barbers deliver crisp edges at the hairline, temples, and neckline with the precision of an artist — because the difference between a great cut and a perfect one is always in the details.",
    color:            "Professional color and grey blending services for men who want a natural, polished result. Our barbers work with subtlety and skill to enhance your natural tone, reduce visible grey, or create a defined look that's entirely your own.",
    brows:            "A clean brow clean-up that removes stray hairs and shapes the arch for a defined, put-together look. Small detail, big impact.",
    default:          "Expert barbershop service delivered with the skill and care that sets {name} apart. Our barbers bring real craft to every chair — because looking your best is worth doing properly.",
  },
  "beauty-clinic": {
    hydrafacial:      "Our HydraFacial treatment uses patented Vortex technology to simultaneously cleanse, exfoliate, extract, and hydrate the skin in a single session. The result is an immediately visible improvement in tone, texture, and radiance — with zero downtime and no discomfort. One of the most consistently effective skin treatments available.",
    peel:             "Our professional chemical peels use clinically formulated AHA, BHA, and enzyme acids to accelerate cellular turnover, reduce pigmentation, smooth texture, and reveal visibly clearer, more luminous skin beneath. Each peel is selected and calibrated to your skin type and tolerance for a result that's safe, effective, and lasting.",
    microneedling:    "Our microneedling treatments use precision micro-channels to stimulate the skin's own collagen and elastin production — naturally tightening, smoothing, and renewing the complexion from within. Ideal for fine lines, scarring, enlarged pores, and overall texture improvement, with results that continue building over several weeks.",
    dermaplaning:     "Our dermaplaning treatment uses a sterile surgical blade to gently remove the outermost layer of dead skin cells and peach fuzz, revealing the smooth, luminous complexion beneath. The result is immediate — enhanced radiance, improved product absorption, and a flawless canvas for makeup application.",
    led:              "Our advanced LED light therapy targets specific skin concerns using precise wavelengths of light that penetrate the skin's layers. Red light stimulates collagen production and reduces inflammation; blue light targets acne-causing bacteria. A clinically proven, completely pain-free treatment with no downtime and consistently impressive cumulative results.",
    microdermabrasion:"Our professional microdermabrasion treatment uses controlled mechanical exfoliation to remove the dead outer layer of skin, stimulate circulation, and reveal the fresher, smoother skin beneath. An effective, non-invasive treatment for dull complexion, surface pigmentation, enlarged pores, and minor textural concerns.",
    facial:           "Our clinical facial treatments are designed not as relaxation, but as active skin therapy. Following a thorough skin analysis, your therapist delivers a targeted protocol using professional-grade actives to address your primary concerns — whether acne, dehydration, pigmentation, or aging — with visible outcomes every session.",
    massage:          "Our therapeutic facial massage and lymphatic drainage techniques stimulate circulation, reduce puffiness, and promote the removal of toxins from facial tissue — delivering a natural lift and a noticeably refreshed, sculpted appearance. A powerful complement to any skin treatment.",
    brows:            "Precision brow services including tinting, lamination, and shaping — designed to define and frame your features with the clarity of a professional result. We assess your natural growth and face shape to create the ideal brow for you.",
    lashes:           "Professional lash services including lift and tint — enhancing the appearance of your natural lashes with results that last weeks. Wake up looking bright-eyed and effortlessly polished, without the daily routine.",
    waxing:           "Clinical-grade waxing services performed with premium formulas and careful technique. Precise, thorough, and kind to sensitive skin — with consistently clean results.",
    default:          "A clinically precise treatment delivered by our experienced team. At {name}, every service is supported by evidence, calibrated to your skin, and focused on delivering results you can see and measure.",
  },
  "nail-studio": {
    gel:              "Our gel nail services combine high-performance UV gel formulas with expert application to deliver a flawless, long-lasting finish that resists chips and maintains its shine for weeks. From subtle sheers to bold monochromes, every gel set is applied with the precision and care that makes the difference between nails that last and nails that don't.",
    acrylic:          "Expert acrylic nail application using premium sculpting products and professional technique to create strong, beautifully shaped extensions or overlays. Our technicians nail the architecture first — proper structure, correct curvature, balanced proportions — then finish with your chosen color or art. Nails that look as natural as they are durable.",
    dip:              "Our dip powder nail service offers exceptional strength and color longevity without the UV lamp exposure of gel. The result is a lightweight, natural-looking finish that's gentle on the natural nail and holds its color and shine beautifully over time — ideal for clients who want lasting results with a comfortable, low-maintenance finish.",
    nailart:          "Handpainted nail art designed entirely around your vision. Our nail artists bring fine-detail skill and genuine creativity to every set — from delicate botanicals and geometric patterns to custom illustrations and abstract designs. Every nail is a considered composition, and no two sets are ever exactly alike.",
    manicure:         "A proper manicure performed with unhurried attention and quality products. We begin with thorough nail prep — shaping, cuticle care, hand treatment — before applying your chosen color with clean, precise strokes. The result is a flawless, polished finish that reflects the care behind it.",
    pedicure:         "Our pedicure service combines professional foot care with luxurious pampering. Callus treatment, cuticle care, a relaxing soak and massage, and a perfect polish finish — every step is completed with skill and care, so your feet look and feel beautifully maintained.",
    chrome:           "Our chrome and metallic nail finishes deliver a mirror-like, high-impact effect that photographs stunningly and turns heads in person. Applied over gel for maximum reflectivity, chrome finishes are available in silver, gold, rose gold, and specialty color shifts — for nails that genuinely catch the light.",
    french:           "A classic French manicure executed with the precision and freshness it deserves. Clean white tips, a natural base, and a perfect smile line — done with the experienced hand that makes this timeless look as elegant as it always was. Also available in modern variations for a contemporary take on the classic.",
    brows:            "Quick brow clean-up and shaping services to keep your look polished between full treatments. Small but impactful — perfectly groomed brows complement your nails and your whole appearance.",
    default:          "Expert nail services delivered with genuine skill and care. At {name}, every appointment begins with proper prep and ends with a result you're proud to show — because the quality of the work is the only standard we hold.",
  },
};

// ─── TESTIMONIALS ─────────────────────────────────────────

const TESTIMONIALS: Record<BT, Testimonial[]> = {
  salon: [
    { quote: "I've been to salons all over {city} and nothing compares to {name}. The attention to detail, the way they truly listen — my {service1} came out exactly as I imagined, and I've received compliments every single day since.", author: "Camille R." },
    { quote: "I have incredibly high standards for beauty services, and {name} meets every one of them. My stylist spent nearly 20 minutes on consultation before touching my hair. That kind of care is rare — and the results showed it completely.", author: "Natasha M." },
    { quote: "My entire bridal party came to {name} and every single one of us was absolutely stunning. The level of professionalism, the skill, the product quality — it was a flawless experience from start to finish.", author: "Sophia L." },
    { quote: "{name} completely transformed the way I think about salon visits. What I thought would be a simple appointment turned into a full consultation that changed my entire look for the better. I'm obsessed.", author: "Isabella F." },
    { quote: "The most thorough hair consultation I've ever received — and I've been going to salons for 20 years. {name} combines technical expertise with genuine care in a way that's genuinely rare. Worth every penny.", author: "Victoria S." },
    { quote: "I was nervous to try a new salon but a friend swore by {name}. She was right. My stylist understood exactly what I wanted and delivered something even more beautiful. Already booked for next month.", author: "Margaux D." },
  ],
  spa: [
    { quote: "I walked into {name} carrying the weight of the whole year. I left feeling like a completely different person. The {service1} was extraordinary — but it's the way the entire team made me feel that I'll never forget.", author: "Serena K." },
    { quote: "I've tried spas all over {city} and {name} is in a category entirely of its own. The therapists are genuinely gifted, the environment is stunning, and I feel the effects of my treatments for days afterward.", author: "Amélie F." },
    { quote: "My {service1} at {name} was the single best wellness experience I've had in years. The therapist listened carefully before we began and worked with real intuition throughout. I left in a completely different state of mind.", author: "Jordan W." },
    { quote: "I booked {name} as a birthday treat for myself and it exceeded every expectation. The space is beautiful, the staff make you feel like the only guest there, and my skin has never looked better. I'm now a regular.", author: "Priya M." },
    { quote: "After six months of chronic stress, my doctor suggested I try proper relaxation therapy. {name} changed everything. Genuinely therapeutic, exceptionally skilled, and the most calming environment I've ever been in.", author: "Diana L." },
    { quote: "I gifted my mother a spa day at {name} and she called me immediately after to say it was the most wonderful experience of her year. That's the highest compliment I know how to give a place. We're going back together.", author: "Claire B." },
  ],
  barbershop: [
    { quote: "I've been getting fades my whole life and {name} gives me the cleanest, most consistent cut I've ever had. The barbers here take real pride in their work — and it shows every single time.", author: "Marcus J." },
    { quote: "I was skeptical about trying a new barbershop, but a friend pushed me to try {name}. Best decision I've made. My {service1} was perfect, the conversation was great, and I walked out feeling like a new man.", author: "DeShawn T." },
    { quote: "{name} is the best barbershop in {city}, full stop. They take their time, they get the details right, and they remember your preferences from visit to visit. I wouldn't go anywhere else.", author: "Rafael M." },
    { quote: "I travel for work and I've tried barbershops in cities across the country. {name} in {city} is genuinely in the top tier. Every visit is consistent, every barber is skilled, and the hot towel shave is unmatched.", author: "Tyler H." },
    { quote: "I took my son to {name} for his first proper haircut and they made the whole experience memorable — patient, skilled, and genuinely warm. We've been coming back together ever since.", author: "James C." },
    { quote: "The beard trim I got at {name} was transformative. My barber took his time, asked good questions, and shaped something that actually worked with my face. I didn't know a beard could look that intentional.", author: "Aaron P." },
  ],
  "beauty-clinic": [
    { quote: "I spent years trying different skincare routines with minimal results. One proper consultation at {name} and a {service1} treatment plan later — my skin is genuinely transformed. I wish I'd found them years ago.", author: "Olivia T." },
    { quote: "{name} approaches skincare like actual medicine. The analysis was thorough, the treatment was precisely calibrated to my skin, and the results were visible within two weeks. This is what professional skincare should look like.", author: "Natalie R." },
    { quote: "I was nervous about my first {service1} treatment but the team at {name} explained everything in advance and made the whole experience feel completely safe. The results were remarkable — and worth every minute.", author: "Sophie K." },
    { quote: "My confidence has genuinely improved since starting my skin journey at {name}. They created a realistic treatment plan, checked in regularly, and delivered results that no at-home routine ever could. I'm a true believer.", author: "Lauren M." },
    { quote: "I've tried a few clinics in {city} and {name} is on another level. Clinical expertise, genuine personal care, and results that hold up long-term. My before and after photos still surprise me.", author: "Rebecca F." },
    { quote: "The team at {name} never tried to sell me treatments I didn't need. They assessed my skin carefully, recommended exactly what would help, and delivered. That honesty is rare — and the results are real.", author: "Hannah D." },
  ],
  "nail-studio": [
    { quote: "I've been going to nail salons for years and never found a place that does {service1} the way {name} does. The precision, the finish, the longevity — everything is on another level. I genuinely don't want to go anywhere else.", author: "Zoe A." },
    { quote: "I showed my nail artist at {name} a vague mood board and she created something more beautiful than I could have imagined. The creativity here is genuine and the skill to execute it is exceptional.", author: "Mia L." },
    { quote: "{name} is the only studio I've found where my nails actually last as long as they're supposed to. The prep is proper, the application is careful, and the finish is always perfect. That attention to detail is everything.", author: "Jasmine W." },
    { quote: "I brought my best friend to {name} for a treat and we're both now regulars. The studio is beautiful, the team is warm and talented, and my {service1} looked stunning at every event I wore it to.", author: "Ella P." },
    { quote: "I've chipped nails within days at other studios. My sets from {name} last for weeks and still look freshly done. Whatever they're doing differently, it works — and I'll never switch.", author: "Charlotte B." },
    { quote: "The nail art I get at {name} gets compliments everywhere I go. My artist genuinely listens, brings creative ideas of her own, and delivers something completely unique every single time.", author: "Aria K." },
  ],
};

// ─── FAQS ─────────────────────────────────────────────────

const FAQS: Record<BT, FAQItem[]> = {
  salon: [
    { question: "How far in advance should I book?", answer: "We recommend booking 1–2 weeks ahead, especially for color services and special occasions. Our online booking is available 24/7, or our team is happy to help you find a time that works." },
    { question: "Do you offer consultations before the appointment?", answer: "All first-time clients receive a thorough consultation at the start of their visit. For complex color services, we're happy to arrange a quick phone or virtual pre-consultation so we can fully understand your vision before you arrive." },
    { question: "What should I bring to my first color appointment?", answer: "Inspiration photos are always helpful. Arrive with your hair in its natural, product-free state so we can properly assess your starting point. Wear comfortable clothing you don't mind getting product on." },
    { question: "What is your cancellation policy?", answer: "We ask for 24–48 hours notice for cancellations or reschedules. This allows us to offer your spot to another client and ensures our team is fairly compensated for their time. We appreciate your understanding." },
    { question: "Can I request a specific stylist?", answer: "Absolutely — and we encourage it. You may request any member of our team when booking, and we'll do our best to accommodate all preferences. Building a trusted relationship with your stylist is something we genuinely value." },
    { question: "Do you accommodate sensitivities or allergies?", answer: "Always. Please mention any sensitivities, allergies, or special considerations when booking so we can plan accordingly and ensure your experience is both safe and exceptional." },
    { question: "What brands and products do you use?", answer: "We use professional-grade product lines selected for their performance and quality. Your stylist will share exactly what was used during your visit so you can maintain your results at home." },
  ],
  spa: [
    { question: "What should I wear to my spa appointment?", answer: "We provide robes, slippers, and all necessary draping for your comfort. You can wear whatever you'd like to arrive in — we'll take care of the rest. Our changing rooms are private and well-appointed." },
    { question: "How early should I arrive?", answer: "We recommend arriving 10–15 minutes before your session. This gives you time to check in, change, complete a brief wellness intake form, and fully transition into a relaxed state before your treatment begins." },
    { question: "Are there any health conditions that might affect my treatment?", answer: "Please let us know about any medical conditions, recent surgeries, pregnancy, skin sensitivities, or medications when booking. We'll discuss any necessary adjustments to ensure your treatment is both safe and effective." },
    { question: "Can I book a couples or group session?", answer: "Yes — we offer couples treatments and can accommodate groups with advance booking. Please call us directly to arrange group sessions so we can ensure the perfect experience for everyone involved." },
    { question: "What should I do after my treatment?", answer: "We recommend drinking plenty of water, avoiding intense exercise for a few hours, and allowing yourself time to rest and integrate the treatment. Many of our guests find that the full benefits are felt in the 24 hours following their session." },
    { question: "Do you sell the products used in treatments?", answer: "Yes — many of the products used in your treatment are available for retail purchase. Ask your therapist for their recommendations, and they'll guide you through the options that will best support your skin or wellness goals at home." },
    { question: "Is gratuity included?", answer: "Gratuity is not included in service pricing but is warmly appreciated by our therapists. It's never expected, but always a meaningful way to show appreciation for an exceptional experience." },
  ],
  barbershop: [
    { question: "Do you accept walk-ins?", answer: "We welcome walk-ins based on stylist availability. For guaranteed availability, especially on weekends and evenings, we recommend booking ahead online or by phone. We'll always do our best to fit you in." },
    { question: "How long does a typical appointment take?", answer: "A standard haircut runs 30–45 minutes. Fades, beard work, and combination services take 45–60 minutes. We give you an honest time estimate when you book and stick to it — no unnecessary delays." },
    { question: "Can I request a specific barber?", answer: "Yes — and we strongly encourage it. Finding a barber who knows your hair and preferences makes every visit better. You can request any member of our team when booking, and we'll do our best to accommodate you." },
    { question: "How often should I get a haircut or fade?", answer: "For fades and tapered cuts, every 2–3 weeks keeps the shape clean and crisp. For longer styles, every 4–6 weeks is typical. Your barber will give you a personal recommendation based on your specific cut and growth pattern." },
    { question: "What if I'm not sure what style I want?", answer: "Come in and talk to us. We're happy to look at your hair, discuss your lifestyle, and make honest recommendations. Bring photos of what you like — they make the conversation much easier and faster." },
    { question: "Do you offer services for first-time clients?", answer: "Absolutely — first visits are welcome and important to us. We'll take a few extra minutes to understand your preferences and hair history so we can build toward the best version of your look from the very first appointment." },
    { question: "Do you sell grooming products?", answer: "We stock a carefully selected range of professional grooming products including pomades, beard oils, and styling wax. Ask your barber what they used and they'll be happy to show you exactly how to maintain your look at home." },
  ],
  "beauty-clinic": [
    { question: "Do I need a consultation before starting treatments?", answer: "Yes — all new clients begin with a thorough skin consultation. We assess your skin type, concerns, history, and goals before recommending any treatment plan. This step is essential to ensuring your safety and delivering real results." },
    { question: "How many treatments will I need to see results?", answer: "This depends entirely on the treatment and your skin concern. Some services, like HydraFacial, deliver visible results in a single session. Others, like microneedling, are most effective in a series of 3–6 treatments. Your clinician will give you realistic expectations during your consultation." },
    { question: "Is there any downtime after treatments?", answer: "It varies by service. Many treatments require no downtime at all. More active treatments like chemical peels or microneedling may involve 24–72 hours of mild redness or sensitivity. We'll give you a complete aftercare protocol before you leave." },
    { question: "Are your treatments safe for sensitive skin?", answer: "We work with all skin types, including sensitive skin. Your consultation helps us identify any contraindications and select the safest, most effective approach for your specific skin. We always err on the side of caution and adjust protocols accordingly." },
    { question: "Can I combine multiple treatments in one visit?", answer: "Some treatment combinations are highly effective and regularly recommended. Others require spacing to allow the skin to recover properly. Your clinician will map out the ideal treatment plan and timing during your consultation." },
    { question: "What should I do before my appointment?", answer: "Avoid active exfoliants (retinol, AHAs, BHAs) for 48–72 hours before most treatments unless otherwise advised. Arrive with clean, product-free skin if possible. Inform us of any new medications or changes to your health since your last visit." },
    { question: "How do I maintain my results between treatments?", answer: "We'll provide a personalized homecare protocol after every treatment. Good results require good maintenance — and we carry the professional products that support and extend what we achieve in clinic." },
  ],
  "nail-studio": [
    { question: "How long do gel nails last?", answer: "Gel nails typically last 2–3 weeks with proper application and aftercare. Longevity depends on your nail growth, lifestyle, and how well you maintain them at home. We'll give you specific aftercare tips to get the most from your service." },
    { question: "What's the difference between gel and acrylic?", answer: "Gel nails use a UV-cured gel formula and are generally more flexible and lighter-feeling. Acrylics are sculpted from a monomer and polymer powder, offering maximum strength and length. Both can look beautiful — your nail technician can help you choose based on your lifestyle and nail goals." },
    { question: "Can I bring my own design inspiration?", answer: "Please do! Screenshots, Pinterest boards, and mood photos are incredibly helpful. The more specific you can be, the better we can match your vision — or build on it with our own creative input." },
    { question: "How should I prepare my nails before coming in?", answer: "Come with clean, unpolished nails if possible. Avoid applying lotions or oils to your nails and cuticles on the day of your appointment — product residue can affect adhesion. Everything else, we'll handle." },
    { question: "Can you repair a broken nail?", answer: "In most cases, yes. We can assess the break and repair it cleanly, often without replacing the entire set. Please let us know when booking if a repair is needed so we can allow the appropriate time." },
    { question: "Do you offer fills or infills?", answer: "Yes — we offer fill appointments for acrylic, gel, and dip powder services. A fill is recommended every 2–3 weeks as your natural nails grow. Book a fill rather than a full set to save time and maintain the health of your existing nails." },
    { question: "Are your products safe for sensitive skin or allergies?", answer: "Please inform us of any known allergies or sensitivities when booking. We use professional-grade products and can discuss alternatives for clients with specific sensitivities. Your safety and comfort are always the priority." },
  ],
};

// ─── CTAs ──────────────────────────────────────────────────

const CTAS: Record<BT, Record<Style, Array<{ headline: string; buttonText: string }>>> = {
  salon: {
    luxury:  [
      { headline: "Reserve Your Experience at {name}", buttonText: "Book Your Appointment" },
      { headline: "Your Transformation Awaits", buttonText: "Reserve My Session" },
      { headline: "Because You Deserve the Best", buttonText: "Claim My Appointment" },
    ],
    modern:  [
      { headline: "Ready for a Look You'll Love? Let's Go.", buttonText: "Book Now" },
      { headline: "Great Hair Is One Appointment Away", buttonText: "Schedule My Visit" },
      { headline: "Stop Waiting. Start Looking Amazing.", buttonText: "Get My Appointment" },
    ],
    boho:    [
      { headline: "Your Most Authentic Look Is Waiting", buttonText: "Book My Session" },
      { headline: "Come As You Are. Leave Transformed.", buttonText: "Find My Date" },
      { headline: "Ready to Fall in Love With Your Hair Again?", buttonText: "Let's Begin" },
    ],
    classic: [
      { headline: "We're Ready When You Are", buttonText: "Schedule an Appointment" },
      { headline: "Trusted Beauty, One Appointment at a Time", buttonText: "Book With Us" },
      { headline: "Your Next Appointment Is Just a Click Away", buttonText: "Book My Visit" },
    ],
  },
  spa: {
    luxury:  [
      { headline: "Your Retreat Awaits — Reserve Your Session", buttonText: "Book My Escape" },
      { headline: "A World Away Is One Booking Away", buttonText: "Reserve My Experience" },
      { headline: "Rest, Renew, Emerge — Begin at {name}", buttonText: "Claim My Session" },
    ],
    modern:  [
      { headline: "Ready to Reset? Schedule Your Session.", buttonText: "Book My Session" },
      { headline: "Real Wellness. Real Results. Book Now.", buttonText: "Schedule Today" },
      { headline: "Your Most Effective Rest Starts Here", buttonText: "Book My Treatment" },
    ],
    boho:    [
      { headline: "Give Yourself the Gift of Deep Rest", buttonText: "Begin My Journey" },
      { headline: "Come Back to Yourself — Book Today", buttonText: "Find My Session" },
      { headline: "Your Body Is Ready for This — Are You?", buttonText: "Book My Ritual" },
    ],
    classic: [
      { headline: "Rest Is Waiting for You — Book Today", buttonText: "Reserve My Appointment" },
      { headline: "You Deserve This — Schedule Your Visit", buttonText: "Book My Session" },
      { headline: "Trusted Wellness, Whenever You Need It", buttonText: "Book With {name}" },
    ],
  },
  barbershop: {
    luxury:  [
      { headline: "Reserve Your Grooming Appointment", buttonText: "Book at {name}" },
      { headline: "Your Best Look Is One Booking Away", buttonText: "Reserve My Appointment" },
      { headline: "The Gentleman's Standard — Book Today", buttonText: "Claim My Session" },
    ],
    modern:  [
      { headline: "Time for a Fresh Cut? Book Now.", buttonText: "Get My Appointment" },
      { headline: "Sharp Results. Zero Wait. Book Online.", buttonText: "Book My Cut" },
      { headline: "Stop Settling for Average Barbershops", buttonText: "Book at {name}" },
    ],
    boho:    [
      { headline: "Ready for a New Look? Let's Do It.", buttonText: "Book My Cut" },
      { headline: "Express Yourself — Book Your Appointment", buttonText: "Find My Barber" },
      { headline: "Your Style Is Waiting — Come Get It", buttonText: "Let's Begin" },
    ],
    classic: [
      { headline: "Come In and See Us — Book Today", buttonText: "Schedule My Visit" },
      { headline: "The Barbershop You Can Always Count On", buttonText: "Book My Appointment" },
      { headline: "Your Regular Cut Is One Click Away", buttonText: "Book With {name}" },
    ],
  },
  "beauty-clinic": {
    luxury:  [
      { headline: "Begin Your Skin Transformation at {name}", buttonText: "Book My Consultation" },
      { headline: "Your Skin Deserves Expert Care — Reserve Today", buttonText: "Reserve My Treatment" },
      { headline: "Exceptional Skincare Starts With One Step", buttonText: "Claim My Appointment" },
    ],
    modern:  [
      { headline: "Serious About Your Skin? Start Here.", buttonText: "Schedule My Assessment" },
      { headline: "Real Skin Results Are One Booking Away", buttonText: "Book My Consultation" },
      { headline: "Stop Guessing. Start Treating. Book Now.", buttonText: "Get My Treatment Plan" },
    ],
    boho:    [
      { headline: "Your Skin Deserves to Glow — Book Now", buttonText: "Start My Glow Journey" },
      { headline: "Honor Your Skin — Begin Your Journey", buttonText: "Book My Session" },
      { headline: "Natural Radiance Is Closer Than You Think", buttonText: "Find My Treatment" },
    ],
    classic: [
      { headline: "Trusted Skincare Awaits — Book Your Visit", buttonText: "Book My Appointment" },
      { headline: "Professional Skin Care, Personal Attention", buttonText: "Schedule My Visit" },
      { headline: "Your Skin Is in Good Hands — Book Today", buttonText: "Reserve My Treatment" },
    ],
  },
  "nail-studio": {
    luxury:  [
      { headline: "Reserve Your Nail Art Experience", buttonText: "Book My Appointment" },
      { headline: "Wearable Art Awaits — Book at {name}", buttonText: "Reserve My Set" },
      { headline: "Your Nails Deserve the Very Best", buttonText: "Claim My Appointment" },
    ],
    modern:  [
      { headline: "Your Perfect Nails Are One Booking Away", buttonText: "Book Now" },
      { headline: "Precision Nails. Book at {name} Today.", buttonText: "Schedule My Visit" },
      { headline: "Stop Settling for Nails That Don't Last", buttonText: "Get My Appointment" },
    ],
    boho:    [
      { headline: "Ready to Wear Your Art? Book Today.", buttonText: "Design My Nails" },
      { headline: "Your Canvas Is Ready — Let's Create", buttonText: "Book My Session" },
      { headline: "Bring Your Vision. We'll Bring the Magic.", buttonText: "Book at {name}" },
    ],
    classic: [
      { headline: "Perfect Nails, Every Time — Book Today", buttonText: "Schedule My Visit" },
      { headline: "The Studio {city} Trusts — Reserve Your Spot", buttonText: "Book My Appointment" },
      { headline: "Flawless Nails Are Just One Booking Away", buttonText: "Book With {name}" },
    ],
  },
};

// ─── SEO ──────────────────────────────────────────────────

const SEO: Record<BT, Record<Style, Array<{ title: string; description: string }>>> = {
  salon: {
    luxury:  [
      { title: "{name} | Luxury Salon in {city}", description: "Experience {city}'s premier luxury salon — {name}. Specializing in {service1}, {service2} & more. Book your elevated beauty experience today." },
      { title: "{name} — Premium Hair & Beauty | {city}", description: "Discover {city}'s most exclusive hair salon. {name} offers bespoke {service1} and {service2} by master stylists. Reserve your appointment." },
    ],
    modern:  [
      { title: "{name} | Modern Hair Salon in {city}", description: "{name} is {city}'s go-to salon for precision {service1} and {service2}. Expert stylists, transparent pricing, real results. Book online today." },
      { title: "{name} — {city} Salon | {service1} Specialists", description: "Sharp, modern results at {name} in {city}. Specializing in {service1} and {service2}. Easy online booking and consistent results every visit." },
    ],
    boho:    [
      { title: "{name} | Creative Salon in {city}", description: "{city}'s most spirited salon. {name} specializes in {service1}, {service2} & holistic beauty. Book your creative transformation today." },
      { title: "{name} — Natural Beauty Salon | {city}", description: "Authentic, nature-inspired beauty at {name} in {city}. Expert {service1} and {service2} with organic techniques. Schedule your visit." },
    ],
    classic: [
      { title: "{name} | Trusted Hair Salon in {city}", description: "{city}'s trusted salon for {service1} and {service2}. {name} delivers consistent, expert results with personal service clients return for year after year." },
      { title: "{name} — Classic Salon in {city}", description: "Generations of great hair at {name} in {city}. Professional {service1}, {service2} and more. Book with our experienced team today." },
    ],
  },
  spa: {
    luxury:  [
      { title: "{name} | Luxury Spa in {city}", description: "Surrender to serenity at {name} — {city}'s most extraordinary wellness sanctuary. Offering {service1}, {service2} & more. Reserve your escape today." },
      { title: "{name} — Premier Wellness Spa | {city}", description: "{city}'s most refined spa experience. {name} offers bespoke {service1} and {service2} for guests who expect the exceptional. Book your session." },
    ],
    modern:  [
      { title: "{name} | Results-Driven Spa in {city}", description: "Science-backed wellness at {name} in {city}. Expert {service1} and {service2} with evidence-based technique. Book your session today." },
      { title: "{name} — {city} Wellness Spa | {service1}", description: "Real relaxation. Real results. {name} offers {service1}, {service2} and more in {city}. Efficient, effective, and honestly priced. Book now." },
    ],
    boho:    [
      { title: "{name} | Holistic Spa in {city}", description: "Reconnect with yourself at {name} — {city}'s most soulful wellness destination. Offering {service1}, {service2} & earth-inspired rituals. Book today." },
      { title: "{name} — Natural Wellness Spa | {city}", description: "Ancient wisdom. Modern sanctuary. {name} in {city} offers {service1}, {service2} and holistic treatments with organic products. Begin your journey." },
    ],
    classic: [
      { title: "{name} | Trusted Spa in {city}", description: "{city}'s most trusted wellness sanctuary. {name} offers {service1}, {service2} and expert therapeutic treatments. Book your session with our experienced team." },
      { title: "{name} — {city} Day Spa | Wellness & Relaxation", description: "Timeless healing at {name} in {city}. Professional {service1}, {service2}, and a warm welcome that keeps guests returning. Book today." },
    ],
  },
  barbershop: {
    luxury:  [
      { title: "{name} | Premium Barbershop in {city}", description: "{city}'s finest barbershop experience. {name} offers expert {service1}, {service2} & gentleman's grooming in a distinguished setting. Book today." },
      { title: "{name} — Gentleman's Grooming | {city}", description: "Precision grooming for the discerning man. {name} in {city} specializes in {service1} and {service2} with master barbers. Reserve your appointment." },
    ],
    modern:  [
      { title: "{name} | Barbershop in {city} | Fades & Cuts", description: "Sharp cuts, clean fades, zero compromise. {name} is {city}'s most skilled barbershop for {service1} and {service2}. Book your appointment online." },
      { title: "{name} — {city} Barbershop | {service1} Specialists", description: "Precision {service1} and {service2} at {name} in {city}. Expert barbers, honest pricing, and results you can count on. Book now." },
    ],
    boho:    [
      { title: "{name} | Creative Barbershop in {city}", description: "Express your style at {name} — {city}'s most creative barbershop. Specializing in {service1}, {service2} & expressive cuts. Book your visit." },
      { title: "{name} — {city} Barbershop | Your Style, Your Rules", description: "Bold cuts for bold personalities. {name} in {city} offers {service1}, {service2} and creative grooming. Find your look. Book today." },
    ],
    classic: [
      { title: "{name} | Classic Barbershop in {city}", description: "{city}'s most trusted barbershop. {name} delivers {service1}, {service2} and traditional grooming with consistency clients rely on. Book your appointment." },
      { title: "{name} — Traditional Barber | {city}", description: "Time-honored craft at {name} in {city}. Expert {service1} and {service2} from barbers who care about getting it right, every single time. Book now." },
    ],
  },
  "beauty-clinic": {
    luxury:  [
      { title: "{name} | Luxury Beauty Clinic in {city}", description: "Advanced aesthetics at the highest level. {name} in {city} offers elite {service1}, {service2} & bespoke skin treatments. Book your consultation." },
      { title: "{name} — Premium Skin Clinic | {city}", description: "Where science elevates beauty. {name} delivers {service1} and {service2} in {city} with clinical precision and exceptional personal care. Reserve today." },
    ],
    modern:  [
      { title: "{name} | Results-Driven Skin Clinic in {city}", description: "Evidence-based skincare at {name} in {city}. Clinical {service1}, {service2} and proven protocols. Real results you can measure. Book your consultation." },
      { title: "{name} — {city} Beauty Clinic | {service1}", description: "Clinically proven. Visibly different. {name} offers {service1} and {service2} in {city} backed by science. Book your skin assessment today." },
    ],
    boho:    [
      { title: "{name} | Holistic Beauty Clinic in {city}", description: "Clean beauty, clinical results at {name} in {city}. Natural {service1}, {service2} & wellness-led skin treatments. Book your glow journey today." },
      { title: "{name} — Natural Skin Clinic | {city}", description: "Where wellness meets skin science. {name} in {city} offers {service1}, {service2} and nature-inspired clinical treatments. Begin your journey." },
    ],
    classic: [
      { title: "{name} | Trusted Beauty Clinic in {city}", description: "Years of trusted skincare expertise at {name} in {city}. Professional {service1}, {service2} and consistent results from an experienced clinical team." },
      { title: "{name} — {city} Skin Clinic | Expert Care", description: "Professional skin care with a personal touch. {name} in {city} delivers {service1}, {service2} and expert guidance. Book your appointment today." },
    ],
  },
  "nail-studio": {
    luxury:  [
      { title: "{name} | Luxury Nail Studio in {city}", description: "Where nails become wearable art. {name} in {city} offers elite {service1}, {service2} & couture nail artistry. Book your appointment today." },
      { title: "{name} — Premium Nail Salon | {city}", description: "Elevated nail experiences at {name} in {city}. Master nail artists specializing in {service1} and {service2}. Reserve your visit today." },
    ],
    modern:  [
      { title: "{name} | Nail Studio in {city} | Precision Nails", description: "Precision nails that last. {name} in {city} offers {service1}, {service2} and flawless nail services with expert technique. Book online today." },
      { title: "{name} — {city} Nail Studio | {service1} & More", description: "Clean lines. Statement nails. {name} in {city} delivers {service1}, {service2} and more with technical excellence. Book your appointment." },
    ],
    boho:    [
      { title: "{name} | Creative Nail Studio in {city}", description: "Your nails, your canvas. {name} in {city} specializes in {service1}, {service2} & expressive nail art. Book your creative appointment today." },
      { title: "{name} — Nail Art Studio | {city}", description: "Wild, free, beautifully crafted. {name} offers {service1}, {service2} & unique nail designs in {city}. Book your creative session." },
    ],
    classic: [
      { title: "{name} | Nail Studio in {city} | Trusted Results", description: "{city}'s trusted nail studio. {name} delivers {service1}, {service2} and flawless nail services with the consistency clients return for. Book today." },
      { title: "{name} — Classic Nails | {city}", description: "Timeless, flawless nails at {name} in {city}. Expert {service1} and {service2} from experienced nail technicians who always get it right. Book now." },
    ],
  },
};

// ─── MAIN ENGINE ──────────────────────────────────────────

export function generateCopy(input: SalonInput): GeneratedOutput {
  const { name, city, services, style, businessType = "salon" } = input;
  const s = style as Style;
  const bt = businessType as BT;
  const meta = BIZ_META[bt];
  const seed = hash(name + city + style + bt + services.join(","));

  const service1 = services[0] ?? "our services";
  const service2 = services[1] ?? services[0] ?? "beauty treatments";
  const serviceList =
    services.length > 2
      ? `${services.slice(0, -1).join(", ")}, and ${services[services.length - 1]}`
      : services.join(" and ") || "our professional services";

  const v: Record<string, string> = {
    name, city, service1, service2, serviceList,
    term: meta.term,
    clientTerm: meta.clientTerm,
    expTerm: meta.expTerm,
  };

  const hero = {
    headline:    fill(pick(HEADLINES[bt][s],    seed, 0), v),
    subheadline: fill(pick(SUBHEADLINES[bt][s], seed, 1), v),
    tagline:     fill(pick(TAGLINES[bt][s],     seed, 2), v),
  };

  const about = fill(pick(ABOUT[bt][s], seed, 3), v);

  const serviceItems: ServiceItem[] = services.map((svc) => {
    const key = matchKey(svc);
    const map = SERVICE_DESC[bt];
    const desc = map[key] ?? map.default;
    return { name: svc, description: fill(desc, v) };
  });

  const testimonials = pickN(TESTIMONIALS[bt], 3, seed, 10).map((t) => ({
    quote:  fill(t.quote,  v),
    author: t.author,
  }));

  const faq = pickN(FAQS[bt], 5, seed, 20).map((f) => ({
    question: fill(f.question, v),
    answer:   fill(f.answer,   v),
  }));

  const ctaRaw = pick(CTAS[bt][s], seed, 30);
  const cta = { headline: fill(ctaRaw.headline, v), buttonText: fill(ctaRaw.buttonText, v) };

  const seoRaw = pick(SEO[bt][s], seed, 40);
  const seo = { title: fill(seoRaw.title, v), description: fill(seoRaw.description, v) };

  return { hero, about, services: serviceItems, testimonials, faq, cta, seo };
}
