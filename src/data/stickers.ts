import washi from "@/assets/sticker-washi.jpg";
import smiles from "@/assets/sticker-smiles.jpg";
import todo from "@/assets/sticker-todo.jpg";
import numbers from "@/assets/sticker-numbers.jpg";
import fruit from "@/assets/sticker-fruit.jpg";
import days from "@/assets/sticker-days.jpg";
import stars from "@/assets/sticker-stars.jpg";
import tabs from "@/assets/sticker-tabs.jpg";

export type StickerCategory = "Planner" | "Washi" | "Cute" | "Seasonal";

export type Sticker = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  category: StickerCategory;
  image: string;
  tone: "blush" | "butter" | "sky" | "sage";
  badge?: string;
};

export const STICKERS: Sticker[] = [
  {
    id: "washi-tapes",
    name: "Sticker Sheet — Washi Tapes",
    price: 120,
    category: "Washi",
    image: washi,
    tone: "butter",
    badge: "New",
  },
  {
    id: "smiles",
    name: "Sticker Sheet — Happy Smiles",
    price: 99,
    category: "Cute",
    image: smiles,
    tone: "blush",
  },
  {
    id: "todo",
    name: "Sticker Sheet — To Do Lists",
    price: 130,
    category: "Planner",
    image: todo,
    tone: "blush",
  },
  {
    id: "numbers",
    name: "Sticker Sheet — Tiny Numbers",
    price: 90,
    category: "Planner",
    image: numbers,
    tone: "sky",
  },
  {
    id: "fruit",
    name: "Sticker Sheet — Fruit Salad",
    price: 110,
    compareAt: 140,
    category: "Cute",
    image: fruit,
    tone: "butter",
    badge: "Sale",
  },
  {
    id: "days",
    name: "Sticker Sheet — Days of the Week",
    price: 105,
    category: "Planner",
    image: days,
    tone: "butter",
  },
  {
    id: "stars",
    name: "Sticker Sheet — Stars & Sparkles",
    price: 95,
    category: "Seasonal",
    image: stars,
    tone: "blush",
  },
  {
    id: "tabs",
    name: "Sticker Sheet — Page Tabs",
    price: 125,
    category: "Planner",
    image: tabs,
    tone: "sage",
  },
];

export const CATEGORIES: Array<StickerCategory | "All"> = [
  "All",
  "Planner",
  "Washi",
  "Cute",
  "Seasonal",
];
