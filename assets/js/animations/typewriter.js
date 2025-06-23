/**
 * Javascript for a cool typewriter-like effect on text.
 *
 * @param {HTMLElement} domNode the element which we want to create the typewriter to
 * @param {Array} words backup array of words to rotate in the animation
 * @param {Number} typingSpeed how fast the word is typed
 * @param {Number} erasingSpeed how fast the word is erased
 * @param {Number} initialDelay time between the DOM load & the start of the animation
 * @param {Number} betweenWordsDelay time between the erase of the last word and start of the next word
 * @param {String} eraseCharacter the character that is shown during erasing of the animation
 */

export const Typewriter = function (domNode, words = [], typingSpeed = 65, erasingSpeed = 40, initialDelay = 500, betweenWordsDelay = 500, eraseCharacter = '|') {
    this.element = domNode;
    this.words = this.getCustomWords() || words;
    this.typingSpeed = typingSpeed;
    this.erasingSpeed = erasingSpeed;
    this.initialDelay = initialDelay;
    this.betweenWordsDelay = betweenWordsDelay;
    this.eraseCharacter = this.element.dataset.erasechar || eraseCharacter;
    this.currentWordIndex = Math.floor(Math.random() * this.words.length);

    this.paused = false;
    this._currentTimeout = null;

    console.log(this.eraseCharacter)
};

/* Initialize Typewriters */
window.addEventListener('load', function(event) {
   const typeWriters = document.querySelectorAll('.typewriter');
   const typeWriterArr = [];

   for (let i = 0; i < typeWriters.length; i++) {
       typeWriterArr[i] = new Typewriter(typeWriters[i]);
       typeWriterArr[i].init();
   }
}, false);

/**
 * Handles the initiation of the animation
 */
Typewriter.prototype.init = function () {
    if (! this.element) {
        console.warn(`Typewriter: Element #${this.element} was not found on the DOM! Aborting`);
        return;
    }

    this.visibilityObserver();
    this.type(); // Start the animation!
};

/**
 * Observer to pause the animation if the target is outside the viewport.
 */
Typewriter.prototype.visibilityObserver = function () {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            this.paused = !entry.isIntersecting;

            if (!this.paused && !this._currentTimeout) {
                this.type();
            }
        })
    }, {threshold: 0});

    observer.observe(this.element);
};

/**
 * Gets custom words from a data-attribute.
 * Makes server side word-defining possible (eg. ACF)
 * The data-attribute should always be "data-words"
 * 
 * @returns {Array | void}
 */
Typewriter.prototype.getCustomWords = function () {
    const customWords = this.element.dataset.words;

    if (customWords === undefined || customWords.length <= 0) {
        console.warn(`Typewriter: No custom words present for element #${this.element.id}.`)
        return;
    }

    // We always expect the words to be in format "word1,word2,word3..."
    // as a STRING!
    return customWords.split(",");
};

/**
 * Handles the writing part of the animation
 */
Typewriter.prototype.type = function () {
    const word = this.words[this.currentWordIndex] + '.';
    let i = 0;

    const step = () => {
        if (this.paused) {
            this._currentTimeout = setTimeout(step, 100);
            return;
        }

        if (i < word.length) {
            this.element.textContent += word.charAt(i);
            i++;
            this._currentTimeout = setTimeout(step, this.typingSpeed);
        } else {
            this._currentTimeout = setTimeout(() => this.erase(), 3000);
        }
    };

    this.element.textContent = '';
    step();
};

/**
 * Handles the erasing part of the animation
 */
Typewriter.prototype.erase = function () {
    const word = this.words[this.currentWordIndex];
    let i = word.length;

    const step = () => {
        if (this.paused) {
            this._currentTimeout = setTimeout(step, 100);
            return;
        }

        if (i > 0) {
            this.element.textContent = word.substring(0, i - 1);
            i--;
            this._currentTimeout = setTimeout(step, this.erasingSpeed);
        } else {
            this.element.textContent = ""; // \u00A0
            this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
            this._currentTimeout = setTimeout(() => this.type(), this.betweenWordsDelay);
        }
    };

    step();
};