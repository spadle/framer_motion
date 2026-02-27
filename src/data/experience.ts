export interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

export interface ShowcaseDish {
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
}

export const stats: Stat[] = [
  { label: "Floor", value: 42, suffix: "nd", prefix: "" },
  { label: "Established", value: 2019, suffix: "", prefix: "" },
  { label: "Rating", value: 5, suffix: "-Star", prefix: "" },
  { label: "Wine Selection", value: 200, suffix: "+", prefix: "" },
];

export const showcaseDishes: ShowcaseDish[] = [
  {
    title: "Wagyu Omakase",
    subtitle: "Chef's Selection",
    description:
      "Seven courses of A5 Japanese wagyu, each prepared with a different technique — from tataki to charcoal-grilled.",
    gradient: "from-amber-500/20 to-orange-900/10",
  },
  {
    title: "Ocean's Bounty",
    subtitle: "Seafood Tower",
    description:
      "Freshly shucked oysters, Alaskan king crab, chilled lobster tails — presented on a cascading ice sculpture.",
    gradient: "from-sky-500/20 to-blue-900/10",
  },
  {
    title: "Garden of Eden",
    subtitle: "Tasting Menu",
    description:
      "A plant-forward journey through twelve micro-seasons, with herbs grown in our rooftop greenhouse.",
    gradient: "from-emerald-500/20 to-green-900/10",
  },
  {
    title: "Midnight Indulgence",
    subtitle: "Dessert Experience",
    description:
      "Dark chocolate soufflé, gold leaf, single-origin cacao — paired with vintage port and live piano.",
    gradient: "from-purple-500/20 to-violet-900/10",
  },
];

export const philosophyQuote =
  "Every dish tells a story of craft and precision — where fire meets patience and the finest ingredients are transformed into moments you will carry forever";
