$(function () {
    $(".tab-panel").hide();
    $(".tab-panel").first().show();

    $(".tab-button").click(function () {
        const button = $(this);
        $(".tab-button").removeClass("tab-active")
            .attr("aria-pressed", "false");
        button.addClass("tab-active").attr("aria-pressed", "true");
        $(".tab-panel").hide();
        $("#" + button.data("tab")).show();
    });

    $(".faq-answer").hide();

    $(".faq-question").click(function () {
        const question = $(this);
        const wasOpen = question.hasClass("faq-open");
        $(".faq-answer").stop(true, true).hide();
        $(".faq-question").removeClass("faq-open")
            .attr("aria-expanded", "false");

        if (!wasOpen) {
            question.addClass("faq-open").attr("aria-expanded", "true");
            question.next(".faq-answer").slideDown();
        }
    });

    $("#signup-form").on("submit", function (event) {
        event.preventDefault();
        this.reset();
        $("#signup-status").text("Demo signup complete.");
    });

    let itemCount = 0;

    $("#cart-form").on("submit", function (event) {
        event.preventDefault();
        const quantity = Number($("#quantity").val());

        if (!Number.isInteger(quantity) || quantity < 1) {
            $("#cart-status").text("Please enter a whole number of nights, 1 or more.");
            return;
        }

        itemCount += quantity;
        $("#cart-status").text("Demo cart: " + itemCount + " nights");
    });
});