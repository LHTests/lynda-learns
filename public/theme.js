/* Load before first paint; enhance the button once the DOM is available. */
(function () {
  'use strict';

  var key = 'lynda-learns:theme';
  var saved;
  try {
    // Retain preferences from the site's previous implementation.
    saved = localStorage.getItem(key) || localStorage.getItem('theme');
  } catch {
    // Storage can be disabled; fall back to the system preference.
  }

  var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var root = document.documentElement;
  root.dataset.theme = saved === 'dark' || saved === 'light' ? saved : (dark ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    function updateButton() {
      toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    }

    updateButton();
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateButton();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // Theme still works for the current page.
      }
    });
  });
})();
