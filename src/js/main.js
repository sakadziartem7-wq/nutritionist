$(function () {
  const $headerwrap = $("#wrap");
  const $contactbutton = $("#contact-button");
  const $burger = $("#burger");
  const $body = $("body");

  $burger.on("click", function () {
    $headerwrap.toggleClass("header__wrap--open");
    $contactbutton.toggleClass("header__button--open");
    $body.toggleClass("overhidden");
  });
});
