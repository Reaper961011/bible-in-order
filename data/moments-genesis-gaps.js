(function () {
  // Session 6: the thirteen moments that fill the story gaps in Genesis 4-50 (the world before the flood, Lot and Melchizedek, Hagar,
  // the promised son, Isaac's birth, Rebekah, Jacob and Esau, the blessing, leaving Laban, meeting Esau, the brothers' journeys to
  // Egypt, Jacob's move to Egypt, and Joseph's last words). Loaded after data/moments-patriarchs-2.js; order numbers are set so
  // all of Genesis reads in sequence. Every fact was read in the WEB text; the summaries are written in short paragraphs.
  const moments = [
    {
      id: 'before-flood',
      era: 'early-world',
      book: 'Genesis',
      order: 14,
      title: 'The World Before the Flood',
      ref: 'Genesis 4:17-6:8',
      quote: 'Enoch walked with God, and he was not found, for God took him.',
      bibleDate: 'Ten generations, from Adam to Noah',
      approxDate: null,
      mood: { skyTop: '#101a2e', skyBottom: '#5a4a6a', hill: '#0a0e18', stars: 0.5, sun: false },
      bridge: 'Cain has just gone out from the LORD’s presence after killing his brother Abel (Genesis 4:16). This card follows his family, and Adam and Eve’s next son, Seth, through many generations, until the days of Noah.',
      summary: 'Cain builds a city and names it Enoch after his son. The account traces Cain’s family down to Lamech and his children, who are associated with herding, music and metalwork. Lamech tells his two wives that he killed a man for wounding him. He claims seventy-sevenfold vengeance for himself, compared with sevenfold for Cain (4:17-24).\n\nEve names her next son Seth because God has given her another child in place of Abel, whom Cain killed. After Seth’s son Enosh is born, people begin to call on the LORD’s name (4:25-26). The next family list traces Adam’s line through Seth to Noah. Most entries end with the person’s death, but Enoch, a different man from Cain’s son, walks with God and is no longer found because God takes him. Noah’s father, also named Lamech, names his son Noah because he hopes the child will bring relief from working the ground the LORD cursed (5:1-32).\n\nAs people multiply, figures called “God’s sons” take wives from among human women. The LORD says his Spirit will not strive with human beings forever and sets their days at 120 years. The passage also names the Nephilim without clearly explaining who they were (6:1-4). The LORD sees that human thoughts are continually evil and grieves over having made humanity. Because of this, the LORD says he will wipe out people and land animals. Noah, however, finds favor with the LORD (6:5-8).',
      understand: {
        keywords: [
          { term: 'God’s sons', meaning: 'Genesis 6:2 does not say who they are. Some readers think they are men from Seth’s family line, some think they are heavenly beings, and some think they are rulers or kings. The book of Job uses the same phrase for heavenly beings (Job 1:6).' },
          { term: 'Nephilim', meaning: 'A Hebrew word that many Bibles leave untranslated. Genesis 6:4 says they were on the earth in those days and also afterward. It describes mighty men of old but leaves their relationship to the Nephilim unclear. The spies in Numbers 13:33 say they saw Nephilim in Canaan.' },
          { term: 'walked with God', meaning: 'Genesis does not describe how Enoch lived. It says only that he walked with God and that God took him (Genesis 5:24). Hebrews 11:5 says he was taken so that he did not see death.' },
          { term: 'long lives', meaning: 'The ages in Genesis 5 are far longer than any lifespan we know. Readers take them literally, as symbolic numbers, or as a way of recording a family’s years; the Bible itself does not say which. The History tab sets these views out.' }
        ],
        views: [
          { name: 'Seth’s line and Cain’s line', summary: 'Some readers see the “sons of God” as Seth’s godly family marrying into Cain’s line, since Genesis has just described both families side by side.' },
          { name: 'Heavenly beings', summary: 'Others read “God’s sons” as heavenly beings, because the book of Job uses the same phrase that way (Job 1:6). Genesis itself does not explain the phrase.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:5', why: 'Hebrews says that by faith Enoch was taken away so that he would not see death, and that he was found pleasing to God.' },
        { ref: 'Luke 3:36-38', why: 'Luke’s list of Jesus’ ancestors runs back through Noah, Lamech, Methuselah, Enoch and Seth to Adam.' },
        { ref: 'Numbers 13:33', why: 'The spies who explore Canaan say they saw the Nephilim there; the word is used again, long after the flood.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', dateLabel: 'c. 1800 BC (best copy)', text: 'The Sumerian King List is an ancient Mesopotamian list of the cities that held kingship and the kings who ruled them. Its best-preserved copy, the Weld-Blundell Prism, dates to about 1800 BC. Before its flood it names kings with reigns of tens of thousands of years: Alulim of Eridu rules 28,800 years, and Enmeduranki of Sippar 21,000. Genesis also gives very long lives before the flood: Adam lives 930 years (Genesis 5:5) and Methuselah 969 (Genesis 5:27). The copies of the list differ on the order of the cities, and nothing in it links its kings to the people of Genesis.' }
      ],
      entryIds: [],
      keyFigureIds: ['adam', 'seth', 'enoch', 'lamech', 'noah'],
      historyIds: ['long-ages', 'enoch-and-first-enoch', 'farmers-shepherds-cities']
    },
    {
      id: 'lot-melchizedek',
      era: 'patriarchs',
      book: 'Genesis',
      order: 18,
      title: 'Abram, Lot and Melchizedek',
      ref: 'Genesis 13:1-14:24',
      quote: 'Please, let there be no strife between you and me',
      bibleDate: 'Soon after Abram returns from Egypt',
      approxDate: null,
      mood: { skyTop: '#3a2a1a', skyBottom: '#d89a52', hill: '#1a120a', stars: 0.1, sun: true },
      bridge: 'Pharaoh has sent Abram out of Egypt with Sarai and everything he owns (Genesis 12:20). Abram goes back up to the land God promised him, with Lot, and he is now very rich (Genesis 13:1-2).',
      summary: 'Abram returns from Egypt with his household and Lot. Both men have so many animals that the land cannot support them together, and their herders quarrel. Abram wants to end the quarrel because he and Lot are relatives, so he offers Lot first choice of where to live. Lot chooses the well-watered Jordan plain and pitches his tents as far as Sodom. After they separate, the LORD promises Abram and his descendants all the land Abram can see. Abram settles by the oaks of Mamre at Hebron and builds an altar (13:1-18).\n\nFive kings, including the rulers of Sodom and Gomorrah, rebel after serving Chedorlaomer, king of Elam, for twelve years. Chedorlaomer and three allied kings march against them. The kings of Sodom and Gomorrah flee, and the attackers take the cities’ goods and carry off Lot, who is living in Sodom. A survivor tells Abram. Abram takes 318 trained men from his household, pursues the kings, attacks at night and brings back Lot, the goods and the other captives (14:1-16).\n\nOn Abram’s return, Melchizedek, king of Salem and priest of God Most High, brings bread and wine. Melchizedek blesses Abram and praises God for giving him victory. Abram gives Melchizedek a tenth of everything. The king of Sodom tells Abram to return the people and keep the goods. Abram refuses any share for himself, so the king cannot claim to have made him rich. Abram allows for what his men have eaten and for his allies’ shares (14:17-24).',
      understand: {
        keywords: [
          { term: 'Melchizedek', meaning: 'His name means “king of righteousness” (Hebrews 7:2), and he is king of Salem, which many readers take to be Jerusalem (Psalm 76:2 places God’s dwelling in Salem and in Zion). He appears only here in Genesis. Psalm 110:4 and Hebrews 7 return to him.' },
          { term: 'God Most High', meaning: 'A title for God that Melchizedek uses, and that Abram then uses himself when he speaks to the king of Sodom (Genesis 14:22).' },
          { term: 'a tenth of all', meaning: 'Abram gives Melchizedek a tenth of everything he recovered. Genesis does not say why; the History tab explains how tithes worked in the ancient world.' }
        ],
        views: [
          { name: 'A real priest-king', summary: 'Many readers take Melchizedek as a real king of Salem, who worshiped God Most High before Israel existed.' },
          { name: 'A sign pointing ahead', summary: 'Hebrews 7:1-3 compares Jesus to Melchizedek, and some Christians read Melchizedek as a figure pointing ahead to Christ. Genesis itself says nothing of this.' }
        ]
      },
      connect: [
        { ref: 'Psalm 110:4', why: 'The psalm says the LORD has sworn that “you are a priest forever in the order of Melchizedek”.' },
        { ref: 'Hebrews 7:1-3', why: 'Hebrews retells the meeting of Abram and Melchizedek and compares him to the Son of God.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'lot', 'melchizedek', 'god'],
      historyIds: ['melchizedek-and-tithing', 'sodom-and-the-dead-sea']
    },
    {
      id: 'hagar-ishmael',
      era: 'patriarchs',
      book: 'Genesis',
      order: 20,
      title: 'Hagar and Ishmael',
      ref: 'Genesis 16:1-16',
      quote: 'You are a God who sees',
      bibleDate: 'Abram has lived ten years in Canaan',
      approxDate: null,
      mood: { skyTop: '#2a1a14', skyBottom: '#c88a58', hill: '#150d08', stars: 0.15, sun: true },
      bridge: 'In the last moment the LORD took Abram outside, told him to count the stars, and promised that his offspring would be as many. Abram believed the LORD (Genesis 15:5-6). But years pass and he and Sarai still have no child (Genesis 16:1). This card is what Sarai decides to do about it.',
      summary: 'Sarai has no children, so she gives her Egyptian servant Hagar to Abram as a wife, hoping to have children through her. When Hagar becomes pregnant, she looks down on Sarai. Sarai blames Abram, who tells her that Hagar is in her power. Sarai treats Hagar harshly, and Hagar runs away (16:1-6).\n\nThe LORD’s angel finds Hagar by a spring on the road to Shur and asks where she has come from and where she is going. Hagar says she is fleeing Sarai. The angel tells Hagar to return and submit to Sarai, promises her countless descendants and says to name her son Ishmael because the LORD has heard her suffering. Hagar calls the LORD “a God who sees” and asks how she has lived after seeing him. The well is therefore called Beer Lahai Roi. Hagar bears Abram a son, and Abram names him Ishmael. Abram is eighty-six (16:7-16).',
      understand: {
        keywords: [
          { term: 'Ishmael', meaning: 'The name means “God hears”, and the angel explains it: the LORD has heard Hagar’s suffering (Genesis 16:11).' },
          { term: 'wild donkey', meaning: 'The angel compares Ishmael to a wild donkey and says he will be at odds with others (Genesis 16:12). Readers see the image as suggesting freedom, conflict or both.' },
          { term: 'a God who sees', meaning: 'Hagar is a servant and a foreigner, and she is the one who gives God this name. The LORD finds her in the wilderness, where she has run to escape.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 21:8-21', why: 'After Isaac’s birth Hagar and Ishmael are sent away, and God hears Ishmael’s voice in the wilderness.' },
        { ref: 'Galatians 4:22-26', why: 'Paul uses Hagar and Sarah as a picture of two covenants, a reading Genesis itself does not make.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['hagar', 'abraham', 'sarah', 'ishmael', 'god'],
      historyIds: ['marriage-and-heirs', 'women-in-households']
    },
    {
      id: 'promise-of-isaac',
      era: 'patriarchs',
      book: 'Genesis',
      order: 21,
      title: 'A Son Promised to Abraham and Sarah',
      ref: 'Genesis 17:1-18:15',
      quote: 'Sarah your wife will have a son.',
      bibleDate: 'Abram is ninety-nine years old',
      approxDate: null,
      mood: { skyTop: '#2a3a5a', skyBottom: '#e8c27a', hill: '#1a1810', stars: 0.2, sun: true },
      bridge: 'Hagar has given birth to Abram’s son Ishmael, and Abram is eighty-six (Genesis 16:15-16). The next time Genesis records the LORD speaking to Abram, Abram is ninety-nine (Genesis 17:1).',
      summary: 'The LORD appears to Abram at age ninety-nine and tells him to live blamelessly before him. God promises Abram many descendants and renames him Abraham because he will be the father of many nations. God promises to be God to Abraham and his descendants and to give them Canaan (17:1-8).\n\nAs the sign of this covenant, God requires circumcision, the removal of the foreskin, for every male in Abraham’s household, including those born there and those bought from foreigners. Boys are to be circumcised at eight days old (17:9-14). God then renames Sarai Sarah and says she will bear a son. Abraham falls facedown and laughs at the thought that a man of a hundred and a woman of ninety will have a child. Abraham asks God to favor Ishmael. God promises to make Ishmael a great nation, but says the covenant will continue through Sarah’s son Isaac, to be born the following year. After God finishes speaking, Abraham has every male in his household circumcised that same day, including himself and thirteen-year-old Ishmael (17:15-27).\n\nThe LORD appears to Abraham by the oaks of Mamre. Abraham sees three men and offers them food and rest. After they eat, one says he will return at about that time next year and Sarah will have a son. Sarah hears from the tent and laughs to herself because she and Abraham are old. The LORD asks Abraham why Sarah laughed and asks, “Is anything too hard for Yahweh?” Sarah is afraid and denies laughing, but the LORD answers, “No, but you did laugh” (18:1-15).',
      understand: {
        keywords: [
          { term: 'Isaac', meaning: 'The name sounds like the Hebrew word for “he laughs”. Abraham laughs when he hears the promise (Genesis 17:17), Sarah laughs (Genesis 18:12), and after the birth Sarah says, “God has made me laugh” (Genesis 21:6).' },
          { term: 'covenant', meaning: 'A binding promise. In Genesis 15 God made a promise with Abram; here he gives it a sign and renames the two people who carry it. The History tab explains how covenants worked.' },
          { term: 'circumcision', meaning: 'The sign of the covenant, given to every male in the household, including servants and foreigners who joined it. The History tab has more about the practice.' },
          { term: 'three men', meaning: 'Genesis 18:1 says the LORD appeared to Abraham, and then says three men stood there. Readers differ on whether the three are the LORD with two angels, or all three are angels; the next chapter says two angels went on to Sodom (Genesis 19:1).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Hebrews 13:2', why: 'The writer of Hebrews says that by showing hospitality to strangers, some have entertained angels without knowing it.' },
        { ref: 'Romans 4:17-21', why: 'Paul writes that Abraham believed God’s promise even though his own body was as good as dead.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['god', 'abraham', 'sarah', 'isaac', 'ishmael'],
      historyIds: ['circumcision', 'names-and-renaming', 'wells-and-hospitality']
    },
    {
      id: 'isaac-born',
      era: 'patriarchs',
      book: 'Genesis',
      order: 23,
      title: 'Isaac Is Born; Hagar and Ishmael Leave',
      ref: 'Genesis 21:1-21',
      quote: 'God has made me laugh. Everyone who hears will laugh with me.',
      bibleDate: 'Abraham is one hundred years old',
      approxDate: null,
      mood: { skyTop: '#d9a95a', skyBottom: '#fbeac0', hill: '#6a4a2a', stars: 0, sun: true },
      bridge: 'Lot has escaped Sodom, but his story ends sadly: in a cave in the hills, his two daughters have sons by their father, who become the ancestors of the Moabites and the Ammonites (Genesis 19:30-38). Abraham then lives for a while at Gerar, where he again says Sarah is his sister and King Abimelech takes her. God warns Abimelech in a dream to return her, and says Abraham is a prophet who will pray for him (Genesis 20:1-7).',
      summary: 'Sarah bears Abraham a son at the time God promised. Abraham, now a hundred years old, names him Isaac and circumcises him at eight days old. Sarah says, “God has made me laugh. Everyone who hears will laugh with me” (21:1-7).\n\nAbraham holds a feast when Isaac is weaned. Sarah sees Hagar’s son mocking and asks Abraham to send Hagar and her son away because she does not want him to share Isaac’s inheritance. Abraham is distressed because the boy is his son too. God tells Abraham to listen to Sarah because Abraham’s descendants will be named through Isaac. God also promises to make a nation of Hagar’s son because the boy is Abraham’s child (21:8-13).\n\nThe next morning Abraham gives Hagar bread and water and sends her and the boy away. Hagar wanders in the wilderness of Beersheba. When the water runs out, she puts the boy under a bush and sits at a distance, weeping because she cannot bear to see him die. God hears the boy, and God’s angel tells Hagar to lift him up because he will become a great nation. God opens Hagar’s eyes to a well, and she gives the boy water. God is with him as he grows up. He becomes an archer in the wilderness of Paran, and Hagar finds him a wife from Egypt (21:14-21).',
      understand: {
        keywords: [
          { term: 'mocking', meaning: 'The Hebrew verb is related to the word behind Isaac’s name, “he laughs”. Bibles translate it as “mocking”, “laughing” or “playing”, so it is not certain exactly what Sarah saw.' },
          { term: 'heir', meaning: 'In the ancient world the heir received the leading share of the family’s land and standing. Sarah’s fear is that Ishmael, as the older son, might share Isaac’s place. The History tab explains how this worked.' },
          { term: 'a great nation', meaning: 'The same promise that God made about Abraham is now made about Ishmael, so the story shows God caring for the child who is sent away.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Romans 9:6-9', why: 'Paul quotes the line “your offspring will be accounted as from Isaac” to explain who the children of promise are.' },
        { ref: 'Galatians 4:28-31', why: 'Paul calls his readers children of promise like Isaac and quotes Sarah’s words about sending the servant and her son away.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'sarah', 'isaac', 'hagar', 'ishmael', 'god'],
      historyIds: ['marriage-and-heirs', 'women-in-households']
    },
    {
      id: 'sarah-rebekah',
      era: 'patriarchs',
      book: 'Genesis',
      order: 25,
      title: 'Sarah Dies; a Wife for Isaac',
      ref: 'Genesis 23:1-24:67',
      quote: 'I will also draw for your camels, until they have finished drinking.',
      bibleDate: 'Sarah is 127; Isaac is forty when he marries',
      approxDate: null,
      mood: { skyTop: '#1c2a3a', skyBottom: '#d6a070', hill: '#14100c', stars: 0.3, sun: true },
      bridge: 'Abraham’s test on Moriah is over, and Isaac is alive. Afterwards Abraham hears news from his family far away: his brother Nahor has children, and among them is Bethuel, who has a daughter named Rebekah (Genesis 22:20-23). Years pass. This card begins with Sarah’s death.',
      summary: 'Sarah dies at 127 in Hebron. Abraham mourns her and asks the Hittites for a burial place of his own. They offer him a tomb, but Abraham asks to buy the cave at the end of Ephron’s field. Ephron offers the field and cave in front of the people at the city gate. Abraham insists on paying, so when Ephron names a price of four hundred shekels of silver, Abraham weighs out that amount. The field and cave become his, and he buries Sarah there (23:1-20).\n\nAbraham makes the servant in charge of his household swear to find a wife for Isaac among Abraham’s relatives. If the woman refuses to come, the servant is free of the oath, but he must not take Isaac back there. The servant travels with ten camels to the city of Nahor. At the well he asks the LORD for a sign that he has found the right woman: she will offer water both to him and to his camels. Before he finishes praying, Rebekah arrives and does just that. When the servant learns that she is the granddaughter of Abraham’s brother Nahor, he thanks the LORD for leading him to Abraham’s family (24:1-27).\n\nRebekah’s brother Laban welcomes the servant. Before eating, the servant explains his errand and tells how Rebekah answered his prayer. Laban and Bethuel agree to the marriage, saying that the LORD has brought it about. In the morning the family asks Rebekah to stay a little longer, but the servant wants to leave. When they ask Rebekah if she will leave with the servant, she answers, “I will go” (24:28-61). In Canaan, Rebekah sees Isaac in a field. She gets down from her camel, asks the servant who he is, and puts on her veil when she learns it is Isaac. Isaac marries her, loves her, and is comforted after Sarah’s death (24:62-67).',
      understand: {
        keywords: [
          { term: 'Machpelah', meaning: 'The cave and field Abraham buys at Hebron. Sarah, Abraham, Isaac, Rebekah, Leah and Jacob are all buried there. Genesis 23:20 says the field and cave were deeded to Abraham as a burial place.' },
          { term: 'under my thigh', meaning: 'The servant swears an oath by placing his hand under Abraham’s thigh (Genesis 24:2-3, 9). The History tab explains this ancient way of taking a solemn oath.' },
          { term: 'camels', meaning: 'Ten camels carry the gifts, and Rebekah’s generosity in watering them is the sign the servant asks for. The History tab says what is known about how early camels were used.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 25:7-10', why: 'Abraham dies and is buried with Sarah in the cave of Machpelah by Isaac and Ishmael.' },
        { ref: 'Genesis 49:29-32', why: 'Jacob, dying in Egypt, asks to be buried in the same cave beside Abraham, Sarah, Isaac, Rebekah and Leah.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['abraham', 'sarah', 'isaac', 'rebekah', 'laban', 'god'],
      historyIds: ['hittites-of-hebron', 'camels', 'oath-under-the-thigh', 'wells-and-hospitality']
    },
    {
      id: 'jacob-esau',
      era: 'patriarchs',
      book: 'Genesis',
      order: 26,
      title: 'Esau and Jacob: Twins and a Bowl of Stew',
      ref: 'Genesis 25:19-34',
      quote: 'Two nations are in your womb.',
      bibleDate: 'Isaac is sixty when the twins are born',
      approxDate: null,
      mood: { skyTop: '#3a2218', skyBottom: '#c8743a', hill: '#1a0e08', stars: 0.1, sun: true },
      bridge: 'Abraham has died, and God has blessed his son Isaac (Genesis 25:8-11). Ishmael’s twelve sons have been named (Genesis 25:12-18), and Genesis now turns to Isaac’s own family.',
      summary: 'Isaac is forty when he marries Rebekah. She has no children, so Isaac prays for her. The LORD answers, and she becomes pregnant. When the children struggle inside her, Rebekah asks the LORD what is happening. The LORD tells her that two nations will come from her and that “The elder will serve the younger” (25:19-23).\n\nThe first twin is red and hairy, and is named Esau. The second comes out holding Esau’s heel and is named Jacob. Esau grows up to be a hunter, and Jacob lives quietly in tents. Isaac favors Esau because he enjoys the game Esau brings home. Rebekah favors Jacob (25:24-28).\n\nEsau comes in hungry from the field and asks Jacob for some of his red stew. This is why Esau is also called Edom. Jacob asks Esau to sell his birthright, the privileges he has as the firstborn son. Esau says he is about to die and asks what good the birthright will do him. At Jacob’s insistence, Esau swears to give it up. Jacob gives him bread and lentil stew. Esau eats, drinks and goes away. The account says that Esau despised his birthright (25:29-34).',
      understand: {
        keywords: [
          { term: 'birthright', meaning: 'The extra share and leading place that belonged to the firstborn son. Esau gives it up for a single meal. The History tab explains how the birthright and the father’s blessing worked.' },
          { term: 'Jacob', meaning: 'The name is linked to the Hebrew word for “heel”, because he was born holding Esau’s heel. Later Esau says, “Isn’t he rightly named Jacob? For he has supplanted me these two times” (Genesis 27:36).' },
          { term: 'Edom', meaning: 'Esau’s nickname, “red”, becomes the name of the nation that descends from him. The History tab says more about Esau and Edom.' },
          { term: 'the elder will serve the younger', meaning: 'This is God’s word about the two sons before they are born. Genesis does not say that Rebekah or Jacob must act to bring it about.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Hebrews 12:16-17', why: 'The writer of Hebrews warns about Esau, who sold his birthright for a single meal.' },
        { ref: 'Romans 9:10-13', why: 'Paul points to the two unborn twins as an example of God’s choice, quoting that the elder will serve the younger.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['isaac', 'rebekah', 'esau', 'jacob', 'god'],
      historyIds: ['birthright-and-blessing', 'esau-and-edom']
    },
    {
      id: 'isaac-gerar',
      era: 'patriarchs',
      book: 'Genesis',
      order: 27,
      title: 'Isaac in the Land of the Philistines',
      ref: 'Genesis 26:1-33',
      quote: 'I will be with you, and will bless you.',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#2a3a2a', skyBottom: '#d8c27a', hill: '#14180c', stars: 0.1, sun: true },
      bridge: 'Esau has sold his birthright to Jacob for a bowl of stew (Genesis 25:34). Genesis then shows Isaac as a grown man with his own story, and it begins with a famine, like the one in Abraham’s day (Genesis 26:1).',
      summary: 'A famine brings Isaac to Gerar, where Abimelech rules the Philistines. The LORD tells Isaac to stay in the land instead of going to Egypt and repeats the promise made to Abraham: Isaac’s descendants will receive the land, and all nations will be blessed through them (26:1-6).\n\nIsaac fears the men of Gerar will kill him to take Rebekah, so he says she is his sister. Abimelech sees Isaac caressing her and realizes she is his wife. He confronts Isaac about the lie, saying that one of his people might have slept with Rebekah and brought guilt on them all. Abimelech orders that anyone who harms either Isaac or Rebekah will be put to death (26:7-11).\n\nThe LORD blesses Isaac, whose crops and herds prosper. The Philistines envy him, and Abimelech tells him to leave because he has grown too powerful. Isaac moves to the valley of Gerar and reopens wells dug in Abraham’s day that the Philistines filled in after Abraham died. When the local herders claim the first new well, Isaac names it Esek because of the quarrel. They argue over the next well too, so he calls it Sitnah. No one quarrels over the next one, so he calls it Rehoboth, saying that the LORD has made room for them (26:12-22).\n\nAt Beersheba the LORD appears to Isaac and promises to be with him and bless him. Isaac builds an altar, and his servants dig a well. Abimelech comes to ask Isaac to make an agreement and do his people no harm. He says he has seen that the LORD is with Isaac. They eat together, swear an oath the next morning and part in peace. That day Isaac’s servants report finding water. Isaac names the well Shibah, which the account links to the city’s name, Beersheba (26:23-33).',
      understand: {
        keywords: [
          { term: 'my sister', meaning: 'Isaac says what his father said about Sarah. Genesis tells three stories like this: Abraham in Egypt (Genesis 12:10-13), Abraham in Gerar (Genesis 20:1-2) and Isaac in Gerar here. In each story a ruler learns that the woman is married. Abraham and Isaac both say they were afraid of being killed (Genesis 12:12, 20:11, 26:7).' },
          { term: 'wells', meaning: 'In a dry land, digging a well gave a family a lasting claim on the land around it, so the quarrels over them are about more than water. The History tab explains why wells mattered so much.' },
          { term: 'Philistines', meaning: 'Genesis calls Abimelech “king of the Philistines”. The History tab tells how this fits with the Philistines known from later history.' }
        ],
        views: [
          { name: 'Three separate events', summary: 'Many readers take these as three real events. They note that the situation repeats naturally: a family of travelers is afraid of local rulers and the same fear leads to the same lie.' },
          { name: 'One story told three times', summary: 'Others think the three stories are different tellings of a single memory, handed down in different forms. Genesis itself does not say which.' }
        ]
      },
      connect: [
        { ref: 'Genesis 12:10-13', why: 'Abraham made the same claim about Sarah when famine drove him into Egypt.' },
        { ref: 'Genesis 22:15-18', why: 'After Moriah the LORD gave Abraham the same promise: through his offspring all nations of the earth will be blessed.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['isaac', 'rebekah', 'abimelech', 'god'],
      historyIds: ['philistines-in-genesis', 'wells-and-hospitality']
    },
    {
      id: 'stolen-blessing',
      era: 'patriarchs',
      book: 'Genesis',
      order: 28,
      title: 'Jacob Takes Esau’s Blessing',
      ref: 'Genesis 27:1-45',
      quote: 'The voice is Jacob’s voice, but the hands are the hands of Esau.',
      bibleDate: 'Isaac is old and nearly blind',
      approxDate: null,
      mood: { skyTop: '#1a1216', skyBottom: '#6a3a2a', hill: '#0a0608', stars: 0.2, sun: false },
      bridge: 'Isaac has settled at Beersheba and made peace with King Abimelech (Genesis 26:23-33). Esau marries two Hittite women, which makes life bitter for Isaac and Rebekah (Genesis 26:34-35). Isaac is now old, and his eyes are so dim that he cannot see. He decides it is time to give his blessing.',
      summary: 'Isaac is old and cannot see. He asks his older son Esau to hunt and prepare the food he loves so that he can bless Esau before he dies. Rebekah overhears and tells Jacob to bring her two young goats. She will cook them for Isaac so Jacob can take the meal in and receive the blessing. Jacob fears that Isaac will feel his smooth skin and curse him for the deception. Rebekah says she will take the curse herself. She cooks the meal, dresses Jacob in Esau’s clothes and covers Jacob’s smooth hands and neck with goatskins (27:1-17).\n\nJacob claims to be Esau. Isaac asks how he found game so quickly, and Jacob says the LORD gave him success. Isaac feels Jacob’s hands and says, “The voice is Jacob’s voice, but the hands are the hands of Esau.” Isaac eats and drinks. He asks for a kiss and smells Esau’s clothes when Jacob comes near. Isaac blesses Jacob with fertile land, plentiful food and rule over his brothers (27:18-29).\n\nEsau returns with his own meal just after Jacob leaves. When Isaac realizes what happened, he trembles but says that the man he blessed will remain blessed. Esau weeps and begs for a blessing too. Isaac tells Esau that he will live by his sword and serve his brother until he breaks free. Esau hates Jacob for taking the blessing and plans to kill him after Isaac dies. When Rebekah hears of the plan, she tells Jacob to go to her brother Laban in Haran until Esau’s anger passes (27:30-45).',
      understand: {
        keywords: [
          { term: 'blessing', meaning: 'A spoken blessing from a father was understood to be binding. When Isaac realizes whom he blessed, he says the blessing will stand (Genesis 27:33). The History tab explains the birthright and blessing together.' },
          { term: 'deceit', meaning: 'Genesis does not hide what Jacob and Rebekah do. Isaac tells Esau, “Your brother came with deceit” (Genesis 27:35), and the Bible does not excuse it.' },
          { term: 'supplanted', meaning: 'The word echoes Jacob’s name: Esau says he has been twice tricked by a man named “heel-grabber”.' }
        ],
        views: [
          { name: 'God’s plan, human wrongdoing', summary: 'Some readers point to God’s earlier word that the elder would serve the younger (Genesis 25:23). They see the promise moving forward even through wrong choices, and note that Genesis shows the cost: Jacob has to flee, and is later deceived himself by Laban.' },
          { name: 'A family divided by favorites', summary: 'Others stress that each parent had a favorite (Genesis 25:28). On this reading the story shows how favoritism leads a family into lies and hatred.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:20', why: 'Hebrews says that by faith Isaac blessed Jacob and Esau concerning things to come.' },
        { ref: 'Genesis 29:23-25', why: 'Jacob the deceiver is deceived in turn when Laban gives him Leah in the dark instead of Rachel.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['isaac', 'rebekah', 'esau', 'jacob'],
      historyIds: ['birthright-and-blessing', 'esau-and-edom']
    },
    {
      id: 'leaving-laban',
      era: 'patriarchs',
      book: 'Genesis',
      order: 31,
      title: 'Jacob Leaves Laban',
      ref: 'Genesis 31:1-55',
      quote: 'These twenty years I have been with you.',
      bibleDate: 'After twenty years in Laban’s house',
      approxDate: null,
      mood: { skyTop: '#202a3a', skyBottom: '#9a8a6a', hill: '#10100c', stars: 0.4, sun: false },
      bridge: 'Jacob has married Leah and Rachel and has eleven sons and a daughter. After Rachel bears Joseph, Jacob asks Laban to let him go home. Laban asks him to name his wages, and the two make a deal about the flocks, and Jacob’s flocks grow large (Genesis 30:25-43). Now Laban’s sons complain, and Laban’s face is not toward Jacob as it was before.',
      summary: 'Laban’s sons accuse Jacob of gaining his wealth at their father’s expense, and Jacob sees that Laban’s attitude has changed. The LORD tells Jacob to return to his relatives. Jacob tells Rachel and Leah that their father kept changing his wages but God protected him and told him to leave. They tell Jacob to do what God says. Jacob leaves without telling Laban, taking his family, animals and possessions. While Laban is away shearing sheep, Rachel steals his household gods (31:1-21).\n\nLaban pursues Jacob and catches up in Gilead. God warns Laban in a dream to be careful what he says to Jacob. Laban asks why Jacob left in secret and why he stole Laban’s gods. Jacob says he feared Laban would take his daughters back by force. Unaware that Rachel stole the gods, Jacob says anyone found with them must die. Rachel hides them in her camel saddle, sits on it and tells Laban she cannot get up because she is having her period. Laban searches but finds nothing (31:22-35).\n\nJacob is angry after the search. He reminds Laban that he worked for him for twenty years, that Laban repeatedly changed his wages, and that God kept Laban from sending him away empty-handed. Laban proposes an agreement. They pile up stones as a witness to their promise that neither will cross over to harm the other. Laban calls the heap Jegar Sahadutha and Jacob calls it Galeed. It is also called Mizpah because Laban asks the LORD to watch between them when they are apart. Laban calls God to witness if Jacob mistreats his daughters or takes other wives. Jacob swears an oath, offers a sacrifice, and shares a meal with his relatives. Laban blesses his family and leaves the next morning (31:36-55).',
      understand: {
        keywords: [
          { term: 'household gods', meaning: 'The Hebrew word teraphim refers to images that could be kept in a household. Rachel takes her father’s images and hides them in her camel’s saddle (31:19, 34).' },
          { term: 'Mizpah', meaning: 'The word means a “watchpost”. Laban calls on the LORD to watch them when they are apart, especially over Jacob’s treatment of Laban’s daughters (31:49-50).' },
          { term: 'the fear of Isaac', meaning: 'An unusual title for God that Jacob uses twice (Genesis 31:42, 53). It points to the God whom Isaac reveres.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 28:20-22', why: 'Jacob’s vow at Bethel links his safe return with worship of the LORD. In Genesis 31:13, the God of Bethel tells him to return home.' },
        { ref: 'Hosea 12:12', why: 'The prophet Hosea recalls that Jacob fled to the field of Aram and served for a wife.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['jacob', 'laban', 'rachel', 'leah', 'god'],
      historyIds: ['bride-price-and-household-gods', 'shepherds-contracts']
    },
    {
      id: 'esau-meets',
      era: 'patriarchs',
      book: 'Genesis',
      order: 33,
      title: 'Jacob Meets Esau Again',
      ref: 'Genesis 33:1-20',
      quote: 'I have enough, my brother; let that which you have be yours.',
      bibleDate: 'The morning after Peniel',
      approxDate: null,
      mood: { skyTop: '#3a3a5a', skyBottom: '#f0c890', hill: '#2a2018', stars: 0.05, sun: true },
      bridge: 'All night Jacob has wrestled with a mysterious man and been given a new name, Israel. Now it is morning, he is limping, and he lifts his eyes to see Esau coming (Genesis 32:22-32; 33:1). Twenty years ago Jacob fled from Esau’s anger (Genesis 27:41-43).',
      summary: 'Jacob sees Esau coming with four hundred men. He groups his children with their mothers and goes ahead of them, bowing to the ground seven times. Esau runs to embrace and kiss him, and both men weep. Esau asks who the women and children are. Jacob says God has given him the children, and the families come forward and bow (33:1-7).\n\nEsau asks about the company he met on the way. Jacob says he sent them to gain Esau’s favor. Esau says he already has enough and tells Jacob to keep his gift. Jacob urges him to take it because Esau has welcomed him and God has provided plenty for him. Esau accepts (33:8-11).\n\nEsau offers to travel with Jacob, but Jacob says the children and the nursing animals need to move slowly. Esau offers to leave some men with him, and Jacob declines. Esau heads back to Seir. Jacob goes to a place where he builds himself a house and makes shelters for his livestock. The place is called Succoth because of those shelters. At Shechem, Jacob buys the ground where he has pitched his tent and names the altar he sets up El Elohe Israel (33:12-20).',
      understand: {
        keywords: [
          { term: 'bowed seven times', meaning: 'A way of showing great respect to a ruler or elder. Jacob, who once took his brother’s blessing, now bows before him.' },
          { term: 'the face of God', meaning: 'Jacob has just said at Peniel, “I have seen God face to face” (Genesis 32:30). Here Jacob tells Esau that seeing his face after being welcomed is like seeing God’s face.' },
          { term: 'Seir', meaning: 'The hill country south of the Dead Sea where Esau settles. It becomes the land of Edom. The History tab tells more.' }
        ],
        views: [
          { name: 'Genuine reconciliation', summary: 'Many readers see a real forgiveness: Esau runs, embraces and weeps, and says he has enough.' },
          { name: 'Careful distance', summary: 'Others note that Jacob declines Esau’s offer to travel together and goes his own way. Jacob says he needs to travel at the pace of the children and the livestock. Readers differ on what their separate routes suggest about the reconciliation.' }
        ]
      },
      connect: [
        { ref: 'Genesis 32:13-21', why: 'Jacob sends a large gift ahead to Esau, saying he will try to appease him with the present.' },
        { ref: 'Genesis 36:6-8', why: 'Genesis later tells how Esau settles in the hill country of Seir, away from his brother.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['jacob', 'esau', 'rachel', 'leah', 'joseph'],
      historyIds: ['esau-and-edom', 'altars-and-offerings']
    },
    {
      id: 'brothers-to-egypt',
      era: 'patriarchs',
      book: 'Genesis',
      order: 38,
      title: 'The Brothers Go Down to Egypt',
      ref: 'Genesis 42:1-44:34',
      quote: 'please let your servant stay instead of the boy',
      bibleDate: 'During the seven years of famine',
      approxDate: null,
      mood: { skyTop: '#2a2210', skyBottom: '#d8a840', hill: '#1a1408', stars: 0.1, sun: true },
      bridge: 'The seven years of famine have begun, as Joseph said they would, and people from every country are coming to Egypt to buy grain from him (Genesis 41:54-57). The famine has reached Canaan too, where Jacob and his other sons live (Genesis 42:5).',
      summary: 'Famine reaches Canaan, so Jacob sends ten of his sons to Egypt to buy grain. Jacob keeps Benjamin home because he fears harm may come to him. In Egypt the brothers bow before Joseph, the governor, without recognizing him. Joseph recognizes them and remembers his dreams. He accuses them of spying. They say they are twelve brothers, one of whom is gone, with the youngest still at home. Joseph puts them in custody for three days and then tells them to bring their youngest brother back to prove they are telling the truth (42:1-20).\n\nThe brothers blame their trouble on what they did to Joseph. They speak freely because they think Joseph needs the interpreter to understand them. Joseph turns away and weeps. He keeps Simeon in custody and sends the others home with grain, secretly returning their money in their sacks. The brothers and Jacob are afraid when they find it. Jacob refuses to send Benjamin because he believes Benjamin’s brother is dead and fears losing him too (42:21-38).\n\nWhen the food runs out, Judah says they cannot go back without Benjamin and promises to take responsibility for bringing him home. Jacob agrees and sends the brothers with a gift and enough money to repay what was returned and buy more grain. Joseph sees Benjamin and invites the brothers to a meal. They fear a trap over the money, but Joseph’s steward reassures them and brings out Simeon. When Joseph sees Benjamin at the meal, he goes to his room to weep, then returns and has the meal served (43:1-34).\n\nJoseph orders his steward to hide his silver cup in Benjamin’s sack and accuse the brothers of stealing it. The brothers protest their innocence, but the steward finds the cup in Benjamin’s sack. The brothers return to Joseph, who says Benjamin alone must stay as his slave. Judah explains that their father could die of grief if Benjamin does not come home. Because Judah promised to bring Benjamin back, he offers to stay as Joseph’s slave in his place (44:1-34).',
      understand: {
        keywords: [
          { term: 'spies', meaning: 'Joseph accuses them of coming to see “the nakedness of the land”, meaning its weak points. It is a way to put pressure on them and to make them bring Benjamin.' },
          { term: 'collateral', meaning: 'Judah offers himself as a guarantee for Benjamin: if he does not bring him back, he will bear the blame (Genesis 43:9; 44:32). This is the turning point of the story: the brother who suggested selling Joseph (Genesis 37:26-27) now offers himself in place of another.' },
          { term: 'the silver cup', meaning: 'Joseph’s steward says Joseph uses the cup for divination (Genesis 44:5). Genesis does not say whether Joseph really did, or was playing the role of an Egyptian official.' }
        ],
        views: [
          { name: 'A test of change', summary: 'Many readers think Joseph is testing whether his brothers have changed: whether they will abandon another son of Rachel, as they once abandoned him. Judah’s offer to take Benjamin’s place answers that.' },
          { name: 'Joseph’s own feelings', summary: 'Others stress that Joseph is also struggling: he turns away to weep (Genesis 42:24; 43:30), which suggests the test is hard for him too.' }
        ]
      },
      connect: [
        { ref: 'Genesis 37:5-11', why: 'Joseph’s dreams of his brothers bowing down to him begin to come true as they bow before the governor.' },
        { ref: 'Genesis 49:8-12', why: 'In Jacob’s final blessing, Judah is given a leading place among his brothers.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['joseph', 'judah', 'jacob', 'reuben', 'simeon', 'benjamin'],
      historyIds: ['egypt-and-famine', 'silver-by-weight']
    },
    {
      id: 'jacob-to-egypt',
      era: 'patriarchs',
      book: 'Genesis',
      order: 40,
      title: 'Jacob Goes Down to Egypt',
      ref: 'Genesis 46:1-47:31',
      quote: 'Don’t be afraid to go down into Egypt, for there I will make of you a great nation.',
      bibleDate: 'Jacob is one hundred thirty years old',
      approxDate: null,
      mood: { skyTop: '#1a1a2e', skyBottom: '#7a6a8a', hill: '#0c0a14', stars: 0.5, sun: false },
      bridge: 'Jacob has heard that Joseph is alive and has seen the wagons sent to carry him. He says that he will go and see his son before he dies (Genesis 45:26-28).',
      summary: 'On his way to Egypt, Jacob offers sacrifices at Beersheba. God speaks to him in a vision and tells him to go to Egypt without fear because God will make him a great nation there. God promises to go with Jacob and bring him back. Jacob’s family takes Pharaoh’s wagons and brings its livestock and possessions. The family list counts sixty-six of Jacob’s descendants who travel with him, excluding his sons’ wives, and seventy in his household altogether, including Joseph and his sons in Egypt (46:1-27).\n\nJacob sends Judah ahead to Goshen. Joseph comes out in his chariot, embraces his father and weeps. Joseph tells the family to explain to Pharaoh that they keep livestock so they can live in Goshen, because the Egyptians despise shepherds (46:28-34). Five brothers tell Pharaoh there is no pasture in Canaan because of the famine and ask to stay in Goshen. Pharaoh agrees. Jacob blesses Pharaoh and tells him that he is 130 years old. Joseph settles his family where Pharaoh directs and gives them food (47:1-12).\n\nThe famine is so severe that people spend all their money buying grain. The Egyptians then trade their livestock for food. With no money or livestock left, they offer themselves and their land to Pharaoh in exchange for food and seed. Joseph buys the land for Pharaoh, except for the priests’ land because Pharaoh provides for them already. Joseph gives the people seed and requires them to give Pharaoh one fifth of each harvest. The people say he has saved their lives. Jacob’s family gains property and grows in number in Goshen (47:13-27).\n\nJacob lives in Egypt seventeen years, and the years of his life are 147. When his death is near he has Joseph swear to bury him with his fathers and not in Egypt (47:28-31).',
      understand: {
        keywords: [
          { term: 'Goshen', meaning: 'A region of the eastern Nile Delta, good for grazing. The History tab explains what is known about the area and its link to Avaris.' },
          { term: 'seventy', meaning: 'Genesis 46:27 and Exodus 1:5 both count seventy members of Jacob’s house who came into Egypt. In Acts 7:14, Stephen says seventy-five, and readers explain the difference in different ways.' },
          { term: 'an abomination to the Egyptians', meaning: 'Genesis says shepherds were disliked by the Egyptians (Genesis 46:34). This gives Joseph’s family a reason to live apart, and it is part of why they keep their identity in Goshen.' }
        ],
        views: [
          { name: 'A wise rescue', summary: 'Some readers see Joseph’s plan for the famine as a wise and merciful one that saved the people’s lives, as the people themselves say (Genesis 47:25).' },
          { name: 'A heavy price', summary: 'Others note that the people lose their money, their animals and their land, and become Pharaoh’s servants. Exodus 1 shows a later Egypt turning against Israel, though Genesis does not link the two directly.' }
        ]
      },
      connect: [
        { ref: 'Exodus 1:1-7', why: 'Exodus begins by listing the sons of Israel who came into Egypt, seventy in all, and says they became very numerous.' },
        { ref: 'Genesis 15:13-16', why: 'Long before, God told Abram that his descendants would be foreigners in a land that was not theirs, and that they would come out again.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Genesis 46:27 in the World English Bible totals the household of Jacob that came to Egypt at seventy. The Greek Septuagint gives seventy-five, because it lists extra descendants of Joseph in Genesis 46:20, and Stephen also says seventy-five in Acts 7:14. The two totals therefore appear in different ancient forms of the family list. The text does not say which is older, and the two counts may simply count different groups. This item rests on the World English Bible and an English translation of the Septuagint, as summarised in a fact-check, not on the Hebrew and Greek editions.' }
      ],
      entryIds: [],
      keyFigureIds: ['jacob', 'joseph', 'pharaoh-of-joseph', 'god'],
      historyIds: ['goshen-and-avaris', 'egypt-and-famine', 'pharaohs-court']
    },
    {
      id: 'joseph-dies',
      era: 'patriarchs',
      book: 'Genesis',
      order: 42,
      title: 'Joseph’s Last Words',
      ref: 'Genesis 50:22-26',
      quote: 'God will surely visit you, and you shall carry up my bones from here.',
      bibleDate: 'Joseph dies at one hundred ten',
      approxDate: null,
      mood: { skyTop: '#16161e', skyBottom: '#4a4a5a', hill: '#08080c', stars: 0.6, sun: false },
      bridge: 'Jacob has died, and Joseph and his brothers have buried him in Canaan. Afterward the brothers fear revenge and ask Joseph to forgive them. Joseph reassures them and promises to care for them (Genesis 50:12-21). Genesis now closes with the last scene of Joseph’s life.',
      summary: 'Joseph lives in Egypt with his father’s household and sees several generations of his family (50:22-23). As he is dying, Joseph tells his brothers that God will bring them out of Egypt to the land promised to Abraham, Isaac and Jacob. Because Joseph expects God to bring them out, he makes the Israelites swear to carry his bones with them when they go. Joseph dies at 110. His body is embalmed and placed in a coffin in Egypt (50:24-26).',
      understand: {
        keywords: [
          { term: 'visit', meaning: 'When God “visits” people in the Bible, he comes to act for them. The same verb is used when the LORD “visited” Sarah and she bore Isaac (Genesis 21:1).' },
          { term: 'carry up my bones', meaning: 'Joseph asks for his remains to be taken out of Egypt when God brings Israel out. This is why the story reaches forward to Exodus: Exodus 13:19 says Moses took Joseph’s bones with him.' },
          { term: 'a coffin in Egypt', meaning: 'Genesis ends with Israel’s family in Egypt, not in the promised land. The promise to Abraham about the land is still waiting for its fulfillment.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Exodus 13:19', why: 'When Israel leaves Egypt, Moses takes the bones of Joseph with him, because Joseph had made the sons of Israel swear to do so.' },
        { ref: 'Joshua 24:32', why: 'Joseph’s bones, brought up from Egypt, are buried at Shechem in the land Jacob had bought.' },
        { ref: 'Hebrews 11:22', why: 'Hebrews says that by faith Joseph, near the end of his life, spoke of Israel’s leaving Egypt and gave instructions about his bones.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Genesis 50:22 and 50:26 say that Joseph lived 110 years. In Egyptian writing, 110 was the ideal length of a long and blessed life. An article by the Egyptologist Grigorios Kontopoulos, published by the American Schools of Oriental Research in 2018, says that several texts from Egypt’s dynastic period, including the Middle Kingdom Papyrus Westcar (about 2000 BC), show that 110 years seemed to be the ideal lifespan. The article does not mention Joseph, and it does not name the passage behind its summary. The figure does not show that Joseph lived that long, or that he lived at all. It shows only that a number the Egyptians would have recognised as a full life is the one Genesis gives. Other writers link the two, but I did not verify their work. This rests on one summary article, not on the Egyptian texts.' }
      ],
      entryIds: [],
      keyFigureIds: ['joseph', 'ephraim', 'manasseh', 'god'],
      historyIds: ['embalming-and-burial']
    }
  ];

  // In the browser this file appends itself to BT.moments (see index.html); in Node, data/moments.js reads it.
  if (typeof module !== 'undefined') module.exports = { moments };
  else window.BT.moments = window.BT.moments.concat(moments);
})();
