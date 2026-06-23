import { SalonInput, GeneratedOutput, ServiceItem, Testimonial, FAQItem } from "./types";

type Style = "luxury" | "modern" | "boho" | "classic";

// ─── Deterministic seed ───────────────────────────────────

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

// ─── HERO ─────────────────────────────────────────────────

const HEADLINES: Record<Style, string[]> = {
  luxury: [
    "{name} — Where Every Detail Is an Art Form",
    "Indulge in {city}'s Most Elevated Salon Experience",
    "The Gold Standard of Beauty in {city}",
    "Uncompromising Luxury. Unmatched Results.",
    "Refined Beauty for the Most Discerning Client",
    "Excellence in Every Strand — {name}",
  ],
  modern: [
    "Your Best Hair. Delivered — {name}",
    "Precision. Innovation. {city}'s Premier Salon.",
    "Step In Different. Walk Out Unforgettable.",
    "Modern Techniques. Transformative Results.",
    "{name} — {city}'s Most Forward-Thinking Salon",
    "Bold Results Start With a Great Conversation",
  ],
  boho: [
    "Beauty That Moves With You — {name}",
    "Where Free Spirits Come to Flourish",
    "Naturally Gorgeous. Authentically You.",
    "{city}'s Most Spirited Salon Experience",
    "Color as Unique as Your Story",
    "Wild Beauty, Crafted With Intention",
  ],
  classic: [
    "{name} — The Salon {city} Has Always Trusted",
    "Timeless Beauty. Generations of Excellence.",
    "Classic Craft. Flawless Finish. Every Time.",
    "Where Tradition and Expertise Meet",
    "Quality That Speaks for Itself — {name}",
    "The Art of Beautiful Hair, Perfected Over Time",
  ],
};

const SUBHEADLINES: Record<Style, string[]> = {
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
};

const TAGLINES: Record<Style, string[]> = {
  luxury: ["Beauty Elevated", "The Art of You", "Excellence, Always", "Where Beauty Begins"],
  modern: ["Style Forward", "Precision & Purpose", "Your Look, Perfected", "Own the Room"],
  boho: ["Be Beautifully You", "Wild & Wonderful", "Natural Beauty, Amplified", "Radiate Freely"],
  classic: ["Trusted. Timeless. True.", "Classic Never Fades", "Heritage & Craft", "Beautifully Yours"],
};

// ─── ABOUT ────────────────────────────────────────────────

const ABOUT: Record<Style, string[]> = {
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
};

// ─── SERVICE DESCRIPTIONS ─────────────────────────────────

const KEYWORDS: Record<string, string[]> = {
  balayage:   ["balayage", "baylage", "balyage", "hand painted", "sun-kissed"],
  color:      ["color", "colour", "coloring", "colouring", "dye", "dyeing"],
  highlights: ["highlight", "foil", "partial", "full highlight"],
  haircut:    ["haircut", "cut", "trim", "hair cut"],
  blowout:    ["blowout", "blow dry", "blowdry", "blow out", "blowdry", "style", "styling"],
  extensions: ["extension", "extensions", "hair extension"],
  keratin:    ["keratin", "brazilian", "smoothing", "straightening"],
  facial:     ["facial", "skin", "skincare", "hydrafacial", "peel"],
  makeup:     ["makeup", "make-up", "bridal makeup", "airbrush"],
  waxing:     ["wax", "waxing", "brow wax", "eyebrow wax"],
  nails:      ["nail", "nails", "manicure", "pedicure", "gel", "acrylic"],
  massage:    ["massage", "scalp massage", "head massage"],
  brows:      ["brow", "eyebrow", "brow tint", "brow lamination", "lamination"],
  lashes:     ["lash", "lashes", "eyelash", "lash extension", "lash lift"],
};

function matchKey(service: string): string {
  const lower = service.toLowerCase();
  for (const [key, words] of Object.entries(KEYWORDS)) {
    if (words.some((w) => lower.includes(w))) return key;
  }
  return "default";
}

const SERVICE_DESC: Record<Style, Record<string, string>> = {
  luxury: {
    balayage:   "Our signature hand-painted balayage creates luminous, dimensional color that catches every light. Each placement is custom-designed for your bone structure, skin tone, and lifestyle — resulting in a naturally radiant finish that grows out seamlessly.",
    color:      "Color at {name} is a full sensory experience. Our senior colorists use premium, low-toxicity formulas to achieve the exact hue you envision — with extraordinary depth, richness, and long-lasting vibrancy that holds between visits.",
    highlights: "Precision-foiled highlights crafted to enhance your natural beauty. We select tones that harmonize with your skin and existing color, creating multi-dimensional luminosity that looks naturally sun-kissed — never artificial.",
    haircut:    "Every cut begins with a thorough consultation and concludes with a flawless finish. Our master stylists sculpt each haircut around your face shape, texture, and vision — delivering a silhouette that's elevated and effortlessly wearable.",
    blowout:    "Leave looking camera-ready with our signature blowout — a meticulous style that lasts. Whether sleek and polished or voluminous and bouncy, we tailor every finish to your hair type and personal aesthetic.",
    extensions: "Our extension services are sourced from premium human hair and applied with invisible, scalp-friendly methods. The result? Seamless length and volume that no one needs to know isn't naturally yours.",
    keratin:    "Reclaim smooth, frizz-free hair with our professional keratin treatment. Using high-quality formulas that nourish as they smooth, we restore your hair's natural shine while dramatically reducing your daily styling time.",
    facial:     "Our signature facials are personalized to your skin's unique needs — targeting hydration, clarity, or luminosity with premium skincare lines. Visible results that last well beyond your appointment.",
    makeup:     "From editorial glamour to flawless everyday looks, our makeup artists work with luxury performance-grade products to ensure your look photographs beautifully and holds from morning to midnight.",
    waxing:     "Precise and gentle, our waxing services use premium formulas kind to sensitive skin. Perfectly defined brows and silky-smooth results — every single visit, without exception.",
    nails:      "Immaculate nails deserve exceptional care. Premium products and meticulous technique create long-lasting, flawless finishes — from understated classics to bold, expressive designs.",
    massage:    "A restorative scalp massage that melts tension and stimulates circulation — the perfect complement to any appointment. Expert, purposeful pressure that leaves you feeling profoundly relaxed.",
    brows:      "Beautifully shaped brows frame the face like nothing else. Our brow specialists sculpt and define using premium techniques, creating an arch perfectly calibrated to your features and personal style.",
    lashes:     "Luscious lash services applied with precision and care — from natural enhancement to full, dramatic volume. Our specialist blends seamlessly for a look that's undeniably beautiful and entirely yours.",
    default:    "Experience this service elevated to its finest expression at {name}. Our specialists bring deep expertise and a meticulous eye for detail, ensuring results that exceed every expectation.",
  },
  modern: {
    balayage:   "Precision balayage with clean, intentional placement and seamless blending. We use advanced clay lighteners and toning systems to achieve bright, on-brief results that look exactly as planned — because they are.",
    color:      "Color that lasts, looks incredible, and hits your target on the first appointment. We use advanced color science and transparent mixing — no guessing, no hoping, just the shade you actually came in for.",
    highlights: "Strategic highlights that create movement and brightness without looking overdone. We specialize in placement that works with your natural growth pattern for a low-maintenance, high-impact result.",
    haircut:    "Sharp, intentional cuts designed for your actual lifestyle. Every haircut should work as well on day 7 as day 1. Clean lines, confident shapes, real results you can maintain.",
    blowout:    "A fast, flawless blowout that sets you up for the week. Volume where you need it, smoothness where you want it, hold that actually survives your schedule.",
    extensions: "Lightweight, natural-looking extensions applied for seamless integration. We match your texture with precision and protect your natural hair — no one needs to know.",
    keratin:    "Our keratin treatments deliver. Less frizz, more shine, faster mornings. High-performance formulas with real smoothing results — and no compromise on hair health.",
    facial:     "Results-driven facials powered by clinical-grade ingredients. We assess your skin before every treatment and customize accordingly — targeted solutions that actually move the needle.",
    makeup:     "Clean, editorial, or classic — executed with precision. High-performance products and efficient technique for looks that photograph well and hold from morning to last call.",
    waxing:     "Fast, precise, and done right. Our waxing services prioritize accuracy and minimal discomfort — because great brows shouldn't require a recovery period.",
    nails:      "Clean, polished nails from formulas that actually last. We focus on prep and application precision so your manicure stays flawless for as long as possible.",
    massage:    "A targeted scalp treatment that improves circulation, relieves tension, and conditions the scalp — backed by technique, not just vibes.",
    brows:      "Precisely shaped brows that balance and define your features. We work with your natural growth and face shape to find your most flattering arch — then make it happen.",
    lashes:     "Precise lash application using lightweight, premium materials. We match your lash style to your eye shape for a result that enhances without overwhelming.",
    default:    "We deliver this service with skill, efficiency, and zero unnecessary steps. Clear results, honest consultation, and a finish you'll be proud to walk out with.",
  },
  boho: {
    balayage:   "Sun-drenched, effortlessly lived-in color painted by hand and inspired by nature. Our balayage grows out beautifully with zero awkward phases — free-spirited color that moves as freely as you do.",
    color:      "Color inspired by the earth — warm, wild, and beautifully rich. We use nourishing, low-chemical formulas to achieve tones that honor your natural beauty while adding depth and warmth that's entirely yours.",
    highlights: "Soft, dreamy highlights that dance through your hair like sunlight through leaves. Layered tones and textures for a result that's effortlessly gorgeous and full of life.",
    haircut:    "A cut that moves with you. We embrace your hair's natural texture — shaping it to flow freely, whether that means a breezy shag, a tousled lob, or something entirely your own.",
    blowout:    "A breezy, lived-in blowout that enhances your natural texture without taming your wild side. Light hold, natural movement, all-day energy.",
    extensions: "Extensions that blend so naturally, even you'll forget they're there. Ethically sourced hair that honors yours — adding length and volume that genuinely feels like a part of you.",
    keratin:    "A gentle smoothing treatment that tames frizz while keeping your hair's natural movement and soul intact. Beautiful hair that doesn't have to sacrifice its personality.",
    facial:     "A botanical facial experience as grounding as it is glowing. Nature-inspired skincare rituals that restore your skin's natural radiance — pure, effective, deeply nourishing.",
    makeup:     "Makeup that feels like a second skin — fresh, organic, subtly stunning. We work with your features, using clean-beauty products that enhance without masking what makes you beautiful.",
    waxing:     "Gentle, natural wax formulas that care for your skin the way we care for the planet. Precise, kind, and effective — every single time.",
    nails:      "Earth-toned, botanical-inspired nails that express your personality without compromise. Non-toxic formulas and designs that feel as good as they look.",
    massage:    "A grounding, meditative scalp ritual that reconnects you with your body. Herbal-infused oils and intuitive pressure to restore calm and promote healthy growth.",
    brows:      "Soft, wild, naturally sculpted brows that frame your face without forcing it. We shape with intention and honor your natural growth — great brows should look like yours.",
    lashes:     "Wispy, natural lash enhancements that feel as free as you are. We create looks that enhance your natural beauty without the heaviness — effortless and utterly you.",
    default:    "This service, delivered with soul. We bring creativity, care, and organic energy to everything we do — honoring your individuality every step of the way.",
  },
  classic: {
    balayage:   "Our classic balayage uses time-tested hand-painting methods refined over years of practice. Dimensional, natural-looking color that clients return for again and again — because it simply never goes out of style.",
    color:      "Rich, true-to-life color applied with the patience and precision that only experience delivers. We understand your hair's history and structure before formulating — ensuring results that are consistent, beautiful, and lasting.",
    highlights: "Traditional foil highlights executed with care and precision our long-term clients rely on. Brightness that complements, never overwhelms — classic, beautiful, and timelessly you.",
    haircut:    "A proper haircut done properly. We take the time to understand how you wear your hair and what will make your life easier — then cut with the experienced eye that only years of dedicated practice delivers.",
    blowout:    "A smooth, polished blowout done the right way — with quality tools, proper technique, and the unhurried attention your hair deserves. Refined, never rushed.",
    extensions: "Extension services installed with precision and care, using trusted methods known for their natural integration and gentle approach. The length and volume you've wanted — done right.",
    keratin:    "A professional smoothing treatment delivering the silky, frizz-free results our clients have relied on for years. Expertly applied to protect your hair while providing long-lasting smoothness.",
    facial:     "Classic facial treatments performed with skilled hands and proven formulas. Consistent, expert skincare that shows results not just after one session, but steadily over time.",
    makeup:     "Polished, camera-ready makeup applied with a practiced hand. Looks that photograph beautifully and stand the test of a long day — classic, flattering, always appropriate.",
    waxing:     "Reliable, expert waxing performed the same excellent way every time. We've perfected our technique so you can trust the results — precise, clean, and comfortable.",
    nails:      "A proper manicure done with care, attention to detail, and quality products that hold. Nails that look great from day one to day fourteen.",
    massage:    "A therapeutic scalp massage rooted in tradition and delivered with expertise. Tension-releasing, circulation-boosting, deeply relaxing — the perfect addition to any appointment.",
    brows:      "Perfectly groomed brows shaped with a classic eye for symmetry and balance. We take great brows seriously — because they frame the face like nothing else.",
    lashes:     "Classic lash services applied with precision and care. Natural-looking enhancements that open the eye and complement your features without overpowering them.",
    default:    "This service offered with the consistency and care that defines everything at {name}. Our experienced team brings years of focused practice to every single appointment.",
  },
};

// ─── TESTIMONIALS ─────────────────────────────────────────

const TESTIMONIALS: Record<Style, Testimonial[]> = {
  luxury: [
    { quote: "I've been to salons all over {city} and nothing compares to {name}. The attention to detail, the way they truly listen — my {service1} came out exactly as I imagined, and I've received compliments every single day since.", author: "Camille R." },
    { quote: "I have incredibly high standards for beauty services, and {name} meets every one of them. My stylist spent nearly 20 minutes on consultation before touching my hair. That kind of care is rare — and the results showed it completely.", author: "Natasha M." },
    { quote: "My entire bridal party came to {name} and every single one of us was absolutely stunning. The level of professionalism, the skill, the product quality — it was a flawless experience from start to finish.", author: "Sophia L." },
    { quote: "{name} completely transformed the way I think about salon visits. What I thought would be a simple appointment turned into a full consultation that changed my entire look for the better. I'm obsessed.", author: "Isabella F." },
    { quote: "The most thorough hair consultation I've ever received — and I've been going to salons for 20 years. {name} combines technical expertise with genuine care in a way that's genuinely rare. Worth every penny.", author: "Victoria S." },
    { quote: "I was nervous to try a new salon but a friend swore by {name}. She was right. My stylist understood exactly what I wanted and delivered something even more beautiful. Already booked for next month.", author: "Margaux D." },
  ],
  modern: [
    { quote: "Finally a salon in {city} that gets it. No fluff, no unnecessary upsells — just expert work and honest communication. My {service1} was exactly what I asked for, done in less time than expected.", author: "Jordan T." },
    { quote: "I've been going to {name} for six months and my hair has never looked better. They're consistent, skilled, and keep notes on what you liked from your last appointment. That's what keeps me coming back.", author: "Alex K." },
    { quote: "{name} is the salon I recommend to everyone. Clean space, talented stylists, zero attitude. My {service1} came out sharp and exactly on-brief. This is what a modern salon should be.", author: "Taylor M." },
    { quote: "Switched to {name} after a bad experience elsewhere and the difference was immediate. They asked the right questions, explained their process, and nailed my color. No guessing — just results.", author: "Reese W." },
    { quote: "I travel constantly and {name} in {city} is the first salon I've found that I actually miss when I'm away. Consistent results, transparent pricing, and a team that genuinely cares about great work.", author: "Morgan H." },
  ],
  boho: [
    { quote: "I walked into {name} feeling disconnected from my look and left feeling completely myself again. My stylist just got it — the vibe I was going for, the freedom I wanted. The {service1} was absolutely stunning.", author: "Willow A." },
    { quote: "The energy at {name} is unlike any salon in {city}. It feels like visiting a creative friend who happens to be incredibly talented. My color is always dreamy, always unique, always gets so many compliments.", author: "Sage B." },
    { quote: "I asked for something different and {name} delivered something extraordinary. My stylist listened deeply, offered real input, and created a look that actually reflects who I am. I've never felt more like myself.", author: "River C." },
    { quote: "I was tired of salons trying to fit me into a box. {name} is the opposite — they celebrate what makes you different and build your look around it. My {service1} was creative, beautiful, and totally me.", author: "Luna D." },
    { quote: "The only salon in {city} that truly feels like a community. Everyone is warm, genuine, and wildly talented. My hair has never been happier — or more adventurous.", author: "Fern E." },
  ],
  classic: [
    { quote: "I've been a client of {name} for over a decade and the quality has never wavered. Every appointment feels like coming home — familiar, warm, consistently excellent. My {service1} is always exactly what I need.", author: "Margaret B." },
    { quote: "{name} is the kind of salon that {city} is lucky to have. Experienced team, personal service, reliably beautiful results. I wouldn't trust my hair to anyone else — and I never have to.", author: "Dorothy C." },
    { quote: "I've sent my mother, my daughter, and my closest friends to {name} and every one has become a regular. That's the highest compliment I know how to give — true talent and real, lasting care.", author: "Eleanor H." },
    { quote: "When I find something that works, I stick with it. I've been sticking with {name} for years. Consistent quality, wonderful staff, and the honest service that's genuinely hard to find anywhere else.", author: "Patricia M." },
    { quote: "My stylist at {name} has known my hair for years. There's something irreplaceable about that familiarity — they know what works, what doesn't, and exactly how to make me look my best.", author: "Sandra W." },
  ],
};

// ─── FAQ ──────────────────────────────────────────────────

const FAQS: Record<Style, FAQItem[]> = {
  luxury: [
    { question: "How far in advance should I book?", answer: "We recommend booking 2–3 weeks ahead, especially for color services and special occasions. Our online booking is available 24/7, or our team is happy to assist with scheduling by phone." },
    { question: "Do you offer consultations before the appointment?", answer: "All first-time clients receive a thorough consultation at the start of their visit. For complex color services, we also offer complimentary phone or virtual pre-consultations. Your vision matters, and we want to fully understand it before we begin." },
    { question: "What brands and products do you use?", answer: "We exclusively use premium, professional-grade product lines — selected for their performance, ingredient quality, and results. Your stylist will share exactly what was used so you can maintain your look at home." },
    { question: "What is your cancellation policy?", answer: "We ask for 48 hours notice for cancellations or reschedules out of respect for our team's time. Cancellations within 24 hours may be subject to a 50% service fee. We appreciate your understanding." },
    { question: "Can I request a specific stylist?", answer: "Absolutely — and we encourage it. You may request any member of our team when booking, and we'll do our best to honor all preferences. Building a trusted relationship with your stylist is something we genuinely value." },
    { question: "What should I bring to my first color appointment?", answer: "Inspiration photos are always helpful. Wear comfortable, easily removable clothing, and arrive with your hair in its natural, product-free state so we can best assess your starting point and plan accordingly." },
    { question: "Do you accommodate sensitivities or allergies?", answer: "Always. Please mention any sensitivities, allergies, or special needs when booking. We take every request seriously and will work with you to ensure your experience is both safe and exceptional." },
  ],
  modern: [
    { question: "How do I book an appointment?", answer: "Online booking is the fastest option — available 24/7. You can also text or call us directly. We'll confirm your appointment within the hour." },
    { question: "How long will my appointment take?", answer: "Haircuts typically run 45–60 minutes. Color services range from 1.5 to 3+ hours depending on complexity. We give you an honest time estimate at booking — no surprises." },
    { question: "What if I'm not happy with the result?", answer: "We stand behind our work. If something isn't right, contact us within 7 days and we'll make it right — no questions asked. Your satisfaction is non-negotiable for us." },
    { question: "Do you have transparent pricing?", answer: "Yes. Our prices reflect skill level and time involved. Full pricing is on our website, and we'll confirm the cost during booking. No hidden fees, no bait-and-switch — ever." },
    { question: "Can you match a color from a photo?", answer: "We'll always be honest about what's achievable in one session. Some results require multiple visits to achieve safely, and we'll lay out a realistic plan so you know exactly what to expect before we start." },
    { question: "Do you consult before starting?", answer: "Every appointment begins with a consultation — no exceptions. We ask questions, review inspiration photos if you have them, and give you our honest professional assessment before picking up a single tool." },
    { question: "Is parking available?", answer: "Yes — convenient parking is right next to the salon. We're also easily accessible via public transit for those who prefer it." },
  ],
  boho: [
    { question: "Do I need to know exactly what I want before coming in?", answer: "Not at all! Come with a feeling or a general direction — we'll have a real conversation and help you get there. We actually love it when clients trust us to collaborate creatively." },
    { question: "Are your products natural or organic?", answer: "We prioritize low-toxicity, nature-inspired products and are always adding clean options to our lineup. Ask your stylist and we'll tell you exactly what's in everything we use — always transparent." },
    { question: "What makes {name} different from other salons in {city}?", answer: "We genuinely care about you as a person — not just a booking. We bring a creative, collaborative energy to everything we do, we never pressure anyone into services they don't need, and the work we produce actually reflects who you are." },
    { question: "How do I maintain my color between visits?", answer: "We'll give you personalized aftercare advice after every appointment. In general: sulfate-free shampoo, weekly deep conditioning, and UV protection for color-treated hair. We carry everything you need in our retail space." },
    { question: "How should I prepare for my first appointment?", answer: "Come as you are. Wear something comfortable, bring a few photos if you have them, and arrive ready to have a great conversation. We'll take care of the rest — and have fun doing it." },
    { question: "Do you take walk-ins?", answer: "We welcome walk-ins based on stylist availability. For complex color or extension services, we'd love for you to book ahead so we can give your vision the time and space it deserves." },
    { question: "Can I bring kids?", answer: "Of course! {name} is a warm, welcoming space for everyone. We offer children's cuts and love working with clients of all ages." },
  ],
  classic: [
    { question: "How long have you been in business?", answer: "{name} has been serving {city} for many years, building relationships and a reputation built entirely on quality and consistency. We're proud of the trust our clients place in us — and we never take it for granted." },
    { question: "Can I always book the same stylist?", answer: "Absolutely, and we encourage it. We believe in long-term relationships between clients and stylists — that continuity makes for better results and a far more personal experience every single visit." },
    { question: "What's included in a consultation?", answer: "A thorough conversation about your hair history, lifestyle, and goals — plus our honest professional assessment of what's achievable. We never rush a consultation because it's the foundation of everything that follows." },
    { question: "Do you offer senior or student discounts?", answer: "Yes — please ask about our available discounts when booking. We've always believed great hair should be accessible, and we're happy to accommodate wherever we can." },
    { question: "How often should I come in?", answer: "For haircuts, typically every 6–8 weeks. For color, every 6–10 weeks depending on the service. Your stylist will give you a personalized recommendation at the end of every appointment." },
    { question: "What if I'm unhappy with a service?", answer: "Please let us know right away. Client satisfaction has always been our priority and we will always work to make things right. Your trust means everything to us — and we protect it." },
    { question: "Is there parking nearby?", answer: "Yes — there's convenient parking available for all our clients. If you have any trouble finding us, don't hesitate to call and we'll guide you in personally." },
  ],
};

// ─── CTA ──────────────────────────────────────────────────

const CTAS: Record<Style, Array<{ headline: string; buttonText: string }>> = {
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
};

// ─── SEO ──────────────────────────────────────────────────

const SEO: Record<Style, Array<{ title: string; description: string }>> = {
  luxury:  [
    { title: "{name} | Luxury Salon in {city}", description: "Experience {city}'s premier luxury salon — {name}. Specializing in {service1}, {service2} & more. Book your elevated beauty experience today." },
    { title: "{name} — Premium Hair & Beauty | {city}", description: "Discover {city}'s most exclusive hair salon. {name} offers bespoke {service1} and {service2} by master stylists. Reserve your appointment." },
  ],
  modern:  [
    { title: "{name} | Modern Hair Salon in {city}", description: "{name} is {city}'s go-to salon for precision {service1} and {service2}. Expert stylists, transparent pricing, real results. Book online today." },
    { title: "{name} — {city} Salon | {service1} Specialists", description: "Sharp, modern results at {name} in {city}. Specializing in {service1} and {service2}. Easy online booking and no-surprise pricing." },
  ],
  boho:    [
    { title: "{name} | Creative Salon in {city}", description: "{city}'s most spirited salon. {name} specializes in {service1}, {service2} & holistic beauty. Book your creative transformation today." },
    { title: "{name} — Natural Beauty Salon | {city}", description: "Authentic, nature-inspired beauty at {name} in {city}. Expert {service1} and {service2} with clean, organic products. Schedule your visit." },
  ],
  classic: [
    { title: "{name} | Trusted Hair Salon in {city}", description: "{city}'s trusted salon for {service1} and {service2}. {name} delivers consistent, expert results with personal service clients return for year after year." },
    { title: "{name} — Classic Salon in {city}", description: "Generations of great hair at {name} in {city}. Professional {service1}, {service2} and more. Book with our experienced team today." },
  ],
};

// ─── MAIN ENGINE ──────────────────────────────────────────

export function generateCopy(input: SalonInput): GeneratedOutput {
  const { name, city, services, style } = input;
  const s = style as Style;
  const seed = hash(name + city + style + services.join(","));

  const service1 = services[0] ?? "hair services";
  const service2 = services[1] ?? services[0] ?? "beauty treatments";
  const serviceList =
    services.length > 2
      ? `${services.slice(0, -1).join(", ")}, and ${services[services.length - 1]}`
      : services.join(" and ") || "hair and beauty services";

  const v: Record<string, string> = { name, city, service1, service2, serviceList };

  const hero = {
    headline:    fill(pick(HEADLINES[s],    seed, 0), v),
    subheadline: fill(pick(SUBHEADLINES[s], seed, 1), v),
    tagline:     fill(pick(TAGLINES[s],     seed, 2), v),
  };

  const about = fill(pick(ABOUT[s], seed, 3), v);

  const serviceItems: ServiceItem[] = services.map((svc) => {
    const key = matchKey(svc);
    const map = SERVICE_DESC[s];
    return {
      name: svc,
      description: fill(map[key] ?? map.default, v),
    };
  });

  const testimonialPool = TESTIMONIALS[s];
  const testimonials = pickN(testimonialPool, 3, seed, 10).map((t) => ({
    quote:  fill(t.quote,  v),
    author: t.author,
  }));

  const faqPool = FAQS[s];
  const faq = pickN(faqPool, 5, seed, 20).map((f) => ({
    question: fill(f.question, v),
    answer:   fill(f.answer,   v),
  }));

  const ctaRaw = pick(CTAS[s], seed, 30);
  const cta = { headline: fill(ctaRaw.headline, v), buttonText: fill(ctaRaw.buttonText, v) };

  const seoRaw = pick(SEO[s], seed, 40);
  const seo = { title: fill(seoRaw.title, v), description: fill(seoRaw.description, v) };

  return { hero, about, services: serviceItems, testimonials, faq, cta, seo };
}
