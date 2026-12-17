export const SITE = {
  "repo": "medspaclinicnews",
  "domain": "medspaclinicnews.com",
  "name": "MedSpa Clinic News",
  "tagline": "Trade reporting on aesthetic clinics, regenerative peptides, compliance, and practice operations.",
  "heroTitle": "Clinical intelligence for medical spa directors and aesthetic practices.",
  "heroSub": "Evidence-first reporting on aesthetic medicine, topical and regenerative peptides, state medical board compliance, and modern clinic operations.",
  "ctaHeading": "Get weekly aesthetic & peptide clinic briefings",
  "disclaimer": "This publication provides industry news and educational reporting for aesthetic and medical spa professionals. It is not medical or legal advice.",
  "accent": "#1e3a5f",
  "accentDark": "#152a45",
  "bg": "#faf9f6",
  "ink": "#111827",
  "muted": "#4b5563",
  "categories": [
    {
      "key": "clinical-aesthetics",
      "label": "Clinical Aesthetics"
    },
    {
      "key": "peptides-regenerative",
      "label": "Peptides & Regenerative"
    },
    {
      "key": "clinic-operations",
      "label": "Clinic Operations"
    },
    {
      "key": "regulation-safety",
      "label": "Regulation & Safety"
    }
  ]
};
export const CATEGORIES = SITE.categories.map((c) => c.key);
export const CATEGORY_LABELS = Object.fromEntries(SITE.categories.map((c) => [c.key, c.label]));
