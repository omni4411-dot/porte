/**
 * PRETABOIRE home page content — copy taken from the Figma frame
 * "Pret a boire" (DEV file, page "Pret a boire", 1280 × 6134).
 *
 * Shaped like the CMS will return it (PRD F2: home page assembled from
 * reusable sections), so swapping this file for a CMS fetch later needs
 * no component changes.
 */

export type NavLink = { label: string; href: string };

export type ImageRef = { src: string; alt: string; width: number; height: number };

export const brandNav: NavLink[] = [
  { label: "Home", href: "/pretaboire" },
  { label: "Our story", href: "/pretaboire/our-story" },
  { label: "The experiences", href: "/pretaboire/the-experiences" },
  { label: "Petite", href: "/pretaboire/petite" },
  { label: "Petite L", href: "/pretaboire/petite-l" },
  { label: "Grande", href: "/pretaboire/grande" },
  { label: "Find your format", href: "/pretaboire/find-your-format" },
  { label: "Design your café", href: "/pretaboire/design-your-cafe" },
  { label: "Support & help", href: "/pretaboire/support" },
  { label: "Contact", href: "/contact" },
];

export const brands: (NavLink & { role: string; current?: boolean })[] = [
  { label: "LORIENTALIS", href: "/lorientalis", role: "Brewing botanicals" },
  { label: "BREWMATIC", href: "/brewmatic", role: "Brewing essentials" },
  { label: "PRETABOIRE", href: "/pretaboire", role: "Brewing experience", current: true },
];

export const hero = {
  title: "Prêt à Boire",
  /* The faint body copy behind the title, broken into the design's five lines
     (each line runs past the right edge of the frame, as in Figma). */
  backdrop: [
    "Discover the perfect blend of convenience and quality with our state-of-the-art beverage machines. Designed to bring café-style beverages",
    "right to your home or office, our machines effortlessly brew rich, aromatic coffee and delicate teas at the touch of a button. Whether you crave a robust espresso,",
    "a soothing cup of green tea, or a creamy latte, our versatile machines deliver consistent flavor and aroma with every cup. Featuring intuitive",
    "controls, sleek designs, and easy maintenance, they fit effortlessly into any space, elevating your daily ritual. Embrace the joy of freshly",
    "brewed tea and coffee anytime, and transform your routine.",
  ],
  image: {
    src: "/pretaboire/figma/hero-cup.png",
    alt: "A black espresso cup on stacked dark plates with a brass spoon, steam rising",
    width: 1346,
    height: 2019,
  } satisfies ImageRef,
  smoke: "/pretaboire/figma/smoke-loop.webp",
  smokeStill: "/pretaboire/figma/smoke-still.webp",
  primaryCta: { label: "Check Machines", href: "#scale" },
  headerLinks: {
    left: { label: "The Experiences", href: "#scale" },
    right: { label: "Design your café", href: "#design-your-cafe" },
  },
};

export const promise =
  "Your menu, your rituals and your standards, delivered by a trained team and sustained at the same level every day.";

export const hospitality = {
  titleBefore: "Hospitality is a ",
  titleAccent: "craft",
  titleAfter: ". We have built a discipline around it.",
  body: "Your menu, your rituals and your standards, delivered by a trained team and sustained at the same level every day.",
  imageLeft: {
    src: "/pretaboire/figma/hospitality-machine.png",
    alt: "A brushed-steel espresso machine on a counter in warm afternoon light",
    width: 1287,
    height: 1931,
  } satisfies ImageRef,
  imageRight: {
    src: "/pretaboire/figma/hospitality-latte.png",
    alt: "A hand holding a latte with leaf art above a newspaper",
    width: 927,
    height: 1647,
  } satisfies ImageRef,
};

export const scale = {
  id: "scale",
  titleBefore: "Choose the ",
  titleAccent: "Scale",
  titleAfter: ".",
  titleLine2: "Define the experience.",
  intro: "Three formats allow the café to be proportioned to the floor it serves.",
  principles:
    "Each is composed to the client’s requirements across three principles: the menu, the setting and the rhythm of service.",
  formats: {
    petite: {
      name: "Petite",
      href: "/pretaboire/petite",
      caption: "A compact brew bar for any breakout area.",
      image: {
        src: "/pretaboire/figma/petite.png",
        alt: "A compact capsule machine filling a cup in a dark room",
        width: 1287,
        height: 1930,
      } satisfies ImageRef,
    },
    petiteL: {
      name: "Petite L",
      href: "/pretaboire/petite-l",
      caption: "A staffed counter that elevates the food court.",
      image: {
        src: "/pretaboire/figma/petite-l.png",
        alt: "Espresso pouring from a polished machine into a white cup",
        width: 1287,
        height: 1930,
      } satisfies ImageRef,
    },
    grande: {
      name: "Grande",
      href: "/pretaboire/grande",
      caption: "The destination café within the campus.",
      video: "/pretaboire/video/v-799e.mp4",
      poster: "/pretaboire/figma/grande-poster.png",
      alt: "Espresso brewing on a brushed-steel espresso machine",
    },
  },
};

export const sectors = {
  label: "Sectors served.",
  title: "Trusted where every guest is noticed.",
  /* Placeholders exactly as in the design until real client logos arrive. */
  clients: Array.from({ length: 8 }, (_, i) => ({ name: "Client logo", id: `client-${i + 1}` })),
};

export const excellence = {
  line1: "Excellence is demonstrated",
  emphasis: "daily",
  line3: "not only at launch.",
  video: "/pretaboire/video/cups.mp4",
  poster: "/pretaboire/figma/cups-poster.png",
  alt: "Espresso pouring into two speckled cups on an espresso machine",
  body: "Structured training and certification, planned maintenance, a clear warranty, simple reordering and accessible guidance sustain the standard well beyond the opening day.",
};

export const gather = {
  id: "design-your-cafe",
  titleBefore: "Tell us how your people ",
  titleAccent: "gather",
  titleAfter: ".",
  titleLine2: "We will design the café.",
  contact: { label: "Contact", href: "/contact" },
  body: "Whether the requirement is a single floor or a portfolio of sites, we begin with a conversation, a demonstration with a tasting, and a proposal shaped around your preferences.",
  art: {
    src: "/pretaboire/figma/pour-lineart.png",
    alt: "Line drawing of hands pouring latte art into a cup",
    width: 1568,
    height: 2091,
  } satisfies ImageRef,
  bar: { label: "Design your café", href: "/pretaboire/design-your-cafe" },
};

export const footer = {
  tagline: ["Navigating", "Complexity", "together"],
  year: 2026,
  columns: [
    {
      title: "Quick Links",
      href: "/pretaboire/our-story",
      links: [
        { label: "Our Story", href: "/pretaboire/our-story" },
        { label: "The Experiences", href: "/pretaboire/the-experiences" },
        { label: "Support & Help", href: "/pretaboire/support" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "The Experience",
      href: "/pretaboire/the-experiences",
      links: [
        { label: "Petite", href: "/pretaboire/petite" },
        { label: "Petite L", href: "/pretaboire/petite-l" },
        { label: "Grande", href: "/pretaboire/grande" },
        { label: "Find your format", href: "/pretaboire/find-your-format" },
      ],
    },
  ],
  social: {
    title: "Social",
    links: [
      { label: "Linkedin", href: "https://www.linkedin.com/" },
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "X", href: "https://x.com/" },
    ],
  },
  // Line breaks as set in the Figma file.
  pronounce: ["Pronounced as preh-", "tah-BWAR. Meaning:", "Ready to drink."],
  talkLater: { label: "Talk later?", href: "/contact" },
  parent: { label: "WAE", href: "/" },
  venture: "Prêt à Boire, a WAE Limited venture",
};
