$(function () {
  const $buttons = $(".pricing__toggle .pricing__button");
  const $cards = $(".pricing__item");

  // Запоминаем исходные месячные цены из самой страницы
  $cards.each(function () {
    const $money = $(this).find(".pricing__money");
    const price = parseFloat($money.contents().first().text().replace("$", ""));
    $money.data("month", price);
  });

  $buttons.on("click", function () {
    const $current = $(this);
    const isYearly = $current.index() === 1; // 0 — Monthly, 1 — Yearly

    // Переносим подсветку на нажатую кнопку
    $buttons.removeClass("button pricing__button--active").addClass("pricing__button--btn");

    $current.removeClass("pricing__button--btn").addClass("button pricing__button--active");

    // Пересчитываем цены
    $cards.each(function () {
      const $money = $(this).find(".pricing__money");
      const month = $money.data("month");
      const total = isYearly ? (month * 12) / 2 : month;

      // Меняем только текст с ценой, span остаётся на месте
      $money.contents().first()[0].nodeValue = "$" + total + " ";
      $money.find(".pricing__period").text(isYearly ? "/year" : "/month");
    });
  });
});

const btn = document.querySelector(".footer__top");
const slot = document.createElement("div"); // держит место в футере
slot.className = "footer__top-slot";
btn.before(slot);
slot.append(btn);

function update() {
  btn.classList.remove("is-fixed");
  btn.style.right = "";
  const r = btn.getBoundingClientRect();
  slot.style.width = r.width + "px";
  slot.style.height = r.height + "px";

  if (r.bottom > window.innerHeight - 20) {
    btn.classList.add("is-fixed");
    btn.style.right = document.documentElement.clientWidth - r.right + "px";
  }
}

window.addEventListener("scroll", update);
window.addEventListener("resize", update);
window.addEventListener("load", update);
