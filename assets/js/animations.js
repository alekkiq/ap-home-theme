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
import "./animations/scroll-tracker";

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

	gsap.to(".wp-block-separator", {
		scaleX: 1,
		duration: 0.8,
		ease: "power2.out",
		scrollTrigger: {
			trigger: ".wp-block-separator",
			start: "top 90%",
			toggleActions: "play none none none"
		}
	});

	// Details dropdown animation
	document.querySelectorAll("details").forEach((detail) => {
		const summary = detail.querySelector("summary");
		const content = detail.querySelector("summary + div");

		// Prevent native toggle
		summary.addEventListener("click", (e) => {
			e.preventDefault();

			const isOpen = detail.hasAttribute("open");

			if (isOpen) {
				gsap.to(content, {
					height: 0,
					duration: 0.3,
					onComplete: () => detail.removeAttribute("open"),
				});
			} else {
				detail.setAttribute("open", "");
				const height = content.scrollHeight;
				gsap.fromTo(content, { height: 0 }, { height, duration: 0.3 });
			}
		});
	});

	// If animations are already played, save it to session storage
	// so it doesn't get played again.
	// sessionStorage.setItem("animations-played", "true");
});