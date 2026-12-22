
// TechNova Computers
// Mobile navigation functionality

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

if (menuButton && navigation) {

    const desktopScreen = window.matchMedia("(min-width: 860px)");

    // Adjust navigation for different screen sizes

    function updateNavigation() {

        if (desktopScreen.matches) {

            navigation.hidden = false;
            menuButton.hidden = true;

            menuButton.setAttribute("aria-expanded", "true");

        } else {

            navigation.hidden = true;
            menuButton.hidden = false;

            menuButton.setAttribute("aria-expanded", "false");

        }

    }

    updateNavigation();

    // Open or close the mobile menu

    menuButton.addEventListener("click", function () {

        const menuIsOpening = navigation.hidden;

        navigation.hidden = !menuIsOpening;

        menuButton.setAttribute(
            "aria-expanded",
            String(menuIsOpening)
        );

    });

    // Update when the browser window changes size

    desktopScreen.addEventListener(
        "change",
        updateNavigation
    );

    // Close mobile navigation using the Escape key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            !desktopScreen.matches &&
            !navigation.hidden
        ) {

            navigation.hidden = true;

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.focus();

        }

    });

}
