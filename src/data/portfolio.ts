export interface Project {
  slug: string;
  index: string;
  title: string;
  discipline: string;
  category: "Product Design" | "Brand Strategy" | "Visual Identity" | "Web Design";
  year: string;
  shortDescription: string;
  cover: string;
  coverWidth: number;
  coverHeight: number;
  logo?: string;
  accent: string;
  role: string;
  team: string;
  overview: string[];
  problem?: string;
  outcome?: string;
  highlights?: { value: string; label: string }[];
  gallery: string[];
}

export interface Shot {
  id: string;
  index: string;
  title: string;
  category: string;
  src: string;
  width: number;
  height: number;
  aspect: "landscape" | "portrait" | "square";
}

export const SITE = {
  name: "Henrique Azeredo",
  monogram: "HA",
  role: "Digital Designer",
  location: "Porto, Portugal",
  timezone: "Europe/Lisbon",
  email: "design.azeredo@gmail.com",
  tagline: "Designer on the web building websites and apps.",
  year: "2026",
  avatar: "/images/avatar.png",
};

export const PROJECTS: Project[] = [
  {
    slug: "snapmeal",
    index: "01",
    title: "SnapMeal",
    discipline: "Product Design, UX/UI",
    category: "Product Design",
    year: "2025",
    shortDescription:
      "Personalized experience where every meal fits your dietary needs.",
    cover: "/images/covers/snapmeal.png",
    coverWidth: 1926,
    coverHeight: 2760,
    logo: "/images/logos/snapmeal.svg",
    accent: "#1C1C1A",
    role: "Digital & UX/UI Designer",
    team: "3 Designers",
    overview: [
      "SnapMeal bridges the gap between conscious eating and convenience by connecting users with local chefs who prepare customizable, home-cooked meals. In a market where food delivery apps often lack personalization, transparency, and sustainability, SnapMeal redefines the experience by ensuring every dish aligns with individual tastes, dietary needs, and ingredient preferences.",
      "We worked on a solution that addresses the core frustrations of modern food delivery — limited meal personalization, unclear ingredient information, and the absence of a real connection with the person preparing the food. With SnapMeal, users can easily discover meals tailored to their lifestyle and even interact with chefs through live preparation streams, creating a more trustworthy and engaging experience.",
    ],
    problem:
      "Food delivery apps lack personalization, transparency, and sustainability. Users struggle to find meals that fit their dietary needs, with limited ingredient information and no connection with the chefs. This results in a less engaging and untrustworthy experience.",
    outcome:
      "Users can seamlessly find meals that align with their preferences, customize ingredients, and connect with local chefs through live preparation streams.",
    highlights: [
      { value: "20+", label: "Consumer & Chef Interviews" },
      { value: "29", label: "Survey Responses Analyzed" },
      { value: "5.1M", label: "Digital Consumers (Kantar)" },
    ],
    gallery: [
      "/images/projects/snapmeal/01.png",
      "/images/projects/snapmeal/02.png",
      "/images/projects/snapmeal/03.png",
      "/images/projects/snapmeal/04.png",
      "/images/projects/snapmeal/05.jpg",
      "/images/projects/snapmeal/06.png",
      "/images/projects/snapmeal/07.png",
      "/images/projects/snapmeal/08.png",
      "/images/projects/snapmeal/09.png",
    ],
  },
  {
    slug: "pingodoce",
    index: "02",
    title: "Pingo Doce",
    discipline: "Brand Strategy, Digital Experience",
    category: "Brand Strategy",
    year: "2026",
    shortDescription:
      "A moment-based shopping journey. Personalization, social collaboration, and gamification.",
    cover: "/images/covers/pingodoce.png",
    coverWidth: 1250,
    coverHeight: 1668,
    logo: "/images/logos/pingodoce.png",
    accent: "#14532D",
    role: "Digital Designer",
    team: "1 Project Manager, 4 Designers, 4 Digital Marketeers",
    overview: [
      "Pingo Doce, Portugal’s oldest modern retail chain, reached its 45th anniversary facing increasing competitive pressure. With over 460 stores and a private label representing 40% of total sales, the brand needed to strengthen its emotional connection with consumers — especially within the Indulgence category, where decisions are driven more by impulse than rational planning.",
      "We worked on a new strategy for Pingo Doce’s indulgent product line, aiming to reshape how customers discover and buy items like ice cream, cookies, chocolates, and snacks. The approach focused on emotional and social relevance by introducing themed packs for specific moments and moods, such as “Movie Night,” “Game Day,” and “Chill at Home.” This helped reposition the category around shared experiences rather than isolated products.",
    ],
    problem:
      "Although 91% of consumers bought private labelled products, only 11% chose Pingo Doce specifically for its brands. Indulgent products lacked emotional differentiation on shelves and in digital channels.",
    outcome:
      "A cohesive moment-based shopping strategy uniting themed packs, social collaboration, and gamified discovery across physical and digital touchpoints.",
    highlights: [
      { value: "460+", label: "Stores Nationwide" },
      { value: "85%", label: "Portuguese Households Reached" },
      { value: "40%", label: "Private Label Share" },
    ],
    gallery: [
      "/images/projects/pingodoce/01.png",
      "/images/projects/pingodoce/02.jpg",
      "/images/projects/pingodoce/03.png",
      "/images/projects/pingodoce/04.jpg",
      "/images/projects/pingodoce/05.png",
      "/images/projects/pingodoce/06.png",
      "/images/projects/pingodoce/07.png",
    ],
  },
  {
    slug: "arqolo",
    index: "03",
    title: "Arqolo",
    discipline: "Visual Identity, Design System",
    category: "Visual Identity",
    year: "2025",
    shortDescription:
      "Transforming complex workflows into scalable, reliable systems.",
    cover: "/images/covers/arqolo.png",
    coverWidth: 1717,
    coverHeight: 1245,
    accent: "#18181B",
    role: "Brand & Visual Designer",
    team: "Design Team",
    overview: [
      "Arqolo is a business automation company focused on transforming complex workflows into scalable, reliable systems. Their work is grounded in process expertise and a clear automation-first mindset, helping businesses reduce costs, save time, and increase operational accuracy.",
      "With a step-by-step approach inspired by keyhole surgery, Arqolo identifies high-impact opportunities and automates them through their proprietary platform. We developed a visual identity for Arqolo that streamlines the way their services and technology are communicated. The design reflects their commitment to clarity, efficiency, and precision, offering a cohesive framework that supports their growing ecosystem of tools and automated processes.",
    ],
    highlights: [
      { value: "#B9FF00", label: "Signature Accent" },
      { value: "System", label: "Scalable Visual Language" },
      { value: "B2B", label: "Process Automation" },
    ],
    gallery: [
      "/images/projects/arqolo/01.png",
      "/images/projects/arqolo/02.png",
      "/images/projects/arqolo/03.png",
      "/images/projects/arqolo/04.png",
      "/images/projects/arqolo/05.png",
      "/images/projects/arqolo/06.png",
      "/images/projects/arqolo/07.png",
    ],
  },
  {
    slug: "dotmoovs",
    index: "04",
    title: "Dotmoovs",
    discipline: "Web Design, Landing Page",
    category: "Web Design",
    year: "2025",
    shortDescription:
      "AI-powered platform that makes physical activity accessible to anyone, anywhere.",
    cover: "/images/covers/dotmoovs.png",
    coverWidth: 1162,
    coverHeight: 835,
    accent: "#111827",
    role: "Digital Designer",
    team: "Independent Design Contribution",
    overview: [
      "Dotmoovs is an AI-powered platform that makes physical activity accessible to anyone, anywhere. By combining real-time video performance analysis with gamified sports challenges, it allows users to compete, track progress, and earn rewards based on skill and consistency. The platform removes physical and geographical barriers, enabling fair, skill-matched competitions and creating new opportunities for people to engage, improve, and even monetize their time and talent.",
      "I designed a landing page for Dotmoovs to help users better understand the app and increase downloads. The goal was to present the platform’s core features clearly — competition, analysis, and rewards — while building trust and emphasizing accessibility. The final design provides a straightforward introduction to the product, guiding users toward the app and strengthening the overall acquisition funnel.",
    ],
    highlights: [
      { value: "AI", label: "Real-Time Video Analysis" },
      { value: "Funnel", label: "App Download Conversion" },
      { value: "Global", label: "Skill-Matched Challenges" },
    ],
    gallery: [
      "/images/projects/dotmoovs/01.png",
      "/images/projects/dotmoovs/02.png",
      "/images/projects/dotmoovs/03.png",
      "/images/projects/dotmoovs/04.png",
      "/images/projects/dotmoovs/05.png",
      "/images/projects/dotmoovs/06.png",
      "/images/projects/dotmoovs/07.png",
    ],
  },
];

export const SHOTS: Shot[] = [
  { id: "shot-01", index: "01", title: "Interface Exploration I", category: "UI Shot", src: "/images/shots/01.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-02", index: "02", title: "Interface Exploration II", category: "UI Shot", src: "/images/shots/02.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-03", index: "03", title: "Component Study", category: "System", src: "/images/shots/03.png", width: 1582, height: 1054, aspect: "landscape" },
  { id: "shot-04", index: "04", title: "Visual Direction I", category: "Exploration", src: "/images/shots/04.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-05", index: "05", title: "Layout Study I", category: "Web Design", src: "/images/shots/05.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-06", index: "06", title: "Product Snapshot", category: "Product", src: "/images/shots/06.png", width: 1582, height: 1210, aspect: "landscape" },
  { id: "shot-07", index: "07", title: "Screen Architecture", category: "UI Shot", src: "/images/shots/07.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-08", index: "08", title: "Visual Direction II", category: "Exploration", src: "/images/shots/08.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-09", index: "09", title: "Card Composition", category: "System", src: "/images/shots/09.png", width: 1073, height: 1006, aspect: "square" },
  { id: "shot-10", index: "10", title: "Mobile Flow Study", category: "Mobile UI", src: "/images/shots/10.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-11", index: "11", title: "Typography & Grid", category: "System", src: "/images/shots/11.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-12", index: "12", title: "Brand Presentation", category: "Branding", src: "/images/shots/12.png", width: 4000, height: 2668, aspect: "landscape" },
  { id: "shot-13", index: "13", title: "Detail Frame I", category: "UI Shot", src: "/images/shots/13.png", width: 1444, height: 1006, aspect: "landscape" },
  { id: "shot-14", index: "14", title: "Interactive Preview", category: "Web Design", src: "/images/shots/14.png", width: 1600, height: 1200, aspect: "landscape" },
  { id: "shot-15", index: "15", title: "Visual Concept I", category: "Exploration", src: "/images/shots/15.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-16", index: "16", title: "Detail Frame II", category: "UI Shot", src: "/images/shots/16.png", width: 1444, height: 1006, aspect: "landscape" },
  { id: "shot-17", index: "17", title: "Visual Concept II", category: "Exploration", src: "/images/shots/17.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-18", index: "18", title: "Vertical Study I", category: "Mobile UI", src: "/images/shots/18.png", width: 1202, height: 1512, aspect: "portrait" },
  { id: "shot-19", index: "19", title: "Product Interface", category: "Product", src: "/images/shots/19.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-20", index: "20", title: "Landing Section", category: "Web Design", src: "/images/shots/20.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-21", index: "21", title: "Module Preview", category: "System", src: "/images/shots/21.png", width: 1538, height: 1032, aspect: "landscape" },
  { id: "shot-22", index: "22", title: "Vertical Study II", category: "Mobile UI", src: "/images/shots/22.png", width: 1202, height: 1512, aspect: "portrait" },
  { id: "shot-23", index: "23", title: "Editorial Frame", category: "Branding", src: "/images/shots/23.png", width: 1202, height: 1395, aspect: "portrait" },
  { id: "shot-24", index: "24", title: "System Overview", category: "System", src: "/images/shots/24.png", width: 1788, height: 1200, aspect: "landscape" },
  { id: "shot-25", index: "25", title: "Motion Keyframe", category: "Exploration", src: "/images/shots/25.png", width: 1202, height: 1148, aspect: "square" },
];
