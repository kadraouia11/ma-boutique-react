import heroImg from "../assets/hero.png";

const produits = [
  {
    id: 1,
    name: "T-shirt Classic",
    price: 25,
    image: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 2,
    name: "Sac Minimal",
    price: 48,
    image: heroImg,
    promo: false,
    stockLimited: true,
  },
  {
    id: 3,
    name: "Casquette Urbaine",
    price: 18,
    image: heroImg,
    promo: true,
    stockLimited: true,
  },
];

export default produits;
