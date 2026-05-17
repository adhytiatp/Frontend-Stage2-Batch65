import type { Product } from "@/types/cart";

export const products: Product[] = [
  {
    id: 1,
    name: "Terra Bottle",
    category: "Drinkware",
    description: "Botol stainless untuk commute harian dengan insulasi 18 jam.",
    price: 289000,
    stock: 12,
    colorClass: "from-orange-300 via-amber-200 to-stone-50",
  },
  {
    id: 2,
    name: "Nimbus Tote",
    category: "Bag",
    description: "Tote bag canvas premium dengan kompartemen laptop 14 inci.",
    price: 349000,
    stock: 8,
    colorClass: "from-cyan-300 via-sky-200 to-slate-50",
  },
  {
    id: 3,
    name: "Pulse Headset",
    category: "Audio",
    description: "Wireless headset ringan untuk meeting dan fokus bekerja.",
    price: 579000,
    stock: 6,
    colorClass: "from-emerald-300 via-lime-200 to-stone-50",
  },
  {
    id: 4,
    name: "Orbit Lamp",
    category: "Desk Setup",
    description: "Lampu meja minimalis dengan tiga level brightness hangat.",
    price: 429000,
    stock: 9,
    colorClass: "from-fuchsia-200 via-rose-100 to-stone-50",
  },
];
