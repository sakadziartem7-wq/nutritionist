$(function () {
  AOS.init();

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
