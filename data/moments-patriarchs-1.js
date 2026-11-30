(function () {
  // Moments of Genesis 12–28: Abraham, Isaac, and Jacob’s dream at Bethel (era: patriarchs). Loaded after data/moments.js; see index.html.
  // Same rules as moments-early-world.js.
  const moments = [
    {
      id: 'call-of-abram',
      landmark: true,
      era: 'patriarchs',
      book: 'Genesis',
      order: 17,
      title: 'The Call of Abram',
      ref: 'Genesis 12:1-9',
      quote: 'Leave your country, and your relatives, and your father’s house',
      bibleDate: 'Abram was seventy-five years old when he departed from Haran',
      approxDate: null,
      mood: { skyTop: '#2a1e12', skyBottom: '#9a6a3a', hill: '#140d08', stars: 0.1, sun: true },
      bridge: 'Terah set out from Ur for Canaan with Abram, Sarai and Lot, but the family stopped and settled in Haran, where Terah died (Genesis 11:31-32). Abram and Sarai have no child (Genesis 11:30). Now God speaks to Abram.',
      summary: 'The LORD tells Abram to leave his country and family for a land the LORD will show him. The LORD promises to make Abram a great nation and to bless all the families of the earth through him (12:1-3).\n\nAbram leaves Haran at age seventy-five. He takes his wife Sarai, his nephew Lot, their possessions and the people who have joined their household. They enter Canaan and travel as far as Shechem. The Canaanites are living in the land when the LORD appears to Abram and says, “I will give this land to your offspring.” Abram builds an altar there to the LORD who appeared to him. He moves to the hills east of Bethel, where he builds another altar and calls on the LORD’s name. Then he continues south (12:4-9).',
      understand: {
        keywords: [
          { term: 'all the families of the earth will be blessed through you', meaning: 'Repeated to Abraham (18:18, 22:18) and then to Isaac and Jacob (26:4, 28:14). Paul reads it as the good news preached beforehand to Abraham (Galatians 3:8).' },
          { term: 'Canaanites were in the land', meaning: 'The promise of the land is made while others live in it (12:6). Genesis 15:16 says that the iniquity of the Amorite is not yet full.' },
          { term: 'an altar', meaning: 'Abram builds one at Shechem and another near Bethel, and calls on the LORD’s name (12:7-8).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Acts 7:2-4', why: 'Stephen says that the God of glory appeared to Abraham in Mesopotamia before he lived in Haran.' },
        { ref: 'Hebrews 11:8-10', why: 'By faith Abraham obeyed and went out, not knowing where he went, looking for the city whose builder is God.' },
        { ref: 'Galatians 3:8', why: 'Paul says the Scripture preached the good news beforehand to Abraham: “In you all the nations will be blessed.”' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'sarah', 'lot', 'god'],
      historyIds: ['ur-haran-and-the-road', 'altars-and-offerings']
    },
    {
      id: 'abram-covenant',
      landmark: true,
      era: 'patriarchs',
      book: 'Genesis',
      order: 19,
      title: 'The Covenant of the Pieces',
      ref: 'Genesis 15:1-21',
      quote: 'count the stars, if you are able to count them',
      bibleDate: 'After these things',
      approxDate: null,
      mood: { skyTop: '#05060f', skyBottom: '#1a2040', hill: '#04050a', stars: 1, sun: false },
      bridge: 'Abram has rescued Lot and has been blessed by Melchizedek, and he refuses any reward from the king of Sodom (Genesis 14:21-24). Genesis 15 opens with “After these things”: the LORD tells Abram not to be afraid, and Abram answers that he still has no child, and that a servant born in his house is his heir (Genesis 15:1-3).',
      summary: 'The LORD tells Abram in a vision that he will protect and reward him. Abram asks what the LORD can give him when he has no child to inherit what he owns. The LORD answers that Abram will have a child of his own and tells him to look at the stars. His descendants will be as numerous. Abram believes the LORD, who counts that faith as righteousness (15:1-6).\n\nThe LORD says he brought Abram out of Ur to give him the land, and Abram asks how he can know he will inherit it. The LORD tells him to bring a cow, a goat, a ram and two birds. Abram cuts the larger animals in half and sets the pieces opposite each other, leaving the birds whole. At sunset Abram falls into a deep sleep. In the darkness the LORD tells him that his descendants will be foreigners and suffer in another land for four hundred years. The LORD will judge that nation, and Abram’s descendants will leave with great wealth and later return to this land. After dark a smoking furnace and a flaming torch pass between the pieces. The LORD makes a covenant with Abram and gives his descendants the land from the river of Egypt to the Euphrates (15:7-21).',
      understand: {
        keywords: [
          { term: 'credited it to him for righteousness', meaning: 'Paul takes this verse as the pattern of being counted righteous by faith (Romans 4:3).' },
          { term: 'a smoking furnace and a flaming torch', meaning: 'Only these pass between the divided animals (15:17). Abram fell into a deep sleep at sunset, and the account gives no indication that he passes between the pieces. Jeremiah 34:18-19 describes a covenant in which those who swore passed between the parts of a calf.' },
          { term: 'four hundred years', meaning: 'Exodus 12:40 gives 430 years for Israel’s time in Egypt. How the two numbers fit is discussed by readers; Genesis 15:16 adds that they will come back in the fourth generation.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Romans 4:3', why: 'Paul quotes this verse: “Abraham believed God, and it was accounted to him for righteousness.”' },
        { ref: 'Jeremiah 34:18-19', why: 'A later covenant is described as one made by passing between the parts of a cut calf.' },
        { ref: 'Exodus 12:40', why: 'Exodus says that Israel lived in Egypt four hundred thirty years.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'god'],
      historyIds: ['covenants-cut']
    },
    {
      id: 'sodom-destroyed',
      era: 'patriarchs',
      book: 'Genesis',
      order: 22,
      title: 'Abraham Pleads for Sodom',
      ref: 'Genesis 18:16-19:29',
      quote: 'Shouldn’t the Judge of all the earth do right?',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#2a0e08', skyBottom: '#a0431e', hill: '#120706', stars: 0.2, sun: true },
      bridge: 'One visitor has told Abraham that Sarah will have a son by this time next year. Sarah overhears from the tent (Genesis 18:10). Now the men get up to leave and look toward Sodom, the city where Abraham’s nephew Lot lives (Genesis 13:12; 18:16).',
      summary: 'As the visitors set out toward Sodom, the LORD tells Abraham that there has been a great outcry against Sodom and Gomorrah and that he will see whether their deeds are as bad as the reports. Abraham asks whether the LORD will kill the righteous along with the wicked. Would he spare the city for fifty righteous people? The LORD agrees. Abraham keeps asking about smaller numbers, and the LORD agrees to spare the city if even ten are found (18:16-33).\n\nTwo angels reach Sodom that evening and accept Lot’s invitation to stay in his house. The men of the city surround the house and demand that Lot hand over his guests so they can have sex with them. Lot begs them to stop and offers his daughters instead. The men threaten Lot and nearly break down the door. The angels pull Lot inside and strike the men with blindness. The angels tell Lot to get his family out because the LORD has sent them to destroy the city. The men pledged to marry Lot’s daughters think he is joking when he warns them (19:1-14).\n\nAt dawn Lot still hesitates, so the angels take him, his wife and his daughters by the hand and lead them outside. They tell Lot to flee and warn him not to look back. Lot asks to flee to a small town nearby instead of to the mountains. The angel agrees to spare the little town. That is why it is called Zoar. After Lot reaches it, the LORD rains sulfur and fire on Sodom and Gomorrah. Lot’s wife looks back despite the warning and becomes a pillar of salt. Abraham sees smoke rising over the plain. The account says God remembered Abraham and brought Lot out of the destruction (19:15-29).',
      understand: {
        keywords: [
          { term: 'the cry of Sodom', meaning: 'The outcry against the cities has reached the LORD (18:20-21, 19:13). Genesis spells out only the attack on Lot’s guests (19:4-5). Ezekiel 16:49-50 names pride, fullness of bread and neglect of the poor, and Jude 1:7 names sexual immorality; the History tab sets these side by side.' },
          { term: 'Judge of all the earth', meaning: 'Abraham’s plea appeals to God’s justice (18:25); readers often point to the passage as an example of intercession for others.' },
          { term: 'pillar of salt', meaning: 'Lot’s wife looks back after the warning to flee without looking behind (19:17, 19:26). She becomes a pillar of salt. Jesus says, “Remember Lot’s wife!” (Luke 17:32).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Ezekiel 16:49-50', why: 'Ezekiel names Sodom’s iniquity: pride, fullness of bread, prosperous ease, and not strengthening the hand of the poor and needy.' },
        { ref: 'Jude 1:7', why: 'Jude says Sodom and Gomorrah gave themselves over to sexual immorality and are shown as an example of punishment.' },
        { ref: 'Luke 17:28-32', why: 'Jesus compares the days of Lot to the day the Son of Man is revealed.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'lot', 'god'],
      historyIds: ['sodom-and-the-dead-sea', 'wells-and-hospitality']
    },
    {
      id: 'moriah',
      landmark: true,
      era: 'patriarchs',
      book: 'Genesis',
      order: 24,
      title: 'Abraham and Isaac on Moriah',
      ref: 'Genesis 22:1-19',
      quote: 'God will provide himself the lamb for a burnt offering',
      bibleDate: 'After these things',
      approxDate: null,
      mood: { skyTop: '#1e1a22', skyBottom: '#a0784a', hill: '#0e0a0d', stars: 0.2, sun: true },
      bridge: 'Isaac is born, and Hagar and Ishmael have been sent away. In the years after, Abraham and King Abimelech make a peace agreement at a well in Beersheba, where Abraham plants a tamarisk tree and calls on the LORD, the Everlasting God. Abraham lives in the land of the Philistines for many days (Genesis 21:22-34).',
      summary: 'God tests Abraham by telling him to take Isaac, the son he loves, and offer him as a burnt offering on a mountain in Moriah. Abraham sets out with Isaac, two servants and wood for the offering. On the third day Abraham sees the place and tells the servants to wait with the donkey while he and Isaac go to worship. Isaac carries the wood and asks where the lamb is. Abraham says God will provide it (22:1-8).\n\nAbraham builds an altar, binds Isaac, lays him on the wood and takes the knife to kill him. The LORD’s angel calls Abraham by name and tells him to stop. The angel says that Abraham has shown that he fears God because he has not withheld his son. Abraham sees a ram caught by its horns and offers it instead of Isaac. Because God provided the ram, Abraham names the place “Yahweh Will Provide” (22:9-14). The angel calls again. Because Abraham obeyed, the LORD promises to make Abraham’s descendants as numerous as the stars and the sand and to bless all nations through them. Abraham returns to his servants and goes to Beersheba (22:15-19).',
      understand: {
        keywords: [
          { term: 'tested', meaning: 'The text tells the reader at the start that this is a test (22:1). Afterwards the angel says, “now I know that you fear God” (22:12).' },
          { term: 'your only son', meaning: 'Ishmael is also Abraham’s son (16:15), but God had said that his covenant would be with Isaac (17:19-21); “only” marks Isaac as the son of the promise.' },
          { term: 'Moriah', meaning: 'The land where Abraham is sent (22:2). 2 Chronicles 3:1 places Solomon’s temple on Mount Moriah at Jerusalem; whether Genesis means the same mountain is a tradition, not something Genesis says.' }
        ],
        views: [
          { name: 'The Jewish reading', summary: 'Jewish tradition calls Genesis 22 the Akedah, “the binding.”' },
          { name: 'The Christian reading', summary: 'Christian readers see in Isaac’s deliverance, and in the ram provided in his place, a picture pointing to God giving his own Son (Romans 8:32); Hebrews says that Abraham reasoned that God could raise the dead (Hebrews 11:17-19). Genesis itself does not draw that line.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:17-19', why: 'By faith Abraham, being tested, offered up Isaac, concluding that God is able to raise up even from the dead.' },
        { ref: 'Romans 8:32', why: 'Paul says that God did not spare his own Son but gave him up for us all.' },
        { ref: '2 Chronicles 3:1', why: 'Solomon builds the temple at Jerusalem on Mount Moriah.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'isaac', 'god'],
      historyIds: ['child-sacrifice', 'altars-and-offerings']
    },
    {
      id: 'bethel',
      era: 'patriarchs',
      book: 'Genesis',
      order: 29,
      title: 'Jacob’s Dream at Bethel',
      ref: 'Genesis 28:10-22',
      quote: 'This is none other than God’s house',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#070914', skyBottom: '#1b2250', hill: '#050509', stars: 1, sun: false },
      bridge: 'Jacob has tricked his brother out of their father’s blessing, and Esau wants to kill him (Genesis 27:41-43). Isaac sends Jacob to Paddan Aram to marry one of Laban’s daughters, and blesses him with the blessing of Abraham (Genesis 28:1-5). So Jacob leaves Beersheba and sets out toward Haran (Genesis 28:10).',
      summary: 'Jacob leaves Beersheba for Haran. At sunset he stops for the night, puts a stone under his head and goes to sleep. He dreams of a stairway from earth to heaven with God’s angels going up and down it. The LORD identifies himself as the God of Abraham and Isaac. The LORD promises to give Jacob and his descendants the land, bless all the families of the earth through them, and protect Jacob until he brings him back to the land (28:10-15).\n\nJacob wakes afraid because the LORD is there. He calls the place God’s house and the gate of heaven. In the morning he sets up the stone as a pillar and pours oil on it. He names the place Bethel, where the city was formerly called Luz. Jacob vows that if God protects him, provides food and clothing, and brings him safely home, the LORD will be his God, the stone will mark God’s house, and Jacob will give God a tenth of all he receives (28:16-22).',
      understand: {
        keywords: [
          { term: 'stairway', meaning: 'Where the WEB says “stairway,” older versions say “ladder.” The History tab says why some scholars prefer a stairway or ramp.' },
          { term: 'Bethel', meaning: 'Hebrew for “house of God.” The place had first been called Luz (28:19). Abraham had already built an altar east of Bethel (12:8).' },
          { term: 'a tenth', meaning: 'Jacob’s vow to give a tenth (28:22) recalls Abraham’s gift of a tenth to Melchizedek (14:20).' }
        ],
        views: []
      },
      connect: [
        { ref: 'John 1:51', why: 'While speaking to Nathanael, Jesus says that they will see heaven opened and God’s angels ascending and descending on the Son of Man. The wording echoes Jacob’s dream.' },
        { ref: 'Hosea 12:3-4', why: 'Hosea recalls that Jacob found God at Bethel, and that there God spoke with his people.' },
        { ref: 'Genesis 35:9-15', why: 'God appears to Jacob again on his return, names him Israel and repeats the promise, and Jacob sets up another pillar.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['jacob', 'god'],
      historyIds: ['stairway-and-pillar-at-bethel', 'dreams']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
