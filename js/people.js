(function () {
  // People: one pure renderer for a person, used by the side panel (host 'panel') and the People view (host 'page').
  // A person record: { id, name, nameMeaning?, era, lifespan?, role, sketch?, contributions?, relations?, refs, seeAlso?, tier }.
  const util = typeof module !== 'undefined' ? require('./util.js') : window.BT;
  const { escapeHtml: esc, esvAnchor, summaryParagraphs } = util;
  const { renderPaneArt, renderLifeStrip, momentForRefs } = typeof module !== 'undefined' ? require('./pane.js') : window.BT;

  const RELATION_LABELS = [['parents', 'Parent'], ['spouses', 'Spouse'], ['children', 'Child']];

  /** The moments whose key figures include this person, in the order given. */
  function appearsIn(personId, moments) {
    return (moments || []).filter((m) => Array.isArray(m.keyFigureIds) && m.keyFigureIds.includes(personId));
  }

  const NAME_WORD = 100; // a query word that is a whole word of the name ("Eve" in "Eve (the woman)")
  const NAME_PART = 50;
  const ROLE_HIT = 10;
  const SKETCH_HIT = 1;

  /** How well a person matches every query word (plain substring, never a pattern); -1 when any word is missing. */
  function relevance(p, words) {
    const name = p.name.toLowerCase();
    const nameWords = name.split(/[^\p{L}\p{N}]+/u);
    const role = (p.role || '').toLowerCase();
    const sketch = (p.sketch || '').toLowerCase();
    let score = 0;
    for (const w of words) {
      if (nameWords.includes(w)) score += NAME_WORD;
      else if (name.includes(w)) score += NAME_PART;
      else if (role.includes(w)) score += ROLE_HIT;
      else if (sketch.includes(w)) score += SKETCH_HIT;
      else return -1;
    }
    return score;
  }

  /** People matching every word of the query in the chosen era: name matches first, then role, then sketch; ties by name. */
  function filterPeople(people, opts) {
    const { query = '', eraId = '' } = opts || {};
    const words = String(query).toLowerCase().split(/\s+/).filter(Boolean);
    return (people || [])
      .filter((p) => !eraId || p.era === eraId)
      .map((p) => ({ p, score: relevance(p, words) }))
      .filter(({ score }) => score >= 0)
      .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name))
      .map(({ p }) => p);
  }

  /** The "Key figures" strip on a card: a button per resolved id, or '' when none resolve. */
  function renderKeyFigures(ids, peopleById) {
    const found = (ids || []).map((id) => peopleById.get(id)).filter(Boolean);
    if (!found.length) return '';
    const items = found.map((p) =>
      '<li><button type="button" class="figure" data-person="' + esc(p.id) + '"><span class="figure-name">' + esc(p.name) +
      '</span><small class="figure-role">' + esc(p.role) + '</small></button></li>');
    return '<section class="key-figures" aria-labelledby="key-figures-heading"><h3 id="key-figures-heading">Key figures</h3><ul>' +
      items.join('') + '</ul></section>';
  }

  function personHref(id, host) {
    return (host === 'page' ? '#person=' : '#entry=') + esc(id);
  }

  function section(title, items, cls) {
    return items.length ? '<h3>' + title + '</h3><ul class="' + cls + '">' + items.join('') + '</ul>' : '';
  }

  function familyItems(person, ctx) {
    const rel = person.relations || {};
    const items = [];
    for (const [key, label] of RELATION_LABELS) {
      for (const id of rel[key] || []) {
        const other = ctx.peopleById.get(id);
        if (other) items.push('<li><span class="rel">' + label + '</span> <a class="term" href="' + personHref(id, ctx.host) + '">' + esc(other.name) + '</a></li>');
      }
    }
    return items;
  }

  function seeAlsoItems(person, ctx) {
    return (person.seeAlso || []).map((id) => {
      const target = ctx.peopleById.get(id) || ctx.entriesById.get(id);
      if (!target) return null;
      const href = ctx.peopleById.has(id) ? personHref(id, ctx.host) : '#entry=' + esc(id);
      return '<li><a class="term" href="' + href + '">' + esc(target.name) + '</a></li>';
    }).filter(Boolean);
  }

  function factLine(label, value) {
    return value ? '<p class="fact"><span class="label">' + label + '</span> ' + esc(value) + '</p>' : '';
  }

  /**
   * The picture for this person (ctx.artFor gives it), captioned with a link. It is the moment most of their cited verses
   * fall in (that is usually their own story); failing that, the first moment they appear in. '' when there is no picture.
   */
  function sceneFor(person, ctx) {
    const moment = momentForRefs(person.refs, ctx.allMoments) || (ctx.appearsIn || [])[0];
    const art = moment && ctx.artFor ? ctx.artFor(moment.id) : '';
    return moment ? renderPaneArt(art, { caption: 'Scene from “' + moment.title + '”', href: '#moment=' + moment.id }) : '';
  }

  /** "Across Genesis": a dot for every moment, filled where this person is a key figure. '' when the moments were not given. */
  function lifeStripSection(person, ctx) {
    const strip = renderLifeStrip(person.id, ctx.allMoments);
    return strip ? '<h3>Across Genesis</h3>' + strip : '';
  }

  /** One person's sketch. Parts a record does not have, and ids that do not resolve, are simply left out. */
  function renderPerson(person, ctx, headingId = 'entry-title') {
    const appears = (ctx.appearsIn || []).map((m) =>
      '<li><a class="appears" href="#moment=' + esc(m.id) + '">' + esc(m.title) + '</a> <span class="ref">' + esc(m.ref) + '</span></li>');
    const refs = (person.refs || []).map((r) => '<li>' + esvAnchor(r) + '</li>');
    const contributions = (person.contributions || []).map((c) => '<li>' + esc(c) + '</li>');
    // History attached to this person, in historyIds order; ids that do not resolve are left out.
    const historyItems = (person.historyIds || []).map((id) => (ctx.historyById ? ctx.historyById.get(id) : null)).filter(Boolean);
    const background = historyItems.length && ctx.renderHistoryItems ? '<h3>Background</h3>' + ctx.renderHistoryItems(historyItems) : '';
    const open = ctx.host === 'panel'
      ? '<p class="open-in-people-wrap"><a class="open-in-people" href="#person=' + esc(person.id) + '">Open in People</a></p>' : '';
    return '<article class="person" data-person="' + esc(person.id) + '"><p class="eyebrow">person</p>' +
      '<h2 id="' + esc(headingId) + '" tabindex="-1">' + esc(person.name) + '</h2>' +
      '<p class="role">' + esc(person.role) + '</p>' +
      sceneFor(person, ctx) +
      factLine('Name', person.nameMeaning) + factLine('Lived', person.lifespan) +
      (person.sketch ? summaryParagraphs(person.sketch).map((t) => '<p class="sketch">' + esc(t) + '</p>').join('') : '') +
      lifeStripSection(person, ctx) +
      section('Contributions', contributions, 'contributions') +
      section('Family', familyItems(person, ctx), 'family') + background +
      section('In the Bible', refs, 'xrefs') +
      section('See also', seeAlsoItems(person, ctx), 'also') +
      section('Appears in', appears, 'appears-in') + open + '</article>';
  }

  /** The list rows only (no controls), so typing in the search box can refresh them without losing focus. */
  function renderPeopleRows(people, opts) {
    const rows = filterPeople(people, opts).map((p) =>
      '<li><button type="button" class="person-row" data-person="' + esc(p.id) + '"><strong>' + esc(p.name) + '</strong>' +
      '<span class="role">' + esc(p.role) + '</span>' +
      // "full" is the normal case, so screen readers skip it; "stub" is worth hearing.
      (p.tier === 'stub' ? '<span class="tier">stub</span>' : '<span class="tier" aria-hidden="true">full</span>') + '</button></li>');
    return rows.length ? rows.join('') : '<li class="empty" role="presentation">No one matches. Try a shorter word or another era.</li>';
  }

  /** What the live region announces after the list filters: "5 people", "1 person" or "No people match". */
  function peopleCountLabel(n) {
    if (n === 0) return 'No people match';
    return n === 1 ? '1 person' : n + ' people';
  }

  /** The People view: search box, era filter, a polite live region for the count, and the list. */

  function renderPeopleList(people, eras, opts) {
    const { query = '', eraId = '' } = opts || {};
    const options = ['<option value=""' + (eraId ? '' : ' selected') + '>All eras</option>']
      .concat((eras || []).filter((e) => (people || []).some((p) => p.era === e.id)).map((e) => '<option value="' + esc(e.id) + '"' + (e.id === eraId ? ' selected' : '') + '>' + esc(e.title) + '</option>'));
    return '<div class="people-controls"><label for="people-search">Search people</label>' +
      '<input id="people-search" type="search" value="' + esc(query) + '" placeholder="Name, role or story" autocomplete="off">' +
      '<label for="people-era">Era</label><select id="people-era">' + options.join('') + '</select></div>' +
      '<p id="people-status" class="sr-only" role="status" aria-live="polite"></p>' +
      '<ul class="people-list">' + renderPeopleRows(people, opts) + '</ul>';
  }

  const api = { appearsIn, filterPeople, peopleCountLabel, renderKeyFigures, renderPerson, renderPeopleRows, renderPeopleList };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
