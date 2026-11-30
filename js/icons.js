(function () {
  // The icon set: three small drawings on one 24 x 24 grid, one 1.75 stroke, round caps and joins.
  // They take their colour from the text (currentColor) and are decorative (hidden from screen readers).
  const open = (name) => '<svg class="icon icon-' + name + '" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
    'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  const make = (name, body) => open(name) + body + '</svg>';

  const icons = {
    // a landmark: a diamond seal with a smaller diamond inside
    seal: make('seal', '<path d="M12 2.75 21.25 12 12 21.25 2.75 12Z"/><path d="M12 8.25 15.75 12 12 15.75 8.25 12Z"/>'),
    // a stop on the road: a ring on a short stretch of line
    marker: make('marker', '<circle cx="12" cy="12" r="4.25"/><path d="M12 2.75v5M12 16.25v5"/>'),
    // an opening quotation mark: two solid dots, each with a tail curving up and to the right
    quote: make('quote', '<circle cx="7" cy="15.5" r="2.5" fill="currentColor"/><path d="M4.5 15.5C4.5 11.5 6.25 8.75 9.75 7.25"/>' +
      '<circle cx="17" cy="15.5" r="2.5" fill="currentColor"/><path d="M14.5 15.5C14.5 11.5 16.25 8.75 19.75 7.25"/>')
  };

  const api = { icons };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
