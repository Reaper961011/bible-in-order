(function () {
  // Evidence for the moments of Judges. Same rule as data/evidence-joshua.js: an entry only where two or more checked research claims bear on a moment
  // (research/data/claims-resolved.json); a single claim sits in that moment’s Context. Nothing here dates the exodus or the conquest.
  const evidenceJ = [
    {
      momentId: 'land-not-taken',
      items: [
        {
          id: 'merneptah-and-israel-in-canaan',
          title: 'A people called Israel, on an Egyptian stone',
          argument: 'Judges 1:1 opens with the children of Israel already in Canaan after the death of Joshua. An Egyptian victory stone names a people called Israel there.',
          evidence: 'The Merneptah Stele, in the Cairo Museum and dated to about 1207 BC, names Ashkelon and Gezer with a sign for places and “Israel” with a sign for a people: “Israel is wasted, bare of seed”. The Center for Online Judaic Studies and a Biblical Archaeology Society caption both describe the stone in this way.',
          caveat: 'The stone shows that a people called Israel was known in Canaan when it was cut. It says nothing about how or when they came, so no date for the exodus or the conquest is drawn from it. Both sources describe the same stone, and no edition of the text was opened.',
          matters: 'It is an early mention of Israel outside the Bible, and it stands beside the book that shows Israel living among the peoples of Canaan.',
          confidence: 'high',
          connectsTo: ['peniel']
        },
        {
          id: 'beth-shean-egyptian-garrison-item',
          title: 'Beth Shean, a town Israel did not take',
          argument: 'Judges 1:27 says Manasseh did not drive out the people of Beth Shean. The site was for a long time an Egyptian garrison town.',
          evidence: 'The Encyclopaedia Judaica says Beth-Shean became an Egyptian garrison about 1450 BC and stayed one for some 300 years, until Egypt withdrew in the second half of the twelfth century BC, and it cites a stele of Seti I that names the town. An account of the Hebrew University excavations is a second source for the garrison.',
          caveat: 'Neither source ties its levels to particular events in Judges. The level numbers, the letter from Amarna and the small stele of a local god rest on the encyclopedia alone, and the excavation reports were not read. That the town was held from outside fits the verse but does not prove it.',
          matters: 'It shows why a town like this could stay out of Israel’s hands, and it is the place whose wall appears again at the death of Saul (1 Samuel 31:10).',
          confidence: 'medium',
          connectsTo: ['land-divided']
        }
      ]
    }
  ];
  // Loaded after data/evidence.js in the browser, where it appends to BT.evidence; in Node, data/evidence.js reads this file itself.
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceJ };
  else window.BT.evidence = window.BT.evidence.concat(evidenceJ);
})();
