import { initTheme } from "./theme.js";
import { initKeyboardShortcuts } from "./KeyboardShortcuts.js";
import { showToast, hideToast } from "./notifications.js";

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener("click", () => {
            const isHidden = mobileMenu.classList.contains("hidden");
            if (isHidden) {
                mobileMenu.classList.remove("hidden");
                mobileMenuButton.innerHTML = `
                    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                `;
            } else {
                mobileMenu.classList.add("hidden");
                mobileMenuButton.innerHTML = `
                    <svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                `;
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileMenu();
    initKeyboardShortcuts();

    // Show welcome toast on home page
    if (window.location.pathname === "/") {
        setTimeout(() => {
            showToast(
                "Welcome to the App! Press H for Home, U for Users, T for Theme",
                "success"
            );
        }, 1000);
    }
});

// Export functions for potential use elsewhere
window.showToast = showToast;
window.hideToast = hideToast;
