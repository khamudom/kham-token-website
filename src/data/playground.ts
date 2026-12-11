export const experimentTopics = {
  "Visual Design": "Typography, editorial layouts, composition, color, and art direction.",
  "Motion & Storytelling": "GSAP, scroll-driven stories, and small interactions that guide attention.",
  "Data Visualization": "Interactive charts, editorial data stories, and ways to explore sports data.",
  "Functional Prototyping": "Working ideas for web, desktop, and mobile interfaces.",
  "Design Systems": "Component behavior, theming, accessibility, and design-to-code workflows.",
  "Creative Technology": "AI-assisted tools, marketing tools, design automation, and emerging web technologies.",
} as const;

interface Experiment {
  title: string;
  href: `/playground/${string}`;
  topic: keyof typeof experimentTopics;
  summary: string;
}

// Add an entry when its experiment route is ready to share.
export const experiments: readonly Experiment[] = [
  {
    title: "Contrast Studio",
    href: "/playground/contrast-studio",
    topic: "Design Systems",
    summary: "Edit a live interface palette, check text contrast, and share the result or copy its CSS variables.",
  },
];
