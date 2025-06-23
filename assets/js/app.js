/**
 * The main JS file.
 */

// Accessibility
import "./a11y.js";

// Vue
import "./vue.js";

// Animations
import "./animations.js";

// Components
import "./components/carousel";

window.addEventListener('scroll', () => {
   const scrollTop = window.scrollY;
   const docHeight = document.documentElement.scrollHeight - window.innerHeight;
   const scrollPercent = (scrollTop / docHeight) * 100;
   document.getElementById('scroll-progress').style.width = scrollPercent + '%';
});