(function () {
  // People of Genesis 4–36, second batch: the line from Enoch to Noah’s sons, and the circle around Abraham, Isaac and Jacob.
  // Content notes (same rules as people-beginnings.js and people-genesis.js):
  //  - `lifespan` is only what the text gives; `relations` hold person ids that exist in the data and must be mutual.
  //  - Readings that belong to a tradition (Christian, Jewish) are stated as readings, never as what Genesis itself says.
  //  - Not yet linked: Laban’s daughters Leah and Rachel, and Jacob’s other sons. They get records in the next batch.
  const people = [
    {
      id: 'enoch',
      name: 'Enoch',
      nameMeaning: 'Genesis does not explain the name. A different man of the same name, a son of Cain, gave his name to a city (Genesis 4:17).',
      era: 'early-world',
      lifespan: '365 years (Genesis 5:23), though he did not die (5:24)',
      role: 'The seventh from Adam, who walked with God and was taken without dying.',
      sketch: 'Enoch, the seventh from Adam through Seth, became the father of Methuselah at 65 and then walked with God for 300 years. He did not die: “he was not found, for God took him” (Genesis 5:21-24). Hebrews says he was taken up so that he did not see death, and that he pleased God by faith (Hebrews 11:5). Another Enoch, a son of Cain, is a different man (4:17). Jude says “Enoch, the seventh from Adam, prophesied” and quotes words that are also found in the Jewish book of 1 Enoch (Jude 1:14-15); Genesis itself says nothing of that book, and the Background below sets out how Christians read the quotation.',
      contributions: [
        'Walked with God for 300 years after the birth of Methuselah (Genesis 5:22)',
        'Was taken by God without dying (Genesis 5:24, Hebrews 11:5)'
      ],
      relations: {},
      historyIds: ['long-ages', 'enoch-and-first-enoch'],
      refs: ['Genesis 5:21-24', 'Genesis 5:23', 'Genesis 4:17', 'Hebrews 11:5', 'Jude 1:14-15'],
      seeAlso: ['seth'],
      tier: 'full'
    },
    {
      id: 'lamech',
      name: 'Lamech (Noah’s father)',
      nameMeaning: 'Genesis does not explain the name. A different Lamech, in Cain’s line, is the man who boasted to his wives (Genesis 4:18-24).',
      era: 'early-world',
      lifespan: '777 years (Genesis 5:31)',
      role: 'Noah’s father, who hoped his son would bring relief from the toil of the cursed ground.',
      sketch: 'Lamech, a descendant of Seth, was 182 when Noah was born, and at the birth he said that this son would bring relief from the work and toil of the ground the LORD had cursed (Genesis 5:28-29). He lived 777 years in all (5:31). Luke’s list of Jesus’ ancestors includes him (Luke 3:36-37). Do not confuse him with another Lamech, a man in Cain’s line who spoke a boasting song of vengeance to his two wives (4:18-24); the two are different men.',
      contributions: [
        'Fathered Noah and spoke of relief from the toil of the cursed ground (Genesis 5:28-29)'
      ],
      relations: { children: ['noah'] },
      historyIds: ['long-ages'],
      refs: ['Genesis 5:28-31', 'Genesis 5:31', 'Genesis 4:18-24', 'Luke 3:36-37'],
      seeAlso: ['noah'],
      tier: 'full'
    },
    {
      id: 'shem',
      name: 'Shem',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'early-world',
      role: 'Noah’s son, blessed by his father; Abram descends from him.',
      sketch: 'One of Noah’s three sons, and one of the eight who entered the ark (Genesis 6:10, 7:7, 1 Peter 3:20). When Noah lay uncovered in his tent, Shem and Japheth covered their father without looking at him (9:23), and Noah blessed the LORD as “the God of Shem” (9:26). Genesis 10:21-31 lists Shem’s descendants, among them Elam, Asshur, Arpachshad and Aram, and Genesis 11:10-26 follows his line down to Terah, the father of Abram. Shem was 100 when Arpachshad was born, two years after the flood, and lived 500 years afterwards (11:10-11). Luke’s list of Jesus’ ancestors includes him (Luke 3:36). Scholars coined the language label “Semitic” in the 1700s from Shem’s name. It covers related languages such as Hebrew and Aramaic.',
      contributions: [
        'Entered the ark with Noah and his family (Genesis 7:7)',
        'Covered his father after the flood. Noah then blessed the God of Shem (Genesis 9:23, 9:26)',
        'Father of Elam, Asshur, Arpachshad, Lud and Aram, and the line that leads to Abram (Genesis 10:22, 11:10-26)'
      ],
      relations: { parents: ['noah'] },
      historyIds: ['table-of-nations', 'long-ages'],
      refs: ['Genesis 6:10', 'Genesis 9:23', 'Genesis 9:26', 'Genesis 10:21-31', 'Genesis 11:10-26', 'Luke 3:36'],
      seeAlso: ['noah'],
      tier: 'full'
    },
    {
      id: 'ham',
      name: 'Ham',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'early-world',
      role: 'Noah’s son and the father of Canaan, Cush, Mizraim and Put.',
      sketch: 'One of Noah’s three sons, who entered the ark with him (Genesis 7:7). Genesis calls him “the father of Canaan” when it says he saw his father uncovered in the tent after the flood (9:22). Noah then curses not Ham but Canaan (9:25). Genesis 10:6 lists Ham’s sons as Cush, Mizraim, Put and Canaan; Mizraim is the Hebrew name for Egypt, and the Psalms call Egypt “the land of Ham” (Psalm 105:23). The text does not say that Ham or his descendants were dark-skinned, and it does not link the curse on Canaan to skin color. That link is a later reading, used by some to defend slavery; the Background below gives its history.',
      contributions: [
        'Entered the ark with Noah and his family (Genesis 7:7)',
        'Father of Cush, Mizraim, Put and Canaan (Genesis 10:6)'
      ],
      relations: { parents: ['noah'] },
      historyIds: ['curse-of-canaan', 'table-of-nations'],
      refs: ['Genesis 7:7', 'Genesis 9:22-25', 'Genesis 10:6', 'Psalm 105:23'],
      seeAlso: ['noah'],
      tier: 'full'
    },
    {
      id: 'japheth',
      name: 'Japheth',
      nameMeaning: 'Genesis plays on the sound of Japheth’s name in Noah’s blessing, “May God enlarge Japheth” (Genesis 9:27). The origin of the name is uncertain.',
      era: 'early-world',
      role: 'Noah’s son, who helped cover his father and received a blessing of room to spread.',
      sketch: 'One of Noah’s three sons, and one of the eight in the ark (Genesis 6:10, 7:7). After the flood he and Shem took a garment and covered their father without looking at him (9:23). Noah’s blessing on him is, “May God enlarge Japheth. Let him dwell in the tents of Shem” (9:27). Genesis 10:2-5 lists his sons, Gomer, Magog, Madai, Javan, Tubal, Meshech and Tiras, and says that “the islands of the nations” were divided among them, each in its own land and after its own language (10:5). Genesis tells no further story of Japheth himself.',
      contributions: [
        'Entered the ark with Noah and his family (Genesis 7:7)',
        'Covered his father and received Noah’s blessing (Genesis 9:23, 9:27)',
        'Father of the peoples named in Genesis 10:2-5'
      ],
      relations: { parents: ['noah'] },
      historyIds: ['table-of-nations'],
      refs: ['Genesis 6:10', 'Genesis 9:23', 'Genesis 9:27', 'Genesis 10:2-5'],
      seeAlso: ['noah', 'shem'],
      tier: 'full'
    },
    {
      id: 'nimrod',
      name: 'Nimrod',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'early-world',
      role: 'A son of Cush, called a mighty hunter, whose kingdom began at Babel.',
      sketch: 'Genesis 10:8-12 says Nimrod, a son of Cush, began to be a mighty one in the earth and was a mighty hunter before the LORD, and that his kingdom began at Babel, Erech, Accad and Calneh in the land of Shinar. From there he, or Asshur (translations differ), went into Assyria and built Nineveh, Rehoboth-Ir, Calah and Resen. Micah speaks of “the land of Assyria” and “the land of Nimrod” side by side (Micah 5:6). Genesis lists Babel first among the cities of Nimrod’s kingdom (10:10). The tower story follows the rest of the table of nations (11:1-9) and does not name Nimrod as its builder. Who he was, if he was a real ruler, is debated: scholars have proposed several kings, and none is certain (see the Background below).',
      contributions: [
        'Began his kingdom at Babel, Erech, Accad and Calneh in Shinar (Genesis 10:10)',
        'Went into Assyria and built Nineveh and other cities, or Asshur did; translations differ (Genesis 10:11-12)'
      ],
      relations: {},
      historyIds: ['nimrod-and-the-first-kingdoms', 'tower-of-babel'],
      refs: ['Genesis 10:8-12', 'Micah 5:6', '1 Chronicles 1:10'],
      seeAlso: ['ham'],
      tier: 'full'
    },
    {
      id: 'terah',
      name: 'Terah',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      lifespan: '205 years (Genesis 11:32)',
      role: 'Abram’s father, who set out from Ur for Canaan and died at Haran.',
      sketch: 'Terah, a descendant of Shem, was 70 when he began to father Abram, Nahor and Haran (Genesis 11:26). Haran died in Ur of the Chaldeans before his father, leaving a son, Lot (11:27-28). Terah took Abram, Lot and Sarai and set out from Ur for Canaan, but they settled in Haran, and he died there at 205 (11:31-32). Joshua says that Israel’s fathers beyond the River, Terah among them, served other gods (Joshua 24:2). Stephen says God appeared to Abraham in Mesopotamia before he lived in Haran, and that he left Haran after his father died (Acts 7:2-4). If Abram was born when Terah was 70, the numbers in Genesis would place Abram’s departure before Terah’s death. Genesis 11:26 lists three sons together and gives no separate age for Terah at Abram’s birth. Genesis does not say why Terah set out for Canaan or why he stopped at Haran.',
      contributions: [
        'Father of Abram, Nahor and Haran (Genesis 11:26)',
        'Set out from Ur for Canaan with Abram, Lot and Sarai, and settled at Haran (Genesis 11:31)'
      ],
      relations: { children: ['abraham'] },
      historyIds: ['ur-haran-and-the-road', 'long-ages'],
      refs: ['Genesis 11:26-32', 'Genesis 11:32', 'Joshua 24:2', 'Acts 7:2-4'],
      seeAlso: ['abraham', 'shem'],
      tier: 'full'
    },
    {
      id: 'lot',
      name: 'Lot',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'Abram’s nephew, who chose the well-watered plain of the Jordan and was rescued from Sodom.',
      sketch: 'Lot is the son of Haran, Abram’s brother, who died in Ur; he goes with Abram to Canaan (Genesis 11:27-31, 12:4-5). When their herds grow too large to share the land, Abram offers Lot first choice, and Lot chooses the plain of the Jordan and settles near Sodom (13:5-13). He is carried off when four kings raid Sodom, and Abram rescues him (14:11-16). Two visitors come to Sodom and Lot takes them in; a crowd demands that Lot turn them over. The visitors blind the men at the door, then lead Lot, his wife and his daughters out before the LORD destroys the city (19:1-25). Lot’s wife looks back despite the warning and becomes a pillar of salt (19:17, 19:26), and Jesus tells his hearers to remember her (Luke 17:28-32). Genesis traces Moab and Ammon to Lot’s two daughters (19:30-38). Peter calls Lot righteous, and says he was distressed by the lawless conduct around him (2 Peter 2:7-8).',
      contributions: [
        'Went with Abram to Canaan and chose the plain of the Jordan (Genesis 12:4-5, 13:10-12)',
        'Was rescued by Abram when raiders carried him off (Genesis 14:11-16)',
        'Took in the two visitors at Sodom and was led out before the city was destroyed (Genesis 19:1-26)'
      ],
      relations: {},
      historyIds: ['sodom-and-the-dead-sea', 'wells-and-hospitality'],
      refs: ['Genesis 11:27-31', 'Genesis 12:4-5', 'Genesis 13:5-13', 'Genesis 13:10-12', 'Genesis 14:11-16', 'Genesis 19:1-26', 'Genesis 19:30-38', 'Luke 17:28-32', '2 Peter 2:7-8'],
      seeAlso: ['abraham'],
      tier: 'full'
    },
    {
      id: 'melchizedek',
      name: 'Melchizedek',
      nameMeaning: 'Hebrews reads his name as “king of righteousness” and adds that “king of Salem” means “king of peace” (Hebrews 7:2). Genesis itself does not explain it.',
      era: 'patriarchs',
      role: 'The king of Salem and priest of God Most High, who blessed Abram.',
      sketch: 'After Abram rescues Lot, Melchizedek, king of Salem and “priest of God Most High,” brings out bread and wine and blesses Abram, and Abram gives him a tenth of everything (Genesis 14:18-20). Genesis says nothing more about him: it names no parents and he does not appear again in its story. Psalm 110:4 speaks of a priest “forever after the order of Melchizedek,” and Hebrews builds on it. Christian readers see Melchizedek as a picture of Christ, a king and priest whose priesthood does not come from Levi; Hebrews points out that Genesis names no father, mother or ancestry for him and records neither his birth nor his death, and says he was “made like the Son of God” (Hebrews 7:1-3, 7:15-17). Genesis does not say who he was.',
      contributions: [
        'Blessed Abram in the name of God Most High (Genesis 14:19-20)',
        'Received a tenth of everything from Abram (Genesis 14:20)'
      ],
      relations: {},
      historyIds: ['melchizedek-and-tithing'],
      refs: ['Genesis 14:18-20', 'Psalm 110:4', 'Hebrews 7:1-17'],
      seeAlso: ['abraham'],
      tier: 'full'
    },
    {
      id: 'ishmael',
      name: 'Ishmael',
      nameMeaning: 'Hebrew Yishmael means “God hears.” The angel who meets Hagar tells her to give the name because the LORD has heard her affliction (Genesis 16:11).',
      era: 'patriarchs',
      lifespan: '137 years (Genesis 25:17)',
      role: 'Abraham’s son by Hagar, from whom twelve princes and a great nation came.',
      sketch: 'Ishmael is born to Abram and Hagar when Abram is 86 (Genesis 16:15-16). Before his birth an angel says he will be like a wild donkey among men, with his hand against every man, and will live opposite all his brothers (16:12). God promises to make him fruitful and a great nation, with twelve princes, but says the covenant will be established with Isaac (17:18-21). Ishmael is circumcised at 13 with every male of the household (17:23-26). When Isaac is weaned, Sarah sees Ishmael mocking and has him and Hagar sent away; God hears the boy’s cry and saves them in the wilderness, and he grows up to be an archer (21:8-21). Ishmael and Isaac together bury Abraham (25:9), and Genesis lists Ishmael’s twelve sons and gives his age at death, 137 (25:12-17). Paul draws an allegory from Hagar and her son in Galatians 4:21-31.',
      contributions: [
        'Born to Abram and Hagar; God promised to make him a great nation (Genesis 16:15, 17:20)',
        'Circumcised at 13 with the men of Abraham’s household (Genesis 17:23-26)',
        'Helped Isaac bury Abraham (Genesis 25:9)'
      ],
      relations: { parents: ['abraham', 'hagar'] },
      historyIds: ['circumcision', 'names-and-renaming', 'marriage-and-heirs'],
      refs: ['Genesis 16:11-16', 'Genesis 17:18-21', 'Genesis 17:23-26', 'Genesis 21:8-21', 'Genesis 25:9-16', 'Genesis 25:17', 'Galatians 4:21-31'],
      seeAlso: ['abraham', 'hagar', 'isaac'],
      tier: 'full'
    },
    {
      id: 'abimelech',
      name: 'Abimelech',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'The name of the king of Gerar in two accounts, one involving Abraham and Sarah and the other involving Isaac and Rebekah.',
      sketch: 'Genesis names an Abimelech, king of Gerar, in two stories. In the first, Abraham says Sarah is his sister and Abimelech takes her; God warns him in a dream that she is a married woman, and he returns her and Abraham prays for his household (Genesis 20:1-18). Later Abimelech and his commander Phicol swear an oath with Abraham over a well at Beersheba (21:22-32). In the second story Isaac tells the men of Gerar that Rebekah is his sister; Abimelech sees them together and rebukes Isaac for the guilt he might have brought on them (26:6-11), and after quarrels over wells he makes a covenant with Isaac as well (26:26-31). Genesis calls him king of the Philistines in chapter 26 (26:1). It does not say whether the two stories are about one man or whether Abimelech is a royal name used by more than one king.',
      contributions: [
        'Returned Sarah to Abraham after God warned him in a dream (Genesis 20:3-7, 20:14)',
        'Swore an oath with Abraham over the well at Beersheba (Genesis 21:22-32)',
        'Made a covenant with Isaac after the quarrels over wells (Genesis 26:26-31)'
      ],
      relations: {},
      historyIds: ['philistines-in-genesis', 'dreams', 'covenants-cut', 'wells-and-hospitality'],
      refs: ['Genesis 20:1-18', 'Genesis 21:22-32', 'Genesis 26:1', 'Genesis 26:6-11', 'Genesis 26:26-31'],
      seeAlso: ['abraham', 'isaac', 'sarah'],
      tier: 'full'
    },
    {
      id: 'rebekah',
      name: 'Rebekah',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'Isaac’s wife, the mother of Esau and Jacob.',
      sketch: 'Rebekah is the daughter of Bethuel and the sister of Laban, in Abraham’s family, in the city of Nahor (Genesis 24:10, 24:15, 24:29). Abraham’s servant, sent to find a wife for Isaac, meets her at the well when she offers water to him and his camels (24:10-20). Her family asks whether she will go, and she says, “I will go” (24:57-58); Isaac loves her and is comforted after his mother’s death (24:67). Isaac prays because Rebekah has no children. She becomes pregnant and asks the LORD why the children are struggling inside her. The LORD says the older will serve the younger. Rebekah then gives birth to twins (25:21-26). When Isaac is old she helps Jacob win his brother’s blessing by deceit, and sends him to Laban to escape Esau’s anger (27:5-17, 27:41-45). She is buried at Machpelah with Isaac (49:31). Paul cites the word spoken to her to show God’s choice before the twins were born (Romans 9:10-12).',
      contributions: [
        'Gave water to Abraham’s servant and his camels, and agreed to go to Isaac (Genesis 24:19-20, 24:58)',
        'Bore the twins Esau and Jacob (Genesis 25:24-26)',
        'Helped Jacob receive Isaac’s blessing, and sent him to Laban (Genesis 27:5-17, 27:42-45)'
      ],
      relations: { spouses: ['isaac'], children: ['esau', 'jacob'] },
      historyIds: ['camels', 'wells-and-hospitality', 'women-in-households', 'oath-under-the-thigh', 'birthright-and-blessing'],
      refs: ['Genesis 24:10-20', 'Genesis 24:15', 'Genesis 24:57-58', 'Genesis 24:67', 'Genesis 25:21-26', 'Genesis 27:5-17', 'Genesis 27:41-45', 'Genesis 49:31', 'Romans 9:10-12'],
      seeAlso: ['isaac', 'jacob', 'esau'],
      tier: 'full'
    },
    {
      id: 'esau',
      name: 'Esau',
      nameMeaning: 'Genesis does not explain “Esau.” He is born red and hairy (Genesis 25:25), and is called Edom, “red,” after he asks for the red stew (25:30).',
      era: 'patriarchs',
      role: 'Isaac’s elder son, who gave up his birthright and became the ancestor of Edom.',
      sketch: 'The elder of Isaac’s twins, born red and hairy, Esau grows up a skillful hunter, a man of the field, and Isaac’s favorite (Genesis 25:25-28). Coming in famished, he sells his birthright to Jacob for bread and lentil stew, and the text says he “despised his birthright” (25:29-34). At forty he marries two Hittite women, which grieves Isaac and Rebekah (26:34-35). When he finds that Jacob has taken his blessing he weeps and receives a lesser one (27:30-40), and plans to kill Jacob (27:41). Years later, when Jacob returns, Esau runs to meet him, embraces him and weeps (33:1-11). Genesis 36 lists Esau’s descendants, the Edomites, living in Seir (36:1-9). Hebrews holds Esau up as a warning (Hebrews 12:16-17), and Paul quotes God’s words “Jacob I loved, but Esau I hated” (Romans 9:13), which Christians read in different ways.',
      contributions: [
        'Sold his birthright to Jacob for a meal of stew (Genesis 25:29-34)',
        'Received a lesser blessing from Isaac after Jacob took the first (Genesis 27:30-40)',
        'Ran to meet Jacob, embraced him and wept when Jacob returned (Genesis 33:4)',
        'Ancestor of the Edomites, who lived in Seir (Genesis 36:1-9)'
      ],
      relations: { parents: ['isaac', 'rebekah'] },
      historyIds: ['birthright-and-blessing', 'esau-and-edom'],
      refs: ['Genesis 25:25-28', 'Genesis 25:29-34', 'Genesis 26:34-35', 'Genesis 27:30-40', 'Genesis 27:41', 'Genesis 33:1-11', 'Genesis 36:1-9', 'Hebrews 12:16-17', 'Romans 9:13'],
      seeAlso: ['jacob', 'isaac', 'rebekah'],
      tier: 'full'
    },
    {
      id: 'laban',
      name: 'Laban',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'Rebekah’s brother, and the uncle and father-in-law of Jacob.',
      sketch: 'Laban, Rebekah’s brother, runs out to meet Abraham’s servant at the spring, and with his father Bethuel agrees to the marriage (Genesis 24:29-51). Years later Jacob comes to Haran and finds Laban’s family there (29:4-5); Laban takes him in as family and then hires him (29:13-15). Jacob works seven years for Laban’s younger daughter Rachel, but on the wedding night Laban gives him Leah, saying it is not the custom to give the younger before the older, and Jacob works seven years more for Rachel (29:15-30). Laban then agrees to pay Jacob with the marked animals of the flock, removes them from the flock at once, and by Jacob’s account changes his wages ten times (30:25-36, 31:7). When Jacob slips away, Laban chases him for seven days, but God warns him in a dream to be careful what he says to Jacob (31:22-24). He searches for his household gods (31:30-35), and the two make a covenant with a heap of stones (31:44-54).',
      contributions: [
        'Welcomed Abraham’s servant and agreed to Rebekah’s marriage (Genesis 24:29-51)',
        'Took Jacob in, and gave him Leah and Rachel for fourteen years of work (Genesis 29:13-30)',
        'Made a covenant with Jacob at Mizpah after pursuing him (Genesis 31:44-54)'
      ],
      relations: { children: ['leah', 'rachel'] },
      historyIds: ['bride-price-and-household-gods', 'shepherds-contracts', 'dreams', 'ur-haran-and-the-road'],
      refs: ['Genesis 24:29', 'Genesis 24:50-51', 'Genesis 29:4-14', 'Genesis 29:15-30', 'Genesis 30:25-36', 'Genesis 31:7-12', 'Genesis 31:22-24', 'Genesis 31:30-35', 'Genesis 31:44-54'],
      seeAlso: ['jacob', 'rebekah'],
      tier: 'full'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
