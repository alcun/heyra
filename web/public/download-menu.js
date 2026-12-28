// The menu of other systems closes with a click elsewhere, a choice or Escape.
const menu = document.querySelector(".dl-more");
if (menu) {
  addEventListener("click", (e) => { if (!menu.contains(e.target) || e.target.closest(".dl-menu a")) menu.open = false; });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
}
