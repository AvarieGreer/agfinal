 // PRODUCT TABS

  $(".tab-panel").hide();
  $("#overview").show();

  $(".tab-button").click(function () {

    const button = $(this);

    $(".tab-button")
      .removeClass("tab-active")
      .attr("aria-pressed", "false");

    button
      .addClass("tab-active")
      .attr("aria-pressed", "true");

    $(".tab-panel").hide();

    $("#" + button.data("tab")).show();

  });


  // FAQ ACCORDION

  $(".faq-answer").hide();

  $(".faq-question").click(function () {

    const question = $(this);
    const wasOpen = question.attr("aria-expanded") === "true";

    $(".faq-answer").slideUp();

    $(".faq-question")
      .removeClass("faq-open")
      .attr("aria-expanded", "false");

    if (!wasOpen) {

      question
        .addClass("faq-open")
        .attr("aria-expanded", "true");

      question.next(".faq-answer").slideDown();

    }

  });


  // SIGNUP FORM

  $("#signup-form").submit(function (event) {

    event.preventDefault();

    $("#signup-status").text(
      "Thank you! Your signup is complete."
    );

    this.reset();

  });


  // TRIP PLANNER

  let staysAdded = 0;

  $("#cart-form").submit(function (event) {

    event.preventDefault();

    staysAdded++;

    $("#cart-status").text(
      "Trip planner: " + staysAdded + " stays added"
    );

  });

});