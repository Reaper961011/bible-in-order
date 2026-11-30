(function () {
  // Four small drawings for the kinds of History item, on the same 24 grid and 1.75 stroke as js/icons.js.
  // (They live here, not in icons.js, because the landmark icon set is fixed at three.) Colour comes from the text.
  const make = (name, body) => '<svg class="icon icon-' + name + '" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
    'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';

  const historyIcons = {
    // power and politics: a crown
    political: make('political', '<path d="M3.5 19h17"/><path d="M4.5 19 3.5 8l5 4 3.5-6.25L15.5 12l5-4-1 11"/>'),
    // religious practice: a flame on an altar
    'religious-practice': make('religious', '<path d="M12 3c.5 3 4 5 4 9.25a4 4 0 0 1-8 0c0-2 1-3.2 2-4.25.2 1.5.8 2.2 1.5 2.5C11.5 8.5 11.5 5.5 12 3Z"/><path d="M6 21h12"/>'),
    // daily life and society: a house with a door
    social: make('social', '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5.5h4V20"/>'),
    // land and geography: mountains under a sun
    geographic: make('geographic', '<path d="M2.5 19.5 9 8l4 6.5 2.5-3.5 6 8.5Z"/><circle cx="17.5" cy="6" r="1.75"/>'),
    // anything else
    other: make('other', '<circle cx="12" cy="12" r="4.25"/><path d="M12 2.75v5M12 16.25v5"/>')
  };

  /** The icon for a History item's kind. */
  const historyIcon = (kind) => (Object.prototype.hasOwnProperty.call(historyIcons, kind) ? historyIcons[kind] : historyIcons.other);

  const api = { historyIcons, historyIcon };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
