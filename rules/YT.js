// rules/youtube.js

export const youtubeRules = {
  match: (url) => url.hostname.includes("youtube.com"),

  selectors: [
    "ytd-rich-shelf-renderer[is-shorts]",
    "ytd-reel-shelf-renderer",
    "ytd-reel-item-renderer"
  ],

  handlers: [
    function hideShortsLinks(root) {
      root.querySelectorAll("a[href^='/shorts'], a[title='Shorts']")
        .forEach(link => {
          const container = link.closest(
            "ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer"
          );
          if (container) {
            container.style.display = "none";
          }
        });
    }
  ]
};