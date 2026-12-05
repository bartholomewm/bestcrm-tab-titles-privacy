(() => {
  "use strict";

  const TITLE_SELECTOR = '.activity-form .activity-title-wrapper span.title-input[role="textbox"]';
  const originalTitle = document.title;
  let titleSetByExtension = false;
  let updateTimer = null;

  function isVisible(element) {
    if (element.closest('[aria-hidden="true"], [inert]')) return false;
    return element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  }

  function updateTitle() {
    updateTimer = null;

    // Najnowszy modal zwykle znajduje się na końcu DOM. Pomijamy ukryte pola.
    const active = [...document.querySelectorAll(TITLE_SELECTOR)]
      .reverse()
      .find(isVisible);
    const actionTitle = active?.textContent?.trim();

    if (actionTitle) {
      const desired = `${actionTitle} – BestCRM`;
      titleSetByExtension = true;
      if (document.title !== desired) document.title = desired;
    } else if (titleSetByExtension) {
      titleSetByExtension = false;
      if (document.title.endsWith(" – BestCRM")) document.title = originalTitle;
    }
  }

  function scheduleUpdate() {
    if (updateTimer !== null) return;
    // Jedna aktualizacja po serii zmian; timer działa także w kartach w tle.
    updateTimer = setTimeout(updateTitle, 50);
  }

  function containsTitle(node) {
    return node instanceof Element &&
      (node.matches(TITLE_SELECTOR) || Boolean(node.querySelector(TITLE_SELECTOR)));
  }

  function relevant(mutation) {
    if (mutation.target === document.querySelector("title")) return true;
    if (mutation.target instanceof Node &&
        mutation.target.parentElement?.closest(TITLE_SELECTOR)) return true;
    if (mutation.target instanceof Element && mutation.target.closest(TITLE_SELECTOR)) return true;
    if (mutation.type === "attributes") {
      return containsTitle(mutation.target);
    }
    return [...mutation.addedNodes, ...mutation.removedNodes].some(containsTitle);
  }

  const observer = new MutationObserver((mutations) => {
    if (mutations.some(relevant)) scheduleUpdate();
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["class", "style", "hidden", "aria-hidden", "inert"]
  });

  document.addEventListener("input", (event) => {
    if (event.target instanceof Element && event.target.closest(TITLE_SELECTOR)) scheduleUpdate();
  }, true);
  window.addEventListener("popstate", scheduleUpdate);
  window.addEventListener("hashchange", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  scheduleUpdate();
})();
