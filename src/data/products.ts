export type Category =
  "Hambúrgueres" | "Combos" | "Acompanhamentos" | "Bebidas";
export type Product = {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  alt: string;
  vegetarian?: boolean;
  badge?: string;
  featured?: boolean;
};
export const CATEGORIES: Category[] = [
  "Hambúrgueres",
  "Combos",
  "Acompanhamentos",
  "Bebidas",
];
export const EXTRAS = [
  { id: "bacon", name: "Bacon crocante", price: 500, vegetarian: false },
  { id: "cheddar", name: "Cheddar extra", price: 400, vegetarian: true },
  { id: "carne", name: "Carne extra · 90 g", price: 900, vegetarian: false },
  { id: "cebola", name: "Cebola caramelizada", price: 300, vegetarian: true },
] as const;
export const PRODUCTS: Product[] = [
  {
    id: "classico",
    name: "Brasa Clássico",
    category: "Hambúrgueres",
    description:
      "Pão brioche, burger bovino de 160 g, cheddar, alface, tomate, picles e maionese da casa.",
    price: 2990,
    image: "classico",
    alt: "Hambúrguer com carne bovina, cheddar, alface, tomate e picles no pão brioche.",
    featured: true,
  },
  {
    id: "bacon",
    name: "Bacon em Chamas",
    category: "Hambúrgueres",
    description:
      "Burger bovino de 180 g, cheddar derretido, bacon crocante, cebola caramelizada e maionese defumada no brioche.",
    price: 3690,
    image: "bacon",
    alt: "Hambúrguer de carne bovina com cheddar, tiras de bacon crocante e cebola caramelizada.",
    badge: "Escolha da casa",
    featured: true,
  },
  {
    id: "duplo",
    name: "Duplo na Brasa",
    category: "Hambúrgueres",
    description:
      "Dois smash burgers de 90 g, cheddar em dose dupla, picles, cebola e molho da casa no brioche.",
    price: 3990,
    image: "duplo",
    alt: "Smash burger com duas carnes, duas fatias de cheddar, picles e cebola.",
    badge: "Dose dupla",
    featured: true,
  },
  {
    id: "vegetariano",
    name: "Verde na Grelha",
    category: "Hambúrgueres",
    description:
      "Burger de grão-de-bico e cogumelos, muçarela, rúcula, tomate assado e maionese de ervas no pão com gergelim.",
    price: 3290,
    image: "vegetariano",
    alt: "Hambúrguer vegetariano de grão-de-bico e cogumelos, muçarela, rúcula e tomate assado.",
    vegetarian: true,
    badge: "Vegetariano",
  },
  {
    id: "combo-classico",
    name: "Combo Sem Erro",
    category: "Combos",
    description:
      "Brasa Clássico + fritas de 150 g + refrigerante de cola de 350 ml. O trio que resolve a fome.",
    price: 4490,
    image: "combo-classico",
    alt: "Combo com Brasa Clássico, uma porção de batatas fritas e um copo de cola com gelo.",
  },
  {
    id: "combo-duplo",
    name: "Combo Fome de Brasa",
    category: "Combos",
    description:
      "Duplo na Brasa + fritas de 150 g + refrigerante de cola de 350 ml. Para quem chega com vontade.",
    price: 5390,
    image: "combo-duplo",
    alt: "Combo com hambúrguer de duas carnes, batatas fritas e refrigerante de cola.",
  },
  {
    id: "fritas",
    name: "Fritas da Casa",
    category: "Acompanhamentos",
    description:
      "200 g de batatas fininhas, douradas e crocantes. Sal na medida e nada de complicação.",
    price: 1690,
    image: "fritas",
    alt: "Porção de 200 g de batatas fritas douradas e fininhas em tigela preta.",
    vegetarian: true,
  },
  {
    id: "fritas-cheddar",
    name: "Fritas Sem Limites",
    category: "Acompanhamentos",
    description:
      "250 g de fritas cobertas com cheddar cremoso e pedacinhos de bacon crocante.",
    price: 2490,
    image: "fritas-cheddar",
    alt: "Batatas fritas cobertas com molho de cheddar e pedaços de bacon crocante.",
  },
  {
    id: "onion-rings",
    name: "Anéis Dourados",
    category: "Acompanhamentos",
    description:
      "8 anéis de cebola empanados e sequinhos, com uma porção de maionese da casa para mergulhar.",
    price: 1890,
    image: "onion-rings",
    alt: "Oito anéis de cebola dourados com um pequeno pote de maionese.",
    vegetarian: true,
  },
  {
    id: "refrigerante",
    name: "Cola Bem Gelada",
    category: "Bebidas",
    description:
      "350 ml de refrigerante de cola servido no copo, com gelo. Clássico do primeiro ao último gole.",
    price: 790,
    image: "refrigerante",
    alt: "Copo sem marca com 350 ml de refrigerante de cola, gelo e gotas de condensação.",
    vegetarian: true,
  },
  {
    id: "suco",
    name: "Laranja de Verdade",
    category: "Bebidas",
    description:
      "400 ml de suco de laranja natural, sem açúcar adicionado. Espremido para acompanhar sua brasa.",
    price: 1190,
    image: "suco",
    alt: "Copo de suco de laranja natural com laranjas cortadas ao lado.",
    vegetarian: true,
  },
  {
    id: "milkshake",
    name: "Shake de Chocolate",
    category: "Bebidas",
    description:
      "400 ml de milk-shake de chocolate cremoso, com chantilly, calda e raspas de chocolate.",
    price: 1990,
    image: "milkshake",
    alt: "Milk-shake de chocolate com chantilly, raspas de chocolate e calda no copo.",
    vegetarian: true,
  },
];
export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
