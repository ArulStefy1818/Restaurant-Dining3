/*=========================================
DISPLAY LOGGED-IN EMAIL
=========================================*/

const adminEmail = document.getElementById("customerEmail");

const storedEmail = localStorage.getItem("userEmail");

if (storedEmail) {

    adminEmail.textContent = storedEmail;

} else {

    adminEmail.textContent = "customer@gmail.com";

}

/*=========================================
SIDEBAR ELEMENTS
=========================================*/

const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("customerSidebar");

const sidebarClose = document.getElementById("sidebarClose");

const sidebarOverlay = document.getElementById("sidebarOverlay");

/*=========================================
OPEN SIDEBAR
=========================================*/

menuBtn.addEventListener("click", () => {

    sidebar.classList.add("show");

    sidebarOverlay.classList.add("show");

});

/*=========================================
CLOSE SIDEBAR
=========================================*/

function closeSidebar() {

    sidebar.classList.remove("show");

    sidebarOverlay.classList.remove("show");

}

sidebarClose.addEventListener("click", closeSidebar);

sidebarOverlay.addEventListener("click", closeSidebar);

/*=========================================
CLICK OUTSIDE SIDEBAR
=========================================*/

document.addEventListener("click", function (e) {

    if (window.innerWidth <= 992) {

        if (
            !sidebar.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {

            closeSidebar();

        }

    }

});

/*=========================================
ACTIVE MENU
=========================================*/

const menuItems = document.querySelectorAll(".customer-menu li");

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(li => {

            li.classList.remove("active");

        });

        this.classList.add("active");

    });

});

/*=========================================
LOGOUT
=========================================*/

const logoutLink = document.querySelector(
".customer-menu li:last-child a"
);

logoutLink.addEventListener("click", function () {

    localStorage.removeItem("userEmail");

});

/*=========================================
EXPLORE MENU BUTTON
=========================================*/

const exploreBtn = document.querySelector(".explore-menu-btn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", function (e) {

        e.preventDefault();

        this.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Opening...';

        setTimeout(() => {

            window.location.href = "menu.html";

        }, 800);

    });

}

/*=========================================
WELCOME CARD ANIMATION
=========================================*/

const welcomeSection = document.querySelector(".customer-welcome");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

if (welcomeSection) {

    welcomeSection.style.opacity = "0";

    welcomeSection.style.transform = "translateY(40px)";

    welcomeSection.style.transition = ".8s ease";

    observer.observe(welcomeSection);

}

/*=========================================
WINDOW RESIZE
=========================================*/

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        sidebar.classList.remove("show");

        sidebarOverlay.classList.remove("show");

    }

});

/*=========================================
PAGE LOADER ANIMATION
=========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    document.body.style.transition = ".5s";

    setTimeout(() => {

        document.body.style.opacity = "1";

    }, 100);

});