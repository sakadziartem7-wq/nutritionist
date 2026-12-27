$(function () {
  const $headerwrap = $("#wrap");
  const $contactbutton = $("#contact-button");
  const $burger = $("#burger");
  const $body = $("body");

  const burgerIcon = $burger.html();
  const closeIcon = '<svg class="header__burger-icon" viewBox="0 0 34 34" fill="none"><path d="M8 8L26 26M26 8L8 26" stroke="green" stroke-width="2" stroke-linecap="round"/></svg>';

  $burger.on("click", function (e) {
    e.stopPropagation();
    $headerwrap.toggleClass("header__wrap--open");
    $contactbutton.toggleClass("header__button--open");
    $body.toggleClass("overhidden");
    $burger.html($headerwrap.hasClass("header__wrap--open") ? closeIcon : burgerIcon);
  });

  $(document).on("click", function () {
    $headerwrap.removeClass("header__wrap--open");
    $contactbutton.removeClass("header__button--open");
    $body.removeClass("overhidden");
    $burger.html(burgerIcon);
  });
});

$(function () {
  const colors = { "icon-heart": "red", "icon-bookmark": "green" };

  $.get(
    "assets/icons.svg",
    function (file) {
      $("button use").each(function () {
        const id = ($(this).attr("href") || "").split("#")[1];
        if (!colors[id]) return;

        const $symbol = $(file).find('[id="' + id + '"]');
        const $svg = $(this).closest("svg");

        // переносим настройки иконки
        $.each($symbol[0].attributes, function (i, attr) {
          if (attr.name !== "id") $svg[0].setAttribute(attr.name, attr.value);
        });

        // вставляем фигуры вместо <use>
        $svg.empty();
        $symbol.children().each(function () {
          $svg.append(document.importNode(this, true));
        });

        $svg.closest("button").data("color", colors[id]);
      });
    },
    "xml"
  );

  $(document).on("click", "button", function (e) {
    const color = $(this).data("color");
    if (!color) return;

    e.preventDefault();
    const active = !$(this).data("active");
    $(this).data("active", active);

    $(this)
      .find("svg, svg *")
      .css({
        fill: active ? color : "",
        stroke: active ? color : "",
      });
  });
});
