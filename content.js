(() => {
  "use strict";

  function redirectShort() {
    const url = new URL(location.href);
    const match = /^\/shorts\/([\w-]{11})\/?$/.exec(url.pathname);
    if (!match) return;

    // Keep timestamps, playlist context and fragments. The path wins over any v parameter.
    url.pathname = "/watch";
    url.searchParams.set("v", match[1]);
    location.replace(url.href);
  }

  // YouTube can change routes without loading a new document.
  window.navigation?.addEventListener("currententrychange", redirectShort);
  document.addEventListener("yt-navigate-finish", redirectShort);
  window.addEventListener("pageshow", redirectShort);
  redirectShort();
})();
