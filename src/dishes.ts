// The whole counter as one list: the ready cakes (priced like the designer prices them) and everything from the shelves.
// Search reads names, descriptions and ingredients, so "walnut" or "cream" finds what has it in.
import { matchesAll } from "./logic.js";
import { designHref, priceOf } from "./shared";
import { FINISHES, FLAVOURS, GROUPS, ICINGS, IDEAS, MENU, TOPPINGS, type Ingredient, type Item } from "./site";

export type Dish = Item & { /** Where to change this cake in the designer. */ design?: string };

const toppingNote: Record<string, string> = {
  strawberry: "Fresh strawberries on top.",
  cherry: "Glazed cherries.",
  curls: "Shaved dark chocolate.",
  sprinkles: "Coloured sugar sprinkles.",
  macaron: "French macarons. Contains almond.",
};

function cakeDish(idea: (typeof IDEAS)[number]): Dish {
  const flavour = FLAVOURS.find((f) => f.id === idea.flavour)!;
  const icing = ICINGS.find((i) => i.id === idea.icing)!;
  const finish = FINISHES.find((f) => f.id === idea.finish)!;
  const tops = idea.toppings.map((id) => TOPPINGS.find((t) => t.id === id)!);
  const ingredients: Ingredient[] = [
    { name: `${flavour.name} sponge`, note: flavour.inside },
    { name: `${icing.name} icing`, note: `${finish.name === "Smooth" ? "Spread smooth" : finish.name === "Drip" ? "Finished with a chocolate drip" : "Piped in swirls"} over the whole cake.` },
    ...tops.map((t) => ({ name: t.name, note: toppingNote[t.id] })),
    ...(idea.message ? [{ name: "Your words", note: `Piped on: "${idea.message}".` }] : []),
    ...(idea.candles ? [{ name: `${idea.candles} candles`, note: "In the box, with matches." }] : []),
  ];
  const contains = ["wheat", "milk"];
  if (!idea.eggless) contains.push("egg");
  if (idea.toppings.includes("macaron")) contains.push("almond");
  if (idea.flavour === "rasmalai") contains.push("pistachio");
  return {
    id: `cake-${idea.id}`,
    name: idea.name,
    about: `${flavour.name} for ${idea.for.toLowerCase()}. ${idea.eggless ? "Made without egg." : "Made with egg."}`,
    price: priceOf(idea),
    unit: `${idea.weight} kg`,
    group: "cake",
    photo: `cake-${idea.id}`,
    egg: !idea.eggless,
    ingredients,
    contains,
    tag: idea.id === "birthday" ? "Bestseller" : idea.id === "rasmalai" ? "Festive" : undefined,
    pairs: [],
    design: designHref(idea),
  };
}

export const CAKES: Dish[] = IDEAS.map(cakeDish);
export const ALL: Dish[] = [...CAKES, ...MENU];
export const dishOf = (id: string) => ALL.find((d) => d.id === id);

export const searchText = (d: Dish) =>
  [d.name, d.about, GROUPS.find((g) => g.id === d.group)!.name, d.egg ? "egg" : "eggless", ...d.ingredients.map((i) => i.name)].join(" ").toLowerCase();

/** Dishes that hold every word typed. */
export const search = (query: string, list: Dish[] = ALL) => list.filter((d) => matchesAll(searchText(d), query));
