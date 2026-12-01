(function () {
  // People of the Beginnings era (Genesis 1–2). One record each; to add a book, add a data/people-<book>.js file and its script tag.
  // Content notes:
  //  - `lifespan` is only what the text gives; `relations` hold person ids and must be mutual.
  //  - Disputed or traditional readings are stated as readings (as in moments.js and entries.js).
  const people = [
    {
      id: 'god',
      name: 'God',
      nameMeaning: 'Genesis 1 uses Elohim, the general Hebrew word for God (plural in form, singular in its verbs). From 2:4 the text joins it with YHWH, God’s personal name, printed LORD in many English Bibles; Exodus 3:14-15 links the name with “I AM WHO I AM.”',
      era: 'beginnings',
      role: 'The Creator: the one God who brings everything into being by his word.',
      sketch: 'God is the first and only actor in the Bible’s opening scene. God creates the heavens and the earth. The earth is dark and empty, and God’s Spirit hovers over the waters. God then speaks, separates, names, makes, blesses and rests. Genesis 1 shows God as the powerful, ordering Creator, and Genesis 2 draws close to him as the LORD God who forms the man from the dust, plants a garden, and brings the woman to him. The rest of the Bible is the story of this God and the world he made. Christians also read the Bible as revealing one God in three persons (Father, Son and Holy Spirit), while Jewish readers hold to God’s oneness (Deuteronomy 6:4); Genesis itself simply presents God as one.',
      contributions: [
        'Creates the heavens and the earth (Genesis 1:1)',
        'Shapes and fills the world over six days and rests on the seventh (Genesis 1:3–2:3)',
        'Makes humankind in his image, male and female (Genesis 1:26-27)',
        'Plants the garden in Eden and gives the man work and a command (Genesis 2:8-17)',
        'Provides the woman as a fit helper and joins the two in marriage (Genesis 2:18-24)'
      ],
      relations: {},
      refs: ['Genesis 1:1', 'Genesis 1:26-27', 'Genesis 2:4', 'Exodus 3:14-15', 'Deuteronomy 6:4'],
      seeAlso: ['god-elohim', 'lord-god', 'holy-spirit', 'the-word'],
      tier: 'full'
    },
    {
      id: 'holy-spirit',
      name: 'The Holy Spirit (the Spirit of God)',
      nameMeaning: 'Hebrew ruach means “spirit,” “wind” or “breath.” Genesis 1:2 speaks of the ruach of God, which the WEB translates as “God’s Spirit.” The Hebrew phrase can also be read as a wind from God. The title “Holy Spirit” is the usual New Testament name and also appears in Psalm 51:11 and Isaiah 63:10-11.',
      era: 'beginnings',
      role: 'God’s Spirit, present over the waters before his first word.',
      sketch: 'The Spirit of God appears in the second verse of the Bible, hovering over the dark waters, a verb used in Deuteronomy 32:11 of an eagle fluttering over its young. Elsewhere Scripture says the Spirit gives life: Job 33:4 says the Spirit of God has made him, and Psalm 104:30 says that when God sends his Spirit, creatures are created. Christians see this as the first appearance of the Holy Spirit, the third person of the Trinity, and the New Testament has Jesus breathe on his disciples and say, “Receive the Holy Spirit,” echoing Genesis 2:7 (John 20:22). Some Jewish readers understand this as God’s presence or power at work. Other translations read the phrase as a wind from God.',
      contributions: [
        'Hovers over the waters before God’s first word (Genesis 1:2)',
        'Described as the giver of life (Job 33:4, Psalm 104:30)'
      ],
      relations: {},
      refs: ['Genesis 1:2', 'Deuteronomy 32:11', 'Job 33:4', 'Psalm 104:30', 'John 20:22'],
      seeAlso: ['spirit-of-god', 'god', 'breath-of-life'],
      tier: 'full'
    },
    {
      id: 'the-word',
      name: 'The Word of God',
      nameMeaning: 'Hebrew dabar can mean “word.” Genesis 1 repeatedly says “God said.” John 1 opens by speaking of the Word, using the Greek logos, and later identifies the Word made flesh with Jesus Christ.',
      era: 'beginnings',
      role: 'God’s creative speech, which the New Testament identifies with Christ.',
      sketch: 'In Genesis 1 God speaks repeatedly, beginning with “Let there be light.” The text often follows God’s command with “and it was so.” Psalm 33:6 says that the heavens were made by God’s word, and Hebrews 11:3 says the universe was formed by the word of God. John 1:1-3 deliberately echoes Genesis 1:1 and says that the Word was with God and was God and that all things were made through him; John 1:14 adds that the Word became flesh. That Christian reading identifies the Word with Jesus. Genesis itself names no person called the Word; it shows a God whose speech is enough to make a world.',
      contributions: [
        'Speaks light into being: “Let there be light” (Genesis 1:3)',
        'Again and again, God speaks and creation takes shape (Genesis 1:3-31)',
        'Identified by John as the one through whom all things were made (John 1:3)'
      ],
      relations: {},
      refs: ['Genesis 1:3', 'Psalm 33:6', 'Hebrews 11:3', 'John 1:1-3', 'John 1:14'],
      seeAlso: ['word-of-god', 'god', 'light'],
      tier: 'full'
    },
    {
      id: 'adam',
      name: 'Adam (the man)',
      nameMeaning: 'In Hebrew adam means “man” or “humankind,” and it sounds like adamah, “ground,” the material he is formed from (Genesis 2:7). The World English Bible says “the man” through Genesis 2 and first uses “Adam” as a name in 3:17.',
      era: 'beginnings',
      lifespan: '930 years (Genesis 5:5)',
      role: 'The first man, formed from the ground and set in the garden of Eden.',
      sketch: 'Adam is the first human being the Bible names. God forms him from the dust of the ground, breathes the breath of life into his nostrils, and he becomes a living soul (Genesis 2:7). God places him in the garden of Eden to cultivate and keep it, gives him the one prohibition about the tree of the knowledge of good and evil, and brings him the animals to name. When no suitable helper is found among the animals, God makes the woman and brings her to Adam. After Adam and the woman eat the forbidden fruit, God sends Adam out of the garden to keep him from eating from the tree of life and living forever (Genesis 3:6, 3:22-24). Genesis 5:3-5 says Adam was 130 when his son Seth was born and that he lived 930 years in all. Paul sets Adam beside Christ as the head of humanity in Romans 5:12-21 and 1 Corinthians 15:45. Genesis 1:26-27 describes the making of humankind, “male and female,” without using their names; the personal names come in Genesis 2–3, which is why he also appears as a key figure of Day 6.',
      contributions: [
        'Formed from the ground and given the breath of life (Genesis 2:7)',
        'Placed in the garden to work it and keep it (Genesis 2:15)',
        'Received God’s one command about the tree of the knowledge of good and evil (Genesis 2:16-17)',
        'Named the animals and birds (Genesis 2:19-20)',
        'Father of Seth, born when Adam was 130 (Genesis 5:3)'
      ],
      relations: { spouses: ['eve'], children: ['cain', 'abel', 'seth'] },
      historyIds: ['long-ages'],
      refs: ['Genesis 2:7', 'Genesis 2:20', 'Genesis 5:1-5', 'Romans 5:12-21', '1 Corinthians 15:45'],
      seeAlso: ['eve', 'image-of-god', 'breath-of-life', 'naming-the-animals'],
      tier: 'full'
    },
    {
      id: 'eve',
      name: 'Eve (the woman)',
      nameMeaning: 'In Genesis 2:23 the man calls her “Woman” (Hebrew ishah) because she was taken out of Man (ish). She is named Eve in 3:20, where the text connects her name with being “the mother of all the living.”',
      era: 'beginnings',
      role: 'The first woman, built from the man’s side and given to him as his wife.',
      sketch: 'Eve is the first woman in the Bible. God says it is not good for the man to be alone. When no suitable helper is found among the animals, God puts him to sleep and makes the woman from one of his ribs. God brings her to the man, who calls her “bone of my bones, and flesh of my flesh” (Genesis 2:18-23). The passage closes with marriage: a man leaves his father and mother, holds fast to his wife, and they become one flesh (2:24). In Genesis 3 she speaks with the serpent, eats the forbidden fruit and gives some to her husband, and afterwards the man names her Eve (3:6, 3:20). The text records her as the mother of Cain, Abel and Seth (4:1-2, 4:25) and gives no age at death. Paul refers to the order of her creation in 1 Timothy 2:13 and to her deception in 2 Corinthians 11:3. Genesis 1:26-27 describes the making of humankind, “male and female,” without using their names; the personal names come in Genesis 2–3, which is why she also appears as a key figure of Day 6.',
      contributions: [
        'Built from the man’s side and brought to him (Genesis 2:21-22)',
        'Greeted with the first recorded human speech (Genesis 2:23)',
        'The first wife, the pattern for “one flesh” (Genesis 2:24)',
        'Named Eve, “the mother of all the living” (Genesis 3:20)',
        'Mother of Cain, Abel and Seth (Genesis 4:1-2, 4:25)'
      ],
      relations: { spouses: ['adam'], children: ['cain', 'abel', 'seth'] },
      historyIds: ['serpent-in-the-ancient-world'],
      refs: ['Genesis 2:22-23', 'Genesis 3:20', 'Genesis 4:1', '1 Timothy 2:13', '2 Corinthians 11:3'],
      seeAlso: ['adam', 'helper', 'one-flesh'],
      tier: 'full'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
