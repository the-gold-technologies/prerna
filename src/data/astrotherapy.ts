/*
 * The ASTROTHERAPY framework: 3 pillars × 3 stages × 3 systems × 6 steps.
 * Single source for the homepage Journey and the /report journey path,
 * so both pages always use the same names and copy.
 */

export type AstroStep = {
  title: string;
  text: string;
  img: string;
  alt: string;
};

export type AstroStage = {
  title: string;
  hindi: string;
  system: string;
  systemShort: string;
  idea: string;
  pillar: string;
  steps: [AstroStep, AstroStep];
};

export const ASTRO_STAGES: AstroStage[] = [
  {
    title: "Self-Awareness",
    hindi: "आत्मज्ञान",
    system: "Vedic Astrology",
    systemShort: "Astrology",
    idea: "Know yourself",
    pillar: "Purpose",
    steps: [
      {
        title: "Know Yourself",
        text: "Discover your natural blueprint through your birth chart and personality.",
        img: "/images/stage-know-yourself.jpg",
        alt: "A person standing on a rock facing a powerful waterfall",
      },
      {
        title: "Know Your Patterns",
        text: "See the emotions and choices that keep repeating in your life.",
        img: "/images/stage-patterns.jpg",
        alt: "Rolling ocean waves at dusk",
      },
    ],
  },
  {
    title: "Self-Realisation",
    hindi: "आत्मबोध",
    system: "Psychology",
    systemShort: "Psychology",
    idea: "Understand the “why”",
    pillar: "Presence",
    steps: [
      {
        title: "Relationships",
        text: "Understand why you connect the way you do, and build deeper, healthier bonds.",
        img: "/images/stage-relationships.jpg",
        alt: "A family holding hands on a beach at sunset",
      },
      {
        title: "Strengths & Powers",
        text: "Bring your hidden talents into the light and lean on them with confidence.",
        img: "/images/stage-strengths.jpg",
        alt: "A climber scaling a rock overhang above the sea",
      },
    ],
  },
  {
    title: "Self-Actualisation",
    hindi: "आत्म-सिद्धि",
    system: "Spiritual Wisdom",
    systemShort: "Spirituality",
    idea: "Live your purpose",
    pillar: "Peace",
    steps: [
      {
        title: "Life Direction",
        text: "Align your goals with the right timing for the big decisions ahead.",
        img: "/images/stage-direction.jpg",
        alt: "An open road leading through red rock towards a mountain",
      },
      {
        title: "Conscious Living",
        text: "Live each day with presence and peace, anchored by simple spiritual practices.",
        img: "/images/stage-peace.jpg",
        alt: "A lotus flower glowing in soft light",
      },
    ],
  },
];

/* The six steps in order, each knowing its stage (si = stage index). */
export const ASTRO_STEPS = ASTRO_STAGES.flatMap((stage, si) =>
  stage.steps.map((step) => ({ ...step, stage, si }))
);
