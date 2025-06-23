/**
 * Javascript file for all the animation stuff.
 *
 * @since 1.0.0
 */

import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);

// Stuff from /animations dir
import "./animations/typewriter";
import "./animations/splittext";
import "./animations/header";
import "./animations/footer";

// Gsap animations
window.addEventListener("load", () => {
	// Don't play animations if they're already played.
	if (sessionStorage.getItem("animations-played") === "true") {
		// return;
	}

	gsap.to(".parallax-lines", {
		yPercent: -20,
		ease: "none",
		scrollTrigger: {
			trigger: document.body,
			start: "top top",
			end: "bottom bottom",
			scrub: true
		}
	});

	// TODO: Fix side menu anims!!!
	/*gsap.fromTo("#side-menu",
		{ y: 40, opacity: 0 },
		{
			y: 0,
			opacity: 1,
			duration: 0.3,
			ease: "power2.out",
			scrollTrigger: {
				trigger: document.body,
				start: "25% top", // when 25% of the body has scrolled past the top
				toggleActions: "play none none reverse" // reverse on scroll-up
			}
		}
	);

	gsap.to("#side-menu", {
		y: 40,
		opacity: 0,
		duration: 0.3,
		ease: "power2.in",
		scrollTrigger: {
			trigger: "#site-footer", // or "#footer" if you use an ID
			start: "top bottom", // when the top of footer hits bottom of viewport
			toggleActions: "play none none reverse"
		}
	});*/

	// If animations are already played, save it to session storage
	// so it doesn't get played again.
	// sessionStorage.setItem("animations-played", "true");
});