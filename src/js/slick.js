//testimonials
$(".testimonials__list").slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: false,
  arrows: true,
  dots: false,
  adaptiveHeight: true,
  variableWidth: false,
  respondTo: "slider",

  prevArrow: $(".testimonials__controls .testimonials__arrow").eq(0),
  nextArrow: $(".testimonials__controls .testimonials__arrow").eq(1),

  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
});

//members
$(window)
  .on("resize", function () {
    const slider = $(".members__filters");

    if (window.innerWidth <= 1439) {
      if (!slider.hasClass("slick-initialized"))
        slider.slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          swipeToSlide: true,
          infinite: false,
          arrows: false,
          dots: false,
          variableWidth: true,
        });
    } else if (slider.hasClass("slick-initialized")) slider.slick("unslick");
  })
  .trigger("resize");

$(window)
  .on("resize", function () {
    const slider = $(".categories__filters");
    slider.find("button").css("marginRight", window.innerWidth <= 1439 ? 12 : ""); // +

    if (window.innerWidth <= 1439) {
      if (!slider.hasClass("slick-initialized"))
        slider.slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          swipeToSlide: true, // +
          infinite: false,
          arrows: false,
          dots: false,
          variableWidth: true,
        });
    } else if (slider.hasClass("slick-initialized")) slider.slick("unslick");
  })
  .trigger("resize");
