(function () {
  // Wiki entries: people, places, terms and themes. Every entry cites Bible references.
  const entries = [
    {
      id: 'god-elohim', type: 'term', name: 'God (Elohim)',
      summary: 'Elohim is a Hebrew word that can mean God or gods, depending on the context. In Genesis 1 it refers to God and takes singular verbs. Some grammarians describe this use as an intensive plural or a plural of majesty. Christians understand God as Trinity from their reading of Scripture as a whole. The Hebrew form by itself does not establish that doctrine.',
      refs: ['Genesis 1:1', 'Deuteronomy 6:4'], seeAlso: ['let-us-make']
    },
    {
      id: 'bara', type: 'term', name: 'Created (bara)',
      summary: 'The Hebrew verb bara marks God’s creating at three key points in Genesis 1: the heavens and the earth (1:1), the sea creatures and birds (1:21) and humankind (1:27). In the sense ‘create,’ the verb describes God’s action and usually leaves the materials unstated. The same Hebrew spelling also occurs with a different sense, ‘clear’ or ‘cut down,’ as in Joshua 17:15, 18. Other verbs in the chapter, such as “made,” can also be used of people.',
      refs: ['Genesis 1:1', 'Genesis 1:21', 'Genesis 1:27'], seeAlso: ['image-of-god']
    },
    {
      id: 'heavens-and-earth', type: 'theme', name: 'The heavens and the earth',
      summary: 'A Hebrew way of saying “everything”: the sky-realm and the earth-realm together. It appears in 1:1 and again in 2:1 and 2:4, framing the creation week.',
      refs: ['Genesis 1:1', 'Genesis 2:1', 'Genesis 2:4'], seeAlso: ['bara']
    },
    {
      id: 'tohu-bohu', type: 'term', name: 'Formless and empty (tohu wabohu)',
      summary: 'The phrase describes an earth not yet shaped (tohu) or filled (bohu). Isaiah 45:18 contrasts tohu, here a waste, with land formed to be inhabited. In Genesis 1:2 the phrase describes the earth’s condition without saying that it had been ruined. Jeremiah 4:23 reuses the phrase for a land returned to chaos. In Genesis, Days 1–3 give form and Days 4–6 fill.',
      refs: ['Genesis 1:2', 'Isaiah 45:18', 'Jeremiah 4:23'], seeAlso: ['the-deep']
    },
    {
      id: 'the-deep', type: 'term', name: 'The deep (tehom)',
      summary: 'Tehom is the ocean-like primeval water of Genesis 1:2, dark and untamed but under God’s control. It is a word related to Babylon’s Tiamat, though scholars disagree about whether Genesis is borrowing from or answering the myth. Psalm 104:6 says God covered the earth with the deep as with a garment.',
      refs: ['Genesis 1:2', 'Psalm 104:6'], seeAlso: ['tohu-bohu', 'spirit-of-god']
    },
    {
      id: 'spirit-of-god', type: 'term', name: 'The Spirit of God',
      summary: 'The World English Bible says God’s Spirit hovers over the waters in Genesis 1:2. Some translations read the Hebrew as a wind from God. Deuteronomy 32:11 uses the same hovering verb of an eagle fluttering over its young. The Spirit appears again as the giver of life in Job 33:4 and Psalm 104:30. Christians see this as the first appearance of the Holy Spirit in Scripture.',
      refs: ['Genesis 1:2', 'Deuteronomy 32:11', 'Job 33:4', 'Psalm 104:30'], seeAlso: ['word-of-god', 'the-deep']
    },
    {
      id: 'word-of-god', type: 'theme', name: 'God creates by speaking',
      summary: 'God speaks repeatedly in Genesis 1. Several of his commands are followed by the words “and it was so.” Psalm 33:6 and Hebrews 11:3 sum it up: creation came by God’s word. John 1:1–3 presents the Word as present with God at creation. Later in the chapter the Word becomes flesh, and the passage names Jesus Christ (1:14–17).',
      refs: ['Genesis 1:3', 'Psalm 33:6', 'Hebrews 11:3', 'John 1:1-3'], seeAlso: ['light', 'spirit-of-god']
    },
    {
      id: 'light', type: 'theme', name: 'Light',
      summary: 'The first thing God speaks into being. Scripture uses light for God’s presence, truth and life: God covers himself with light (Psalm 104:2), Jesus says “I am the light of the world” (John 8:12), and Paul compares the first creation of light with God shining in people’s hearts (2 Corinthians 4:6). The Bible ends with God himself as the light (Revelation 22:5).',
      refs: ['Genesis 1:3', 'Psalm 104:2', 'John 8:12', '2 Corinthians 4:6', 'Revelation 22:5'], seeAlso: ['word-of-god', 'lights']
    },
    {
      id: 'evening-morning', type: 'term', name: 'Evening and morning',
      summary: 'The refrain that closes each of Days 1–6. It puts the evening first, which matches later Israelite practice of reckoning the day from sunset (Leviticus 23:32). The refrain is missing for the seventh day.',
      refs: ['Genesis 1:5', 'Leviticus 23:32'], seeAlso: ['day-yom', 'sabbath']
    },
    {
      id: 'day-yom', type: 'term', name: 'Day (yom)',
      summary: 'Hebrew yom can mean the daylight period (1:5), an ordinary day, or a longer span: Genesis 2:4 speaks of “the day that Yahweh God made the earth and the heavens” as a broad expression for the time when God made the earth and the heavens. How the six days of Genesis 1 are meant (24-hour days, long ages, a literary frame, or God’s workdays in analogy) is one of the most debated questions. See the views on Day 1.',
      refs: ['Genesis 1:5', 'Genesis 2:4', 'Exodus 20:11'], seeAlso: ['evening-morning', 'sabbath']
    },
    {
      id: 'expanse', type: 'term', name: 'Expanse (raqia)',
      summary: 'The Hebrew raqia comes from a verb meaning to beat out or spread, as when metal is hammered thin. The World English Bible uses “expanse,” and some older translations use “firmament.” God calls it “sky” (1:8) and Isaiah 40:22 says he stretches it out like a curtain. Whether it is a solid vault or the open sky is debated. See Day 2.',
      refs: ['Genesis 1:6-8', 'Psalm 19:1', 'Isaiah 40:22'], seeAlso: ['waters-above']
    },
    {
      id: 'waters-above', type: 'theme', name: 'The waters above',
      summary: 'Day 2 separates the waters under the expanse from the waters above it. Psalm 148:4 calls on the waters above the heavens to praise the LORD, and Genesis 7:11 says that “the sky’s windows opened” in the flood. Interpreters take the waters above as clouds and rain, as a vault holding back a cosmic ocean in ancient cosmology, or in other ways. See Day 2.',
      refs: ['Genesis 1:7', 'Psalm 148:4', 'Genesis 7:11'], seeAlso: ['expanse']
    },
    {
      id: 'kinds', type: 'term', name: 'After their kind',
      summary: 'A repeated phrase in Days 3, 5 and 6: plants, sea creatures, birds and land animals are described as appearing “after their kind.” It marks order and distinct created categories in the text. How the Hebrew “kind” (min) lines up with modern biological groupings is debated.',
      refs: ['Genesis 1:11', 'Genesis 1:21', 'Genesis 1:24'], seeAlso: ['blessing']
    },
    {
      id: 'lights', type: 'theme', name: 'Lights to mark seasons',
      summary: 'Day 4’s lights rule the day and night and serve as “signs to mark seasons, days, and years.” The Hebrew for seasons (moedim) is also the word for Israel’s appointed festivals. Psalm 136:7-9 celebrates the same lights, and Deuteronomy 4:19 warns Israel not to worship them.',
      refs: ['Genesis 1:14', 'Psalm 136:7-9', 'Deuteronomy 4:19'], seeAlso: ['light']
    },
    {
      id: 'sea-creatures', type: 'term', name: 'Large sea creatures (tanninim)',
      summary: 'The tanninim are made on Day 5 simply as creatures of God. Elsewhere the same word is used for sea monsters, as in Psalm 74:13, where God’s victory over them and over Leviathan (Psalm 74:14) is celebrated. In Genesis they are God’s creation, not a rival power.',
      refs: ['Genesis 1:21', 'Psalm 74:13-14', 'Psalm 148:7'], seeAlso: ['blessing']
    },
    {
      id: 'blessing', type: 'theme', name: 'Blessing and fruitfulness',
      summary: 'God’s first blessing in Scripture (1:22) is for fish and birds: be fruitful and multiply. He repeats it for humankind (1:28) and again after the flood (9:1). Blessing here means God-given power to flourish and fill.',
      refs: ['Genesis 1:22', 'Genesis 1:28', 'Genesis 9:1'], seeAlso: ['dominion', 'kinds']
    },
    {
      id: 'image-of-god', type: 'theme', name: 'The image of God',
      summary: 'Humankind, male and female, is made “in his own image” (1:27), a status repeated in Genesis 5:1, used in Genesis 9:6 to protect human life and in James 3:9 to forbid cursing people. Interpreters stress a royal role (representing God’s rule), relationship with God, or capacities such as reason, will and morality, and many combine them. Colossians 1:15 calls Christ “the image of the invisible God.”',
      refs: ['Genesis 1:26-27', 'Genesis 5:1', 'Genesis 9:6', 'James 3:9', 'Colossians 1:15'], seeAlso: ['dominion', 'let-us-make', 'bara']
    },
    {
      id: 'dominion', type: 'theme', name: 'Dominion',
      summary: 'Humans are told to have dominion over fish, birds, livestock and “all the earth” and to subdue it (1:26, 28). Psalm 8:6 celebrates this. Many readers see it as a king’s caring rule as God’s representative, not exploitation: Genesis 2:15 pairs it with working and keeping the garden.',
      refs: ['Genesis 1:26', 'Genesis 1:28', 'Psalm 8:6', 'Genesis 2:15'], seeAlso: ['image-of-god', 'blessing']
    },
    {
      id: 'let-us-make', type: 'term', name: '“Let us make”',
      summary: 'God speaks in the plural in Genesis 1:26, 3:22 and 11:7. Some readers hear him addressing a heavenly court, as in Isaiah 6:8. Others hear deliberation, and some Christians see an anticipation of the Trinity. A royal ‘we’ is another proposal, though clear biblical Hebrew parallels for this use of a plural verb are lacking.',
      refs: ['Genesis 1:26', 'Genesis 3:22', 'Genesis 11:7', 'Isaiah 6:8'], seeAlso: ['god-elohim', 'image-of-god']
    },
    {
      id: 'very-good', type: 'theme', name: 'It was very good',
      summary: 'After most stages God sees that it is good (Day 2 is the exception in the Hebrew text). After humankind and the whole week he sees that “it was very good” (1:31). Paul draws on this when he says everything created by God is good (1 Timothy 4:4). The goodness of creation sets up the Bible’s later story of what goes wrong and how it is restored.',
      refs: ['Genesis 1:31', '1 Timothy 4:4'], seeAlso: ['sabbath']
    },
    {
      id: 'sabbath', type: 'theme', name: 'Sabbath and the seventh day',
      summary: 'On the seventh day God rests, blesses the day and makes it holy, the first use of “holy” in the Bible. Exodus 20:8-11 grounds Israel’s Sabbath in this pattern, Jesus says the Sabbath was made for man (Mark 2:27), and Hebrews 4:9-10 speaks of a Sabbath rest still to come for God’s people. Whether “rest” means ceasing or taking up rule over a finished creation is discussed. See Day 7.',
      refs: ['Genesis 2:1-3', 'Exodus 20:8-11', 'Mark 2:27', 'Hebrews 4:9-10'], seeAlso: ['evening-morning', 'day-yom', 'very-good']
    },
    {
      id: 'lord-god', type: 'term', name: 'The LORD God (Yahweh Elohim)',
      summary: 'Genesis 2:4 first joins God’s personal name (YHWH, “Yahweh” in the World English Bible, printed LORD in many English Bibles) with Elohim. Exodus 3:14-15 connects the name with “I AM WHO I AM.” Genesis 1:1–2:3 uses Elohim. From 2:4 the narrator generally uses the combined name Yahweh Elohim, while the serpent and the woman say ‘God’ in Genesis 3. Critical scholars link the change to different sources, and many others to a change of emphasis from Creator to covenant God.',
      refs: ['Genesis 2:4', 'Exodus 3:14-15'], seeAlso: ['god-elohim']
    },
    {
      id: 'breath-of-life', type: 'term', name: 'Breath of life',
      summary: 'God breathes into the man’s nostrils and he becomes a living soul (2:7). The flood account describes people and other land creatures as having “the breath of the spirit of life” (Genesis 7:21–22), so the breath marks the gift of life, while the image of God sets humans apart. Job 33:4 says the Spirit of God and the breath of the Almighty give him life.',
      refs: ['Genesis 2:7', 'Genesis 7:22', 'Job 33:4'], seeAlso: ['adam', 'spirit-of-god']
    },
    {
      id: 'eden', type: 'place', name: 'Eden',
      summary: 'The region in the east where God planted the garden (2:8). Ezekiel 28:13 calls it “the garden of God,” and Isaiah 51:3 pictures Zion restored like Eden. The Hebrew name is often linked with “delight,” though scholars debate its origin. Where it lay is unknown; the rivers listed in 2:10-14 are the main clue.',
      refs: ['Genesis 2:8', 'Ezekiel 28:13', 'Isaiah 51:3'], seeAlso: ['rivers-of-eden', 'tree-of-life']
    },
    {
      id: 'rivers-of-eden', type: 'theme', name: 'The four rivers',
      summary: 'A river flows out of Eden to water the garden and divides into four heads (2:10): the Pishon, Gihon, Tigris and Euphrates. Two are well-known rivers of Mesopotamia, and the other two are not identified with certainty. Revelation 22:1-2 pictures a river of the water of life with the tree of life in the new creation.',
      refs: ['Genesis 2:10-14', 'Revelation 22:1-2'], seeAlso: ['pishon', 'gihon', 'tigris', 'euphrates', 'eden']
    },
    {
      id: 'tigris', type: 'place', name: 'Tigris',
      summary: 'Hiddekel is the name the World English Bible uses for the Tigris, the third river in Genesis 2:14. Daniel 10:4 calls Hiddekel a great river. The Tigris and Euphrates frame much of the region known as Mesopotamia.',
      refs: ['Genesis 2:14', 'Daniel 10:4'], seeAlso: ['euphrates', 'rivers-of-eden']
    },
    {
      id: 'euphrates', type: 'place', name: 'Euphrates',
      summary: 'The fourth river (2:14) and the longest river of southwest Asia. Genesis 15:18 names it as the northeast boundary of the land promised to Abraham’s descendants, and it appears again in the stories of Babylon and the exile.',
      refs: ['Genesis 2:14', 'Genesis 15:18'], seeAlso: ['tigris', 'rivers-of-eden']
    },
    {
      id: 'pishon', type: 'place', name: 'Pishon',
      summary: 'The first river, said to flow around the whole land of Havilah, “where there is gold” (2:11-12). It is not named anywhere else in the Bible, and proposals for its location range widely. Two descendants of Noah bear the name Havilah, a son of Cush (Genesis 10:7) and a son of Joktan (Genesis 10:29). Neither verse identifies the land through which the Pishon flows.',
      refs: ['Genesis 2:11-12', 'Genesis 10:7'], seeAlso: ['gihon', 'rivers-of-eden']
    },
    {
      id: 'gihon', type: 'place', name: 'Gihon',
      summary: 'The second river, said to flow around the whole land of Cush (2:13). Elsewhere in the Bible Cush usually means the region south of Egypt, which is part of why the Gihon is hard to place, and its location is uncertain. It is a different place from the Gihon spring at Jerusalem (1 Kings 1:33).',
      refs: ['Genesis 2:13', '1 Kings 1:33'], seeAlso: ['pishon', 'rivers-of-eden']
    },
    {
      id: 'tree-of-life', type: 'theme', name: 'The tree of life',
      summary: 'In the middle of the garden (2:9). After the fall access is barred (3:22-24), and in Revelation 22:2 it stands by the river of life in the new creation. Proverbs 3:18 uses “tree of life” for wisdom.',
      refs: ['Genesis 2:9', 'Genesis 3:22', 'Proverbs 3:18', 'Revelation 22:2'], seeAlso: ['tree-of-knowledge', 'eden']
    },
    {
      id: 'tree-of-knowledge', type: 'theme', name: 'The tree of the knowledge of good and evil',
      summary: 'The one forbidden tree (2:16-17), with the penalty “you will surely die.” Interpreters differ on what “the knowledge of good and evil” means: moral autonomy (deciding for oneself what is good), experience of evil, or mature discernment. Genesis 3:5 shows how the serpent presents it.',
      refs: ['Genesis 2:9', 'Genesis 2:16-17', 'Genesis 3:5'], seeAlso: ['tree-of-life']
    },
    {
      id: 'naming-the-animals', type: 'theme', name: 'Naming the animals',
      summary: 'The man names the animals (2:19-20). In Genesis naming expresses authority and knowledge, as when God names Day, Night and Earth (1:5, 1:10). No helper comparable to the man is found among the animals, which prepares for the creation of the woman.',
      refs: ['Genesis 2:19-20', 'Genesis 1:5'], seeAlso: ['dominion', 'helper']
    },
    {
      id: 'helper', type: 'term', name: 'A helper comparable to him (ezer kenegdo)',
      summary: 'Hebrew ezer means helper and is used most often of God as Israel’s help (Psalm 121:1-2; Psalm 33:20), so it does not imply lesser worth. Kenegdo means roughly corresponding to him: a counterpart. The woman is the answer to the man’s aloneness, not an afterthought.',
      refs: ['Genesis 2:18', 'Psalm 121:1-2', 'Psalm 33:20'], seeAlso: ['eve', 'one-flesh']
    },
    {
      id: 'one-flesh', type: 'theme', name: 'One flesh',
      summary: 'Genesis 2:24 says a man will leave his father and mother and join with his wife, and “they will be one flesh.” Jesus cites it in Matthew 19:4-6 to teach marriage’s permanence, and Paul links it to Christ and the church in Ephesians 5:31-32.',
      refs: ['Genesis 2:24', 'Matthew 19:4-6', 'Ephesians 5:31-32'], seeAlso: ['helper', 'eve']
    }
  ];
  const api = { entries };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
