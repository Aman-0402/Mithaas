// Everything a real business would change lives here. All names, prices and timings are samples.
export const PLACE = {
  name: "Mithaas",
  tagline: "Cakes and bakes in Bokaro Steel City",
  // The developer's own number while this is a demo. A real business puts its number here.
  phone: "9852104967",
  address: "City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004",
  hoursText: "Every day, 7 am to 9 pm",
  // Opening and closing hour, 24-hour clock, Indian time.
  opens: 7,
  closes: 21,
};
export const DEVELOPER = { name: "Aman Raj", phone: "9852104967" };

export type ShapeId = "round" | "heart" | "square";
export type FlavourId = "chocolate" | "forest" | "butterscotch" | "pineapple" | "redvelvet" | "rasmalai" | "mango";
export type IcingId = "cream" | "strawberry" | "chocolate" | "pista" | "blue" | "butter" | "lavender";
export type FinishId = "smooth" | "drip" | "rosettes";
export type ToppingId = "strawberry" | "cherry" | "curls" | "sprinkles" | "macaron";

export type Cake = {
  weight: number;
  shape: ShapeId;
  flavour: FlavourId;
  icing: IcingId;
  finish: FinishId;
  toppings: ToppingId[];
  candles: number;
  message: string;
  eggless: boolean;
};

export const WEIGHTS = [0.5, 1, 1.5, 2, 3, 4, 5];

export const SHAPES: { id: ShapeId; name: string; price: number }[] = [
  { id: "round", name: "Round", price: 0 },
  { id: "heart", name: "Heart", price: 100 },
  { id: "square", name: "Square", price: 100 },
];

// `sponge` and `filling` are the layers you see in the cut slice.
export const FLAVOURS: { id: FlavourId; name: string; rate: number; sponge: string; filling: string; inside: string }[] = [
  { id: "chocolate", name: "Chocolate truffle", rate: 800, sponge: "#4a2417", filling: "#24100a", inside: "Cocoa sponge with dark chocolate ganache." },
  { id: "forest", name: "Black forest", rate: 700, sponge: "#4f2a1c", filling: "#fbf1ec", inside: "Cocoa sponge, fresh cream and cherries." },
  { id: "butterscotch", name: "Butterscotch", rate: 700, sponge: "#eec879", filling: "#c9822f", inside: "Vanilla sponge with butterscotch sauce and praline." },
  { id: "pineapple", name: "Pineapple", rate: 600, sponge: "#f4d993", filling: "#fff8dd", inside: "Vanilla sponge, pineapple pieces and cream." },
  { id: "redvelvet", name: "Red velvet", rate: 900, sponge: "#96162c", filling: "#fbf3e8", inside: "Red velvet sponge with cream cheese." },
  { id: "rasmalai", name: "Rasmalai", rate: 1000, sponge: "#f3dc9b", filling: "#fff1c9", inside: "Saffron sponge soaked in milk, with rasmalai cream and pistachio." },
  { id: "mango", name: "Mango", rate: 750, sponge: "#f6d27a", filling: "#f59f1c", inside: "Vanilla sponge with mango pulp and cream." },
];

export const ICINGS: { id: IcingId; name: string; color: string; drip: string }[] = [
  { id: "cream", name: "Vanilla cream", color: "#fdf0dc", drip: "#5a2a16" },
  { id: "strawberry", name: "Strawberry pink", color: "#f5a3b7", drip: "#c3254f" },
  { id: "chocolate", name: "Chocolate", color: "#6e3a24", drip: "#2b120a" },
  { id: "pista", name: "Pista green", color: "#c3dba0", drip: "#fbf1d8" },
  { id: "blue", name: "Sky blue", color: "#a9d4ea", drip: "#fbf7ef" },
  { id: "butter", name: "Butterscotch", color: "#f6cf74", drip: "#a95d17" },
  { id: "lavender", name: "Lavender", color: "#cbb4e6", drip: "#6d3f99" },
];

export const FINISHES: { id: FinishId; name: string; price: number }[] = [
  { id: "smooth", name: "Smooth", price: 0 },
  { id: "drip", name: "Drip", price: 100 },
  { id: "rosettes", name: "Piped swirls", price: 150 },
];

export const TOPPINGS: { id: ToppingId; name: string; price: number }[] = [
  { id: "strawberry", name: "Strawberries", price: 150 },
  { id: "cherry", name: "Cherries", price: 60 },
  { id: "curls", name: "Chocolate curls", price: 100 },
  { id: "sprinkles", name: "Sprinkles", price: 40 },
  { id: "macaron", name: "Macarons", price: 250 },
];

export const EGGLESS_PER_KG = 50;
export const DELIVERY_FEE = 80;
export const MESSAGE_MAX = 24;
export const CANDLES_MAX = 12;
/** Pick-up and delivery times. */
export const SLOTS = [
  { hour: 12, label: "12 noon" },
  { hour: 15, label: "3 pm" },
  { hour: 18, label: "6 pm" },
  { hour: 20, label: "8 pm" },
];

/** Ready designs: the gallery, the home page, and the still pictures on phones. */
export const IDEAS: (Cake & { id: string; name: string; for: string })[] = [
  { id: "birthday", name: "Chocolate birthday", for: "Birthdays", weight: 1, shape: "round", flavour: "chocolate", icing: "chocolate", finish: "drip", toppings: ["strawberry", "curls"], candles: 5, message: "Happy Birthday", eggless: true },
  { id: "anniversary", name: "Red heart", for: "Anniversaries", weight: 1, shape: "heart", flavour: "redvelvet", icing: "cream", finish: "rosettes", toppings: ["cherry"], candles: 0, message: "Love you", eggless: false },
  { id: "rasmalai", name: "Festive rasmalai", for: "Festivals", weight: 1.5, shape: "round", flavour: "rasmalai", icing: "butter", finish: "rosettes", toppings: ["macaron"], candles: 0, message: "Shubh Utsav", eggless: true },
  { id: "kids", name: "Blue party", for: "Children's parties", weight: 2, shape: "round", flavour: "butterscotch", icing: "blue", finish: "drip", toppings: ["macaron", "sprinkles"], candles: 7, message: "Yay, seven!", eggless: true },
  { id: "truffle", name: "Dark truffle", for: "Chocolate people", weight: 1, shape: "square", flavour: "chocolate", icing: "chocolate", finish: "rosettes", toppings: ["curls", "cherry"], candles: 0, message: "", eggless: false },
  { id: "engagement", name: "Three tier lavender", for: "Engagements", weight: 4, shape: "round", flavour: "pineapple", icing: "lavender", finish: "rosettes", toppings: ["macaron", "strawberry"], candles: 0, message: "Just engaged", eggless: true },
  { id: "mango", name: "Mango summer", for: "Summer", weight: 1, shape: "round", flavour: "mango", icing: "cream", finish: "rosettes", toppings: ["cherry", "curls"], candles: 0, message: "", eggless: true },
  { id: "forest", name: "Old school black forest", for: "Office treats", weight: 1.5, shape: "round", flavour: "forest", icing: "cream", finish: "drip", toppings: ["cherry", "curls"], candles: 0, message: "Well done team", eggless: false },
];

export type Item = { id: string; name: string; price: number; unit: string; group: GroupId; photo: string; egg?: boolean };
export type GroupId = "bread" | "cake" | "biscuit" | "hot";

export const GROUPS: { id: GroupId; name: string }[] = [
  { id: "bread", name: "Bread and buns" },
  { id: "cake", name: "Pastries and sweet" },
  { id: "biscuit", name: "Cookies and rusk" },
  { id: "hot", name: "Hot savouries" },
];

export const MENU: Item[] = [
  { id: "milkbread", name: "Milk bread", price: 45, unit: "400 g loaf", group: "bread", photo: "bread" },
  { id: "brownbread", name: "Whole wheat bread", price: 55, unit: "400 g loaf", group: "bread", photo: "brown" },
  { id: "pav", name: "Pav", price: 40, unit: "pack of 8", group: "bread", photo: "pav" },
  { id: "croissant", name: "Butter croissant", price: 70, unit: "1 piece", group: "bread", photo: "croissant", egg: true },
  { id: "chocpastry", name: "Chocolate pastry", price: 80, unit: "1 slice", group: "cake", photo: "chocpastry" },
  { id: "cupcake", name: "Cupcake", price: 60, unit: "1 piece", group: "cake", photo: "cupcake", egg: true },
  { id: "brownie", name: "Walnut brownie", price: 90, unit: "1 piece", group: "cake", photo: "brownie", egg: true },
  { id: "donut", name: "Glazed donut", price: 70, unit: "1 piece", group: "cake", photo: "donut" },
  { id: "cookies", name: "Choco chip cookies", price: 140, unit: "250 g", group: "biscuit", photo: "cookie", egg: true },
  { id: "butter", name: "Butter cookies", price: 130, unit: "250 g", group: "biscuit", photo: "butter" },
  { id: "rusk", name: "Cake rusk", price: 110, unit: "250 g", group: "biscuit", photo: "rusk", egg: true },
  { id: "puff", name: "Veg samosa", price: 20, unit: "1 piece", group: "hot", photo: "puff" },
  { id: "sandwich", name: "Grilled cheese sandwich", price: 90, unit: "1 plate", group: "hot", photo: "sandwich" },
  { id: "pizza", name: "Mini pan pizza", price: 120, unit: "1 piece", group: "hot", photo: "pizza" },
];

/** What comes out of the oven, and when (24-hour clock, Indian time). */
export const BAKES = [
  { hour: 7, what: "Milk bread and pav" },
  { hour: 9, what: "Croissants and muffins" },
  { hour: 11, what: "Pastries and brownies" },
  { hour: 16, what: "Samosas and patties" },
  { hour: 18, what: "Evening bread and cookies" },
];
