// Positioning copy. Draft wording, pending David's and Poke's review.
// scripts/check-copy.mjs rejects freelance or entry-level framing in this file.

export const site = {
  name: "DOVNEON",
  person: "David Stenbeck",
  url: "https://dovneon.aurabernstein.com",
  // While false, draft works are shown and search engines are asked not to index the site.
  launched: false,
  // Work shown full screen at the top of the home page.
  hero: "opero",
  title: "DOVNEON — Creative Direction, Art Direction and 3D",
  description:
    "Creative Direction, Art Direction and 3D/CGI for commercial brand worlds, shaped by neoclassical spatial thinking.",
  statement:
    "Creative Direction, Art Direction and 3D for commercial brand worlds and neoclassical space.",
  intro: [
    "DOVNEON is the practice of David Stenbeck. It leads brand worlds from first idea to final image, holding concept, art direction and CGI production in one hand.",
    "The work draws on neoclassical spatiality: proportion, light and material treated as the structure of a brand, not as decoration.",
  ],
  disciplines: [
    {
      name: "Creative Direction",
      text: "Defining the idea, the narrative and the standard a brand world is held to.",
    },
    {
      name: "Art Direction",
      text: "Composition, typography, light and material, carried consistently across every surface.",
    },
    {
      name: "3D / CGI",
      text: "High-resolution renders and spatial visualisation, built to campaign and print standard.",
    },
    {
      name: "Neoclassical spatiality",
      text: "Architectural proportion and classical order used as a contemporary visual language.",
    },
    {
      name: "Commercial brand worlds",
      text: "Coherent environments for houses, publishers and institutions with international reach.",
    },
  ],
  contact: {
    email: "dav.stenbeck@gmail.com",
    instagram: "https://instagram.com/dovneon",
    location: "Sweden",
  },
} as const;
