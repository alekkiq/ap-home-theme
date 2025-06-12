/**
 * Javascript file for all the animation stuff.
 *
 * @since 1.0.0
 */

// Gsap for more fancyness
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);

// Stuff from /animations dir
import { Typewriter } from "./animations/typewriter.js";
import { SplitText } from "./animations/splittext.js";
import "./animations/header";
import "./animations/footer";

// Gsap animations
window.addEventListener("load", () => {
	// Don't play animations if they're already played.
	if (sessionStorage.getItem("animations-played") === "true") {
		// return;
	}

	// Other animations
	// gsap.to("#side-menu", {
	// 	scrollTrigger: {
	// 		trigger: "#side-menu",
	// 		start: "top 50%",
	// 		toggleActions: "play none none none"
	// 	},
	// 	y: 0,
	// 	opacity: 1,
	// 	duration: 0.8,
	// 	ease: "power3.out"
	// });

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

	// If animations are already played, save it to session storage
	// so it doesn't get played again.
	// sessionStorage.setItem("animations-played", "true");
});