// ==========================================
// PRODUCT CATEGORIES
// ==========================================

export const categories = [

  {
    id: "lighting",
    name: "LED Lighting",
    icon: "💡",

    subcategories: [
      "LED Bulbs",
      "LED Flood Lights",
      "LED Street Lights",
      "LED PAR Lights",
    ],
  },

  {
    id: "fans",
    name: "Fans & Cooling",
    icon: "◉",

    subcategories: [
      "Ceiling Fans",
      "Table Fans",
    ],
  },

  {
    id: "appliances",
    name: "Electrical Appliances",
    icon: "♨",

    subcategories: [
      "Immersion Rods",
    ],
  },

  {
    id: "components",
    name: "Electrical Components",
    icon: "▦",

    subcategories: [
      "LED DOB Kits",
    ],
  },

];


// ==========================================
// PRODUCT DATA
// ==========================================

// Format:
// Name, Category, Subcategory,
// Brand, Wattage, Image Filename

const rows = [

  [
    "150W A Star LED Flood Light",
    "lighting",
    "LED Flood Lights",
    "A Star",
    150,
    "flood-150",
  ],

  [
    "350W A Star LED Flood Light",
    "lighting",
    "LED Flood Lights",
    "A Star",
    350,
    "flood-350",
  ],

  [
    "600W A Star LED Flood Light",
    "lighting",
    "LED Flood Lights",
    "A Star",
    600,
    "flood-600",
  ],

  [
    "A Star LED Street Light",
    "lighting",
    "LED Street Lights",
    "A Star",
    null,
    "street-light",
  ],

  [
    "Baisun LED PAR Light",
    "lighting",
    "LED PAR Lights",
    "Baisun",
    null,
    "par-light",
  ],

  [
    "LED Bulb",
    "lighting",
    "LED Bulbs",
    "",
    null,
    "led-bulb",
  ],

  [
    "Metal Ceiling Fan",
    "fans",
    "Ceiling Fans",
    "",
    null,
    "ceiling-fan",
  ],

  [
    "Maroon Ceiling Fan",
    "fans",
    "Ceiling Fans",
    "",
    null,
    "maroon-fan",
  ],

  [
    "Home Polished Ceiling Fan",
    "fans",
    "Ceiling Fans",
    "",
    null,
    "polished-fan",
  ],

  [
    "Electric Table Fan",
    "fans",
    "Table Fans",
    "",
    null,
    "table-fan",
  ],

  [
    "Immersion Water Rod",
    "appliances",
    "Immersion Rods",
    "",
    null,
    "immersion-rod",
  ],

  [
    "LED DOB Kit",
    "components",
    "LED DOB Kits",
    "",
    null,
    "dob-kit",
  ],

  [
    "A Star LED PAR Light",
    "lighting",
    "LED PAR Lights",
    "A Star",
    null,
    "astar-par",
  ],

];


// ==========================================
// GENERATE PRODUCT OBJECTS
// ==========================================

export const products = rows.map(

  (
    [
      name,
      category,
      subcategory,
      brand,
      wattage,
      image,
    ],

    index

  ) => ({

    id: `AT${String(index + 1).padStart(3, "0")}`,

    name,

    category,

    subcategory,

    brand,

    wattage,

    image: `/images/products/${image}.jpg`,

    slug: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-"),

    featured: [0, 3, 5, 6, 9, 10].includes(index),

    price: null,

  })

);