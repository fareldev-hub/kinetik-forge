import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/space-mono/400.css";
import { cancelRender, continueRender, delayRender } from "remotion";

const handle = delayRender("fonts");
Promise.all(
  ["700 40px 'Playfair Display'", "italic 700 40px 'Playfair Display'", "600 40px 'Cormorant Garamond'", "italic 600 40px 'Cormorant Garamond'", "400 20px 'Space Mono'"]
    .map((f) => document.fonts.load(f)),
).then(() => continueRender(handle)).catch((e) => cancelRender(e));

export const display = "'Playfair Display', serif";
export const soft = "'Cormorant Garamond', serif";
export const mono = "'Space Mono', monospace";
