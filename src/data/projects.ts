type Discipline =
  | "Frontend Engineering"
  | "Software Engineering"
  | "UX Engineering"
  | "Visual Design"
  | "Interaction Design"
  | "Design Engineering"
  | "Design Systems"
  | "Prototyping"
  | "Developer Experience"
  | "Accessibility"
  | "AI Experiences"
  | "Motion Design";

interface Project {
  title: string;
  href: `/work/${string}`;
  disciplines: readonly Discipline[];
  summary: string;
  image?: {
    src: `/images/${string}`;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
}

type ProjectId =
  | "athletic"
  | "forma"
  | "recipeRoom"
  | "activeMirror"
  | "coreAI"
  | "charm"
  | "edgeAndFast"
  | "xbox";

export const projects: Record<ProjectId, Project> = {
  athletic: {
    title: "The Athletic Advertising",
    href: "/work/the-athletic-advertising",
    disciplines: ["Frontend Engineering"],
    summary:
      "The Athletic supplied the desktop and mobile Figma designs and all images and video. I implemented them and built the production advertising site in Astro.",
    image: {
      src: "/images/athletic-home-desktop.webp",
      alt: "The Athletic Advertising homepage with its desktop navigation, white headline, and angled phone artwork.",
      width: 1440,
      height: 860,
    },
  },
  forma: {
    title: "Luminora Forma",
    href: "/work/luminora/forma",
    disciplines: ["Design Systems", "Design Engineering", "Accessibility", "Developer Experience"],
    summary:
      "I created a design system that connects visual foundations and accessible React components to Figma, Storybook, and AI coding tools. Its tokens drive themes and Figma variables, and I prototyped a native Figma component workflow.",
  },
  recipeRoom: {
    title: "The Recipe Room",
    href: "/work/the-recipe-room",
    disciplines: ["Visual Design", "UX Engineering", "Software Engineering", "AI Experiences"],
    summary:
      "I designed and built a responsive digital cookbook inspired by printed cookbooks. The product brings browsing, search, and editing together with photo-to-recipe import and a streaming cooking assistant.",
    image: {
      src: "/images/recipe-room-cookbook.webp",
      alt: "The desktop cookbook with an Add Recipe button, a search field, and three featured recipe cards with food photography.",
      width: 1320,
      height: 830,
    },
  },
  activeMirror: {
    title: "Luminora Active Mirror",
    href: "/work/luminora/active-mirror",
    disciplines: ["UX Engineering", "Prototyping", "AI Experiences", "Software Engineering"],
    summary:
      "I built a working conversation composer prototype, integrated Forma controls into Active Mirror, and implemented mic feedback, startup flows, and cross-device customization alongside the team’s 3D and AI work.",
    image: {
      src: "/images/luminora.jpg",
      alt: "The Luminora marketing site introducing Wendy, a 3D Lumie character.",
      width: 1600,
      height: 1000,
      caption: "Wendy on the public Luminora website.",
    },
  },
  coreAI: {
    title: "Microsoft CoreAI",
    href: "/work/coreai",
    disciplines: ["Design Systems", "Software Engineering", "Accessibility", "Developer Experience"],
    summary: "Accessible component foundations and agent-readable guidance for Azure design systems, plus React components for the Foundry Toolkit.",
  },
  charm: {
    title: "Charm UX",
    href: "/work/charm",
    disciplines: ["Design Systems", "Software Engineering", "Accessibility"],
    summary: "Contributions to the open-source library of accessible Lit components that powers this portfolio.",
  },
  edgeAndFast: {
    title: "Microsoft Edge & FAST",
    href: "/work/microsoft-edge",
    disciplines: ["Design Systems", "UX Engineering", "Accessibility", "Prototyping"],
    summary: "Reusable Web Components, a Vertical Tabs motion prototype, and high-contrast improvements across the web platform.",
  },
  xbox: {
    title: "Xbox One Dashboard",
    href: "/work/xbox-dashboard",
    disciplines: ["UX Engineering", "Software Engineering", "Prototyping"],
    summary: "Production XAML interfaces and functional controller prototypes across three Xbox One Dashboard releases.",
  },
};
