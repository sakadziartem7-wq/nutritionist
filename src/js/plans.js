$(function () {
  const $buttons = $(".plans__toggle .plans__button");
  const $cards = $(".plans__item");

  $cards.each(function () {
    const $money = $(this).find(".plans__money");
    const price = parseFloat($money.contents().first().text().replace("$", ""));
    $money.data("month", price);
  });

  $buttons.on("click", function () {
    const $current = $(this);
    const isYearly = $current.index() === 1;

    $buttons.removeClass("button plans__button--active").addClass("plans__button--btn");

    $current.removeClass("plans__button--btn").addClass("button plans__button--active");

    $cards.each(function () {
      const $money = $(this).find(".plans__money");
      const month = $money.data("month");
      const total = isYearly ? (month * 12) / 2 : month;

      $money.contents().first()[0].nodeValue = "$" + total + " ";
      $money.find(".plans__period").text(isYearly ? "/year" : "/month");
    });
  });
});
