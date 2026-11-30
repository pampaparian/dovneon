// Works shown on the site. Renders live in public/works/<slug>/.
// Leave a field empty rather than guessing: empty fields are not rendered.

export type Collection = "commissions" | "spatial";

export type Render = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Credit = {
  role: string;
  name: string;
};

export type Work = {
  slug: string;
  title: string;
  client?: string;
  year?: string;
  roles: string[];
  collection: Collection;
  summary?: string;
  cover?: Render;
  renders: Render[];
  credits: Credit[];
  // Drafts are visible only until site.launched is true.
  draft: boolean;
};

export const collections: Record<Collection, { title: string; text: string }> = {
  commissions: {
    title: "Commissions",
    text: "Brand worlds and campaigns for international houses, institutions and publishers.",
  },
  spatial: {
    title: "Spatial works",
    text: "Neoclassical spaces, studies of proportion, light and material.",
  },
};

export const works: Work[] = [
  {
    slug: "valentino",
    title: "Valentino",
    client: "Valentino",
    roles: [],
    collection: "commissions",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "usps",
    title: "USPS",
    client: "USPS",
    roles: [],
    collection: "commissions",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "die-zeit",
    title: "Die Zeit",
    client: "Die Zeit",
    roles: [],
    collection: "commissions",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "spatial-01",
    title: "Spatial work I",
    roles: [],
    collection: "spatial",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "spatial-02",
    title: "Spatial work II",
    roles: [],
    collection: "spatial",
    renders: [],
    credits: [],
    draft: true,
  },
];
