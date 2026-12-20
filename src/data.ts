export const INFO = {
  name: "Restaurant Al Baraka",
  phone: "+212 600-000000",
  phoneHref: "tel:+212600000000",
  whatsapp: "212600000000",
  email: "demo@albaraka-demo.ma",
  address: "12 Rue Demo, Médina, Tangier 90000, Morocco",
  mapQuery: "Tangier Medina, Morocco",
};

export type Category = "Tagine" | "Couscous" | "Grilled Chicken" | "Pizza" | "Sandwiches" | "Moroccan Tea";

export interface MenuItem {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
}

const px = (id: number, w = 800, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  hero: px(998244, 1920, 1100),
  about1: px(13474328, 900, 1100),
  about2: px(38854753, 800, 600),
  about3: px(30497987, 800, 600),
  about4: px(30068444, 800, 600),
  about5: px(40638977, 800, 600),
};

export const CATEGORIES: Category[] = [
  "Tagine",
  "Couscous",
  "Grilled Chicken",
  "Pizza",
  "Sandwiches",
  "Moroccan Tea",
];

export const MENU: MenuItem[] = [
  {
    id: "t1",
    category: "Tagine",
    name: "Lamb Tagine with Prunes",
    description: "Slow-cooked lamb with prunes, toasted almonds and warm spices.",
    price: 85,
    image: px(30068444),
    popular: true,
  },
  {
    id: "t2",
    category: "Tagine",
    name: "Chicken Tagine with Lemon & Olives",
    description: "Tender chicken simmered with preserved lemon and green olives.",
    price: 70,
    image: px(998244),
  },
  {
    id: "t3",
    category: "Tagine",
    name: "Vegetable Tagine",
    description: "Seasonal vegetables, chickpeas and fresh herbs in a clay pot.",
    price: 55,
    image: px(2287528),
  },
  {
    id: "c1",
    category: "Couscous",
    name: "Couscous Royal",
    description: "Fine semolina with lamb, chicken, seven vegetables and chickpeas.",
    price: 90,
    image: px(29594950),
    popular: true,
  },
  {
    id: "c2",
    category: "Couscous",
    name: "Seven Vegetable Couscous",
    description: "Friday classic with carrots, zucchini, pumpkin and caramelised onions.",
    price: 60,
    image: px(21531724),
  },
  {
    id: "g1",
    category: "Grilled Chicken",
    name: "Charcoal Grilled Chicken",
    description: "Half chicken marinated in garlic and herbs, with fries and salad.",
    price: 65,
    image: px(28635476),
    popular: true,
  },
  {
    id: "g2",
    category: "Grilled Chicken",
    name: "Chicken Skewers",
    description: "Marinated chicken brochettes grilled over charcoal with Moroccan bread.",
    price: 50,
    image: px(27777833),
  },
  {
    id: "p1",
    category: "Pizza",
    name: "Pizza Al Baraka",
    description: "Our house pizza with chicken, peppers, olives and melted cheese.",
    price: 55,
    image: px(9685264),
  },
  {
    id: "p2",
    category: "Pizza",
    name: "Pepperoni Pizza",
    description: "Crispy base, tomato sauce, mozzarella and beef pepperoni.",
    price: 50,
    image: px(6068717),
  },
  {
    id: "s1",
    category: "Sandwiches",
    name: "Chicken Club Sandwich",
    description: "Toasted bread with chicken, egg, cheese, lettuce and fries.",
    price: 35,
    image: px(11256670),
  },
  {
    id: "s2",
    category: "Sandwiches",
    name: "Veggie Sub",
    description: "Fresh baguette with crunchy vegetables, olives and house sauce.",
    price: 28,
    image: px(28396784),
  },
  {
    id: "m1",
    category: "Moroccan Tea",
    name: "Moroccan Mint Tea",
    description: "Green tea with fresh mint, served in a traditional silver teapot.",
    price: 15,
    image: px(30497987),
    popular: true,
  },
  {
    id: "m2",
    category: "Moroccan Tea",
    name: "Tea with Moroccan Sweets",
    description: "Pot of mint tea with a small plate of honey pastries.",
    price: 30,
    image: px(1618904),
  },
];

export const HOURS = [
  { day: "Monday", open: "11:00", close: "23:00" },
  { day: "Tuesday", open: "11:00", close: "23:00" },
  { day: "Wednesday", open: "11:00", close: "23:00" },
  { day: "Thursday", open: "11:00", close: "23:00" },
  { day: "Friday", open: "13:00", close: "23:30" },
  { day: "Saturday", open: "11:00", close: "23:59" },
  { day: "Sunday", open: "11:00", close: "23:00" },
];

export const formatMAD = (n: number) => `${n} MAD`;
