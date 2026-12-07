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
  // A looping, silent film; src is its poster still.
  video?: string;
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
  // Kept out of the site entirely until David approves it.
  withheld?: string;
  // "spread" shows renders two to a screen, like facing pages.
  layout?: "screens" | "spread";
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
    title: "Spaces and retail",
    text: "Storefronts, galleries and built space, held to the proportion, light and material of architecture.",
  },
};

const fresh = (file: string, width: number, height: number, alt: string): Render => ({
  src: `/works/new/${file}`,
  alt,
  width,
  height,
});

const render = (folder: string, file: string, width: number, height: number, alt: string): Render => ({
  src: `/works/${folder}/${file}`,
  alt,
  width,
  height,
});

// Spatial and retail studies, made by David. No client is named.
const space = (slug: string, title: string, image: Render): Work => ({
  slug,
  title,
  roles: [],
  collection: "spatial",
  renders: [image],
  credits: [],
  draft: true,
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
  space(
    "nomenklatur",
    "Nomenklatur",
    render("spaces", "nomenklatur.jpg", 2273, 1440, "A dark sphere behind a lit shop window under a blue Nomenklatur sign, at night."),
  ),
  space(
    "machina-museo",
    "Machina Museo",
    render("spaces", "machina-museo.jpg", 1440, 2560, "A glowing pink doorway set into a dark stone wall."),
  ),
  space(
    "gallery",
    "Gallery",
    render("spaces", "gallery.jpg", 1000, 1450, "Coloured glass spheres massed in a pale room with tall windows."),
  ),
  space("squalo", "Squalo, retail study", {
    ...render("spaces", "squalo.jpg", 1280, 720, "A pale pink sneaker with ribbed, fin-like sides on a plinth before a pink patterned wall."),
    video: "/works/spaces/squalo.mp4",
  }),
  {
    ...newWork("sima", "Sima", fresh("sima.jpg", 1000, 1500, "An empty indoor swimming pool with dark blue water below an ochre wall.")),
    withheld: "Simhallen is not finished",
  },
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
    layout: "spread",
  },
  {
    slug: "maje",
    title: "Maje, Rue Montmartre",
    client: "Maje",
    year: "2022",
    roles: ["3D / CGI", "Motion"],
    collection: "commissions",
    summary: "Still and animated 3D work recreating the Maje shop window at 19 rue Montmartre, Paris, for Maje's social channels.",
    renders: [
      render("maje", "storefront.jpg", 2927, 1588, "The Maje stone storefront in Paris with white spheres massed in its windows."),
      render("maje", "window.jpg", 1080, 1920, "The Maje shop window filled with purple and gold discs."),
    ],
    credits: [{ role: "Studio", name: "Idaspe AB" }],
    draft: true,
  },
  {
    slug: "usps",
    title: "USPS, New Routes",
    client: "United States Postal Service",
    year: "2021",
    roles: ["Visual Concept", "Art Direction", "3D / CGI"],
    collection: "commissions",
    summary:
      "The visual concept for the nationwide New Routes campaign, developed with McCann New York, and all 33 print, digital and social deliverables, produced in about five weeks.",
    renders: [
      render("usps", "cityscape.jpg", 1920, 1080, "A suburban town at dusk, with a glowing pink and blue route line running along its main road."),
      render("usps", "doorstep.jpg", 1920, 1080, "A glowing pink and blue line running across a doorstep and into a hallway."),
      render("usps", "fleet.jpg", 1920, 1080, "A road through a redwood forest, traced by a glowing pink and blue route line."),
      render("usps", "rural.jpg", 1920, 1080, "Farmland at sunrise, crossed by a glowing pink route line."),
    ],
    credits: [
      { role: "Agency", name: "McCann New York" },
      { role: "Studio", name: "Idaspe AB" },
    ],
    draft: true,
  },
  {
    slug: "valentino",
    title: "Valentino",
    client: "Valentino",
    year: "2022",
    roles: ["Visual Direction", "3D / CGI"],
    collection: "commissions",
    summary: "Artwork for Valentino with Zendaya, Milan.",
    renders: [
      render("valentino", "rendez-vous-night.jpg", 1000, 1200, "A Rendez-Vous light sign glowing pink on a pole against a dusk sky."),
      render("valentino", "rendez-vous-glow.jpg", 1000, 1200, "The Rendez-Vous sign lit from within by a soft pink haze, at dusk."),
      render("valentino", "rendez-vous-day.jpg", 1080, 1920, "A Rendez-Vous billboard on a tall pole against a cloudy blue sky."),
    ],
    credits: [{ role: "Studio", name: "Idaspe AB" }],
    draft: true,
  },
  {
    slug: "shang-xia",
    title: "Shang Xia",
    client: "Shang Xia",
    year: "2022",
    roles: ["3D Direction", "Motion"],
    collection: "commissions",
    summary: "3D animations for Shang Xia and Yang Li at Paris Fashion Week, spring/summer 2023.",
    renders: [
      render("shang-xia", "paris.jpg", 1200, 1500, "A glass light box holding a mountain image, suspended before the Eiffel Tower."),
    ],
    credits: [],
    draft: true,
  },
  {
    slug: "cosmopolitan",
    title: "Cosmopolitan",
    client: "Cosmopolitan (Hearst)",
    year: "2020",
    roles: ["3D Concept", "Typography"],
    collection: "commissions",
    summary: "Commissioned artworks for the COVID-19 recovery feature, May 2020.",
    renders: [
      render("cosmopolitan", "spread.jpg", 4650, 3262, "A two-page spread: a pink cloud above a violet sea, with the neon line How to put your life back together."),
      render("cosmopolitan", "missed-me.jpg", 2325, 3262, "Neon type reading I've missed me, reflected on a violet sea."),
      render("cosmopolitan", "everything.jpg", 2325, 3262, "Neon type reading Everything will be OK, over a pink sea at dusk."),
      render("cosmopolitan", "trial.jpg", 2325, 3262, "A pink cloud inside a thin neon square, above a violet sea."),
    ],
    credits: [],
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
];
