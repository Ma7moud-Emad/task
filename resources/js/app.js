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

// User management functionality
function initUserManagement() {
    // Add User Modal
    const addUserBtn = document.getElementById("add-user-btn");
    const userModal = document.getElementById("user-modal");
    const modalCancel = document.getElementById("modal-cancel");
    const modalSubmit = document.getElementById("modal-submit");
    const deleteModal = document.getElementById("delete-modal");
    const deleteConfirm = document.getElementById("delete-confirm");
    const deleteCancel = document.getElementById("delete-cancel");

    // Add User functionality
    if (addUserBtn && userModal) {
        addUserBtn.addEventListener("click", () => {
            document.getElementById("modal-title").textContent = "Add User";
            document.getElementById("modal-icon").innerHTML =
                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />';
            document.getElementById("user-form").reset();
            userModal.classList.remove("hidden");
        });
    }

    // Modal cancel
    if (modalCancel && userModal) {
        modalCancel.addEventListener("click", () => {
            userModal.classList.add("hidden");
        });
    }

    // Modal submit
    if (modalSubmit && userModal) {
        modalSubmit.addEventListener("click", () => {
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;

            if (name && email) {
                // In a real app, you would send an AJAX request here
                showToast(`User ${name} added successfully!`, "success");
                userModal.classList.add("hidden");
            } else {
                showToast("Please fill in all fields", "error");
            }
        });
    }

    // Edit User buttons
    document.querySelectorAll(".edit-user-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            const index = this.getAttribute("data-index");
            // In a real app, you would fetch user data and populate the form
            document.getElementById("modal-title").textContent = "Edit User";
            document.getElementById("modal-icon").innerHTML =
                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />';
            userModal.classList.remove("hidden");
        });
    });

    // Delete User buttons
    document.querySelectorAll(".delete-user-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            const index = this.getAttribute("data-index");
            if (deleteModal) {
                deleteModal.classList.remove("hidden");

                // Set up confirmation
                deleteConfirm.onclick = () => {
                    // In a real app, you would send a delete request here
                    showToast("User deleted successfully!", "success");
                    deleteModal.classList.add("hidden");
                };
            }
        });
    });

    // Delete modal cancel
    if (deleteCancel && deleteModal) {
        deleteCancel.addEventListener("click", () => {
            deleteModal.classList.add("hidden");
        });
    }

    // Bulk delete functionality
    const bulkDeleteBtn = document.getElementById("bulk-delete-btn");
    const selectAllCheckbox = document.getElementById("select-all");
    const userCheckboxes = document.querySelectorAll(".user-checkbox");

    // Select all functionality
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener("change", function () {
            userCheckboxes.forEach((checkbox) => {
                checkbox.checked = this.checked;
            });
            updateBulkDeleteButton();
        });
    }

    // Individual checkbox functionality
    userCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            updateBulkDeleteButton();
            updateSelectAllCheckbox();
        });
    });

    // Bulk delete button functionality
    if (bulkDeleteBtn) {
        bulkDeleteBtn.addEventListener("click", () => {
            const selectedUsers = Array.from(userCheckboxes)
                .filter((cb) => cb.checked)
                .map((cb) => cb.value);

            if (selectedUsers.length > 0) {
                if (deleteModal) {
                    deleteModal.classList.remove("hidden");

                    deleteConfirm.onclick = () => {
                        // In a real app, you would send a bulk delete request here
                        showToast(
                            `${selectedUsers.length} users deleted successfully!`,
                            "success"
                        );
                        deleteModal.classList.add("hidden");

                        // Reset checkboxes
                        userCheckboxes.forEach((cb) => (cb.checked = false));
                        if (selectAllCheckbox)
                            selectAllCheckbox.checked = false;
                        updateBulkDeleteButton();
                    };
                }
            }
        });
    }

    function updateBulkDeleteButton() {
        if (bulkDeleteBtn) {
            const hasSelected = Array.from(userCheckboxes).some(
                (cb) => cb.checked
            );
            bulkDeleteBtn.disabled = !hasSelected;
        }
    }

    function updateSelectAllCheckbox() {
        if (selectAllCheckbox) {
            const allChecked = Array.from(userCheckboxes).every(
                (cb) => cb.checked
            );
            const someChecked = Array.from(userCheckboxes).some(
                (cb) => cb.checked
            );

            selectAllCheckbox.checked = allChecked;
            selectAllCheckbox.indeterminate = someChecked && !allChecked;
        }
    }
}

// Language selector functionality
function initLanguageSelector() {
    const languageSelect = document.getElementById("language-select");
    if (languageSelect) {
        languageSelect.addEventListener("change", function () {
            // In a real app, you would set the language preference here
            showToast(
                `Language changed to ${this.options[this.selectedIndex].text}`,
                "success"
            );
        });
    }
}

// Close modals when clicking outside
function initModalCloseOutside() {
    // User modal
    const userModal = document.getElementById("user-modal");
    if (userModal) {
        userModal.addEventListener("click", (e) => {
            if (e.target === userModal) {
                userModal.classList.add("hidden");
            }
        });
    }

    // Delete modal
    const deleteModal = document.getElementById("delete-modal");
    if (deleteModal) {
        deleteModal.addEventListener("click", (e) => {
            if (e.target === deleteModal) {
                deleteModal.classList.add("hidden");
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMobileMenu();
    initKeyboardShortcuts();
    initUserManagement();
    initLanguageSelector();
    initModalCloseOutside();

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
