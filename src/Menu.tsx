import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { addDays, basketCount, basketText, basketTotal, indiaNow, rupees, slotsFor, whatsappUrl } from "./logic.js";
import { Mark, photo } from "./shared";
import { GROUPS, MENU, PLACE, SLOTS } from "./site";

/** Times left today, then all of tomorrow's. */
function pickups() {
  const today = indiaNow().date;
  return [
    ...slotsFor(today, SLOTS).map((s) => `Today, ${s.label}`),
    ...slotsFor(addDays(today, 1), SLOTS).map((s) => `Tomorrow, ${s.label}`),
  ];
}

export function Menu() {
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [choices] = useState(pickups);
  const [when, setWhen] = useState(choices[0]);
  const count = basketCount(basket);
  const add = (id: string, by: number) =>
    setBasket((b) => {
      const n = Math.min(Math.max((b[id] ?? 0) + by, 0), 30);
      const next = { ...b, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  return (
    <div className="menu page wrap">
      <h1>The counter</h1>
      <p className="lead">Add what you want, pick a time, and send the list. Pay at the shop.</p>
      <p className="key"><Mark egg={false} /> Eggless <Mark egg /> Has egg</p>
      <nav aria-label="Menu groups" className="jump">
        {GROUPS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}
      </nav>

      {GROUPS.map((group) => (
        <section key={group.id} id={group.id}>
          <h2>{group.name}</h2>
          <ul className="items">
            {MENU.filter((i) => i.group === group.id).map((item) => (
              <li key={item.id}>
                <img src={photo(item.photo)} alt="" width={600} height={450} loading="lazy" />
                <div>
                  <h3><Mark egg={!!item.egg} />{item.name}</h3>
                  <p>{rupees(item.price)} for {item.unit}</p>
                </div>
                {basket[item.id] ? (
                  <div className="stepper" role="group" aria-label={item.name}>
                    <button type="button" aria-label={`One less ${item.name}`} onClick={() => add(item.id, -1)}><Minus size={16} aria-hidden /></button>
                    <output>{basket[item.id]}</output>
                    <button type="button" aria-label={`One more ${item.name}`} onClick={() => add(item.id, 1)}><Plus size={16} aria-hidden /></button>
                  </div>
                ) : (
                  <button type="button" className="btn small" aria-label={`Add ${item.name}`} onClick={() => add(item.id, 1)}>Add</button>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      {count > 0 && (
        <aside className="basket" aria-label="Your basket">
          <p aria-live="polite">{count} item{count > 1 ? "s" : ""}, <strong>{rupees(basketTotal(basket, MENU))}</strong></p>
          <label>
            <span className="sr">Pick-up time</span>
            <select value={when} onChange={(e) => setWhen(e.target.value)}>
              {choices.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <a className="btn main" href={whatsappUrl(PLACE.phone, basketText(PLACE.name, basket, MENU, when))} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden />Send order
          </a>
        </aside>
      )}
    </div>
  );
}
