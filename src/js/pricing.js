$(function () {
  const $buttons = $(".pricing__toggle .pricing__button");
  const $cards = $(".pricing__item");

  $cards.each(function () {
    const $money = $(this).find(".pricing__money");
    const price = parseFloat($money.contents().first().text().replace("$", ""));
    $money.data("month", price);
  });

  $buttons.on("click", function () {
    const $current = $(this);
    const isYearly = $current.index() === 1;

    $buttons.removeClass("button pricing__button--active").addClass("pricing__button--btn");

    $current.removeClass("pricing__button--btn").addClass("button pricing__button--active");

    $cards.each(function () {
      const $money = $(this).find(".pricing__money");
      const month = $money.data("month");
      const total = isYearly ? (month * 12) / 2 : month;

      $money.contents().first()[0].nodeValue = "$" + total + " ";
      $money.find(".pricing__period").text(isYearly ? "/year" : "/month");
    });
  });
});
