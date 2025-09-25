// Keyboard shortcuts
export function initKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
        // Only trigger if not typing in an input field
        if (
            e.target.tagName === "INPUT" ||
            e.target.tagName === "TEXTAREA" ||
            e.target.isContentEditable
        )
            return;

        // Check for modifier keys (we want no modifiers for simple navigation)
        if (e.ctrlKey || e.altKey || e.metaKey) return;

        // Handle key presses
        switch (e.key.toLowerCase()) {
            case "h":
                e.preventDefault();
                window.location.href = "/";
                break;
            case "u":
                e.preventDefault();
                window.location.href = "/users";
                break;
            case "t":
                e.preventDefault();
                document.getElementById("theme-toggle")?.click();
                break;
            case "a":
                e.preventDefault();
                document.getElementById("add-user-btn")?.click();
                break;
        }
    });
}
