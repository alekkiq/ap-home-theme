/* Scroll tracker functionality */
(function() {
    const progress = document.getElementById("scroll-progress");

    if (!progress) return;

    const updateTrackerWidth = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progress.style.width = scrollPercent + "%";
    }

    let ticking = false;

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateTrackerWidth();
                ticking = false;
            });

            ticking = true;
        }
    });

    // Also update once the page is loaded to sync with existing scroll
    window.addEventListener("load", updateTrackerWidth);
})();