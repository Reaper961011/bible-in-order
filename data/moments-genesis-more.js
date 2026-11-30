(function () {
  // Five moments of Genesis for the passages the earlier files stepped over: the sons of Noah and the nations, the line from Shem to Abram, Abram in
  // Egypt, the death of Abraham, and Bethel with the deaths of Rachel and Isaac. Same rules as the other moment files.
  // `order` is a sort key and need not be whole: 15.5 stands between 15 and 16, so the flags on either side keep their numbers.
  const moments = [
    {
      id: 'sons-of-noah',
      era: 'early-world',
      book: 'Genesis',
      order: 15.5,
      title: 'Noah’s Sons and the Nations',
      ref: 'Genesis 9:18-10:32',
      quote: 'from these the whole earth was populated',
      bibleDate: 'Noah lived three hundred fifty years after the flood (9:28)',
      approxDate: null,
      mood: { skyTop: '#142028', skyBottom: '#b49a6a', hill: '#0a100c', stars: 0.1, sun: true },
      bridge: 'God has made a covenant with Noah, his family and every living creature, with the rainbow as its sign (Genesis 9:8-17). Genesis now follows the three sons who came out of the ship.',
      summary: 'Shem, Ham and Japheth come out of the ship, and the whole earth is populated from them (9:18-19). Noah plants a vineyard, drinks its wine and lies uncovered in his tent. Ham sees him and tells his brothers outside. Shem and Japheth walk in backwards and cover their father without looking at him. When Noah wakes and learns what happened, he says that Canaan, Ham’s son, is cursed and will serve his brothers, and he blesses the LORD, the God of Shem, and asks God to enlarge Japheth (9:20-27). Noah dies at 950 (9:28-29).\n\nA list of families follows, with the peoples who come from each son in their lands and languages. Among Ham’s descendants is Nimrod, a mighty hunter, whose kingdom begins at Babel and other cities in the land of Shinar; Nineveh is also linked with him. The families of Canaan are named with their borders. Shem’s line leads to Eber and his sons Peleg and Joktan. The list ends by saying that the nations divided from these families after the flood (10:1-32).',
      understand: {
        keywords: [
          { term: 'Canaan is cursed', meaning: 'The words are Noah’s, and they name Canaan and not Ham, who saw his father (9:22, 9:25). The text does not say why. The curse has been misused to defend slavery; see the History tab.' },
          { term: 'Peleg', meaning: 'The text links his name with a division: “in his days the earth was divided” (10:25). It does not say what the division was.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 5:32', why: 'The three sons are first named here, before the flood.' },
        { ref: 'Acts 17:26', why: 'Paul tells the people of Athens that God made every nation of men from one blood.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['noah', 'shem', 'ham', 'japheth', 'nimrod'],
      historyIds: ['curse-of-canaan', 'table-of-nations', 'nimrod-and-the-first-kingdoms'],
      eventIds: ['ev-44-noah-gets-drunk-and-canaan-is-cursed', 'ev-27-lifetime-of-noah', 'ev-64-death-of-noah', 'ev-87-nimrod-s-kingdom-begins']
    },
    {
      id: 'shem-to-abram',
      era: 'early-world',
      book: 'Genesis',
      order: 16.5,
      title: 'From Shem to Abram',
      ref: 'Genesis 11:10-32',
      quote: 'They came to Haran and lived there',
      bibleDate: 'Shem becomes the father of Arpachshad two years after the flood (11:10)',
      approxDate: null,
      mood: { skyTop: '#0d1420', skyBottom: '#8a7a5c', hill: '#08090c', stars: 0.6, sun: false },
      bridge: 'At Babel the LORD confused the one language of the people and scattered them over the earth (Genesis 11:7-9). Genesis now leaves the nations and follows one family, from Noah’s son Shem.',
      summary: 'The list follows one son in each generation from Shem: Arpachshad, Shelah, Eber, Peleg, Reu, Serug, Nahor and Terah. For each it gives the father’s age when the named son is born and how long he lives afterward, and it says each had other sons and daughters. The spans mostly become shorter as the list goes on, from Shem’s five hundred years after his son’s birth to Nahor’s one hundred nineteen (11:10-25). Terah has three sons, Abram, Nahor and Haran (11:26).\n\nHaran, the father of Lot, dies in Ur of the Chaldees while his father Terah is alive. Abram marries Sarai, who has no child, and Nahor marries Milcah (11:27-30). Terah takes Abram, Lot and Sarai and sets out from Ur for the land of Canaan, but they come to Haran and settle there. Terah dies in Haran at 205 (11:31-32).',
      understand: {
        keywords: [
          { term: 'Sarai was barren', meaning: 'The line has been told father to son, and it now reaches a wife who “had no child” (11:30). The promise of offspring in the next chapter is made to this couple.' },
          { term: 'Haran', meaning: 'In English the same spelling is used for Abram’s brother (11:27-28) and for the town where the family settles (11:31).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Luke 3:34-36', why: 'Luke’s family line of Jesus passes through Terah, Nahor, Serug, Reu, Peleg, Eber and Shelah to Shem, with the name Cainan added.' },
        { ref: 'Joshua 24:2', why: 'Joshua says that Terah, the father of Abraham, lived beyond the River and that the family served other gods.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['shem', 'terah', 'abraham', 'sarah', 'lot'],
      historyIds: ['long-ages', 'ur-haran-and-the-road'],
      eventIds: [
        'ev-34-lifetime-of-shem', 'ev-45-birth-of-arphaxad', 'ev-84-death-of-shem', 'ev-46-lifetime-of-arphaxad', 'ev-47-birth-of-salah',
        'ev-78-death-of-arphaxad', 'ev-48-lifetime-of-salah', 'ev-49-birth-of-eber', 'ev-82-death-of-salah', 'ev-50-lifetime-of-eber',
        'ev-51-birth-of-peleg', 'ev-89-death-of-eber', 'ev-52-lifetime-of-peleg', 'ev-54-birth-of-reu', 'ev-62-death-of-peleg',
        'ev-55-lifetime-of-reu', 'ev-56-birth-of-serug', 'ev-68-death-of-reu', 'ev-57-lifetime-of-serug', 'ev-58-birth-of-nahor',
        'ev-69-death-of-serug', 'ev-59-lifetime-of-nahor', 'ev-60-birth-of-terah', 'ev-63-death-of-nahor', 'ev-61-lifetime-of-terah',
        'ev-65-birth-of-abraham', 'ev-70-death-of-terah', 'ev-71-abraham-enters-canaan'
      ]
    },
    {
      id: 'abram-in-egypt',
      era: 'patriarchs',
      book: 'Genesis',
      order: 17.5,
      title: 'Abram in Egypt',
      ref: 'Genesis 12:10-20',
      quote: 'Please say that you are my sister',
      bibleDate: 'When there was a famine in the land (12:10)',
      approxDate: null,
      mood: { skyTop: '#1e1a12', skyBottom: '#d8b070', hill: '#120c06', stars: 0, sun: true },
      bridge: 'Abram has come to Canaan, where the LORD promised the land to his offspring, and has built altars and moved on toward the South (Genesis 12:5-9). Then the land he was promised fails him.',
      summary: 'A severe famine drives Abram down to Egypt. Before they arrive he tells Sarai that she is beautiful, and that the Egyptians will kill him to have her, and he asks her to say that she is his sister (12:10-13). The Egyptians do notice her, and Pharaoh’s princes praise her to him. She is taken into Pharaoh’s house, and Pharaoh treats Abram well for her sake, so that he has flocks, cattle, donkeys, camels and servants (12:14-16).\n\nThe LORD afflicts Pharaoh and his house with great plagues because of Sarai. Pharaoh calls Abram and asks why he did not say that she was his wife. He gives Sarai back, and his men escort Abram away with his wife and all he has (12:17-20). The chapter does not record any answer from Abram, and it does not pass judgment on what he did.',
      understand: {
        keywords: [
          { term: 'my sister', meaning: 'Abraham later tells another king that Sarah really is his father’s daughter, though not his mother’s (Genesis 20:12). Here Pharaoh’s complaint is that he was not told she was a wife (12:18-19).' },
          { term: 'great plagues', meaning: 'The LORD acts to protect Sarai (12:17). Many readers notice the likeness to the later story of Israel in Egypt, where famine brings the family down, the LORD strikes Pharaoh, and they leave with possessions.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 20:1-18', why: 'Abraham says the same of Sarah in Gerar, and God warns King Abimelech in a dream.' },
        { ref: 'Genesis 26:6-11', why: 'Isaac tells the men of Gerar that Rebekah is his sister.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'sarah', 'god'],
      historyIds: ['camels'],
      eventIds: ['ev-73-abraham-goes-to-egypt']
    },
    {
      id: 'abraham-dies',
      era: 'patriarchs',
      book: 'Genesis',
      order: 25.5,
      title: 'The Death of Abraham',
      ref: 'Genesis 25:1-18',
      quote: 'an old man, and full of years',
      bibleDate: 'The days of the years of Abraham’s life: one hundred seventy-five years (25:7)',
      approxDate: null,
      mood: { skyTop: '#1a1420', skyBottom: '#b07850', hill: '#0c080a', stars: 0.3, sun: true },
      bridge: 'Isaac has married Rebekah and been comforted after his mother’s death (Genesis 24:67). Genesis now closes the story of Abraham and gives the families that came from him apart from Isaac.',
      summary: 'Abraham takes another wife, Keturah, who bears him six sons, among them Midian. He gives all he has to Isaac. To the sons of his concubines he gives gifts, and while he is still alive he sends them away to the east (25:1-6). Abraham dies at 175, an old man and full of years. Isaac and Ishmael bury him in the cave of Machpelah, beside Sarah, and God blesses Isaac (25:7-11).\n\nThe twelve sons of Ishmael are named, twelve princes according to their nations, as God had promised (17:20). Ishmael dies at 137, and his family lives from Havilah to Shur, opposite Egypt (25:12-18).',
      understand: {
        keywords: [
          { term: 'was gathered to his people', meaning: 'A phrase Genesis uses when someone dies (25:8, 25:17, 35:29). For Abraham it comes before the burial, so it is not simply another word for being buried in the family tomb.' },
          { term: 'Isaac and Ishmael', meaning: 'The two sons, separated when Ishmael was sent away (Genesis 21:14), bury their father together (25:9).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 15:15', why: 'God had told Abram that he would be buried at a good old age.' },
        { ref: 'Genesis 17:20', why: 'God promised that Ishmael would become the father of twelve princes.' },
        { ref: 'Genesis 23:19-20', why: 'Abraham bought the field and cave of Machpelah to bury Sarah; now he is buried there.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'isaac', 'ishmael'],
      historyIds: ['hittites-of-hebron'],
      eventIds: ['ev-66-lifetime-of-abraham', 'ev-88-death-of-abraham', 'ev-77-lifetime-of-ishmael', 'ev-90-death-of-ishmael']
    },
    {
      id: 'bethel-again',
      era: 'patriarchs',
      book: 'Genesis',
      order: 34.5,
      title: 'Bethel Again, Rachel and Isaac',
      ref: 'Genesis 35:1-36:43',
      quote: 'your name will be Israel',
      bibleDate: 'The days of Isaac were one hundred eighty years (35:28)',
      approxDate: null,
      mood: { skyTop: '#121622', skyBottom: '#a8805e', hill: '#08080c', stars: 0.4, sun: false },
      bridge: 'After Simeon and Levi attack Shechem, Jacob fears that the people of the land will join against him (Genesis 34:30). God now speaks to him again.',
      summary: 'God tells Jacob to go up to Bethel and build an altar. Jacob has his household put away their foreign gods, and he hides these, with the rings from their ears, under the oak near Shechem. A terror of God keeps the towns around from pursuing them. At Bethel he builds the altar. Deborah, Rebekah’s nurse, dies and is buried there (35:1-8). God appears again, says that Jacob’s name will be Israel, and repeats the promise of a nation, kings and the land. Jacob sets up a pillar of stone (35:9-15).\n\nOn the way to Ephrath, also called Bethlehem, Rachel dies giving birth. She names the boy Benoni, but Jacob names him Benjamin, and he sets a pillar on her grave (35:16-20). Reuben sleeps with Bilhah, his father’s concubine, and Israel hears of it. The twelve sons are listed (35:21-26). Jacob comes to his father at Mamre. Isaac dies at 180, and Esau and Jacob bury him (35:27-29).\n\nGenesis then gives the family of Esau, who is Edom. He moves to the hill country of Seir because the land cannot support both brothers’ herds. His descendants, the chiefs and the kings of Edom are listed (36:1-43).',
      understand: {
        keywords: [
          { term: 'Benoni and Benjamin', meaning: 'Rachel and Jacob give the child different names (35:18). The text does not explain either. “Son of my sorrow” is the usual understanding of Benoni and “son of the right hand” of Benjamin.' },
          { term: 'your name will be Israel', meaning: 'Jacob was first given this name after he wrestled at the Jabbok (Genesis 32:28). Here God gives it at Bethel with the promise made to Abraham and Isaac.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 28:18-22', why: 'Jacob first set up a stone at Bethel and made a vow there when he was running from Esau.' },
        { ref: 'Genesis 48:7', why: 'Near the end of his life Jacob tells Joseph how Rachel died on the way to Ephrath.' },
        { ref: 'Genesis 49:3-4', why: 'Jacob’s last words to Reuben recall what he did.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['jacob', 'rachel', 'benjamin', 'isaac', 'esau', 'god'],
      historyIds: ['esau-and-edom', 'stairway-and-pillar-at-bethel'],
      eventIds: ['ev-104-rachel-dies-giving-birth-to-benjamin', 'ev-81-lifetime-of-isaac', 'ev-110-death-of-isaac']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
