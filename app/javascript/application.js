// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails";
import "controllers";
import "jquery";
import "semantic-ui";

// Initialize Semantic UI components when Turbo loads
document.addEventListener("turbo:load", function () {
  console.log("Turbo loaded - initializing Semantic UI components");

  // Initialize message close functionality with proper Semantic UI method
  $(".message .close").on("click", function () {
    $(this).closest(".message").transition("fade");
  });

  // Alternative method if the above doesn't work
  $(".ui.message").on("click", ".close", function () {
    $(this).closest(".message").fadeOut();
  });

  // Initialize dropdowns
  if (typeof $ !== "undefined" && $.fn.dropdown) {
    $(".ui.dropdown").dropdown();
  }

  // Debug form submissions
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      console.log("Form submitted:", this);
      console.log("Action:", this.action);
      console.log("Method:", this.method);
    });
  });

  // Initialize other Semantic UI components as needed
  // $('.ui.modal').modal();
  // $('.ui.tab').tab();
});
