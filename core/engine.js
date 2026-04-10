// core/engine.js

export function createEngine(rules) {
  const activeRules = rules.filter(rule => rule.match(window.location));

  function hideElement(el) {
    el.style.setProperty("display", "none", "important");
  }

  function processNode(node) {
    if (!(node instanceof Element)) return;

    activeRules.forEach(rule => {
      // Apply simple selectors
      rule.selectors?.forEach(selector => {
        if (node.matches?.(selector)) {
          hideElement(node);
        }
        node.querySelectorAll?.(selector).forEach(hideElement);
      });

      // Run custom handlers
      rule.handlers?.forEach(handler => {
        handler(node);
      });
    });
  }

  return { processNode };
}