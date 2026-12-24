function initTopButton() {
  const btn = document.querySelector(".footer__top");
  if (!btn) return;

  const slot = document.createElement("div");
  slot.className = "footer__top-slot";
  btn.before(slot);
  slot.append(btn);

  function update() {
    btn.classList.remove("is-fixed");
    btn.style.right = slot.style.width = slot.style.height = "";

    const { width, height, right, bottom } = btn.getBoundingClientRect();
    if (bottom <= innerHeight - 20) return;

    Object.assign(slot.style, { width: `${width}px`, height: `${height}px` });
    btn.style.right = `${document.documentElement.clientWidth - right}px`;
    btn.classList.add("is-fixed");
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: "smooth" });
  });

  ["scroll", "resize", "load"].forEach((event) => addEventListener(event, update));
  update();
}

initTopButton();
