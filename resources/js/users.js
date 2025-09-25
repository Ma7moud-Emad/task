// Update layout for RTL support
function updateLayoutDirection() {
    const isRTL = document.documentElement.getAttribute("dir") === "rtl";

    // Update table alignment
    const tableHeaders = document.querySelectorAll("th");
    tableHeaders.forEach((header) => {
        header.style.textAlign = isRTL ? "right" : "left";
    });

    // Update modal buttons order
    const modalButtons = document.querySelectorAll(".sm\\:grid-flow-row-dense");
    modalButtons.forEach((container) => {
        if (isRTL) {
            container.classList.add("rtl-grid");
        } else {
            container.classList.remove("rtl-grid");
        }
    });
}

// Call on page load and language change
document.addEventListener("DOMContentLoaded", updateLayoutDirection);
