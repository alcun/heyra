// The server page: the example names whichever host serves it, and a key saved here is
// used by the demo on the home page (heyra.js reads the same entry).
const example = document.querySelector("#curl");
example.textContent = example.textContent.replace("http://localhost:3000", location.origin);

const form = document.querySelector("#key"), input = form.querySelector("input"), note = document.querySelector("#key-note"), forget = document.querySelector("#forget");
const saved = () => { try { return localStorage.getItem("heyra-key"); } catch { return null; } };
const show = (text) => { forget.hidden = !saved(); if (text) note.textContent = text; };
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const key = input.value.trim();
  if (!key) return;
  input.value = "";
  try { localStorage.setItem("heyra-key", key); show("Saved in this browser. The demo uses it now."); }
  catch { show("This browser won't save it."); }
});
forget.addEventListener("click", () => { try { localStorage.removeItem("heyra-key"); } catch {} show("Key forgotten."); });
show();
