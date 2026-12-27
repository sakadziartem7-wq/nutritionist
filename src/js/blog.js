$(function () {
  const colors = { "icon-heart": "red", "icon-bookmark": "green" };

  $.get(
    "assets/icons.svg",
    function (file) {
      $("button use").each(function () {
        const id = ($(this).attr("href") || "").split("#")[1];
        const $symbol = $(file).find('[id="' + id + '"]');
        if (!colors[id] || !$symbol.length) return;

        const $svg = $(this).closest("svg");

        $.each($symbol[0].attributes, function (i, attr) {
          if (attr.name !== "id") $svg[0].setAttribute(attr.name, attr.value);
        });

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
