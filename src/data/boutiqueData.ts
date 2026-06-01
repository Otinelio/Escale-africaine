export type ProductVariant = { label: string; price: number };

export type BoutiqueProduct = {
  id: string;
  name: string;
  description: string;
  origin: string;
  category:
    | "Huiles & Graisses"
    | "Farines & Féculents"
    | "Épices & Condiments"
    | "Légumineuses & Grains"
    | "Conserves & Sauces"
    | "Boissons & Infusions"
    | "Coffrets Cadeaux";
  variants: ProductVariant[];
  image: string;
  inStock: boolean;
  featured?: boolean;
};

const u = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=80`;

export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [
  // Huiles
  { id: "h1", name: "Huile de palme artisanale", description: "Pressée à froid, non raffinée, rouge naturelle", origin: "Producteur local, Togo", category: "Huiles & Graisses", variants: [{ label: "50cl", price: 2500 }, { label: "1L", price: 4500 }], image: u("photo-1474979266404-7eaacbcd87c5"), inStock: true, featured: true },
  { id: "h2", name: "Huile de coco vierge", description: "Froide pression, non désodorisée", origin: "Agriculture biologique", category: "Huiles & Graisses", variants: [{ label: "250ml", price: 3500 }], image: u("photo-1611273426858-450d8e3c9fce"), inStock: true },
  { id: "h3", name: "Beurre de karité alimentaire", description: "Pur karité du nord Togo", origin: "Coopérative féminine, Kara", category: "Huiles & Graisses", variants: [{ label: "200g", price: 2800 }], image: u("photo-1601314167095-e1d5e9a5b8c5"), inStock: true },

  // Farines
  { id: "f1", name: "Farine de manioc premium", description: "Moulue localement, texture très fine", origin: "Producteur local, Lomé", category: "Farines & Féculents", variants: [{ label: "1kg", price: 1200 }, { label: "2kg", price: 2000 }], image: u("photo-1568347877321-f8935c7dc5a8"), inStock: true, featured: true },
  { id: "f2", name: "Farine de maïs jaune", description: "Grain local, mouture fine", origin: "Agriculture Togo", category: "Farines & Féculents", variants: [{ label: "1kg", price: 1000 }], image: u("photo-1592861956120-e524fc739696"), inStock: true },
  { id: "f3", name: "Foutou d'igname sec", description: "Igname séchée, prêt à préparer", origin: "Producteur local", category: "Farines & Féculents", variants: [{ label: "500g", price: 1500 }], image: u("photo-1586201375761-83865001e31c"), inStock: true },

  // Épices
  { id: "ep1", name: "Mélange d'épices africaines L'Escale", description: "Blend maison signature", origin: "Recette maison", category: "Épices & Condiments", variants: [{ label: "pot 80g", price: 1800 }], image: u("photo-1596040033229-a9821ebd058d"), inStock: true, featured: true },
  { id: "ep2", name: "Piment sec traditionnel", description: "Séché naturellement, saveur intense", origin: "Producteur local, Togo", category: "Épices & Condiments", variants: [{ label: "100g", price: 1000 }, { label: "200g", price: 1800 }], image: u("photo-1583484963886-cfe2bff2945f"), inStock: true, featured: true },
  { id: "ep3", name: "Poivre de Sélim", description: "Poivre africain aromatique en grains", origin: "Forêt d'Afrique de l'Ouest", category: "Épices & Condiments", variants: [{ label: "50g", price: 1200 }], image: u("photo-1599909533730-2c1ad0d04bd8"), inStock: true },
  { id: "ep4", name: "Graines de soumbala", description: "Ferment traditionnel, authentique", origin: "Producteur local", category: "Épices & Condiments", variants: [{ label: "100g", price: 900 }], image: u("photo-1599909366516-6c1a5e3ed5d0"), inStock: true },
  { id: "ep5", name: "Curcuma en poudre naturel", description: "Non irradié, couleur vive", origin: "Agriculture Togo", category: "Épices & Condiments", variants: [{ label: "100g", price: 1200 }], image: u("photo-1615485500704-8e990f9900f1"), inStock: true },
  { id: "ep6", name: "Gingembre en poudre", description: "Récolté et séché localement", origin: "Producteur local", category: "Épices & Condiments", variants: [{ label: "100g", price: 1000 }], image: u("photo-1612701832302-cd80fac17ad7"), inStock: true },

  // Légumineuses
  { id: "l1", name: "Haricot niébé local", description: "Petits haricots noirs-œil, récolte directe", origin: "Producteur local, Togo", category: "Légumineuses & Grains", variants: [{ label: "1kg", price: 1500 }], image: u("photo-1612257999756-c0bb86b1bf30"), inStock: true },
  { id: "l2", name: "Lentilles corail bio", description: "Importées sélectionnées", origin: "Sélection L'Escale", category: "Légumineuses & Grains", variants: [{ label: "500g", price: 2000 }], image: u("photo-1611575633420-8385fa7e1bbd"), inStock: true },
  { id: "l3", name: "Riz parfumé long grain", description: "Sélectionné, sans additif", origin: "Sélection L'Escale", category: "Légumineuses & Grains", variants: [{ label: "2kg", price: 1800 }], image: u("photo-1586201375761-83865001e31c"), inStock: false },

  // Conserves
  { id: "c1", name: "Sauce arachide maison L'Escale", description: "Recette signature, pot à emporter", origin: "Recette maison", category: "Conserves & Sauces", variants: [{ label: "300ml", price: 3000 }], image: u("photo-1601001815853-3835274403b3"), inStock: true, featured: true },
  { id: "c2", name: "Pâte de tomate artisanale", description: "Sans conservateur, goût intense", origin: "Recette maison", category: "Conserves & Sauces", variants: [{ label: "200g", price: 1500 }], image: u("photo-1607672632458-9eb56696346b"), inStock: true },
  { id: "c3", name: "Purée de piment maison", description: "Douce chaleur, naturelle", origin: "Recette maison", category: "Conserves & Sauces", variants: [{ label: "150g", price: 1200 }], image: u("photo-1604152135912-04a022e23696"), inStock: true },

  // Boissons & Infusions
  { id: "bi1", name: "Poudre de bissap (hibiscus)", description: "Qualité fleur entière séchée", origin: "Producteur local", category: "Boissons & Infusions", variants: [{ label: "100g", price: 1500 }], image: u("photo-1597318236671-d8d4e1d8df81"), inStock: true },
  { id: "bi2", name: "Infusion de tamarin séché", description: "En vrac, arôme naturel", origin: "Producteur local", category: "Boissons & Infusions", variants: [{ label: "100g", price: 1200 }], image: u("photo-1597481499666-78f3a8e88f74"), inStock: true },
  { id: "bi3", name: "Gingembre frais emballé", description: "Livré en botte fraîche", origin: "Marché de Lomé", category: "Boissons & Infusions", variants: [{ label: "250g", price: 800 }], image: u("photo-1573414405698-7eb88ce6cdba"), inStock: true },

  // Coffrets
  { id: "cf1", name: "Coffret Découverte", description: "Huile palme + Épices maison + Sauce arachide", origin: "Sélection maison", category: "Coffrets Cadeaux", variants: [{ label: "Coffret", price: 8500 }], image: u("photo-1607920591413-4ec007e70023"), inStock: true, featured: true },
  { id: "cf2", name: "Coffret Bien-être", description: "Karité alimentaire + Curcuma + Gingembre + Bissap", origin: "Sélection maison", category: "Coffrets Cadeaux", variants: [{ label: "Coffret", price: 9000 }], image: u("photo-1608501857571-21d2e0f0b2b9"), inStock: true },
  { id: "cf3", name: "Coffret L'Escale Signature", description: "Sélection prestige de 6 produits + livret recettes", origin: "Sélection maison", category: "Coffrets Cadeaux", variants: [{ label: "Coffret", price: 15000 }], image: u("photo-1549007994-cb92caebd54b"), inStock: true, featured: true },
];

export const BOUTIQUE_CATEGORIES = [
  "Tout",
  "Huiles & Graisses",
  "Farines & Féculents",
  "Épices & Condiments",
  "Légumineuses & Grains",
  "Conserves & Sauces",
  "Boissons & Infusions",
  "Coffrets Cadeaux",
] as const;
