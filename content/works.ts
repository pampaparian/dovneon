// Works shown on the site. Renders live in public/works/<folder>/.
// Leave a field empty rather than guessing: empty fields are not rendered.
// A work without renders gets no page and no image; commissions without renders
// are listed as text only.

export type Collection = "new" | "culture" | "commissions" | "spatial";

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
  new: {
    title: "New work",
    text: "Recent spatial works, autumn 2026. Neoclassical light, proportion and material, held at the scale of a single image.",
  },
  culture: {
    title: "Cultural strategy",
    text: "Cultural strategy and visual direction for publishers and cultural institutions.",
  },
  commissions: {
    title: "Commissions",
    text: "Brand worlds and campaigns for international houses, institutions and publishers.",
  },
  spatial: {
    title: "Spatial studies",
    text: "Neoclassical spaces, studies of proportion, light and material.",
  },
};

const fresh = (file: string, width: number, height: number, alt: string): Render => ({
  src: `/works/new/${file}`,
  alt,
  width,
  height,
});

const newWork = (slug: string, title: string, render: Render): Work => ({
  slug,
  title,
  year: "2026",
  roles: [],
  collection: "new",
  renders: [render],
  credits: [],
  draft: false,
});

export const works: Work[] = [
  newWork("sima", "Sima", fresh("sima.jpg", 1000, 1500, "An empty indoor swimming pool with dark blue water below an ochre wall.")),
  newWork(
    "fermi-skarpes",
    "Fermi Skarpes",
    fresh("fermi_skarpes.jpg", 648, 1152, "A broken fluted column on a stepped plinth against a coral ground."),
  ),
  newWork(
    "projecting-center-rear-walls",
    "Projecting Center, Rear Walls",
    fresh("projecting-center-rear-walls.jpg", 3840, 2160, "Three classical stone portals standing on a white ground."),
  ),
  newWork("baribi", "Baribi", fresh("baribi.jpg", 727, 1018, "A pink and green sphere held inside a classical colonnade.")),
  newWork("kaot", "Kaot", fresh("kaot.jpg", 425, 595, "A pink and green sphere within a ring of weathered columns.")),
  newWork(
    "monomono",
    "Monomono",
    fresh("monomono.jpg", 735, 1030, "A white garden chair on top of a stone pedestal against a blue sky."),
  ),
  newWork(
    "opero",
    "Opero",
    fresh("opero.jpg", 1000, 1450, "A monumental stone facade with a glowing red arch, mirrored in still water."),
  ),
  newWork(
    "baora",
    "Baora",
    fresh("baora.jpg", 1000, 1450, "A pale tower with a deep blue arched doorway and a pink sphere, under a summer sky."),
  ),
  newWork(
    "careoff-sette",
    "Careoff Sette",
    fresh("careoff_sette.jpg", 1000, 1400, "Pink spheres stacked between weathered classical columns."),
  ),
  newWork(
    "18hunsv",
    "18hunsv",
    fresh("18hunsv.jpg", 1000, 1450, "A potted plant on a column pedestal in a panelled grey room, in black and white."),
  ),
  {
    slug: "die-zeit",
    title: "Die Zeit",
    client: "Die Zeit",
    year: "2020–2023",
    roles: ["Cultural Strategy", "Visual Direction", "3D / CGI"],
    collection: "culture",
    summary:
      "Poetic spatial visualisations and cultural commentary, translating philosophical narrative into precise sculptural form.",
    renders: [
      {
        src: "/works/die-zeit/alucolors.jpg",
        alt: "A ribbon of pink and blue spheres arcing across open water.",
        width: 1200,
        height: 1440,
      },
      {
        src: "/works/die-zeit/ark-rosa.jpg",
        alt: "Pink roses floating on dark blue water.",
        width: 1000,
        height: 1200,
      },
      {
        src: "/works/die-zeit/quick-stop-by-the-autobahn-at-night.jpg",
        alt: "Two neon rings hovering over a forest at night, seen from above.",
        width: 1000,
        height: 1200,
      },
      {
        src: "/works/die-zeit/midatlantic.jpg",
        alt: "A low pink cloud resting on a calm grey sea.",
        width: 1181,
        height: 1417,
      },
    ],
    credits: [],
    draft: true,
  },
  {
    slug: "valentino",
    title: "Valentino",
    client: "Maison Valentino",
    year: "2021",
    roles: ["Creative Direction", "3D / CGI"],
    collection: "commissions",
    summary:
      "Atmospheric campaign environments and spatial narratives exploring materiality, light and high-fashion surrealism.",
    renders: [],
    credits: [{ role: "Studio", name: "Idaspe AB" }],
    draft: true,
  },
  {
    slug: "usps",
    title: "USPS",
    client: "United States Postal Service",
    year: "2022",
    roles: ["Creative Direction", "Visual Direction", "3D / CGI"],
    collection: "commissions",
    summary:
      "Monumental surreal landscapes translating institutional heritage into print and digital campaign surfaces.",
    renders: [],
    credits: [{ role: "Studio", name: "Idaspe AB" }],
    draft: true,
  },
  {
    slug: "meta",
    title: "Meta",
    client: "Meta",
    year: "2018–2023",
    roles: ["Senior Project Manager", "Creative Direction"],
    collection: "commissions",
    summary: "Led creative and technical production teams of up to 15, with creative direction and visual design delivery.",
    renders: [],
    credits: [{ role: "Studio", name: "Idaspe AB" }],
    draft: true,
  },
  {
    slug: "sas",
    title: "Bokhandeln i Himlen",
    client: "SAS",
    year: "2005–2010",
    roles: ["Retail Operations"],
    collection: "commissions",
    summary:
      "Managed the end-to-end retail operations for paperback book sales aboard SAS domestic, international and charter flights to and from Arlanda, including book supply, logistics, supplier management and assortment. Ensured cabin retail and cargo processes met aviation security requirements and tight flight schedules.",
    renders: [],
    credits: [{ role: "Company", name: "Bokstäder AB" }],
    draft: true,
  },
  {
    slug: "neoclassical-temple",
    title: "Neoclassical Temple Study",
    year: "2024",
    roles: ["Concept", "3D / CGI", "Light and Spatial Study"],
    collection: "spatial",
    summary:
      "A monumental neoclassical temple elevation studying entasis, massing, classical entablature and transillumination.",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "doric-portico",
    title: "Doric Portico and Spatial Sequence",
    year: "2024",
    roles: ["Concept", "3D / CGI", "Spatial Visualisation"],
    collection: "spatial",
    summary: "Doric colonnades examining rhythm, deep perspective and the falloff of morning light.",
    renders: [],
    credits: [],
    draft: true,
  },
  {
    slug: "neoclassical-museum",
    title: "Neoclassical Museum Rotunda",
    year: "2024",
    roles: ["Concept", "Spatial Visualisation", "3D / CGI"],
    collection: "spatial",
    summary: "A neoclassical museum volume articulated through rotunda segmentation, recessed porticos and classical proportion.",
    renders: [],
    credits: [],
    draft: true,
  },
];
