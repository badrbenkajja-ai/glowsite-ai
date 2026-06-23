import { SalonInput, GeneratedOutput } from "./types";

type Style = "luxury" | "modern" | "boho" | "classic";
type BT = "salon" | "spa" | "barbershop" | "beauty-clinic" | "nail-studio";

interface Theme {
  bg: string;
  bgAlt: string;
  surface: string;
  surfaceAlt: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  text: string;
  textSoft: string;
  textMuted: string;
  border: string;
  headingFont: string;
  bodyFont: string;
  headingWeight: string;
  radius: string;
  heroGradient: string;
  ctaGradient: string;
}

const THEMES: Record<Style, Theme> = {
  luxury: {
    bg: "#0A0A0A",
    bgAlt: "#111111",
    surface: "#141414",
    surfaceAlt: "#1A1A1A",
    accent: "#D4AF37",
    accentLight: "#F5E7A1",
    accentDark: "#B8941F",
    text: "#FFFFFF",
    textSoft: "rgba(255,255,255,0.75)",
    textMuted: "#A1A1AA",
    border: "rgba(212,175,55,0.15)",
    headingFont: "'Playfair Display', Georgia, serif",
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    headingWeight: "700",
    radius: "4px",
    heroGradient: "linear-gradient(135deg, #0A0A0A 0%, #141414 50%, #0A0A0A 100%)",
    ctaGradient: "linear-gradient(135deg, #141414, #1A1A1A)",
  },
  modern: {
    bg: "#FFFFFF",
    bgAlt: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceAlt: "#F1F5F9",
    accent: "#2563EB",
    accentLight: "#DBEAFE",
    accentDark: "#1D4ED8",
    text: "#0F172A",
    textSoft: "#334155",
    textMuted: "#64748B",
    border: "rgba(226,232,240,1)",
    headingFont: "'Inter', system-ui, sans-serif",
    bodyFont: "'Inter', system-ui, sans-serif",
    headingWeight: "800",
    radius: "12px",
    heroGradient: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%)",
    ctaGradient: "linear-gradient(135deg, #1E40AF, #2563EB)",
  },
  boho: {
    bg: "#FDF6EE",
    bgAlt: "#FAF0E4",
    surface: "#FFFFFF",
    surfaceAlt: "#FDF6EE",
    accent: "#C2622D",
    accentLight: "#FDDBB4",
    accentDark: "#9D4E22",
    text: "#2C1A0E",
    textSoft: "#5C3D26",
    textMuted: "#8B6A4A",
    border: "rgba(194,98,45,0.15)",
    headingFont: "'Playfair Display', Georgia, serif",
    bodyFont: "'Lato', system-ui, sans-serif",
    headingWeight: "700",
    radius: "20px",
    heroGradient: "linear-gradient(135deg, #FDF6EE 0%, #FDDBB4 50%, #FDF6EE 100%)",
    ctaGradient: "linear-gradient(135deg, #9D4E22, #C2622D)",
  },
  classic: {
    bg: "#FAFAFA",
    bgAlt: "#F4F4F5",
    surface: "#FFFFFF",
    surfaceAlt: "#F4F4F5",
    accent: "#1C3557",
    accentLight: "#DBEAFE",
    accentDark: "#0F1F35",
    text: "#1C2526",
    textSoft: "#374151",
    textMuted: "#6B7280",
    border: "rgba(28,53,87,0.12)",
    headingFont: "'Georgia', 'Times New Roman', serif",
    bodyFont: "'Helvetica Neue', Arial, system-ui, sans-serif",
    headingWeight: "600",
    radius: "2px",
    heroGradient: "linear-gradient(135deg, #FAFAFA 0%, #EFF6FF 50%, #FAFAFA 100%)",
    ctaGradient: "linear-gradient(135deg, #0F1F35, #1C3557)",
  },
};

const BT_LABELS: Record<BT, { noun: string; clientNoun: string; phone: string }> = {
  salon:          { noun: "Salon",          clientNoun: "Clients",  phone: "(555) 000-0000" },
  spa:            { noun: "Spa",            clientNoun: "Guests",   phone: "(555) 000-0000" },
  barbershop:     { noun: "Barbershop",     clientNoun: "Clients",  phone: "(555) 000-0000" },
  "beauty-clinic":{ noun: "Beauty Clinic",  clientNoun: "Clients",  phone: "(555) 000-0000" },
  "nail-studio":  { noun: "Nail Studio",    clientNoun: "Clients",  phone: "(555) 000-0000" },
};

function googleFontsUrl(style: Style): string {
  if (style === "luxury" || style === "boho") {
    return "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap";
  }
  if (style === "modern") {
    return "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap";
  }
  return "";
}

function generateCSS(t: Theme, style: Style): string {
  const isLight = style === "modern" || style === "boho" || style === "classic";

  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: ${t.bg};
      --bg-alt: ${t.bgAlt};
      --surface: ${t.surface};
      --surface-alt: ${t.surfaceAlt};
      --accent: ${t.accent};
      --accent-light: ${t.accentLight};
      --accent-dark: ${t.accentDark};
      --text: ${t.text};
      --text-soft: ${t.textSoft};
      --text-muted: ${t.textMuted};
      --border: ${t.border};
      --radius: ${t.radius};
      --heading-font: ${t.headingFont};
      --body-font: ${t.bodyFont};
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: var(--body-font);
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    img { max-width: 100%; display: block; }
    a { color: inherit; text-decoration: none; }

    /* ── Layout ── */
    .container {
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* ── Nav ── */
    .nav {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 100;
      background: ${isLight ? `rgba(${style === "boho" ? "253,246,238" : style === "modern" ? "255,255,255" : "250,250,250"},0.92)` : "rgba(10,10,10,0.88)"};
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      padding: 16px 0;
      transition: box-shadow 0.3s;
    }
    .nav__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .nav__logo {
      font-family: var(--heading-font);
      font-size: 1.25rem;
      font-weight: ${t.headingWeight};
      color: var(--text);
      letter-spacing: -0.01em;
    }
    .nav__links {
      display: flex;
      align-items: center;
      gap: 32px;
      list-style: none;
    }
    .nav__links a {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color 0.2s;
    }
    .nav__links a:hover { color: var(--accent); }
    .nav__cta {
      background: var(--accent);
      color: ${isLight ? "#FFFFFF" : "#0A0A0A"};
      padding: 10px 22px;
      border-radius: var(--radius);
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: opacity 0.2s, transform 0.2s;
      white-space: nowrap;
    }
    .nav__cta:hover { opacity: 0.88; transform: translateY(-1px); }
    @media (max-width: 768px) {
      .nav__links { display: none; }
    }

    /* ── Hero ── */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 120px 0 80px;
      background: ${t.heroGradient};
      position: relative;
      overflow: hidden;
    }
    .hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background: ${style === "luxury"
        ? "radial-gradient(ellipse 80% 60% at 20% 30%, rgba(212,175,55,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(212,175,55,0.05) 0%, transparent 55%)"
        : style === "modern"
          ? "radial-gradient(ellipse 70% 60% at 80% 20%, rgba(37,99,235,0.08) 0%, transparent 60%)"
          : style === "boho"
            ? "radial-gradient(ellipse 70% 60% at 20% 80%, rgba(194,98,45,0.08) 0%, transparent 60%)"
            : "radial-gradient(ellipse 70% 60% at 80% 20%, rgba(28,53,87,0.06) 0%, transparent 60%)"};
      pointer-events: none;
    }
    .hero__inner {
      position: relative;
      z-index: 1;
    }
    .hero__eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 24px;
      padding: 6px 16px;
      border: 1px solid ${isLight ? "var(--accent)" : "rgba(212,175,55,0.3)"};
      border-radius: 100px;
      background: ${isLight ? "var(--accent-light)" : "rgba(212,175,55,0.08)"};
    }
    .hero__headline {
      font-family: var(--heading-font);
      font-size: clamp(2.5rem, 6vw, 4.5rem);
      font-weight: ${t.headingWeight};
      line-height: 1.1;
      color: var(--text);
      margin-bottom: 24px;
      max-width: 760px;
    }
    .hero__headline em {
      font-style: italic;
      color: var(--accent);
    }
    .hero__sub {
      font-size: clamp(1rem, 2vw, 1.2rem);
      color: var(--text-soft);
      line-height: 1.7;
      max-width: 560px;
      margin-bottom: 40px;
    }
    .hero__actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .btn-primary {
      background: var(--accent);
      color: ${isLight ? "#FFFFFF" : "#0A0A0A"};
      padding: 16px 36px;
      border-radius: var(--radius);
      font-size: 1rem;
      font-weight: 700;
      border: none;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
    .btn-secondary {
      background: transparent;
      color: var(--text-soft);
      padding: 16px 36px;
      border-radius: var(--radius);
      font-size: 1rem;
      font-weight: 600;
      border: 1px solid var(--border);
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
    .hero__tagline {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 48px;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
      color: var(--text-muted);
    }
    .hero__tagline::before {
      content: '';
      width: 32px;
      height: 1px;
      background: var(--accent);
    }

    /* ── Section Shared ── */
    section {
      padding: 96px 0;
    }
    .section-eyebrow {
      display: inline-block;
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 16px;
      padding: 5px 14px;
      border: 1px solid ${isLight ? "var(--accent)" : "rgba(212,175,55,0.25)"};
      border-radius: 100px;
      background: ${isLight ? "var(--accent-light)" : "rgba(212,175,55,0.07)"};
    }
    .section-title {
      font-family: var(--heading-font);
      font-size: clamp(1.875rem, 4vw, 2.75rem);
      font-weight: ${t.headingWeight};
      color: var(--text);
      line-height: 1.2;
      margin-bottom: 16px;
    }
    .section-sub {
      font-size: 1.0625rem;
      color: var(--text-soft);
      line-height: 1.7;
      max-width: 560px;
    }
    .section-header { margin-bottom: 56px; }
    .section-header.center { text-align: center; }
    .section-header.center .section-sub { margin: 0 auto; }

    /* ── About ── */
    .about {
      background: var(--bg-alt);
    }
    .about__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: center;
    }
    .about__visual {
      aspect-ratio: 4/5;
      border-radius: calc(var(--radius) * 3);
      background: ${style === "luxury"
        ? "linear-gradient(135deg, #141414 0%, #1A1A1A 100%)"
        : style === "modern"
          ? "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)"
          : style === "boho"
            ? "linear-gradient(135deg, #FDDBB4 0%, #FDF6EE 100%)"
            : "linear-gradient(135deg, #E2E8F0 0%, #F1F5F9 100%)"};
      border: 1px solid var(--border);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .about__visual-glyph {
      font-size: 5rem;
      opacity: 0.2;
      color: var(--accent);
      font-family: var(--heading-font);
      font-style: italic;
    }
    .about__visual-badge {
      position: absolute;
      bottom: 24px;
      right: 24px;
      background: var(--accent);
      color: ${isLight ? "#fff" : "#0A0A0A"};
      padding: 12px 18px;
      border-radius: var(--radius);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .about__body {
      font-size: 1.0625rem;
      color: var(--text-soft);
      line-height: 1.8;
    }
    .about__stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 36px;
    }
    .about__stat {
      padding: 20px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
    }
    .about__stat-num {
      font-family: var(--heading-font);
      font-size: 2rem;
      font-weight: 700;
      color: var(--accent);
      line-height: 1;
      margin-bottom: 4px;
    }
    .about__stat-label {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
    }
    @media (max-width: 768px) {
      .about__grid { grid-template-columns: 1fr; }
      .about__visual { display: none; }
    }

    /* ── Services ── */
    .services {
      background: var(--bg);
    }
    .services__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }
    .service-card {
      padding: 32px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) * 2);
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
    }
    .service-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 3px;
      height: 100%;
      background: var(--accent);
      transform: scaleY(0);
      transform-origin: bottom;
      transition: transform 0.3s;
    }
    .service-card:hover { border-color: var(--accent); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.12); }
    .service-card:hover::before { transform: scaleY(1); }
    .service-card__num {
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      color: var(--accent);
      margin-bottom: 16px;
      opacity: 0.7;
    }
    .service-card__name {
      font-family: var(--heading-font);
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--text);
      margin-bottom: 12px;
      line-height: 1.3;
    }
    .service-card__desc {
      font-size: 0.9rem;
      color: var(--text-soft);
      line-height: 1.65;
    }

    /* ── Testimonials ── */
    .testimonials {
      background: var(--bg-alt);
    }
    .testimonials__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }
    .testimonial-card {
      padding: 32px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) * 2);
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .testimonial-card__stars {
      display: flex;
      gap: 4px;
    }
    .testimonial-card__star {
      color: var(--accent);
      font-size: 0.9rem;
    }
    .testimonial-card__quote {
      font-size: 0.9375rem;
      color: var(--text-soft);
      line-height: 1.75;
      flex: 1;
      font-style: italic;
    }
    .testimonial-card__quote::before { content: '\\201C'; color: var(--accent); font-size: 1.5em; line-height: 0; vertical-align: -0.4em; margin-right: 2px; }
    .testimonial-card__author {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }
    .testimonial-card__avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--accent-light);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--accent);
      flex-shrink: 0;
    }
    .testimonial-card__name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text);
    }
    .testimonial-card__role {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    /* ── FAQ ── */
    .faq { background: var(--bg); }
    .faq__list { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
    .faq-item {
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      overflow: hidden;
    }
    .faq-item__q {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 22px 24px;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text);
      cursor: pointer;
      user-select: none;
    }
    .faq-item__q:hover { color: var(--accent); }
    .faq-item__icon {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: ${isLight ? "var(--accent-light)" : "rgba(212,175,55,0.1)"};
      border: 1px solid ${isLight ? "var(--accent)" : "rgba(212,175,55,0.25)"};
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 0.75rem;
      color: var(--accent);
      transition: transform 0.3s;
    }
    .faq-item[open] .faq-item__icon { transform: rotate(45deg); }
    .faq-item__a {
      padding: 0 24px 22px;
      font-size: 0.9375rem;
      color: var(--text-soft);
      line-height: 1.75;
      border-top: 1px solid var(--border);
      padding-top: 18px;
    }

    /* ── Contact ── */
    .contact { background: var(--bg-alt); }
    .contact__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 64px;
      align-items: start;
    }
    .contact__info {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .contact__item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }
    .contact__icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius);
      background: ${isLight ? "var(--accent-light)" : "rgba(212,175,55,0.1)"};
      border: 1px solid ${isLight ? "var(--accent)" : "rgba(212,175,55,0.2)"};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      flex-shrink: 0;
      color: var(--accent);
    }
    .contact__item-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 4px;
    }
    .contact__item-value {
      font-size: 1rem;
      font-weight: 500;
      color: var(--text);
    }
    .contact__form {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) * 2);
      padding: 36px;
    }
    .form-group { margin-bottom: 20px; }
    .form-label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-soft);
      margin-bottom: 8px;
      letter-spacing: 0.04em;
    }
    .form-input, .form-textarea {
      width: 100%;
      padding: 12px 16px;
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      font-size: 0.9375rem;
      color: var(--text);
      font-family: var(--body-font);
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .form-input:focus, .form-textarea:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px ${isLight ? "rgba(37,99,235,0.1)" : "rgba(212,175,55,0.08)"};
    }
    .form-textarea { min-height: 110px; resize: vertical; }
    @media (max-width: 768px) {
      .contact__grid { grid-template-columns: 1fr; }
    }

    /* ── CTA ── */
    .cta-section {
      background: ${t.ctaGradient};
      padding: 100px 0;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .cta-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background: ${style === "luxury"
        ? "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)"
        : style === "modern"
          ? "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 70%)"
          : "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 70%)"};
    }
    .cta-section__inner { position: relative; z-index: 1; }
    .cta-section__title {
      font-family: var(--heading-font);
      font-size: clamp(2rem, 5vw, 3.5rem);
      font-weight: ${t.headingWeight};
      color: ${style === "luxury" ? "var(--text)" : "#FFFFFF"};
      line-height: 1.15;
      margin-bottom: 20px;
      max-width: 680px;
      margin-left: auto;
      margin-right: auto;
    }
    .cta-section__sub {
      font-size: 1.0625rem;
      color: ${style === "luxury" ? "var(--text-soft)" : "rgba(255,255,255,0.8)"};
      line-height: 1.7;
      max-width: 480px;
      margin: 0 auto 40px;
    }
    .cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: var(--accent);
      color: ${isLight ? "#FFFFFF" : "#0A0A0A"};
      padding: 18px 44px;
      border-radius: var(--radius);
      font-size: 1.0625rem;
      font-weight: 700;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }
    .cta-btn:hover { opacity: 0.9; transform: translateY(-2px); box-shadow: 0 10px 32px rgba(0,0,0,0.25); }
    ${style === "modern" || style === "classic" || style === "boho"
      ? `.cta-section .cta-btn { background: #FFFFFF; color: var(--accent); }`
      : ""}

    /* ── Footer ── */
    .footer {
      background: var(--bg);
      border-top: 1px solid var(--border);
      padding: 48px 0;
    }
    .footer__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
    }
    .footer__logo {
      font-family: var(--heading-font);
      font-size: 1.125rem;
      font-weight: ${t.headingWeight};
      color: var(--text);
    }
    .footer__copy {
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .footer__accent {
      width: 32px;
      height: 2px;
      background: var(--accent);
      border-radius: 2px;
    }

    /* ── Divider ── */
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--border), transparent);
      margin: 0;
    }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      section { padding: 64px 0; }
      .hero { min-height: auto; padding: 100px 0 60px; }
      .services__grid { grid-template-columns: 1fr; }
      .testimonials__grid { grid-template-columns: 1fr; }
      .hero__actions { flex-direction: column; align-items: flex-start; }
    }
  `;
}

function faqJS(): string {
  return `
    document.querySelectorAll('.faq-item').forEach(function(item) {
      var q = item.querySelector('.faq-item__q');
      var a = item.querySelector('.faq-item__a');
      if (!q || !a) return;
      a.style.display = 'none';
      q.addEventListener('click', function() {
        var open = item.getAttribute('data-open') === 'true';
        document.querySelectorAll('.faq-item').forEach(function(x) {
          x.setAttribute('data-open', 'false');
          var xa = x.querySelector('.faq-item__a');
          if (xa) xa.style.display = 'none';
        });
        if (!open) {
          item.setAttribute('data-open', 'true');
          a.style.display = 'block';
        }
      });
    });
  `;
}

function navScrollJS(): string {
  return `
    var nav = document.querySelector('.nav');
    window.addEventListener('scroll', function() {
      if (window.scrollY > 40) {
        nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.15)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });
  `;
}

export function generateWebsite(input: SalonInput, output: GeneratedOutput): string {
  const style = input.style as Style;
  const bt = input.businessType as BT;
  const t = THEMES[style];
  const meta = BT_LABELS[bt];
  const isLight = style === "modern" || style === "boho" || style === "classic";

  const { hero, about, services, testimonials, faq, cta, seo } = output;

  const serviceCards = services.slice(0, 6).map((s, i) => `
    <div class="service-card">
      <div class="service-card__num">0${i + 1}</div>
      <h3 class="service-card__name">${esc(s.name)}</h3>
      <p class="service-card__desc">${esc(s.description)}</p>
    </div>
  `).join("");

  const testimonialCards = testimonials.slice(0, 3).map((t) => {
    const initial = t.author.charAt(0).toUpperCase();
    return `
      <div class="testimonial-card">
        <div class="testimonial-card__stars">
          <span class="testimonial-card__star">★</span>
          <span class="testimonial-card__star">★</span>
          <span class="testimonial-card__star">★</span>
          <span class="testimonial-card__star">★</span>
          <span class="testimonial-card__star">★</span>
        </div>
        <p class="testimonial-card__quote">${esc(t.quote)}</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">${initial}</div>
          <div>
            <div class="testimonial-card__name">${esc(t.author)}</div>
            <div class="testimonial-card__role">Verified ${meta.clientNoun.slice(0, -1)}</div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const faqItems = faq.map((item) => `
    <div class="faq-item" data-open="false">
      <div class="faq-item__q">
        <span>${esc(item.question)}</span>
        <span class="faq-item__icon">+</span>
      </div>
      <div class="faq-item__a">${esc(item.answer)}</div>
    </div>
  `).join("");

  const gfonts = googleFontsUrl(style);
  const css = generateCSS(t, style);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(seo.title)}</title>
  <meta name="description" content="${esc(seo.description)}" />
  <meta property="og:title" content="${esc(seo.title)}" />
  <meta property="og:description" content="${esc(seo.description)}" />
  <meta property="og:type" content="website" />
  ${gfonts ? `<link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${gfonts}" rel="stylesheet" />` : ""}
  <style>${css}</style>
</head>
<body>

  <!-- Navigation -->
  <nav class="nav">
    <div class="container">
      <div class="nav__inner">
        <span class="nav__logo">${esc(input.name)}</span>
        <ul class="nav__links">
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button class="nav__cta" onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})">
          Book Now
        </button>
      </div>
    </div>
  </nav>

  <!-- Hero -->
  <section class="hero" id="hero">
    <div class="container">
      <div class="hero__inner">
        <div class="hero__eyebrow">${esc(input.city)} · ${meta.noun}</div>
        <h1 class="hero__headline">${esc(hero.headline)}</h1>
        <p class="hero__sub">${esc(hero.subheadline)}</p>
        <div class="hero__actions">
          <button class="btn-primary" onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})">
            ${esc(cta.buttonText)}
          </button>
          <button class="btn-secondary" onclick="document.getElementById('services').scrollIntoView({behavior:'smooth'})">
            View Services
          </button>
        </div>
        <div class="hero__tagline">${esc(hero.tagline)}</div>
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- About -->
  <section class="about" id="about">
    <div class="container">
      <div class="about__grid">
        <div class="about__visual">
          <div class="about__visual-glyph">◈</div>
          <div class="about__visual-badge">${esc(input.city)}</div>
        </div>
        <div>
          <div class="section-header">
            <span class="section-eyebrow">Our Story</span>
            <h2 class="section-title">About ${esc(input.name)}</h2>
            <p class="about__body">${esc(about)}</p>
          </div>
          <div class="about__stats">
            <div class="about__stat">
              <div class="about__stat-num">500+</div>
              <div class="about__stat-label">Happy ${meta.clientNoun}</div>
            </div>
            <div class="about__stat">
              <div class="about__stat-num">5★</div>
              <div class="about__stat-label">Average Rating</div>
            </div>
            <div class="about__stat">
              <div class="about__stat-num">${services.length}+</div>
              <div class="about__stat-label">Services Offered</div>
            </div>
            <div class="about__stat">
              <div class="about__stat-num">10+</div>
              <div class="about__stat-label">Years in ${esc(input.city)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- Services -->
  <section class="services" id="services">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">What We Offer</span>
        <h2 class="section-title">Our Services</h2>
        <p class="section-sub">Premium treatments crafted for exceptional results. Each service is tailored to your unique needs.</p>
      </div>
      <div class="services__grid">
        ${serviceCards}
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- Testimonials -->
  <section class="testimonials" id="reviews">
    <div class="container">
      <div class="section-header center">
        <span class="section-eyebrow">Client Voices</span>
        <h2 class="section-title">What Our ${meta.clientNoun} Say</h2>
        <p class="section-sub">Real experiences from real ${meta.clientNoun.toLowerCase()} who trust us with their beauty.</p>
      </div>
      <div class="testimonials__grid">
        ${testimonialCards}
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- FAQ -->
  <section class="faq" id="faq">
    <div class="container">
      <div class="section-header center">
        <span class="section-eyebrow">FAQ</span>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-sub">Everything you need to know before your visit.</p>
      </div>
      <div class="faq__list">
        ${faqItems}
      </div>
    </div>
  </section>

  <div class="divider"></div>

  <!-- Contact -->
  <section class="contact" id="contact">
    <div class="container">
      <div class="contact__grid">
        <div>
          <div class="section-header">
            <span class="section-eyebrow">Get In Touch</span>
            <h2 class="section-title">Book Your Visit</h2>
            <p class="section-sub">Ready to experience the difference? Reach out and we&apos;ll take care of the rest.</p>
          </div>
          <div class="contact__info">
            <div class="contact__item">
              <div class="contact__icon">📍</div>
              <div>
                <div class="contact__item-label">Location</div>
                <div class="contact__item-value">${esc(input.city)}</div>
              </div>
            </div>
            <div class="contact__item">
              <div class="contact__icon">📞</div>
              <div>
                <div class="contact__item-label">Phone</div>
                <div class="contact__item-value">${meta.phone}</div>
              </div>
            </div>
            <div class="contact__item">
              <div class="contact__icon">🕐</div>
              <div>
                <div class="contact__item-label">Hours</div>
                <div class="contact__item-value">Mon–Sat: 9am – 7pm</div>
              </div>
            </div>
          </div>
        </div>
        <div class="contact__form">
          <div class="form-group">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-input" placeholder="Jane Smith" />
          </div>
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-input" placeholder="jane@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Service Interested In</label>
            <input type="text" class="form-input" placeholder="${services[0]?.name ?? "Service"}" />
          </div>
          <div class="form-group">
            <label class="form-label">Message (optional)</label>
            <textarea class="form-textarea" placeholder="Any questions or special requests..."></textarea>
          </div>
          <button class="btn-primary" style="width:100%; justify-content: center; display: flex; align-items: center; gap: 8px;">
            Send Message
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section" id="cta">
    <div class="container">
      <div class="cta-section__inner">
        <h2 class="cta-section__title">${esc(cta.headline)}</h2>
        <p class="cta-section__sub">Experience the ${esc(input.name)} difference. Premium service, exceptional results.</p>
        <button class="cta-btn" onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'})">
          ${esc(cta.buttonText)}
          <span>→</span>
        </button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <span class="footer__logo">${esc(input.name)}</span>
        <div class="footer__accent"></div>
        <p class="footer__copy">© ${new Date().getFullYear()} ${esc(input.name)}. ${esc(input.city)}.</p>
      </div>
    </div>
  </footer>

  <script>
    ${faqJS()}
    ${navScrollJS()}
  </script>

</body>
</html>`;
}

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
