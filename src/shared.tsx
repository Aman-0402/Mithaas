import { cakePrice, toQuery } from "./logic.js";
import { href } from "./nav";
import { EGGLESS_PER_KG, FINISHES, FLAVOURS, ICINGS, SHAPES, TOPPINGS, type Cake } from "./site";

export const photo = (name: string) => `${import.meta.env.BASE_URL}photos/${name}.webp`;

const lists = { flavours: FLAVOURS, shapes: SHAPES, finishes: FINISHES, toppings: TOPPINGS };
export const priceOf = (cake: Cake, delivery = 0) => cakePrice(cake, lists, { egglessPerKg: EGGLESS_PER_KG, delivery });

export const rules = {
  shapes: SHAPES.map((x) => x.id),
  flavours: FLAVOURS.map((x) => x.id),
  icings: ICINGS.map((x) => x.id),
  finishes: FINISHES.map((x) => x.id),
  toppings: TOPPINGS.map((x) => x.id),
};

export const designHref = (cake: Cake) => `${href("cake/")}?${toQuery(cake)}`;

export const flavourOf = (cake: Cake) => FLAVOURS.find((f) => f.id === cake.flavour)!;

export function describe(cake: Cake) {
  const icing = ICINGS.find((i) => i.id === cake.icing)!.name.toLowerCase();
  const toppings = cake.toppings.map((id) => TOPPINGS.find((t) => t.id === id)!.name.toLowerCase());
  return (
    `${cake.weight} kg ${cake.shape} ${flavourOf(cake).name.toLowerCase()} cake with ${icing} icing` +
    (toppings.length ? ` and ${toppings.join(", ")}` : "") +
    (cake.message.trim() ? `, saying "${cake.message.trim()}"` : "")
  );
}

/** The veg mark shoppers know: green dot for eggless, brown triangle when it has egg. */
export function Mark({ egg }: { egg: boolean }) {
  return <span className={egg ? "mark egg" : "mark"} role="img" aria-label={egg ? "Has egg" : "Eggless"} />;
}
