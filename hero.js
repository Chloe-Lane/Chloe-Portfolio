const heroVisual = document.querySelector(".hero-visual");
const pointerMotion = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

heroVisual.addEventListener("pointermove", (event) => {
  if (!pointerMotion.matches || event.pointerType !== "mouse") return;

  const bounds = heroVisual.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  heroVisual.style.setProperty("--light-x", `${x * 100}%`);
  heroVisual.style.setProperty("--light-y", `${y * 100}%`);
});

function resetLight() {
  heroVisual.style.removeProperty("--light-x");
  heroVisual.style.removeProperty("--light-y");
}

heroVisual.addEventListener("pointerleave", resetLight);
pointerMotion.addEventListener("change", resetLight);
