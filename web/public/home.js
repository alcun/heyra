// The home page's orb: it drifts, and leans toward the pointer.
import { orb as makeOrb } from "/orb.js";
const canvas = document.querySelector("#orb"), hero = document.querySelector(".hero");
const orb = makeOrb(canvas);
hero.addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  const lean = (at, middle, size) => Math.max(-1, Math.min(1, (at - middle) / (size / 2)));
  orb.look(lean(e.clientX, r.left + r.width / 2, innerWidth), lean(e.clientY, r.top + r.height / 2, innerHeight));
});
hero.addEventListener("pointerleave", () => orb.look(0, 0));
