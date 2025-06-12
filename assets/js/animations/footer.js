/**
 * Footer related animations
 */

// Import gsap & Plugins
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);

window.addEventListener("load", () => {
    // Footer timeline
    const footerTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#site-footer",
            start: "top 75%",
        }
    });

    footerTl.fromTo(".footer-left",
        {
            opacity: 0,
            y: 20
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        }
    )
    .fromTo(".footer-right",
        {
            opacity: 0,
            y: 20
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.3,
            ease: "power2.out"
        }, "-=0.6")
    .to(".footer-vertical-separator",
        {
            scaleY: 1,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
    .fromTo(".footer-img",
        {
            opacity: 0
        },
        {
            opacity: 0.05,
            duration: 1,
            ease: "power2.in"
        }, "-=0.85")
    .to(".footer-growing-line",
        {
            scaleX: 1,
            duration: 1.25,
            ease: "power2.out"
        }, "-=0.75")
    .fromTo(".foot-fade-in",
        {
            opacity: 0,
            y: 10
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.3,
            ease: "power2.out"
        }, "-=1")
});