// core/observer.js

export function observeDOM(processNode) {
  function debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  const observer = new MutationObserver(
    debounce((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach(processNode);
      }
    }, 100)
  );

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}