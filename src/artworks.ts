export type Category = "Painting" | "Sculpture" | "Digital";

export interface Artwork {
  id: string;
  title: string;
  year: number;
  category: Category;
  /** Two colors used to render a generative gradient thumbnail. */
  palette: [string, string];
}

export const CATEGORIES: Category[] = ["Painting", "Sculpture", "Digital"];

export const ARTWORKS: Artwork[] = [
  {
    id: "ember-fields",
    title: "Ember Fields",
    year: 2024,
    category: "Painting",
    palette: ["#ff5f6d", "#ffc371"],
  },
  {
    id: "tidal-memory",
    title: "Tidal Memory",
    year: 2023,
    category: "Painting",
    palette: ["#2193b0", "#6dd5ed"],
  },
  {
    id: "marble-echo",
    title: "Marble Echo",
    year: 2024,
    category: "Sculpture",
    palette: ["#bdc3c7", "#2c3e50"],
  },
  {
    id: "folded-light",
    title: "Folded Light",
    year: 2022,
    category: "Sculpture",
    palette: ["#c79081", "#dfa579"],
  },
  {
    id: "neon-drift",
    title: "Neon Drift",
    year: 2025,
    category: "Digital",
    palette: ["#8e2de2", "#4a00e0"],
  },
  {
    id: "pixel-bloom",
    title: "Pixel Bloom",
    year: 2025,
    category: "Digital",
    palette: ["#11998e", "#38ef7d"],
  },
];
