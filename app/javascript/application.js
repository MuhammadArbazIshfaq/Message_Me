// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import "jquery"
import "semantic-ui"

// Initialize Semantic UI components when Turbo loads
document.addEventListener('turbo:load', function() {
    console.log('Turbo loaded - initializing Semantic UI components');
    
    // Initialize dropdowns
    if (typeof $ !== 'undefined' && $.fn.dropdown) {
        $('.ui.dropdown').dropdown();
    }
    
    // Initialize other Semantic UI components as needed
    // $('.ui.modal').modal();
    // $('.ui.tab').tab();
});