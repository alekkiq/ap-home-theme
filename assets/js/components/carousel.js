/* Initialize carousels */
window.addEventListener("load", function(event) {
    const carousels = document.querySelectorAll(".carousel");
    const carouselsArr = [];

    for (let i = 0; i < carousels.length; i++) {
        carouselsArr[i] = new Carousel(carousels[i]);
        carouselsArr[i].init();
    }
}, false);


/**
 * Class for a carousel scroller element.
 *
 * @param {HTMLElement} domNode the element which we want to turn into the carousel.
 * Nested in this element should also be the following classes:
 *      .carousel-track - the carousels "track" where the items are
 *      .carousel-item  - each item in the carousel
 *      .carousel-prev  - carousel previous btn
 *      .carousel-next  - carousel next btn
 */
class Carousel {
    constructor(domNode) {
        this.element = domNode;
        this.track = domNode.querySelector(".carousel-track");
        this.items = this.track.querySelectorAll(".carousel-item");

        this.prevBtn = domNode.querySelector(".carousel-prev");
        this.nextBtn = domNode.querySelector(".carousel-next");

        this.scrollAmount = 0;
        this.currentIndex = 0;

        // Default options
        this.options = {
            items: 5,           // How many items to show
            infinite: false,    // If the scroller can be scrolled infinitely
            autoplay: false,    // Automatic scrolling
        };

        this._updateActiveDelay = 25; // MS
        this._scrollTimeout = null;
        this._autoplayInterval = null;
        this._autoplayDelay = 5000;
    }

    init() {
        if (! this.element) {
            console.warn(`Carousel: Element #${this.element} was not found on the DOM! Aborting`);
            return;
        }

        this.options = this.getOptions();

        if (this.options.infinite) this.setupInfiniteScrolling();

        this.calculateScrollAmount();
        this.attachEvents();

        if (this.options.autoplay) this.startAutoplay();

        this.updateActiveItem();
    }

    /**
     * Parse the carousel options from a data-attribute.
     *
     * Options are expected like:
     *      data-options="option_key:option_value,option2_key:option2_value..."
     *
     * @returns {Object} parsed options as an object
     */
    getOptions() {
        const rawOptions = this.element.dataset.options || "";
        const options = this.options;

        rawOptions.split(",").forEach(option => {
            const [key, value] = option.split(":").map(s => s.trim());

            // Try to parse bool and int values
            let parsedValue;
            if (value === "true") parsedValue = true;
            else if (value === "false") parsedValue = false;
            else if (!isNaN(value)) parsedValue = Number(value);
            else parsedValue = value;

            options[key] = parsedValue;
        });

        console.info(`Carousel: Loaded options ${JSON.stringify(options)}`);

        return options;
    }

    startAutoplay() {
        if (this._autoplayInterval) return;

        this._autoplayInterval = setInterval(() => {
            if (this.options.infinite) {
                this.scrollBy(1);
            } else {
                const maxScrollLeft = this.track.scrollWidth - this.track.clientWidth;
                const isAtEnd = this.track.scrollLeft >= maxScrollLeft - 1;

                if (isAtEnd) {
                    this.track.scrollTo({ left: 0, behavior: "smooth" });
                } else {
                    this.scrollBy(1);
                }
            }
        }, this._autoplayDelay);
    }

    stopAutoplay() {
        clearInterval(this._autoplayInterval);
        this._autoplayInterval = null;
    }

    calculateScrollAmount() {
        const item = this.items[1];
        const style = window.getComputedStyle(item);
        const marginRight = parseFloat(style.marginRight || 0);
        const marginLeft = parseFloat(style.marginLeft || 0);
        const gap = marginLeft + marginRight;

        this.scrollAmount = item.offsetWidth + gap;

        console.log(this.scrollAmount);
    }

    attachEvents() {
        if (this.prevBtn) {
            this.prevBtn.addEventListener("click", () => this.scrollBy(-1));
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener("click", () => this.scrollBy(1));
        }

        this.track.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight") this.scrollBy(1);
            if (e.key === "ArrowLeft") this.scrollBy(-1);
        });

        let ticking = false;
        this.track.addEventListener("scroll", () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateActiveItem();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Mouse scrolling setup
        let isDown = false;
        let startX;
        let scrollLeft;

        /*this.track.addEventListener("pointerdown", (e) => {
            if (e.pointerType !== "mouse") return;

            isDown = true;
            this.track.classList.add("dragging");
            this.track.setPointerCapture(e.pointerId);

            startX = e.clientX;
            scrollLeft = this.track.scrollLeft;

            // Disable snap during drag
            this.track.style.scrollSnapType = "none";
        });

        this.track.addEventListener("pointermove", (e) => {
            if (!isDown || e.pointerType !== "mouse") return;

            const walk = (e.clientX - startX) * -1;
            this.track.scrollLeft = scrollLeft + walk;
        });

        const stopDrag = () => {
            if (!isDown) return;
            isDown = false;

            this.track.classList.remove("dragging");

            // Re-enable snapping
            this.track.style.scrollSnapType = "x mandatory";

            this.updateActiveItem();
        };

        this.track.addEventListener("pointerup", stopDrag);
        this.track.addEventListener("pointercancel", stopDrag);
        this.track.addEventListener("pointerleave", stopDrag);*/

        if (this.options.autoplay) {
            this.track.addEventListener("mouseenter", () => this.stopAutoplay());
            this.track.addEventListener("mouseleave", () => this.startAutoplay());
        }
    }

    setupInfiniteScrolling() {
        const count = this.options.items;

        const prependClones = [];
        const appendClones = [];

        // Create clones for prepending (left side)
        for (let i = this.items.length - count; i < this.items.length; i++) {
            const clone = this.items[i].cloneNode(true);
            clone.classList.add("carousel-clone");
            clone.setAttribute("aria-hidden", "true");
            clone.setAttribute("tabindex", "-1");
            prependClones.push(clone);
        }

        // Prepend clones in **reversed insertion order**
        prependClones.reverse().forEach(clone => {
            this.track.prepend(clone);
        });

        // Create and append clones for the right side
        for (let i = 0; i < count; i++) {
            const clone = this.items[i].cloneNode(true);
            clone.classList.add("carousel-clone");
            clone.setAttribute("aria-hidden", "true");
            clone.setAttribute("tabindex", "-1");
            this.track.appendChild(clone);
        }

        // Refresh the items NodeList to include the new clones
        this.items = this.track.querySelectorAll(".carousel-item");

        // Scroll to the "start" of real content
        setTimeout(() => {
            this.track.scrollLeft = this.scrollAmount * count;
        }, 0);
    }

    checkInfiniteLoop() {
        if (!this.options.infinite) return;

        const count = this.options.items;
        const maxScrollLeft = this.track.scrollWidth - this.track.clientWidth;
        const scrollLeft = this.track.scrollLeft;

        const totalClonesWidth = this.scrollAmount * count;

        // If we're at the very left (in the prepended clones), jump to original set
        if (scrollLeft <= totalClonesWidth / 2) {
            this.track.scrollLeft = scrollLeft + (this.items.length - count * 2) * this.scrollAmount;
        }

        // If we're at the very right (in the appended clones), jump back to original
        if (scrollLeft >= maxScrollLeft - totalClonesWidth / 2) {
            this.track.scrollLeft = scrollLeft - (this.items.length - count * 2) * this.scrollAmount;
        }
    }

    updateActiveItem() {
        const trackRect = this.track.getBoundingClientRect();
        let closestItem = null;
        let closestDistance = Infinity;

        this.items.forEach(item => {
            const itemRect = item.getBoundingClientRect();
            const distance = Math.abs(itemRect.left - trackRect.left);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestItem = item;
            }
        });

        this.items.forEach(item => {
            item.removeAttribute("data-active");
        });

        if (closestItem) {
            closestItem.setAttribute("data-active", "true");
        }
    }

    scrollActiveItemToCenter() {
        const activeItem = this.track.querySelector('[data-active="true"]');
        if (!activeItem) return;

        const trackRect = this.track.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();

        const trackScrollLeft = this.track.scrollLeft;
        const offsetToCenter = itemRect.left - trackRect.left - (trackRect.width / 2 - itemRect.width / 2);

        this.track.scrollBy({
            left: offsetToCenter,
            behavior: "smooth"
        });
    }

    /**
     * @param {Number} direction direction which the carousel goes to
     */
    scrollBy(direction = 1) {
        const step = direction * this.scrollAmount;

        this.track.scrollBy({
            left: step,
            behavior: "smooth"
        });

        setTimeout(() => {
            if (this.options.infinite) {
                this.checkInfiniteLoop();
            }

            this.updateActiveItem();
        }, 50);
    }
}