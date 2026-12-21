import { useEffect, useRef, useState } from "react";
import { CakeSlice, Croissant, House, Images, MapPin, Menu as Burger, MessageCircle, Phone, Store, X } from "lucide-react";
import { clockText, ovenStatus, whatsappUrl } from "./logic.js";
import { href, page } from "./nav";
import { BAKES, PLACE } from "./site";

export const NAV = [
  { label: "Home", slug: "", Icon: House, hint: "Today's oven" },
  { label: "Cakes", slug: "cake/", Icon: CakeSlice, hint: "Design yours in 3D" },
  { label: "Menu", slug: "menu/", Icon: Croissant, hint: "Breads, pastries, snacks" },
  { label: "Gallery", slug: "gallery/", Icon: Images, hint: "Ready cake designs" },
  { label: "About", slug: "about/", Icon: Store, hint: "Bake times and questions" },
  { label: "Contact", slug: "contact/", Icon: MapPin, hint: "Address and hours" },
];
const current = page === "home" ? "" : `${page}/`;

/** The top bar. On narrow screens the pages sit behind one button. */
export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const shut = !ovenStatus(BAKES, PLACE).open;

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("nav-open");
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = matchMedia("(min-width: 900px)");
    const grow = () => wide.matches && setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", grow);
    return () => {
      document.documentElement.classList.remove("nav-open");
      removeEventListener("keydown", key);
      wide.removeEventListener("change", grow);
    };
  }, [open]);

  return (
    <header className="top" data-open={open || undefined}>
      <div className="wrap">
        <a className="brand" href={href("")}>{PLACE.name}</a>
        <button ref={button} type="button" className="burger" aria-expanded={open} aria-controls="pages" aria-label={open ? "Close the page list" : "Open the page list"} onClick={() => setOpen(!open)}>
          {open ? <X size={24} aria-hidden /> : <Burger size={24} aria-hidden />}
        </button>
        <nav aria-label="Pages" id="pages" className="pages">
          {NAV.map(({ label, slug, Icon, hint }, i) => (
            <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} style={{ animationDelay: `${i * 35}ms` }}>
              <Icon size={24} aria-hidden />
              <span>{label}</span>
              <small>{hint}</small>
            </a>
          ))}
          <div className="pages-foot">
            <p>{shut ? `Closed now, opens at ${clockText(PLACE.opens)}` : `Open now, until ${clockText(PLACE.closes)}`}</p>
            <a className="btn" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>
            <a className="btn" href={whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I want to order.`)} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden />WhatsApp
            </a>
          </div>
        </nav>
        <a className="btn main top-cta" href={href("cake/")}>Design a cake</a>
      </div>
    </header>
  );
}
