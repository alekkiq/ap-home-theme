/**
 * Javascript for a cool typewriter-like effect on text.
 * 
 * @param {Array} words backup array of words to rotate in the animation
 * @param {String} elementId the element's id which we want the animation to appear in
 * @param {Number} typingSpeed how fast the word is typed
 * @param {Number} erasingSpeed how fast the word is erased
 * @param {Number} initialDelay time between the DOM load & the start of the animation
 * @param {Number} betweenWordsDelay time between the erase of the last word and start of the next word
 */

export const Typewriter = function (words = [], elementId, typingSpeed = 65, erasingSpeed = 40, initialDelay = 500, betweenWordsDelay = 500) {
    this.elementId = elementId;
    this.element = document.getElementById(elementId);
    this.words = this.getCustomWords() || words;
    this.typingSpeed = typingSpeed;
    this.erasingSpeed = erasingSpeed;
    this.initialDelay = initialDelay;
    this.betweenWordsDelay = betweenWordsDelay;
    this.currentWordIndex = Math.floor(Math.random() * this.words.length);
};

/**
 * Handles the initiation of the animation
 * @returns {void}
 */
Typewriter.prototype.init = function () {
    if (! this.element) {
        console.warn(`Typewriter: Element #${this.elementId} was not found on the DOM! Aborting`);
        return;
    }
    // this.getCustomWords(); // Check for custom words
    this.type(); // Start the animation!
};

/**
 * Gets custom words from a data-attribute.
 * Makes server side word-defining possible (eg. ACF)
 * The data-attribute should always be "data-buzzwords"
 * 
 * @returns {Array | void}
 */
Typewriter.prototype.getCustomWords = function () {
    const customWords = this.element.dataset.buzzwords;

    if (customWords === undefined || customWords.length <= 0) {
        console.warn(`Typewriter: No custom words present for element #${this.element.id}. Using backup words.`)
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
    const word = this.words[this.currentWordIndex];
    const length = word.length;
    let i = 0;

    const typingInterval = setInterval(() => {
        if (i < length) {
            this.element.textContent += word.charAt(i);
            i++;
        } else {
            clearInterval(typingInterval);
            setTimeout(this.erase.bind(this), 3000);
        }
    }, this.typingSpeed);
};

/**
 * Handles the erasing part of the animation
 */
Typewriter.prototype.erase = function () {
    const word = this.words[this.currentWordIndex];
    let i = word.length - 1;

    const erasingInterval = setInterval(() => {
        if (i >= 0) {
            this.element.textContent = word.substring(0, i);
            i--;
        } else {
            clearInterval(erasingInterval);
            this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
            setTimeout(this.type.bind(this), this.betweenWordsDelay);
        }
    }, this.erasingSpeed);
};