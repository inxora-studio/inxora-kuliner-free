import type { MenuItem } from "@/types/menu";

export const menuItems: MenuItem[] = [
  {
    id: "nasi-goreng",
    name: "Nasi Goreng Saji",
    description:
      "Nasi goreng berbumbu, telur mata sapi, ayam renyah, dan acar.",
    price: 28000,
    category: "Nasi",
    image: "/images/food/nasi-goreng.webp",
    imageAlt: "Nasi goreng dengan telur mata sapi, ayam, dan irisan mentimun",
  },
  {
    id: "mie-goreng",
    name: "Mie Goreng Jawa",
    description: "Mie dengan bumbu kecap, sayuran, dan pelengkap yang akrab.",
    price: 26000,
    category: "Mie",
    image: "/images/food/mie-goreng.webp",
    imageAlt: "Sepiring mie goreng dengan sayuran dan pelengkap",
    imagePosition: "center 62%",
  },
  {
    id: "sate-ayam",
    name: "Sate Ayam Bakar",
    description: "Sate ayam panggang, potongan mentimun, dan saus pendamping.",
    price: 32000,
    category: "Lauk",
    image: "/images/food/sate-detail.webp",
    imageAlt: "Sate ayam panggang dengan bumbu dan pelengkap",
  },
  {
    id: "es-teh",
    name: "Es Teh Melati",
    description: "Teh dingin untuk menemani yang gurih, pedas, dan hangat.",
    price: 8000,
    category: "Minuman",
    image: "/images/food/es-teh.webp",
    imageAlt: "Segelas teh dingin dengan es batu di atas meja",
    imagePosition: "center 60%",
  },
];
