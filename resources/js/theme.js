// Theme management
export function initTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    const themeIconLight = document.getElementById("theme-icon-light");
    const themeIconDark = document.getElementById("theme-icon-dark");

    // Check if elements exist
    if (!themeToggle || !themeIconLight || !themeIconDark) {
        console.warn("Theme toggle elements not found");
        return;
    }

    // Function to apply theme
    function applyTheme(theme) {
        const html = document.documentElement;

        if (theme === "dark") {
            html.classList.add("dark");
            localStorage.setItem("theme", "dark");
            themeIconLight.classList.add("hidden");
            themeIconDark.classList.remove("hidden");
        } else {
            html.classList.remove("dark");
            localStorage.setItem("theme", "light");
            themeIconLight.classList.remove("hidden");
            themeIconDark.classList.add("hidden");
        }

        // Dispatch event for other components to listen to
        window.dispatchEvent(
            new CustomEvent("themeChanged", { detail: theme })
        );
    }

    // Check for saved theme preference or system preference
    function getPreferredTheme() {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            return savedTheme;
        }

        // Check system preference
        if (
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
        ) {
            return "dark";
        }

        return "light";
    }

    // Initialize theme
    const preferredTheme = getPreferredTheme();
    applyTheme(preferredTheme);

    // Listen for system theme changes
    if (window.matchMedia) {
        window
            .matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", (e) => {
                if (!localStorage.getItem("theme")) {
                    applyTheme(e.matches ? "dark" : "light");
                }
            });
    }

    // Toggle theme on button click
    themeToggle.addEventListener("click", () => {
        const isDark = document.documentElement.classList.contains("dark");
        applyTheme(isDark ? "light" : "dark");
    });

    // Add keyboard shortcut
    document.addEventListener("keydown", (e) => {
        if (e.key === "t" && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            themeToggle.click();
        }
    });
}

// Utility function to get current theme
export function getCurrentTheme() {
    return document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
}

// Utility function to set theme programmatically
export function setTheme(theme) {
    const themeToggle = document.getElementById("theme-toggle");
    if (theme === "dark" || theme === "light") {
        const isDark = document.documentElement.classList.contains("dark");
        if ((theme === "dark" && !isDark) || (theme === "light" && isDark)) {
            themeToggle.click();
        }
    }
}
