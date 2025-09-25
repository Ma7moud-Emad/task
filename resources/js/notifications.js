// Toast notification system
export function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");
    const toastIcon = document.getElementById("toast-icon");
    const toastClose = document.getElementById("toast-close");

    if (!toast) return;

    // Set message and style based on type
    toastMessage.textContent = message;

    // Set icon based on type
    let iconPath = "";
    switch (type) {
        case "success":
            iconPath = "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z";
            toastIcon.classList.add("text-green-500");
            toastIcon.classList.remove("text-red-500", "text-yellow-500");
            break;
        case "error":
            iconPath =
                "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z";
            toastIcon.classList.add("text-red-500");
            toastIcon.classList.remove("text-green-500", "text-yellow-500");
            break;
        case "warning":
            iconPath =
                "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z";
            toastIcon.classList.add("text-yellow-500");
            toastIcon.classList.remove("text-green-500", "text-red-500");
            break;
    }

    toastIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}" />`;

    // Show toast
    toast.classList.remove("hidden", "translate-x-full");
    toast.classList.add("translate-x-0");

    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideToast();
    }, 5000);

    // Close button event
    if (toastClose) {
        toastClose.onclick = hideToast;
    }
}
export function hideToast() {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.classList.remove("translate-x-0");
    toast.classList.add("translate-x-full");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 300);
}
