const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const pointerMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

function trackPointer(panel, properties) {
  if (!panel) return;

  let point;
  let frame;

  function update() {
    frame = undefined;
    const bounds = panel.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (point.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (point.clientY - bounds.top) / bounds.height));

    for (const [name, value] of Object.entries(properties)) {
      panel.style.setProperty(name, value(x, y));
    }
    panel.dataset.pointerActive = "";
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = undefined;
    delete panel.dataset.pointerActive;
    for (const name of Object.keys(properties)) panel.style.removeProperty(name);
  }

  panel.addEventListener("pointermove", (event) => {
    if (!pointerMotion.matches || event.pointerType === "touch") return;
    point = event;
    frame ??= requestAnimationFrame(update);
  }, { passive: true });
  panel.addEventListener("pointerleave", reset);
  panel.addEventListener("pointercancel", reset);
  pointerMotion.addEventListener("change", reset);
}

trackPointer(document.querySelector(".hero-visual"), {
  "--light-x": (x) => `${8 + x * 84}%`,
  "--light-y": (_, y) => `${8 + y * 84}%`,
});

trackPointer(document.querySelector(".hotel-graphic"), {
  "--card-tilt-x": (_, y) => `${(0.5 - y) * 8}deg`,
  "--card-tilt-y": (x) => `${(x - 0.5) * 10}deg`,
});

for (const control of document.querySelectorAll(".button, .theme-toggle, .project-link, .case-index a, .hotel-details summary")) {
  control.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") control.dataset.touchPressed = "";
  });
  const release = () => delete control.dataset.touchPressed;
  control.addEventListener("pointerup", release);
  control.addEventListener("pointercancel", release);
  control.addEventListener("lostpointercapture", release);
}

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (!reducedMotion.matches) target.classList.add("motion-enter");
      motionObserver.unobserve(target);
    }
  }, { rootMargin: "0px 0px -5% 0px" });

  const sections = document.querySelectorAll(
    ".about-heading, .about-copy, .skills > div, .project-preview, .hotel-graphic, .case-figure, .case-section"
  );
  for (const section of sections) {
    // Content already visible on load or on an anchor jump stays still.
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      motionObserver.observe(section);
    }
  }
}
