export type DishLabel = "Populaire" | "Best Seller" | "Clean Eat" | "Healthy" | "Végétarien" | "Sans gluten";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Entrées" | "Plats" | "Accompagnements" | "Desserts" | "Boissons" | "Menus du jour";
  labels: DishLabel[];
  image: string;
  available: boolean;
  featured?: boolean;
  dishOfTheDay?: boolean;
};

const u = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=80`;

export const MENU_ITEMS: MenuItem[] = [
  // Entrées
  { id: "e1", name: "Salade africaine fraîche", description: "Légumes locaux de saison, vinaigrette citron-gingembre", price: 1800, category: "Entrées", labels: ["Clean Eat", "Végétarien"], image: u("photo-1540420773420-3366772f4999"), available: true, featured: true },
  { id: "e2", name: "Soupe de légumes maison", description: "Mijotée sans cube, épices naturelles", price: 1500, category: "Entrées", labels: ["Clean Eat"], image: u("photo-1547592180-85f173990554"), available: true },
  { id: "e3", name: "Accras de crevettes", description: "Beignets légers aux crevettes fraîches", price: 2000, category: "Entrées", labels: [], image: u("photo-1625937329935-287441889b3c"), available: true },

  // Plats
  { id: "p1", name: "Thiéboudienne revisité", description: "Riz au poisson fumé, légumes frais, sauce tomate artisanale", price: 3500, category: "Plats", labels: ["Populaire"], image: u("photo-1604908176997-125f25cc6f3d"), available: true, featured: true },
  { id: "p2", name: "Sauce arachide saine", description: "Bœuf mijoté dans une sauce cacahuète maison, sans cube chimique", price: 3000, category: "Plats", labels: ["Best Seller", "Clean Eat"], image: u("photo-1565299624946-b28f40a0ae38"), available: true, featured: true },
  { id: "p3", name: "Poulet yassa doux", description: "Marinade citron-oignon, grillé au four", price: 3200, category: "Plats", labels: ["Clean Eat"], image: u("photo-1598103442097-8b74394b95c6"), available: true },
  { id: "p4", name: "Capitaine braisé", description: "Poisson entier grillé, sauce épicée légère", price: 4000, category: "Plats", labels: [], image: u("photo-1535473895227-bdecb20fb157"), available: true },
  { id: "p5", name: "Tilapia en sauce légère", description: "Poisson local, sauce tomates fraîches et épices", price: 3500, category: "Plats", labels: [], image: u("photo-1611599537845-1c7aca0091c0"), available: true },
  { id: "p6", name: "Foutou banane", description: "Foutou banane plantain pilé, accompagnement soupe légumes", price: 2500, category: "Plats", labels: [], image: u("photo-1567620905732-2d1ec7ab7445"), available: true },
  { id: "p7", name: "Attiéké au poisson grillé", description: "Semoule de manioc fine et brochette de poisson", price: 2800, category: "Plats", labels: ["Populaire", "Clean Eat"], image: u("photo-1546069901-ba9599a7e63c"), available: true, featured: true },

  // Accompagnements
  { id: "a1", name: "Riz blanc parfumé", description: "Riz long grain cuit à la vapeur", price: 600, category: "Accompagnements", labels: ["Végétarien"], image: u("photo-1516684732162-798a0062be99"), available: true },
  { id: "a2", name: "Attiéké nature", description: "Semoule de manioc fraîche", price: 700, category: "Accompagnements", labels: ["Végétarien"], image: u("photo-1505253758473-96b7015fcd40"), available: true },
  { id: "a3", name: "Légumes sautés maison", description: "Légumes de saison sautés à l'huile d'olive", price: 800, category: "Accompagnements", labels: ["Clean Eat", "Végétarien"], image: u("photo-1512621776951-a57141f2eefd"), available: true },
  { id: "a4", name: "Alloco maison", description: "Banane plantain frite, peu d'huile", price: 700, category: "Accompagnements", labels: [], image: u("photo-1623428454614-abaf00244e52"), available: true },

  // Desserts
  { id: "d1", name: "Gâteau de manioc traditionnel", description: "Recette maison, naturellement sucré", price: 1200, category: "Desserts", labels: [], image: u("photo-1571115177098-24ec42ed204d"), available: true },
  { id: "d2", name: "Bowl de fruits frais", description: "Mangue, papaye, ananas locaux", price: 1000, category: "Desserts", labels: ["Clean Eat", "Végétarien"], image: u("photo-1490474418585-ba9bad8fd0ea"), available: true, featured: true },
  { id: "d3", name: "Yaourt au lait de coco maison", description: "Yaourt onctueux au coco", price: 1200, category: "Desserts", labels: ["Végétarien"], image: u("photo-1488477181946-6428a0291777"), available: true },

  // Boissons
  { id: "b1", name: "Jus de bissap naturel", description: "Sans sucre ajouté, gingembre frais", price: 800, category: "Boissons", labels: ["Clean Eat"], image: u("photo-1546171753-97d7676e4602"), available: true, featured: true },
  { id: "b2", name: "Jus de tamarin frais", description: "Pressé du jour", price: 800, category: "Boissons", labels: [], image: u("photo-1622597467836-f3e6707e1191"), available: true },
  { id: "b3", name: "Gingembre-citron pressé", description: "Tonique, sans conservateur", price: 1000, category: "Boissons", labels: ["Clean Eat"], image: u("photo-1556679343-c7306c1976bc"), available: true },
  { id: "b4", name: "Eau minérale", description: "Bouteille 50cl", price: 500, category: "Boissons", labels: [], image: u("photo-1548839140-29a749e1cf4d"), available: true },

  // Menus du jour
  { id: "m1", name: "Formule Midi", description: "Entrée + Plat", price: 4500, category: "Menus du jour", labels: [], image: u("photo-1546069901-ba9599a7e63c"), available: true },
  { id: "m2", name: "Formule Complète", description: "Entrée + Plat + Boisson", price: 5500, category: "Menus du jour", labels: [], image: u("photo-1567620905732-2d1ec7ab7445"), available: true },
  { id: "m3", name: "Menu Healthy", description: "Salade + Bowl détox + Jus", price: 4000, category: "Menus du jour", labels: ["Clean Eat"], image: u("photo-1490645935967-10de6ba17061"), available: true, featured: true },
];

export const MENU_CATEGORIES = [
  "Tout",
  "Entrées",
  "Plats",
  "Accompagnements",
  "Desserts",
  "Boissons",
  "Menus du jour",
] as const;
