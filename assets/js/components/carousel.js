/**
 * Javascript for a carousel scroller element.
 *
 * @param {HTMLElement} domNode the element which we want to turn into the carousel
 */

export const Carousel = function (domNode) {
    this.element = domNode;
    this.track = domNode.querySelector(".carousel-track");
    this.items = this.track.querySelectorAll(".carousel-item");

    this.prevBtn = domNode.querySelector(".carousel-prev");
    this.nextBtn = domNode.querySelector(".carousel-next");

    this.scrollAmount = 0;

    // Default options
    this.options = {
        items: 5,           // How many items to show
        infinite: false,    // If the scroller can be scrolled infinitely
        autoplay: false,    // Automatic scrolling
    };
    // TODO: fix scroll snapping
    this._scrollTimeout = null;
};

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
 * Recalculate scroll step size on resize
 */
window.addEventListener("resize", function (event) {
    const carousels = document.querySelectorAll(".carousel");
});

/**
 * Handles the initiation of a carousel
 */
Carousel.prototype.init = function () {
    if (! this.element) {
        console.warn(`Carousel: Element #${this.element} was not found on the DOM! Aborting`);
        return;
    }

    this.getOptions();

    if (this.options.infinite) {
        this.setupInfiniteScrolling();
    }

    this.calculateScrollAmount();
    this.attachEvents();
}

/**
 * Parse the carousel options from a data-attribute.
 *
 * Options are expected like:
 *      data-options="option_key:option_value,option2_key:option2_value..."
 */
Carousel.prototype.getOptions = function () {
    const rawOptions = this.element.dataset.options || "";
    const options = {};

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

    return options;
};

/**
 * Calculate how much to scroll per step
 */
Carousel.prototype.calculateScrollAmount = function () {
    const firstItem = this.items[0];
    this.scrollAmount = firstItem.offsetWidth;
};

/**
 * Attach event listeners to buttons
 */
Carousel.prototype.attachEvents = function () {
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

    this.track.addEventListener("scroll", () => {
        // Debounce this if needed
        clearTimeout(this._scrollTimeout);
        this._scrollTimeout = setTimeout(() => this.updateActiveItem(), 100);
    });
};

/**
 * Setup the carousel if infinite scrolling is enabled.
 */
Carousel.prototype.setupInfiniteScrolling = function () {
    const count = this.options.items;

    for (let i = this.items.length - count; i < this.items.length; i++) {
        const clone = this.items[i].cloneNode(true);
        clone.classList.add("carousel-clone");
        clone.setAttribute("aria-hidden", "true");
        this.track.prepend(clone);
    }

    for (let i = 0; i < count; i++) {
        const clone = this.items[i].cloneNode(true);
        clone.classList.add("carousel-clone");
        clone.setAttribute("aria-hidden", "true");
        this.track.appendChild(clone);
    }

    this.items = this.track.querySelectorAll(".carousel-item");

    setTimeout(() => {
        this.track.scrollLeft = this.scrollAmount * count;
    }, 0);
};

/**
 * Sets a data-attribute to the "active" item for styling.
 */
Carousel.prototype.updateActiveItem = function () {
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
};

/**
 * Scroll by n items
 */
Carousel.prototype.scrollBy = function (direction = 1) {
    const maxScroll = this.track.scrollWidth;
    const visible = this.options.items;
    const currentScroll = this.track.scrollLeft;
    const step = direction * this.scrollAmount;

    this.track.scrollBy({
        left: step,
        behavior: "smooth"
    });

    setTimeout(() => {
        const newScroll = this.track.scrollLeft;

        if (this.options.infinite) {
            if (newScroll <= 0) {
                this.track.scrollLeft = this.scrollAmount * (this.items.length - visible * 2);
            } else if (newScroll >= maxScroll - visible * this.scrollAmount) {
                this.track.scrollLeft = this.scrollAmount * visible;
            }
        }

        this.updateActiveItem();
    }, 300);
};