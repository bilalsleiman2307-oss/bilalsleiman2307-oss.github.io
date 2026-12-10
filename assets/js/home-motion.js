(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canAnimate = !reducedMotion.matches && "IntersectionObserver" in window;

  function whenVisible(element, threshold, callback) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      callback();
    }, { threshold });
    observer.observe(element);
  }

  const stage = document.querySelector("[data-wa-stage]");
  if (stage && canAnimate) {
    const messages = stage.querySelectorAll(".msg");
    const flow = stage.querySelector(".chat__flow");
    const body = stage.querySelector(".chat__body");
    stage.classList.add("is-schritt");
    whenVisible(stage, 0.35, () => {
      messages.forEach((message, index) => {
        window.setTimeout(() => {
          message.classList.add("is-da");
          const overflow = message.offsetTop + message.offsetHeight - body.clientHeight + 12;
          flow.style.transform = overflow > 0 ? `translateY(${-overflow}px)` : "";
        }, 400 + index * 750);
      });
    });
  }

  const area = document.querySelector("#einsatzgebiete.v1");
  if (!area) return;
  const svg = area.querySelector(".v1__karte svg");
  const content = area.querySelector(".v1__text");
  const mobile = window.matchMedia("(max-width: 767px)");

  function fitMap() {
    const { width, height } = svg.getBoundingClientRect();
    if (!width || !height) return;
    const edge = content.getBoundingClientRect().right - area.getBoundingClientRect().left;
    area.style.setProperty("--tr", `${Math.round(edge)}px`);
    const left = mobile.matches ? width * 0.03 : Math.min(edge + 110, width * 0.5);
    const top = height * (mobile.matches ? 0.04 : 0.1);
    const right = width * 0.97;
    const bottom = height * (mobile.matches ? 0.86 : 0.9);
    const scale = Math.min((right - left) / 456, (bottom - top) / 375);
    const values = [23 - (left + right) / (2 * scale), 44.5 - (top + bottom) / (2 * scale), width / scale, height / scale];
    svg.setAttribute("viewBox", values.map((value) => value.toFixed(1)).join(" "));
    const matrix = svg.getScreenCTM();
    if (matrix?.a) svg.style.setProperty("--sk", (1 / matrix.a).toFixed(4));
  }

  fitMap();
  window.addEventListener("resize", fitMap, { passive: true });
  document.fonts?.ready.then(fitMap);
  if (canAnimate) {
    area.classList.add("motion-pending");
    whenVisible(area, 0.2, () => {
      area.classList.remove("motion-pending");
      area.classList.add("an");
    });
  }

  function highlight(link) {
    area.querySelectorAll(".hl").forEach((element) => element.classList.remove("hl"));
    if (!link) return;
    link.classList.add("hl");
    svg.querySelectorAll("[data-ort]").forEach((element) => {
      if (element.dataset.ort === link.dataset.ort) element.classList.add("hl");
    });
  }

  area.querySelectorAll(".v1__z").forEach((link) => {
    link.addEventListener("mouseenter", () => highlight(link));
    link.addEventListener("focus", () => highlight(link));
    link.addEventListener("blur", () => highlight(null));
  });
  area.querySelector(".v1__liste").addEventListener("mouseleave", () => highlight(null));
})();
