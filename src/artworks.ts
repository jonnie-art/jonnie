export type Category = "绘画" | "雕塑" | "数字艺术";

export interface Artwork {
  id: string;
  title: string;
  year: number;
  category: Category;
  /** 用于生成缩略图渐变的两种颜色。 */
  palette: [string, string];
}

export const CATEGORIES: Category[] = ["绘画", "雕塑", "数字艺术"];

export const ARTWORKS: Artwork[] = [
  {
    id: "ember-fields",
    title: "余烬之野",
    year: 2024,
    category: "绘画",
    palette: ["#ff5f6d", "#ffc371"],
  },
  {
    id: "tidal-memory",
    title: "潮汐记忆",
    year: 2023,
    category: "绘画",
    palette: ["#2193b0", "#6dd5ed"],
  },
  {
    id: "marble-echo",
    title: "大理石回声",
    year: 2024,
    category: "雕塑",
    palette: ["#bdc3c7", "#2c3e50"],
  },
  {
    id: "folded-light",
    title: "折叠之光",
    year: 2022,
    category: "雕塑",
    palette: ["#c79081", "#dfa579"],
  },
  {
    id: "neon-drift",
    title: "霓虹漂流",
    year: 2025,
    category: "数字艺术",
    palette: ["#8e2de2", "#4a00e0"],
  },
  {
    id: "pixel-bloom",
    title: "像素绽放",
    year: 2025,
    category: "数字艺术",
    palette: ["#11998e", "#38ef7d"],
  },
];
