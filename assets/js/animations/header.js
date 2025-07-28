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
const spacer = document.querySelector(".header-spacer");
const dropdownToggle = document.getElementById("dropdown-toggle");
const dropdownMenu = document.getElementById("mobile-menu");
const header = document.querySelector("#site-header header");
const elements = Array.from(header.children);
const hamburgerMenu = header.querySelector("#hamburger-menu");
const desktopMenu = header.querySelector("#desktop-menu");

let isAnimating = false;
let currentIsScrolled = null;
let spacerUpdateScheduled = false;

function updateSpacerHeightThrottled() {
    if (spacerUpdateScheduled) return;
    spacerUpdateScheduled = true;
    requestAnimationFrame(() => {
        const headerHeight = Math.ceil(headerRoot.offsetHeight);
        spacer.style.height = `${headerHeight}px`;
        spacerUpdateScheduled = false;
    });
}

function isMobile() {
    return window.matchMedia("(max-width: 992px)").matches;
}

function flipHeaderLayout(isScrolled) {
    if (!isMobile()) return;

    if (isAnimating || isScrolled === currentIsScrolled) return;
    currentIsScrolled = isScrolled;
    isAnimating = true;

    const state = Flip.getState(elements);
    const oldHeight = headerRoot.offsetHeight;

    function setHeaderLayout(isScrolled) {
        header.classList.toggle("row-layout", isScrolled);
        header.classList.toggle("column-layout", !isScrolled);

        hamburgerMenu.classList.toggle("!hidden", !isScrolled);
        desktopMenu.classList.toggle("!hidden", isScrolled);
    }

    setHeaderLayout(isScrolled);
    // gsap.set(headerRoot, {});

    const newHeight = headerRoot.offsetHeight;

    setHeaderLayout(isScrolled);

    const tl = gsap.timeline({
        onComplete: () => {
            isAnimating = false;
            updateSpacerHeightThrottled();
        }
    });

    tl.add(Flip.from(state, {
        absolute: true,
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.05,
    }));

    tl.fromTo(spacer,
        { height: oldHeight },
        { height: newHeight, duration: 0.75, ease: "power2.inOut" },
        "-=1.25"
    );

    if (isScrolled) {
        tl.to(desktopMenu, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => desktopMenu.classList.add("!hidden")
        }, "-=0.6");

        tl.set(hamburgerMenu, { opacity: 0, display: "flex", immediateRender: false });
        tl.to(hamburgerMenu, { opacity: 1, duration: 0.5 }, "=+0.1");
    } else {
        tl.to(hamburgerMenu, {
            opacity: 0,
            duration: 0.6,
            onComplete: () => hamburgerMenu.classList.add("!hidden")
        }, "-=0.6");

        tl.set(desktopMenu, { opacity: 0, display: "block !important", immediateRender: false });
        tl.to(desktopMenu, { opacity: 1, duration: 0.5 }, "=+0.1");
    }

    updateSpacerHeightThrottled();
    return tl;
}

// On load animations
window.addEventListener("load", () => {
    // Menu layout shift
    const scrollTriggerOffset = window.innerHeight * 0.1;
    ScrollTrigger.create({
        start: `${scrollTriggerOffset}px top`,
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
        onStart: updateSpacerHeightThrottled,
        onComplete: updateSpacerHeightThrottled,
    });

    // gsap.set("header", {backgroundColor: "var(--wp--preset--color--lightgray)"});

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
    .fromTo("#editor-content",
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
let menuIsOpen = false;
const dropdownTl = gsap.timeline({ paused: true, reversed: true });

dropdownTl
    .fromTo("#mobile-menu", {
            height: 0,
            opacity: 0,
            display: "none",
        },
        {
            display: "flex",
            height: "calc(100dvh - 100%)",
            opacity: 1,
            duration: 0.4,
            ease: "power2.out"
        }
    )
    .fromTo("#mobile-menu .growing-line", {
            scaleX: 0,
        }, {
            scaleX: 1,
            duration: 0.85,
            stagger: 0.4,
            ease: "power2.out"
        }, "-=0.2"
    )
    .from(".dropdown-item", {
            opacity: 0,
            x: 10,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out"
        }, "-=0.85"
    )
    .fromTo("#mobile-menu > img", {
            opacity: 0,
        }, {
            opacity: 0.25,
            duration: 0.75,
            ease: "power2.out",
        }, "-=0.1"
    );

// Toggle handler
dropdownToggle.addEventListener("click", () => {
    if (!menuIsOpen) {
        dropdownTl.play();
    } else {
        dropdownTl.reverse();
    }

    menuIsOpen = !menuIsOpen;
});