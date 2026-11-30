(function () {
  // Hover blurbs for the moments of data/moments-genesis-more.js; data/popouts.js joins each to its scene by moment id.
  const blurbs = [
    { momentId: 'sons-of-noah', blurb: "Noah plants a vineyard and is found uncovered in his tent; he blesses the God of Shem and says that Canaan is cursed. From his three sons come the families that spread over the earth." },
    { momentId: 'shem-to-abram', blurb: "Genesis follows one family from Shem, son by son, down to Terah and Abram. Terah sets out from Ur for Canaan with Abram, Sarai and Lot, but they settle in Haran." },
    { momentId: 'abram-in-egypt', blurb: "Famine drives Abram to Egypt, where he says that Sarai is his sister. Pharaoh takes her into his house, the LORD strikes it with plagues, and Pharaoh sends them away." },
    { momentId: 'abraham-dies', blurb: "Abraham dies at 175, old and full of years. Isaac and Ishmael bury him beside Sarah in the cave of Machpelah, and Ishmael’s twelve sons are named." },
    { momentId: 'bethel-again', blurb: "Jacob’s household puts away its foreign gods, and God meets him again at Bethel. On the road to Ephrath Rachel dies giving birth to Benjamin, and later Isaac dies at 180." }
  ];
  const api = { blurbs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.blurbs = (window.BT.blurbs || []).concat(blurbs);
})();
