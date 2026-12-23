$(function () {
  const answers = [
    "A coach helps you build healthy habits and set realistic goals.",
    "Yes. We help you find the right balance and portions.",
    "First changes often appear within a few weeks.",
    "It depends on your goals and consistency.",
    "Yes. Plans can be tailored to vegetarians and vegans.",
  ];

  $(".faq__item:gt(0)").each((i, item) => {
    $('<p class="faq__answer">').text(answers[i]).hide().appendTo(item);
  });

  $(".faq__info")
    .css("cursor", "pointer")
    .click(function () {
      const answer = $(this).next();
      const open = !answer.is(":visible");
      answer.stop(true, true).slideToggle();
      $(this)
        .find("use")
        .attr("href", "assets/icons.svg#icon-" + (open ? "close" : "plus"));
    });

  $(".faq__item").hover(
    function () {
      $(this).css("background", "#0000000a");
    },
    function () {
      $(this).css("background", "");
    }
  );
});
