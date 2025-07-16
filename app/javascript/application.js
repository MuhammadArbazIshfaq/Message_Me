import "@hotwired/turbo-rails";
import "controllers";
import "channels";
import "jquery";
import "semantic-ui";

const scroll_bottom = function () {
  const feed = document.getElementById("message-feed");
  if (feed) {
    feed.scrollTop = feed.scrollHeight;
  }
};

document.addEventListener("turbo:load", function () {
  console.log("Turbo loaded - initializing Semantic UI components");

  $(".message .close").on("click", function () {
    $(this).closest(".message").transition("fade");
  });

  $(".ui.message").on("click", ".close", function () {
    $(this).closest(".message").fadeOut();
  });

  if (window.jQuery && $.fn.dropdown) {
    $(".ui.dropdown").dropdown();
  }

  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", function () {
      console.log("Form submitted:", this);
      console.log("Action:", this.action);
      console.log("Method:", this.method);
    });
  });

  scroll_bottom();
});
