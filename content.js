/**
 * doomBloc – content script
 *
 * Dynamically hides YouTube Shorts / Reels elements that are injected
 * after the initial page load via YouTube's SPA navigation.
 */

"use strict";

/**
 * CSS selectors for all Shorts / Reels elements we want to remove.
 * The stylesheet (styles.css) already hides most of them at parse time;
 * this script handles cases where elements are added dynamically.
 */
const REELS_SELECTORS = [
  // Sidebar navigation entry
  "ytd-guide-entry-renderer:has(a[title='Shorts'])",
  "ytd-mini-guide-entry-renderer:has(a[title='Shorts'])",
  // Shorts shelves in feeds / search results
  "ytd-rich-shelf-renderer[is-shorts]",
  "ytd-reel-shelf-renderer",
  // Individual Shorts video cards
  "ytd-reel-item-renderer",
  // Shorts tab on channel pages
  "yt-tab-shape[tab-title='Shorts']",
  // Shorts chip in home-feed filter bar
  "yt-chip-cloud-chip-renderer:has(yt-formatted-string[title='Shorts'])",
];

/**
 * Hides every element that matches any selector in REELS_SELECTORS.
 */
function hideReelsElements() {
  REELS_SELECTORS.forEach((selector) => {
    try {
      document.querySelectorAll(selector).forEach((el) => {
        el.style.setProperty("display", "none", "important");
      });
    } catch (err) {
      // Only silence errors caused by unsupported CSS selectors (e.g. :has()
      // in very old Chromium builds). Re-throw anything else so real bugs are
      // not masked.
      if (!(err instanceof DOMException) && !(err instanceof SyntaxError)) {
        throw err;
      }
    }
  });
}

/**
 * Debounce helper – delays execution of `fn` until `delay` ms have passed
 * since the last call.  This prevents hideReelsElements() from firing on
 * every single DOM mutation on YouTube's highly dynamic pages.
 *
 * @param {Function} fn
 * @param {number} delay – milliseconds
 * @returns {Function}
 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Observe the entire document for new nodes and re-run hiding logic
 * whenever YouTube's SPA renderer injects new content.
 */
const observer = new MutationObserver(debounce(hideReelsElements, 150));

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});

// Run once immediately for content already present in the DOM.
hideReelsElements();
