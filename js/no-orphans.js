// no-orphans.js: no paragraph ends with a single word on its last line (DESIGN.md, Typography).
// CSS text-wrap: pretty (identity.css) does it where the browser supports it; this script makes it
// hold everywhere by joining the last two words of each paragraph with a no-break space.
(function () {
    const SELECTOR = "p, li, dd, figcaption, blockquote, .p";
    const NBSP = " ";

    function joinLastWords(el) {
        // Only text blocks: a list item that holds paragraphs is handled through them
        if (el.querySelector("p, li, div, ul, ol, dd, figcaption, blockquote")) return;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        let seenWord = false;
        for (let i = nodes.length - 1; i >= 0; i--) {
            const text = nodes[i].nodeValue;
            for (let j = text.length - 1; j >= 0; j--) {
                const ch = text[j];
                if (ch === " " || ch === "\n" || ch === "\t") {
                    if (seenWord) {
                        nodes[i].nodeValue = text.slice(0, j) + NBSP + text.slice(j + 1);
                        return;
                    }
                } else if (ch !== NBSP) {
                    seenWord = true;
                } else if (seenWord) {
                    return; // already joined in the HTML
                }
            }
        }
    }

    function run() {
        document.querySelectorAll(SELECTOR).forEach(joinLastWords);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
})();
