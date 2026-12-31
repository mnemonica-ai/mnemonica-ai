// Non-translatable structural data. User-facing copy lives in _dict.ts.
// ponytail: apps/services/people arrays are index-aligned with _dict.ts items.

export const TYPEFORM = "https://991taq00kun.typeform.com/to/HHCkae8e";

export type App = {
  name: string;
  url: string;
  label: string; // ↗ text
  monogram: string;
  accent: string; // border/bg/chip
  accentText: string; // title-adjacent text
};

export const apps: App[] = [
  {
    name: "Le Confidant",
    url: "https://leconfidant.ai/",
    label: "leconfidant.ai",
    monogram: "Lc",
    accent: "#34d399",
    accentText: "#6ee7b7",
  },
  {
    name: "Oshepherd",
    url: "https://mnemonica-ai.github.io/oshepherd/",
    label: "mnemonica-ai.github.io",
    monogram: "Os",
    accent: "#fbbf24",
    accentText: "#fcd34d",
  },
  {
    name: "Bloody Meld",
    url: "https://p1nox.github.io/bloody-meld/",
    label: "p1nox.github.io",
    monogram: "Bm",
    accent: "#dc2626",
    accentText: "#f87171",
  },
  {
    name: "Red Teaming Latent Spaces",
    url: "https://github.com/p1nox/red-teaming-latent-spaces",
    label: "github",
    monogram: "Rt",
    accent: "#ef4444",
    accentText: "#fca5a5",
  },
  {
    name: "Taper Player",
    url: "https://github.com/p1nox/taper-player",
    label: "github",
    monogram: "Tp",
    accent: "#f97316",
    accentText: "#fdba74",
  },
  {
    name: "DeepPress",
    url: "https://deeppress.mnemonica.ai/",
    label: "deeppress.mnemonica.ai",
    monogram: "Dp",
    accent: "#38bdf8",
    accentText: "#7dd3fc",
  },
  {
    name: "GAN Ensembles",
    url: "https://github.com/p1nox/gan_ensembles",
    label: "github",
    monogram: "Ge",
    accent: "#22c55e",
    accentText: "#86efac",
  },
  {
    name: "Marcapágina",
    url: "https://www.marcapagina.page/",
    label: "marcapagina.page",
    monogram: "Mp",
    accent: "#fb7185",
    accentText: "#fda4af",
  },
  {
    name: "Zen Tetris",
    url: "https://zen-tetris.vercel.app/",
    label: "zen-tetris.vercel.app",
    monogram: "Zt",
    accent: "#2dd4bf",
    accentText: "#5eead4",
  },
];

export type Service = {
  num: string;
  slugs: { en: string; es: string }; // /[lang]/[slug] service page
  hidden?: true; // kept in data (index-aligned with _dict.ts) but not shown, routed or listed
  examples: string[]; // app names shown as portfolio examples
};

export const services: Service[] = [
  {
    num: "01",
    slugs: { en: "ai-product-development", es: "desarrollo-productos-ia" },
    examples: ["Le Confidant", "DeepPress"],
  },
  {
    num: "03",
    hidden: true,
    slugs: { en: "ai-red-teaming", es: "red-teaming-ia" },
    examples: ["Red Teaming Latent Spaces", "Le Confidant"],
  },
  {
    num: "02",
    slugs: { en: "ai-integration-consulting", es: "consultoria-integracion-ia" },
    examples: ["Oshepherd", "DeepPress"],
  },
];

// Blog/article links for the homepage slider. Copy lives in _dict.ts.
// `profile` = our own account on that platform, listed in Organization sameAs.
export type Article = { url: string; label: string; accent: string; profile?: true };

export const articles: Article[] = [
  { url: "https://leconfidant.ai/articles", label: "leconfidant.ai", accent: "#34d399" },
  { url: "https://mnemonicaai.substack.com/", label: "substack.com", accent: "#ff6719", profile: true },
  { url: "https://dev.to/mnemonicaai", label: "dev.to", accent: "#818cf8", profile: true },
  { url: "https://medium.com/@mnemonica-ai", label: "medium.com", accent: "#e5e7eb", profile: true },
];

export type Person = {
  initials: string;
  name: string;
  handle: string;
  url: string;
  gradient: string;
};

export const people: Person[] = [
  {
    initials: "RP",
    name: "Raul Pino",
    handle: "in/p1nox ↗",
    url: "https://www.linkedin.com/in/p1nox/",
    gradient: "linear-gradient(135deg,#38bdf8,#a78bfa)",
  },
  {
    initials: "JP",
    name: "Jose Pino",
    handle: "in/jose-pino ↗",
    url: "https://www.linkedin.com/in/jos%C3%A9-pino-carrasquero/",
    gradient: "linear-gradient(135deg,#a78bfa,#38bdf8)",
  },
];

export const socials: { label: string; url: string }[] = [
  { label: "X / Twitter", url: "https://x.com/mnemonica_ai" },
  { label: "Instagram", url: "https://www.instagram.com/mnemonica_ai" },
  { label: "Discord", url: "https://discord.com/invite/99xEZmZYt9" },
  { label: "LinkedIn", url: "https://www.linkedin.com/company/mnemonica-ai" },
  { label: "GitHub", url: "https://github.com/mnemonica-ai" },
];
