/* ====================
   MOBILE NAVIGATION
======================== */

const menuToggle = document.querySelector(".navbar-toggle");
const primaryNavigation = document.getElementById("navigation-menu");
const menuBackdrop = document.querySelector(".navbar-backdrop");

const desktopView = window.matchMedia("(min-width: 1024px)");

if (menuToggle && primaryNavigation && menuBackdrop) {

    // Update navigation state.
    function setMenuState(isOpen) {

        primaryNavigation.classList.toggle("is-open", isOpen);
        menuBackdrop.classList.toggle("is-visible", isOpen);
        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        primaryNavigation.inert = !desktopView.matches && !isOpen;
    }

    // Toggle navigation.
    menuToggle.addEventListener("click", () => {

        const isOpen = primaryNavigation.classList.contains("is-open");

        setMenuState(!isOpen);
    });

    // Close when clicking outside the menu.
    menuBackdrop.addEventListener("click", () => {

        setMenuState(false);
        menuToggle.focus();
    });

    // Close when selecting a navigation link.
    primaryNavigation.addEventListener("click", (event) => {

        if (event.target.closest(".navbar-link")) {

            setMenuState(false);
        }
    });

    // Close when pressing Escape.
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            primaryNavigation.classList.contains("is-open")
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    // Reset navigation when switching screen sizes.
    desktopView.addEventListener("change", () => {

        setMenuState(false);
    });

    // Initialize navigation.
    setMenuState(false);

    document.documentElement.classList.add("js-enabled");
}