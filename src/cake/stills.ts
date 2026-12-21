// Dev only. Draws one ready design in a square box so it can be saved as a picture for
// public/photos/ (screenshot #still with a transparent background, then save as WebP).
import "@fontsource/shrikhand";
import { IDEAS } from "../site";
import { startView } from "./view";

export function mountStill(id: string, size = 1000) {
  const box = document.createElement("div");
  box.id = "still";
  box.style.cssText = `position:fixed;left:0;top:0;width:${size}px;height:${size}px;z-index:999`;
  document.body.replaceChildren(box);
  document.documentElement.style.background = document.body.style.background = "transparent";
  const cake = IDEAS.find((i) => i.id === id)!;
  return new Promise<void>((resolve) => startView(box, cake, { onReady: resolve }));
}
