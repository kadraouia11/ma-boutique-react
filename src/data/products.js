import heroImg from "../assets/hero.png";

export const categories = ["beauty", "fragrances", "groceries"];

const produits = [
  {
    id: 1,
    name: "Essence Mascara Lash Princess",
    price: 9.99,
    category: "beauty",
    image:
      "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png",
    fallbackImage: heroImg,
    promo: false,
    stockLimited: true,
  },
  {
    id: 2,
    name: "Eyeshadow Palette with Mirror",
    price: 19.99,
    category: "beauty",
    image:
      "https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/thumbnail.png",
    fallbackImage: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 3,
    name: "Powder Canister",
    price: 14.99,
    category: "beauty",
    image:
      "https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png",
    fallbackImage: heroImg,
    promo: false,
    stockLimited: false,
  },
  {
    id: 4,
    name: "Red Lipstick",
    price: 12.99,
    category: "beauty",
    image:
      "https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/thumbnail.png",
    fallbackImage: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 5,
    name: "Red Nail Polish",
    price: 8.99,
    category: "beauty",
    image:
      "https://cdn.dummyjson.com/products/images/beauty/Red%20Nail%20Polish/thumbnail.png",
    fallbackImage: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 6,
    name: "Calvin Klein CK One",
    price: 49.99,
    category: "fragrances",
    image:
      "https://cdn.dummyjson.com/products/images/fragrances/Calvin%20Klein%20CK%20One/thumbnail.png",
    fallbackImage: heroImg,
    promo: false,
    stockLimited: false,
  },
  {
    id: 7,
    name: "Chanel Coco Noir Eau de",
    price: 129.99,
    category: "fragrances",
    image:
      "https://cdn.dummyjson.com/products/images/fragrances/Chanel%20Coco%20Noir%20Eau%20De/thumbnail.png",
    fallbackImage: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 8,
    name: "Dolce Shine Eau de",
    price: 69.99,
    category: "fragrances",
    image:
      "https://cdn.dummyjson.com/products/images/fragrances/Dolce%20Shine%20Eau%20de/thumbnail.png",
    fallbackImage: heroImg,
    promo: false,
    stockLimited: true,
  },
  {
    id: 9,
    name: "Gucci Bloom Eau de",
    price: 79.99,
    category: "fragrances",
    image:
      "https://cdn.dummyjson.com/products/images/fragrances/Gucci%20Bloom%20Eau%20de/thumbnail.png",
    fallbackImage: heroImg,
    promo: true,
    stockLimited: false,
  },
  {
    id: 10,
    name: "Apple",
    price: 1.99,
    category: "groceries",
    image:
      "https://cdn.dummyjson.com/products/images/groceries/Apple/thumbnail.png",
    fallbackImage: heroImg,
    promo: false,
    stockLimited: true,
  },
];

export default produits;
