/**
 * Header related animations
 */

// Import gsap & Plugins
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);

const headerRoot = document.getElementById("site-header");
const spacer = headerRoot.querySelector(".header-spacer");
const dropdownToggle = document.getElementById("dropdown-toggle");
const dropdownMenu = document.getElementById("mobile-menu");
function updateSpacerHeight() {

    spacer.style.height = `${Math.ceil(headerRoot.offsetHeight)}px`;
    spacer.style.marginBlockStart = `-${Math.ceil(headerRoot.offsetHeight)}px`;
}

let isAnimating = false;
let currentIsScrolled = null;
function flipHeaderLayout(isScrolled) {
    if (isAnimating || isScrolled === currentIsScrolled) return;
    currentIsScrolled = isScrolled;
    isAnimating = true;

    const header = document.querySelector("#site-header header");
    const elements = Array.from(header.children);
    const hamburgerMenu = header.querySelector("#hamburger-menu");
    const desktopMenu = header.querySelector("#desktop-menu");

    const state = Flip.getState(elements);

    // TEMP hide the outgoing menu *visually*
    if (isScrolled) {
        gsap.set(desktopMenu, { opacity: 0 });
        desktopMenu.classList.remove("!hidden");
    } else {
        gsap.set(hamburgerMenu, { opacity: 0 });
        hamburgerMenu.classList.remove("!hidden");
    }

    // Apply layout classes
    if (!isScrolled) {
        header.classList.add("column-layout");
        header.classList.remove("row-layout");
        desktopMenu.classList.remove("!hidden");
        hamburgerMenu.classList.add("!hidden")
    } else {
        header.classList.add("row-layout");
        header.classList.remove("column-layout");
        hamburgerMenu.classList.remove("!hidden");
        desktopMenu.classList.add("!hidden");
    }

    const tl = gsap.timeline({
        onComplete: () => {
            isAnimating = false;
            updateSpacerHeight();
        }
    });

    tl.add(Flip.from(state, {
        absolute: true,
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.05,
    }));

    if (isScrolled) {
        tl.to(desktopMenu, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => desktopMenu.classList.add("!hidden")
        }, "-=0.45");

        tl.set(hamburgerMenu, { opacity: 0, display: "flex", immediateRender: false });
        tl.to(hamburgerMenu, { opacity: 1, duration: 0.5 }, "<+0.1");
    } else {
        tl.to(hamburgerMenu, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => hamburgerMenu.classList.add("!hidden")
        }, "-=0.45");

        tl.set(desktopMenu, { opacity: 0, display: "block !important", immediateRender: false });
        tl.to(desktopMenu, { opacity: 1, duration: 0.5 }, "<+0.1");
    }

    updateSpacerHeight();

    return tl;
}

// On load animations
window.addEventListener("load", () => {
    // Menu layout shift scrolltrigger
    ScrollTrigger.create({
        start: "10% top",
        end: "bottom top",
        toggleActions: "play reverse play reverse",
        onEnter: () => {
            flipHeaderLayout(true);
        },
        onLeaveBack: () => {
            flipHeaderLayout(false);
        }
    });

    // Header animations
    const headerTl = gsap.timeline({
        onStart: updateSpacerHeight,
    });

    headerTl.fromTo("#site-logo",
        {
            opacity: 0,
            y: 20,
            x: 0,
        },
        {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 1,
            ease: "power2.out"
        }
    )
    .to("#desktop-menu .growing-line", {
        scaleX: 1,
        duration: 0.85,
        stagger: 0.4,
        ease: "power2.out"
    }, "-=0.3")
    .from(".main-menu-item", {
        opacity: 0,
        y: 10,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out"
    }, "-=0.6")
    .fromTo("#site-content",
        {
        opacity: 0,
        },
        {
            opacity: 1,
            duration: 0.5,
        }
    );
});

// Hamburger dropdown animations
dropdownToggle.addEventListener("click", (event) => {
    if (dropdownMenu.classList.contains("hidden")) {
        const dropdownOpenTl = gsap.timeline();

        dropdownOpenTl.fromTo("#mobile-menu", {
            height: 0,
            opacity: 0,
            display: "none",
        }, {
            display: "flex",
            height: "calc(100dvh - 100%)",
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out"
        })
        .fromTo("#mobile-menu .growing-line", {
            scaleX: 0,
        } ,{
            scaleX: 1,
            duration: 0.85,
            stagger: 0.4,
            ease: "power2.out"
        }, "-=0.2")
        .from(".dropdown-item", {
            opacity: 0,
            x: 10,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out"
        }, "-=0.85")
        .fromTo("#mobile-menu > img", {
            opacity: 0,
        }, {
            opacity: 0.25,
            duration: 0.75,
            ease: "power2.out",
        }, "-=0.1");
    } else {
        const dropdownClosedTl = gsap.timeline();

        dropdownClosedTl.fromTo("#mobile-menu", {
            y: 0,
            duration: 0.3,
            ease: "power2.in",
        }, {
            y: -20,
            height: 0,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in"
        });
    }
});