/**
 * Javascript for a cool typewriter-like effect on text.
 *
 * @param {HTMLElement} domNode the element which we want to create the typewriter to
 */

/* Initialize Typewriters */
window.addEventListener('load', function(event) {
   const typeWriters = document.querySelectorAll('.typewriter');
   const typeWriterArr = [];

   for (let i = 0; i < typeWriters.length; i++) {
       typeWriterArr[i] = new TypeWriter(typeWriters[i]);
       typeWriterArr[i].init();
   }
}, false);

class TypeWriter {
    constructor(domNode, typingSpeed = 65, erasingSpeed = 40, initialDelay = 500, betweenWordsDelay = 500) {
        this.element = domNode;
        this.words = this.getCustomWords();
        this.typingSpeed = typingSpeed;
        this.erasingSpeed = erasingSpeed;
        this.initialDelay = initialDelay;
        this.betweenWordsDelay = betweenWordsDelay;
        this.eraseCharacter = this.element.dataset.erasechar || "|";
        this.currentWordIndex = Math.floor(Math.random() * this.words.length);

        this.paused = false;
        this._currentTimeout = null;
    }

    init() {
        if (! this.element) {
            console.warn(`Typewriter: Element #${this.element} was not found on the DOM! Aborting`);
            return;
        }

        this.visibilityObserver();
        this.type();
    }

    getCustomWords() {
        const customWords = this.element.dataset.words;

        if (customWords === undefined || customWords.length <= 0) {
            console.warn(`Typewriter: No custom words present for element #${this.element.id}.`)
            return [];
        }

        return customWords.split(",");
    }

    type() {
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
    }

    erase() {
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
    }

    visibilityObserver() {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                this.paused = !entry.isIntersecting;

                if (!this.paused && !this._currentTimeout) {
                    this.type();
                }
            })
        }, {threshold: 0});

        observer.observe(this.element);
    }
}