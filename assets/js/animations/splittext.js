/**
 * Javascript for splitting a certain text into
 * multiple elements based on characters.
 * 
 * @param {HTMLElement} domNode Element which text we wish to split
 * @param {Number} lines Amount of lines to split the text onto
 * @param {Object} words Word split properties
 */

export const SplitText = function (domNode, lines = 1, {hasWords = false, separator = ''} = {}) {
    this.element = domNode;
    this.lines = lines;
    this.wordOptions = {
        hasWords: hasWords,
        separator: separator
    };
    this.originalText = this.element ? this.element.textContent : '';
};

/* Initialize Splittext elements */
window.addEventListener('load', function(event) {
    const splitTextElements = document.querySelectorAll('.splittext');
    const splitTexts = [];

    for (let i = 0; i < splitTextElements.length; i++) {
        splitTexts[i] = new SplitText(splitTextElements[i]);
        splitTexts[i].init();
    }
}, false);

/**
 * Initiate the splittext.
 * @returns {void}
 */
SplitText.prototype.init = function () {
    if (! this.element) {
        console.warn(`SplitText: Element #${this.element} was not found on the DOM. Aborting`);
        return;
    }

    const finalizedText = this.split(this.element.textContent);
    this.createElements(finalizedText);
};

/**
 * Creates a multidimensional array of the text.
 * The text is split into words & lines
 * @returns {Array} The text handled onto a multi-level array
 */
SplitText.prototype.split = function (text) {
    let handledText = [];
    let words;

    // If word splitting is enabled, split the text into words
    if (this.wordOptions.hasWords) {
        words = text.split(this.wordOptions.separator);
    } else {
        words = [text]; // Otherwise treat the entire text as one word
    }
  
    // Initialize line-level arrays
    for (let i = 0; i < this.lines; i++) {
        handledText.push([]);
    }
    // Calculate the number of characters per line
    const charactersPerLine = Math.ceil(text.length / this.lines);

    // If word splitting is disabled and the number of lines is greater than 1, distribute the single word characters evenly across the lines
    if (! this.wordOptions.hasWords && this.lines > 1) {
        let currentCharIndex = 0;
        for (let i = 0; i < this.lines; i++) {
            const chunk = text.slice(currentCharIndex, currentCharIndex + charactersPerLine).split('');
            handledText[i].push(chunk); // Push the characters as a single word to the line-level array
            currentCharIndex += charactersPerLine;
        }
    } else {
        // Calculate the number of words per line
        const wordsPerLine = Math.ceil(words.length / this.lines);

        // Distribute words evenly across the lines
        for (let i = 0; i < words.length; i += wordsPerLine) {
            const chunk = words.slice(i, i + wordsPerLine).map(word => word.split(''));
            handledText[Math.floor(i / wordsPerLine)].push(chunk);
        }
    }

    return handledText;
};

/**
 * Creates the elements for each character of
 * the text and appends them into the element.
 * @param {Array} handledText
 * @returns {void}
 */
SplitText.prototype.createElements = function (handledText = []) {
    if (handledText.length <= 0) {
        console.warn(`SplitText: Nothing to create!`);
        return;
    }

    // Clear the elements original HTML
    this.element.innerHTML = "";

    // Also add an aria-label so that screen readers don't get confused :)
    this.element.setAttribute("aria-label", this.originalText)

    // Create a document fragment to hold the new elements
    const fragment = document.createDocumentFragment();

    // Create element for a line
    handledText.forEach(lines => {
        const lineElement = document.createElement("div");
        lineElement.classList.add("split-text__line");
        lineElement.style.textAlign = "start";
        lineElement.style.display = "block";
        lineElement.style.width = "100%";

        // Iterate over each word
        lines.forEach((lineWords, lineIndex) => {
            lineWords.forEach((word, wordIndex) => {
                const wordElement = document.createElement("span");
                wordElement.classList.add("split-text__word");
                wordElement.style.display = "inline-block";
                lineElement.appendChild(wordElement);

                // Create the character elements over a loop
                for (let i = 0; i < word.length; i++) {
                    const characterElement = document.createElement("div");
                    characterElement.classList.add("split-text__character", "character");
                    characterElement.style.display = "inline-block";
                    characterElement.textContent = word[i];
                    wordElement.appendChild(characterElement);

                    if (i === word.length - 1 && !(lineIndex === lines.length - 1 && wordIndex === lineWords.length - 1)) {
                        const spaceElement = document.createElement("div");
                        spaceElement.classList.add("split-text__separator");
                        spaceElement.style.display = "inline-block";

                        if (this.wordOptions.separator === " ") {
                            spaceElement.innerHTML = "&#160;";
                        } else {
                            spaceElement.innerText = this.wordOptions.separator;
                        }

                        wordElement.appendChild(spaceElement);
                    }
                }
            });

        });
        fragment.appendChild(lineElement);
    });

    // Append the fragment to the element and voilà!
    this.element.appendChild(fragment);
}