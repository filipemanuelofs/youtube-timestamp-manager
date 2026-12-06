import { state } from "./state.js";
import {
  shouldShowTimestampManager,
  initTimestampManager,
  cleanupTimestampManager,
} from "./lifecycle.js";

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTimestampManager);
} else {
  initTimestampManager();
}

let lastUrl = location.href;
let navigationTimer;
const onNavigate = () => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    state.videoId = null;
    clearTimeout(navigationTimer);
    navigationTimer = setTimeout(() => {
      navigationTimer = null;
      if (shouldShowTimestampManager()) {
        initTimestampManager();
      } else {
        cleanupTimestampManager();
      }
    }, 100);
  }
};

const origPushState = history.pushState.bind(history);
history.pushState = function (...args) {
  origPushState(...args);
  onNavigate();
};

const origReplaceState = history.replaceState.bind(history);
history.replaceState = function (...args) {
  origReplaceState(...args);
  onNavigate();
};

window.addEventListener("popstate", onNavigate);
window.addEventListener("yt-navigate-finish", onNavigate);
document.addEventListener("yt-navigate-finish", onNavigate);
