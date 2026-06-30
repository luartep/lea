import { Category } from "./types";

// Catálogo extraído directamente del PDF de la carta física "Léa Cafetería".
// No se inventaron productos. Cada torta individual tiene el precio normal
// de trozo ($5.100), que en el PDF aparecía agrupado bajo "Trozo Torta" pero
// se desglosó por torta para mayor claridad.

export const categories: Category[] = [
  {
    id: "tortas",
    label: "Tortas",
    products: [
      {
        id: "torta-lea",
        name: "Torta Léa",
        description: "Hojarasca, manjar y merengue rosado",
        price: 5100,
      },
      {
        id: "torta-eme",
        name: "Torta Eme",
        description: "Torta de chocolate con trufa, manjar, ganache y virutas",
        price: 5100,
      },
      {
        id: "torta-alma",
        name: "Torta Alma",
        description: "Hojarasca, frambuesas, crema pastelera, crema, manjar",
        price: 5100,
      },
      {
        id: "torta-isa",
        name: "Torta Isa",
        description: "Bizcocho zanahoria nuez, manjar, frosting",
        price: 5100,
      },
      {
        id: "torta-val",
        name: "Torta Val",
        description: "Torta tres leches con frambuesas, manjar y merengue suizo",
        price: 5100,
      },
      {
        id: "torta-caluga",
        name: "Torta Caluga",
        description: "Torta de galleta y nuez con caluga y frambuesas",
        price: 5100,
        badge: "NEW",
      },
      {
        id: "kuchen-del-dia",
        name: "Kuchen del Día",
        description: "Kuchen por trozo, consultar disponibilidad",
        price: 4400,
        badge: "NEW",
      },
      {
        id: "pie-variedades",
        name: "Pie Variedades",
        price: 4400,
      },
    ],
  },
  {
    id: "tortas-saludables",
    label: "Tortas Saludables",
    products: [
      {
        id: "trozo-torta-del-dia",
        name: "Trozo Torta del Día",
        description: "Consultar disponibilidad",
        price: 5250,
      },
    ],
  },
  {
    id: "dulces",
    label: "Dulces",
    products: [
      { id: "brownie-tradicional", name: "Brownie Tradicional", price: 3900 },
      { id: "brownie-con-helado", name: "Brownie con Helado", price: 7300 },
      { id: "muffins-del-dia", name: "Muffins del Día", price: 2900 },
      {
        id: "waffles-con-helado",
        name: "Waffles con Helado",
        description: "Berries y plátano",
        price: 8300,
      },
      {
        id: "waffles-manjar-nutella",
        name: "Waffles con Manjar o Nutella",
        description: "Sin helado ni fruta",
        price: 6100,
      },
      { id: "pan-de-chocolate", name: "Pan de Chocolate", price: 3900, badge: "NEW" },
      { id: "rollo-de-canela", name: "Rollo de Canela", price: 3900 },
      { id: "alfajor-variedades", name: "Alfajor Variedades", price: 2300, badge: "NEW" },
      {
        id: "croissant-dulce",
        name: "Croissant Dulce",
        description: "Relleno de manjar o nutella, frutilla y plátano",
        price: 8300,
      },
      {
        id: "fondue-2-personas",
        name: "Fondue para 2 Personas",
        description: "Chocolate, frutillas, plátano, marshmallows, waffles",
        price: 14400,
      },
    ],
  },
  {
    id: "snacks-saludables",
    label: "Snacks Saludables",
    products: [
      {
        id: "barritas",
        name: "Barritas",
        description:
          "Coco vegano · Maní vegano · Maní y dátiles · Choco matcha y menta — veganas, sin azúcar refinada",
        price: 2900,
      },
      {
        id: "brownie-keto",
        name: "Brownie Keto",
        description: "Brownie de harina de almendras",
        price: 3900,
      },
      {
        id: "bowl-yogurt-granola",
        name: "Bowl de Yogurt y Granola",
        price: 4500,
        badge: "NEW",
      },
    ],
  },
  {
    id: "desayunos",
    label: "Desayunos",
    note: "Horario de 7:45 a 12:00 hrs",
    addon: "+ $1.100 agrega leche a tu café",
    products: [
      {
        id: "desayuno-lea",
        name: "Léa",
        description:
          "Tostadas, paila de huevos fritos o revueltos y palta · Café americano o té · Jugo natural",
        price: 12700,
      },
      {
        id: "san-andres",
        name: "San Andrés",
        description:
          "Tostadas, palta, mermelada y mantequilla · Porción de galletas · Café americano o té · Jugo natural",
        price: 10000,
      },
      {
        id: "san-valentin",
        name: "San Valentín",
        description:
          "Sándwich croissant, huevo, jamón de pavo y queso mozzarella · Café americano, chocolate o té · Jugo natural",
        price: 12700,
        badge: "NEW",
      },
      {
        id: "desayuno-fit",
        name: "Desayuno Fit",
        description:
          "Bowl de granola, yogurt natural, plátano, frutillas, chia, mantequilla de maní · Café americano o té · Jugo natural",
        price: 11000,
      },
      {
        id: "desayuno-waffle",
        name: "Desayuno Waffle",
        description:
          "Waffle salado con base de palta y 2 huevos fritos · Café americano o té · Jugo natural",
        price: 12700,
      },
    ],
  },
  {
    id: "tostadas",
    label: "Tostadas",
    products: [
      {
        id: "tostada-palta-tomate",
        name: "Tostada con Palta y Tomates Cherry",
        price: 6500,
        modifierGroups: [
          {
            label: "Agregados",
            options: [
              { name: "Jamón de pavo", price: 1100 },
              { name: "Jamón serrano", price: 1600 },
              { name: "Carpaccio de salmón", price: 1600 },
            ],
          },
        ],
      },
      {
        id: "tostada-salmon",
        name: "Tostada Salmón",
        description: "Con queso crema, salmón y rúcula",
        price: 7500,
      },
      {
        id: "tostada-dulce",
        name: "Tostada Dulce",
        description: "Nutella o dulce de leche y frutilla o plátano",
        price: 6500,
      },
      {
        id: "trilogia-tostadas",
        name: "Trilogía de Tostadas",
        description: "Tostada palta tomate + queso salmón rúcula + tostada dulce",
        price: 8200,
      },
    ],
  },
  {
    id: "sandwich",
    label: "Sandwich",
    addon: "+ $1.000 agrega palta a tu sandwich",
    products: [
      {
        id: "banus",
        name: "Banús",
        description: "En pan ciabatta · Pollo grillé, palta, rúcula, salsa alioli",
        price: 9300,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta extra", price: 1000 }] }],
      },
      {
        id: "vancouver",
        name: "Vancouver",
        description: "En pan ciabatta · Roast beef, tomates asados, pesto y mozzarella",
        price: 9900,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "vegan",
        name: "Vegan",
        description:
          "En pan ciabatta · Palta, humus, champiñones salteados y lechuga hidropónica",
        price: 7800,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta extra", price: 1000 }] }],
      },
      {
        id: "malaga",
        name: "Málaga",
        description: "En pan ciabatta · Salmón, palta, rúcula y salsa tártara",
        price: 9500,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta extra", price: 1000 }] }],
      },
      {
        id: "bambino",
        name: "Bambino",
        description: "En pan de papa · Jamón de pavo y queso mantecoso",
        price: 6100,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "andalucia-2",
        name: "Andalucía 2.0",
        description: "En bagel · Salmón, queso crema y rúcula",
        price: 9300,
        badge: "NEW",
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "alcazaba",
        name: "Alcazaba",
        description: "En croissant · Jamón serrano, queso crema, rúcula, tomate cherry y pesto",
        price: 7800,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "san-pedro",
        name: "San Pedro",
        description: "En croissant · Jamón, queso",
        price: 7800,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "sevilla",
        name: "Sevilla",
        description: "Waffle salado · Rúcula, jamón serrano, tomate cherry, queso parmesano y pesto",
        price: 9300,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
      {
        id: "mediterraneo",
        name: "Mediterráneo",
        description:
          "Waffle salado · Carpaccio de salmón, queso crema, berros, sésamo y tomate cherry",
        price: 9300,
        modifierGroups: [{ label: "Agregar", options: [{ name: "Palta", price: 1000 }] }],
      },
    ],
  },
  {
    id: "para-tomar",
    label: "Para Tomar",
    products: [
      {
        id: "espresso-doble",
        name: "Espresso Doble",
        description: "40 ml aprox de espresso",
        price: 3100,
      },
      {
        id: "americano-chico",
        name: "Americano Chico",
        description: "Espresso doble + 200 ml agua caliente",
        price: 3100,
      },
      {
        id: "americano-grande",
        name: "Americano Grande",
        description: "Espresso doble + 300 ml agua caliente",
        price: 3100,
      },
      {
        id: "macchiato",
        name: "Macchiato",
        description: "Espresso doble + espuma de leche",
        price: 3900,
      },
      {
        id: "cafe-bombon",
        name: "Café Bombón",
        description: "Base de leche condensada + espresso doble + 150 ml de leche texturizada",
        price: 5000,
      },
      {
        id: "capuccino",
        name: "Capuccino",
        description: "Espresso doble + 200 ml leche texturizada",
        price: 3900,
      },
      {
        id: "capuccino-sabores",
        name: "Capuccino Sabores",
        description:
          "Espresso doble + syrup sabor + 180 ml de leche texturizada (vainilla, caramelo, avellana o menta)",
        price: 4400,
      },
      {
        id: "nuteccino",
        name: "Nuteccino",
        description:
          "Base de nutella + espresso doble + 150 ml leche texturizada con bordes de almendra laminada",
        price: 5000,
      },
      {
        id: "latte",
        name: "Latte",
        description: "Espresso doble + 300 ml de leche texturizada",
        price: 4100,
      },
      {
        id: "latte-sabores",
        name: "Latte Sabores",
        description:
          "Espresso simple + syrup sabor + 280 ml de leche texturizada (vainilla, caramelo, avellana o menta)",
        price: 4600,
      },
      {
        id: "mocaccino",
        name: "Mocaccino",
        description: "Espresso doble + dark chocolate + 250 ml de leche texturizada",
        price: 4400,
      },
      {
        id: "mocaccino-blanco",
        name: "Mocaccino Blanco",
        description: "Espresso doble + chocolate blanco + 250 ml de leche texturizada",
        price: 4600,
      },
      {
        id: "mocaccino-sabores",
        name: "Mocaccino Sabores",
        description:
          "Espresso doble + dark chocolate + syrup sabor + 250 ml de leche texturizada (avellana o menta)",
        price: 4900,
      },
    ],
  },
  {
    id: "cafe-frio",
    label: "Café Frío",
    addon: "+ $2.000 cambia tu taza por un vaso de galleta y chocolate · + $500 agrega leche vegetal",
    products: [
      {
        id: "iced-latte",
        name: "Iced Latte",
        description: "Espresso doble + hielo frappé + 300 ml de leche fría",
        price: 4300,
      },
      {
        id: "iced-latte-sabores",
        name: "Iced Latte Sabores",
        description:
          "Espresso doble + hielo frappé + syrup sabor + 280 ml de leche fría (vainilla, caramelo, avellana o menta)",
        price: 4800,
      },
      {
        id: "affogato",
        name: "Affogato",
        description: "Base de helado de vainilla + espresso doble",
        price: 5000,
      },
      {
        id: "iced-matcha",
        name: "Iced Matcha",
        description: "50 ml de matcha puro + hielo frappé + 280 ml de leche fría",
        price: 4900,
      },
      {
        id: "iced-chai-latte",
        name: "Iced Chai Latte",
        description: "50 ml de massala chai + hielo frappé + 280 ml de leche fría",
        price: 4900,
      },
      {
        id: "iced-chocolate",
        name: "Iced Chocolate",
        description: "Dark chocolate + hielo frappé + 280 ml de leche fría",
        price: 4400,
      },
      {
        id: "iced-mocca",
        name: "Iced Mocca",
        description: "Espresso doble + dark chocolate + 250 ml de leche fría",
        price: 4400,
      },
      {
        id: "iced-americano",
        name: "Iced Americano",
        description: "Espresso doble + hielo frappé + 280 ml de agua fría",
        price: 3200,
      },
      {
        id: "espresso-tonic",
        name: "Espresso Tonic",
        description: "Espresso doble + hielo frappé + 200 ml de agua tónica",
        price: 5300,
      },
      {
        id: "espresso-naranja",
        name: "Espresso Naranja",
        description: "Espresso doble + hielo frappé + jugo de naranja",
        price: 5800,
      },
    ],
  },
  {
    id: "chocolate-caliente",
    label: "Chocolate Caliente",
    products: [
      {
        id: "chocolate-tradicional",
        name: "Chocolate Tradicional",
        description: "Dark chocolate + 300 ml de leche texturizada",
        price: 4300,
      },
      {
        id: "chocolate-marshmallows",
        name: "Chocolate Marshmallows",
        description: "Dark chocolate + 280 ml de leche texturizada + marshmallows",
        price: 4800,
      },
    ],
  },
  {
    id: "te",
    label: "Té",
    products: [
      {
        id: "bolsa-te-adagio",
        name: "Bolsa de Té Adagio Teas",
        description: "Consultar variedades",
        price: 3100,
      },
      {
        id: "tetera",
        name: "Tetera",
        description: "Infusión de té para compartir",
        price: 5800,
      },
      {
        id: "chai-latte",
        name: "Chai Latte",
        description: "50 ml de massala chai + 200 ml de leche texturizada",
        price: 4700,
      },
      {
        id: "dirty-chai",
        name: "Dirty Chai",
        description: "50 ml de massala chai + espresso doble + 150 ml de leche texturizada",
        price: 5300,
      },
      {
        id: "matcha-latte",
        name: "Matcha Latte",
        description: "50 ml de matcha puro + 150 ml de leche texturizada",
        price: 4700,
      },
      {
        id: "te-cortado",
        name: "Té Cortado",
        description: "Infusión de té negro + 250 ml de leche texturizada",
        price: 3600,
      },
      {
        id: "amar-te",
        name: "Amar-Te",
        description: "Té negro, limón, miel y jengibre",
        price: 3400,
        badge: "NEW",
      },
      {
        id: "te-frio-variedades",
        name: "Té Frío Variedades",
        price: 3400,
      },
      {
        id: "infusiones-naturales",
        name: "Infusiones Naturales",
        description: "Limón · Jengibre · Miel · Anís",
        price: 3400,
        badge: "NEW",
      },
    ],
  },
  {
    id: "bebidas-jugos",
    label: "Bebidas y Jugos",
    products: [
      {
        id: "limonada-lea",
        name: "Limonada Léa",
        description: "Limonada tradicional con toque rosa",
        price: 4200,
      },
      { id: "limonada-tradicional", name: "Limonada Tradicional", price: 3500 },
      { id: "limonada-menta-jengibre", name: "Limonada Menta - Jengibre", price: 3500 },
      { id: "limonada-frambuesa", name: "Limonada Frambuesa", price: 3800 },
      { id: "limonada-frambuesa-albahaca", name: "Limonada Frambuesa Albahaca", price: 3800 },
      {
        id: "limonada-naranja-menta",
        name: "Limonada Naranja - Menta",
        description: "Limón, naranja y menta",
        price: 3800,
      },
      { id: "limonada-maracuya", name: "Limonada Maracuyá", price: 3800 },
      {
        id: "limonada-boss",
        name: "Limonada Boss",
        description: "Limón, piña, jengibre y menta",
        price: 4500,
      },
      { id: "bebidas-lata", name: "Bebidas", price: 2500 },
      { id: "jugo-natural", name: "Jugo Natural", price: 3900 },
      { id: "vitamina-naranja", name: "Vitamina Naranja", price: 4200 },
      { id: "agua-mineral", name: "Agua Mineral", price: 2600 },
      {
        id: "lea-mocktail",
        name: "Léa Mocktail",
        description: "Berries, limón, piña, jengibre, menta y ginger ale",
        price: 4500,
        badge: "NEW",
      },
      { id: "smoothie-berries", name: "Smoothie Berries", price: 4700 },
      { id: "smoothie-cookies", name: "Smoothie Cookies", price: 4700 },
      { id: "smoothie-dulce-leche", name: "Smoothie Dulce de Leche", price: 4700 },
      {
        id: "smoothie-lea",
        name: "Smoothie Léa",
        description: "Leche, helado de frutilla, frutilla y marshmallows",
        price: 5300,
      },
      {
        id: "smoothie-banana",
        name: "Smoothie Banana",
        description: "Leche, manjar y plátano",
        price: 4700,
      },
    ],
  },
  {
    id: "akira-snacks",
    label: "Akira Snacks",
    products: [
      {
        id: "galletas-mascotas",
        name: "Porción de Galletas para Mascotas",
        description: "3 galletas, especialmente para tu mejor amigo",
        price: 2300,
      },
    ],
  },
];

export const brand = {
  name: "Léa Cafetería",
  address: "Ramón Carrasco 99, Strip Open Lomas, Concepción",
  whatsapp: "56962447546",
  instagram: "leacafeteria",
};
