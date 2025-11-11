// navbar_welcome/public/js/navbar_welcome.js

(function () {
    function inject() {
        // get user
        const user =
            (window.frappe &&
                frappe.session &&
                (frappe.session.user_fullname || frappe.session.user)) ||
            null;

        if (!user || user === "Guest") {
            return false;
        }

        // this is what your desk actually has:
        // <header class="navbar navbar-expand"> ... <a class="navbar-brand navbar-home" href="/app">...
        const logo =
            document.querySelector(".navbar .navbar-brand.navbar-home") ||
            document.querySelector(".navbar .navbar-brand") ||
            document.querySelector(".app-logo");

        if (!logo) {
            return false; // navbar not ready yet
        }

        // avoid duplicates
        if (document.getElementById("welcome-user-text")) {
            return true;
        }

        const span = document.createElement("span");
        span.id = "welcome-user-text";
        span.textContent = `Welcome ${user}`;
        span.style.marginLeft = "10px";
        span.style.fontSize = "13px";
        span.style.fontWeight = "500";

        logo.parentNode.insertBefore(span, logo.nextSibling);
        return true;
    }

    // try now
    if (!inject()) {
        // retry until navbar appears
        let tries = 0;
        const t = setInterval(() => {
            tries++;
            if (inject() || tries > 20) {
                clearInterval(t);
            }
        }, 300);
    }

    // also hook into frappe ajax
    if (window.frappe && frappe.after_ajax) {
        frappe.after_ajax(() => {
            inject();
        });
    }
})();
