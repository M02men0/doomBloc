// content.js

import { createEngine } from "./core/engine.js";
import { observeDOM } from "./core/observer.js";

import { youtubeRules } from "./rules/youtube.js";

const engine = createEngine([
  youtubeRules
]);

// Initial run
engine.processNode(document.body);

// Observe SPA updates
observeDOM(engine.processNode);