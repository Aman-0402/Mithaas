import { useEffect, useRef, useState } from "react";
import { Rotate3d } from "lucide-react";
import { describe, photo } from "./shared";
import { IDEAS, type Cake } from "./site";
import type { View } from "./cake/view";

const can3D = () => typeof WebGL2RenderingContext !== "undefined";
const wide = () => matchMedia("(min-width: 760px)").matches;

/** The ready-made picture for a design: the closest of the ideas, else the first. */
const still = (cake: Cake) => photo(`cake-${(IDEAS.find((i) => i.flavour === cake.flavour && i.icing === cake.icing) ?? IDEAS[0]).id}`);

/**
 * The cake. Wide screens draw it in 3D. Phones show a picture and load 3D only when the
 * visitor changes something, cuts a slice or asks to turn it.
 */
export function CakeStage({ cake, cut, sway = false, assemble = false }: { cake: Cake; cut: boolean; sway?: boolean; assemble?: boolean }) {
  const [live, setLive] = useState(() => can3D() && wide());
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<View | null>(null);
  const latest = useRef({ cake, cut });
  latest.current = { cake, cut };
  const first = useRef(JSON.stringify(cake));

  useEffect(() => {
    if ((cut || JSON.stringify(cake) !== first.current) && can3D()) setLive(true);
    view.current?.show(cake);
    view.current?.setCut(cut);
  }, [cake, cut]);

  useEffect(() => {
    if (!live) return;
    let gone = false;
    import("./cake/view")
      .then(async ({ startView }) => {
        // Setting up 3D stalls a slow machine for a moment: not while the opening film is playing.
        while (!gone && document.documentElement.classList.contains("intro")) await new Promise((r) => setTimeout(r, 100));
        if (gone || !host.current) return;
        view.current = startView(host.current, latest.current.cake, {
          sway,
          assemble: assemble && wide(),
          onReady: () => setReady(true),
          onLost: () => setLive(false),
        });
        view.current.setCut(latest.current.cut);
      })
      .catch(() => setLive(false));
    return () => {
      gone = true;
      view.current?.dispose();
      view.current = null;
      setReady(false);
    };
  }, [live, sway, assemble]);

  // A screen that builds the cake up should not show the finished picture first.
  const picture = !ready && !(live && assemble && wide());
  return (
    <div className="stage">
      {picture && <img src={still(cake)} alt={`Picture of a ${describe(cake)}`} width={900} height={900} fetchPriority="high" />}
      <div ref={host} className="stage-canvas" data-ready={ready || undefined} role={ready ? "img" : undefined} aria-label={ready ? `${describe(cake)}. Drag to turn.` : undefined} />
      {!live && can3D() && (
        <button type="button" className="stage-open" onClick={() => setLive(true)}><Rotate3d size={16} aria-hidden />Turn it in 3D</button>
      )}
      {ready && <p className="stage-hint" aria-hidden><Rotate3d size={14} />Drag to turn</p>}
    </div>
  );
}
