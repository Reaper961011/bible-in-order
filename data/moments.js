(function () {
  // Content notes:
  //  - `quote` is a short WEB phrase only; the full passage lives on esv.org (linked from `ref`).
  //  - `bibleDate` uses the text's own wording. `approxDate` is always labelled approximate.
  //  - `context` items are outside-the-text material, each tagged kind + confidence.
  const moments = [
    {
      id: 'beginning',
      landmark: true,
      era: 'beginnings',
      book: 'Genesis',
      order: 1,
      title: 'In the beginning',
      ref: 'Genesis 1:1-2',
      quote: 'In the beginning, God created the heavens and the earth.',
      bibleDate: 'In the beginning',
      approxDate: {
        label: 'c. 4004 BC (one traditional reckoning)',
        note: 'Scripture gives no calendar date for creation. 4004 BC is Archbishop James Ussher’s 17th-century reckoning from the biblical genealogies; many Christians hold that creation is far older.'
      },
      mood: { skyTop: '#05050b', skyBottom: '#0d0b1f', hill: '#07080d', stars: 1, sun: false },
      summary: 'In the beginning, God creates the heavens and the earth. The earth is formless and empty, with darkness over the deep. God’s Spirit hovers over the waters.',
      understand: {
        keywords: [
          { term: 'In the beginning', meaning: 'The Hebrew word bereshit opens the account of creation. John 1:1 echoes it with the words “In the beginning.”' },
          { term: 'created', entryId: 'bara', meaning: 'In the Hebrew Bible, God alone is the subject of bara when it means “create.”' },
          { term: 'formless and empty', entryId: 'tohu-bohu', meaning: 'The Hebrew phrase tohu wabohu describes the earth as formless and empty. Jeremiah 4:23 uses the same phrase for a land laid waste.' },
          { term: 'the deep', entryId: 'the-deep', meaning: 'Hebrew tehom: the dark primeval waters, untamed but under God’s hand.' },
          { term: 'hovering', entryId: 'spirit-of-god', meaning: 'The verb rachaph, used of an eagle fluttering over its young in Deuteronomy 32:11.' }
        ],
        views: [
          { name: 'Verse 1 is the first act', summary: 'Verse 1 reports God’s first act of creating the universe, and verse 2 then describes the earth’s condition as the story continues. This is the traditional reading.' },
          { name: 'Verse 1 is a summary heading', summary: 'Verse 1 announces the whole story that 1:3–2:3 then unfolds, and verse 2 describes the starting condition of the earth for that story.' },
          { name: 'A gap between verses 1 and 2', summary: 'Some interpreters, especially in the 19th century, placed a long or undefined interval between the two verses. Critics note that the Hebrew grammar of verse 2 does not suggest a break.' }
        ]
      },
      connect: [
        { ref: 'John 1:1-3', why: 'John opens with “In the beginning” and says all things were made through the Word.' },
        { ref: 'Psalm 33:6', why: 'The heavens were made by the word of the LORD.' },
        { ref: 'Hebrews 11:3', why: 'We understand by faith that the universe was created by the word of God.' },
        { ref: 'Isaiah 45:18', why: 'God did not create the earth empty (tohu) but formed it to be inhabited.' },
        { ref: 'Job 38:4-7', why: 'God asks Job where he was when the earth’s foundations were laid.' },
        { ref: 'Revelation 21:1-5', why: 'The Bible ends with a new heaven and a new earth, answering this opening.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', dateLabel: 'composition debated, c. 18th–12th century BC', text: 'Babylon’s creation epic Enuma Elish has many gods, and the world is formed from the body of the sea-goddess Tiamat after a divine battle. Genesis has one God, no rival, and a deep that is simply there under his command.' },
        { kind: 'ane', confidence: 'medium', text: 'In Egypt’s Memphite Theology (preserved on the Shabaka Stone, 8th century BC, from an older text whose date is debated) the god Ptah creates by thought and speech. The idea of creation by word is not unique to Genesis, though Genesis has only one God doing it.' }
      ],
      entryIds: ['bara', 'god-elohim', 'heavens-and-earth', 'tohu-bohu', 'the-deep', 'spirit-of-god'],
      keyFigureIds: ['god', 'holy-spirit'],
      historyIds: ['first-readers']
    },
    {
      id: 'day1',
      era: 'beginnings',
      book: 'Genesis',
      order: 2,
      title: 'Day 1: Light',
      ref: 'Genesis 1:3-5',
      quote: 'Let there be light',
      bibleDate: 'There was evening and there was morning, the first day',
      approxDate: null,
      mood: { skyTop: '#0a0820', skyBottom: '#1d1a3d', hill: '#08090f', stars: 1, sun: false },
      summary: 'God says, “Let there be light,” and light appears. God sees that the light is good and separates it from the darkness. God calls the light day and the darkness night. Evening comes, then morning, the first day.',
      understand: {
        keywords: [
          { term: 'Let there be light', entryId: 'light', meaning: 'The first spoken command. Light is the first thing named good.' },
          { term: 'called', meaning: 'In Genesis 1 God names day and night, sky, earth and seas, showing his authority over what he has made.' },
          { term: 'There was evening and there was morning', entryId: 'evening-morning', meaning: 'The refrain that closes each of the first six days.' },
          { term: 'day', entryId: 'day-yom', meaning: 'The Hebrew word yom can refer to daylight or to a day. Both uses appear here. Readers differ on how long the six creation days are meant to be.' }
        ],
        views: [
          { name: '24-hour days', summary: 'Six consecutive ordinary days, supported by the evening-and-morning refrain and Exodus 20:11. The light of Day 1 comes from God before the sun is made.' },
          { name: 'Day-age', summary: 'Hebrew yom can mean a long span (Genesis 2:4), so each “day” is an age; the order of Genesis 1 broadly matches the order of creation.' },
          { name: 'Framework (literary)', summary: 'The week is a literary structure: Days 1–3 form realms and Days 4–6 fill them. It teaches who made everything and why, not how long it took.' },
          { name: 'Analogical days', summary: 'God’s workdays are analogous to human workdays and set a pattern for our week, without being measured in hours.' }
        ]
      },
      connect: [
        { ref: '2 Corinthians 4:6', why: 'Paul compares God commanding light out of darkness with his shining in our hearts.' },
        { ref: 'John 8:12', why: 'Jesus says “I am the light of the world.”' },
        { ref: 'Psalm 104:2', why: 'God is pictured covering himself with light as with a garment.' },
        { ref: 'Revelation 22:5', why: 'In the new creation the Lord God himself is the light.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In later Israelite practice the day began at sundown (Leviticus 23:32), which fits the order here, evening and then morning.' },
        { kind: 'ane', confidence: 'medium', text: 'In Egyptian and Mesopotamian religion light was closely tied to sun gods (Re, Shamash). Genesis has light before the sun and separates it from any god.' }
      ],
      entryIds: ['word-of-god', 'light', 'evening-morning', 'day-yom'],
      keyFigureIds: ['god', 'the-word']
    },
    {
      id: 'day2',
      era: 'beginnings',
      book: 'Genesis',
      order: 3,
      title: 'Day 2: The Expanse',
      ref: 'Genesis 1:6-8',
      quote: 'Let there be an expanse in the middle of the waters',
      bibleDate: 'There was evening and there was morning, the second day',
      approxDate: null,
      mood: { skyTop: '#101d3c', skyBottom: '#24406b', hill: '#0a0d18', stars: 0.8, sun: false },
      summary: 'God calls for an expanse to divide the waters. God makes it, separating the waters below it from the waters above, and calls the expanse sky. Evening comes, then morning, the second day.',
      understand: {
        keywords: [
          { term: 'expanse', entryId: 'expanse', meaning: 'Hebrew raqia: something spread or beaten out. Older translations say “firmament.”' },
          { term: 'the waters which were above the expanse', entryId: 'waters-above', meaning: 'Waters separated from the waters below. What they are is discussed below.' },
          { term: 'sky', meaning: 'Hebrew shamayim: sky and heavens. God names the expanse, as he named day and night.' }
        ],
        views: [
          { name: 'Ancient cosmology', summary: 'The expanse is the ancient picture of a vault holding back waters above, a view shared by Israel’s neighbors. Scripture speaks in the language of its day without teaching that cosmology as science.' },
          { name: 'Observational sky', summary: 'The expanse is the visible sky seen from the ground (atmosphere and clouds), described as people see it. The waters above are clouds and rain, and no solid dome is claimed.' }
        ]
      },
      connect: [
        { ref: 'Psalm 148:4', why: 'The “waters that are above the heavens” are called to praise the LORD.' },
        { ref: 'Isaiah 40:22', why: 'God stretches out the heavens like a curtain.' },
        { ref: 'Job 37:18', why: 'God’s spreading out of the skies is used to humble Job.' },
        { ref: 'Genesis 7:11', why: 'In the flood, the sky’s windows open and the waters of the deep burst out. Readers often connect this with the waters above and below the sky on Day 2.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Many ancient peoples pictured the sky as a solid vault with waters above it. How literally Genesis intends this picture is debated.' },
        { kind: 'ane', confidence: 'medium', text: 'In Enuma Elish Marduk splits Tiamat’s body to make heaven and earth. Genesis has God separate the waters by his word, with no battle.' }
      ],
      entryIds: ['expanse', 'waters-above'],
      keyFigureIds: ['god']
    },
    {
      id: 'day3',
      era: 'beginnings',
      book: 'Genesis',
      order: 4,
      title: 'Day 3: Land and Plants',
      ref: 'Genesis 1:9-13',
      quote: 'Let the earth yield grass',
      bibleDate: 'There was evening and there was morning, the third day',
      approxDate: null,
      mood: { skyTop: '#142b25', skyBottom: '#2c5a47', hill: '#0b1510', stars: 0.5, sun: false },
      summary: 'God tells the waters beneath the sky to gather in one place so dry land can appear. God names the dry land earth and the gathered waters seas, and sees that it is good. Then God tells the earth to grow grass, plants that produce seed, and fruit trees with seeds in their fruit. The earth produces them, and God sees that this too is good. Evening comes, then morning, the third day.',
      understand: {
        keywords: [
          { term: 'dry land', meaning: 'The land appears as the waters are gathered. God shapes the home that life will fill.' },
          { term: 'yield', meaning: 'The earth is commanded to produce, with God as the source, so plants are God’s gift, not a god’s domain.' },
          { term: 'after their kind', entryId: 'kinds', meaning: 'A phrase repeated for plants, sea creatures, birds and land animals.' }
        ],
        views: [
          { name: 'Plants before the sun (24-hour days)', summary: 'Literal-day readers say God supplied light on Day 1, so plants could live for one day before the sun, moon and stars appear on Day 4.' },
          { name: 'Overlap or topical order', summary: 'Day-age readers allow plants to live through long periods in which light develops. Framework readers see the days as grouped by topic, not as a strict timeline.' }
        ]
      },
      connect: [
        { ref: 'Psalm 104:5-9', why: 'The waters flee at God’s rebuke and are given boundaries, echoing Day 3.' },
        { ref: 'Job 38:8-11', why: 'God shut in the sea with doors and said, “You may come here, but no further.”' },
        { ref: 'Psalm 104:14', why: 'God makes grass grow for livestock and plants for people to cultivate.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Israel’s neighbors tied rain, grain and fertility to gods such as Baal at Ugarit. Genesis presents plants as a simple gift of God’s command.' }
      ],
      entryIds: ['kinds', 'word-of-god'],
      keyFigureIds: ['god']
    },
    {
      id: 'day4',
      era: 'beginnings',
      book: 'Genesis',
      order: 5,
      title: 'Day 4: Sun, Moon and Stars',
      ref: 'Genesis 1:14-19',
      quote: 'Let there be lights in the expanse of the sky',
      bibleDate: 'There was evening and there was morning, the fourth day',
      approxDate: null,
      mood: { skyTop: '#2a1c12', skyBottom: '#6b4a2c', hill: '#120d08', stars: 0.3, sun: true },
      summary: 'God calls for lights in the sky to separate day from night, mark seasons, days and years, and light the earth. God makes two great lights, the greater to rule the day and the lesser to rule the night, and also makes the stars. God sets them in the sky to light the earth and divide light from darkness. God sees that it is good. Evening comes, then morning, the fourth day.',
      understand: {
        keywords: [
          { term: 'lights', entryId: 'lights', meaning: 'The Hebrew word for luminaries, lamps set in the expanse.' },
          { term: 'seasons', meaning: 'Hebrew moedim, “appointed times,” the same word used for Israel’s festivals.' },
          { term: 'He also made the stars', meaning: 'Added in a single clause in verse 16. The vast number of stars is not made a theme.' }
        ],
        views: [
          { name: 'Made on Day 4', summary: 'The sun, moon and stars were made on this day, consistent with 24-hour days. The light of Day 1 comes from a source other than the sun.' },
          { name: 'Became visible or functional', summary: 'The lights were made “in the beginning” and on Day 4 became visible or began to serve as markers of time (for example, as the atmosphere cleared). This is common among day-age readers.' },
          { name: 'Framework parallel', summary: 'Day 4 pairs with Day 1: the realm of light and dark is formed on Day 1 and filled with its lights on Day 4.' }
        ]
      },
      connect: [
        { ref: 'Psalm 19:1-6', why: 'The heavens declare the glory of God, with the sun as a runner in his course.' },
        { ref: 'Psalm 136:7-9', why: 'Thanks to God who made the great lights, sun and moon and stars.' },
        { ref: 'Deuteronomy 4:19', why: 'Israel is warned not to worship the sun, moon and stars, which God has apportioned.' },
        { ref: 'Psalm 8:3', why: 'The moon and the stars are the work of God’s fingers.' }
      ],
      context: [
        { kind: 'ane', confidence: 'high', text: 'Sun and moon were worshiped across the ancient world: Shamash and Sin in Mesopotamia, Re in Egypt. Genesis never names them. It calls them “the greater light” and “the lesser light,” lamps that serve people.' }
      ],
      entryIds: ['lights', 'light'],
      keyFigureIds: ['god']
    },
    {
      id: 'day5',
      era: 'beginnings',
      book: 'Genesis',
      order: 6,
      title: 'Day 5: Sea and Sky Life',
      ref: 'Genesis 1:20-23',
      quote: 'Let the waters abound with living creatures',
      bibleDate: 'There was evening and there was morning, the fifth day',
      approxDate: null,
      mood: { skyTop: '#0c2c36', skyBottom: '#1f5a6b', hill: '#07161b', stars: 0.3, sun: true },
      summary: 'God tells the waters to teem with living creatures and calls for birds to fly above the earth. God creates the large sea creatures, the other creatures that fill the waters, and the birds, each after its kind. God sees that they are good and blesses them, telling the sea creatures to fill the seas and the birds to multiply on the earth. Evening comes, then morning, the fifth day.',
      understand: {
        keywords: [
          { term: 'large sea creatures', entryId: 'sea-creatures', meaning: 'Hebrew tanninim: sea monsters or dragons, here simply creatures of God.' },
          { term: 'swarm', meaning: 'In 1:20 the Hebrew verb sharats means “to swarm,” and the related noun sherets means “swarming things.” The verse pictures the waters teeming with life.' },
          { term: 'blessed', entryId: 'blessing', meaning: 'God’s first blessing in Scripture is given to animals, not people.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Psalm 104:25-26', why: 'The sea teems with creatures, and Leviathan plays in it, a creature God formed.' },
        { ref: 'Psalm 148:7', why: 'The great sea creatures are called to praise the LORD.' },
        { ref: 'Matthew 6:26', why: 'Jesus points to the birds of the air as proof that God provides.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In Ugaritic texts the sea monster Lotan, a twisting serpent, is a rival power slain by Baal. Poems such as Psalm 74:13-14 use similar imagery of God’s victory, but in Genesis the creatures are simply made and blessed.' }
      ],
      entryIds: ['sea-creatures', 'blessing', 'bara'],
      keyFigureIds: ['god']
    },
    {
      id: 'day6',
      era: 'beginnings',
      book: 'Genesis',
      order: 7,
      title: 'Day 6: Land Life and Humankind',
      ref: 'Genesis 1:24-31',
      quote: 'Let’s make man in our image, after our likeness',
      bibleDate: 'There was evening and there was morning, the sixth day',
      approxDate: null,
      mood: { skyTop: '#2a190f', skyBottom: '#5a3a2a', hill: '#0f0907', stars: 0.2, sun: true },
      summary: 'God makes livestock, wild animals and creatures that move along the ground, and sees that they are good. Then God says, “Let’s make man in our image,” and declares that human beings will rule over the other creatures. God creates them male and female, blesses them and tells them to have children, fill the earth and rule over the animals. God gives seed-bearing plants and fruit to the people for food and green plants to the animals. God sees that everything he has made is very good. Evening comes, then morning, the sixth day.',
      understand: {
        keywords: [
          { term: 'Let’s make', entryId: 'let-us-make', meaning: 'God speaks in the plural. Readings are discussed in the entry.' },
          { term: 'image', entryId: 'image-of-god', meaning: 'A status given to every human, male and female.' },
          { term: 'dominion', entryId: 'dominion', meaning: 'Rule over the animals and the earth as God’s representatives.' },
          { term: 'very good', entryId: 'very-good', meaning: 'Spoken at the end of the sixth day about the whole creation, not only the last stage.' }
        ],
        views: [
          { name: 'Special creation of the first humans', summary: 'Adam and Eve are the first human pair, directly made by God (see Genesis 2). This is the traditional reading.' },
          { name: 'God working through a long process', summary: 'Some Christians hold that God brought humanity about through the processes of evolution, with Adam and Eve understood as historical individuals in some versions and as representative figures in others.' },
          { name: 'What “image” means', summary: 'Interpreters differ: a royal or functional role (representing God’s rule), a relationship with God, or capacities such as reason and morality. Many combine them.' }
        ]
      },
      connect: [
        { ref: 'Psalm 8:5-8', why: 'Humans are crowned with glory and honor and given dominion over the works of God’s hands.' },
        { ref: 'Genesis 9:6', why: 'God says that whoever sheds human blood will answer for it, because God made human beings in his own image.' },
        { ref: 'Colossians 1:15', why: 'Christ is “the image of the invisible God.”' },
        { ref: 'James 3:9', why: 'James says people are made in God’s likeness and so must not be cursed.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In Mesopotamian myths (Atrahasis, Enuma Elish) people are made to carry the gods’ labor, and in Egypt and Mesopotamia a king could be called the image of a god. Genesis gives the image to every human, male and female.' }
      ],
      entryIds: ['image-of-god', 'dominion', 'let-us-make', 'very-good', 'kinds'],
      keyFigureIds: ['god', 'adam', 'eve']
    },
    {
      id: 'day7',
      era: 'beginnings',
      book: 'Genesis',
      order: 8,
      title: 'Day 7: Rest',
      ref: 'Genesis 2:1-3',
      quote: 'blessed the seventh day, and made it holy',
      bibleDate: 'The seventh day (no evening and morning are recorded)',
      approxDate: null,
      mood: { skyTop: '#4a3612', skyBottom: '#8a6a2a', hill: '#150f06', stars: 0.15, sun: true },
      summary: 'The heavens and the earth and everything in them are complete. On the seventh day God finishes his work and rests. God blesses the seventh day and makes it holy because he rested from his work of creation on that day.',
      understand: {
        keywords: [
          { term: 'finished', meaning: 'The heavens, the earth and “all their vast array” are complete. The Hebrew word, tsaba, is often translated “host” and covers everything that fills them.' },
          { term: 'rested', entryId: 'sabbath', meaning: 'Hebrew shabat: to cease. The word Sabbath comes from it.' },
          { term: 'holy', meaning: 'Hebrew qadash: set apart. This is its first use in Scripture.' }
        ],
        views: [
          { name: 'Rest as ceasing', summary: 'God stopped his creative work and set a pattern of work and rest for people (Exodus 20:8-11).' },
          { name: 'Rest as taking his seat', summary: 'In ancient thought a god’s rest followed building a temple. Some scholars, such as John Walton, read the finished cosmos as God’s dwelling, with the seventh day as God settling in to rule it.' }
        ]
      },
      connect: [
        { ref: 'Exodus 20:8-11', why: 'Israel’s Sabbath is grounded in God’s rest on the seventh day.' },
        { ref: 'Mark 2:27-28', why: 'Jesus says the Sabbath was made for man and that he is Lord of it.' },
        { ref: 'Hebrews 4:9-10', why: 'A Sabbath rest still remains for the people of God.' },
        { ref: 'Isaiah 66:1', why: 'The LORD calls heaven his throne and earth his footstool, then asks where anyone could build him a house or place of rest.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In Enuma Elish creation ends with a temple for Marduk and a feast for the gods. Many scholars see Genesis 2:1-3 as using the same pattern of finished creation and divine rest while giving it a different meaning.' }
      ],
      entryIds: ['sabbath', 'day-yom', 'heavens-and-earth'],
      keyFigureIds: ['god'],
      historyIds: ['sabbath-week']
    },
    {
      id: 'manformed',
      era: 'beginnings',
      book: 'Genesis',
      order: 9,
      title: 'The Man Formed from the Ground',
      ref: 'Genesis 2:4-7',
      quote: 'formed man from the dust of the ground',
      bibleDate: 'When the LORD God made the earth and the heavens',
      approxDate: null,
      mood: { skyTop: '#2d1f10', skyBottom: '#7a5226', hill: '#140d07', stars: 0.1, sun: true },
      summary: 'The account describes the earth when the LORD God made it. No plants of the field have sprung up because the LORD God has sent no rain, and there is no one to work the ground. A mist rises from the earth and waters the ground. The LORD God forms the man from dust and breathes the breath of life into his nostrils. The man becomes a living being.',
      understand: {
        keywords: [
          { term: 'Yahweh God', entryId: 'lord-god', meaning: 'God’s personal name (YHWH) joined with Elohim, first used here. Many English Bibles print it as “the LORD God.”' },
          { term: 'formed', meaning: 'Hebrew yatsar: to shape, the verb of a potter.' },
          { term: 'the man … the ground', entryId: 'adam', meaning: 'A wordplay in Hebrew: adam (man) is formed from adamah (ground).' },
          { term: 'breath of life', entryId: 'breath-of-life', meaning: 'God’s own breath gives life; animals also have the breath of life, so the “image” is what sets humans apart.' }
        ],
        views: [
          { name: 'Genesis 2 zooms in on Day 6', summary: 'Chapter 1 gives the overview of the week and chapter 2 gives a closer, complementary account of the creation of man and woman. This is the traditional reading.' },
          { name: 'Two traditions placed together', summary: 'Many critical scholars see two sources (with different names for God and different emphases) deliberately joined. Christians who hold these views still treat the final text as Scripture.' }
        ]
      },
      connect: [
        { ref: 'Psalm 103:14', why: 'God knows how we are formed and remembers that we are dust.' },
        { ref: 'Ecclesiastes 12:7', why: 'At death the dust returns to the earth and the spirit to God who gave it.' },
        { ref: '1 Corinthians 15:45', why: 'Paul contrasts the first man Adam, a living being, with the last Adam, Christ, a life-giving spirit.' },
        { ref: 'John 20:22', why: 'Jesus breathes on his disciples and says, “Receive the Holy Spirit,” echoing Genesis 2:7.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Shaping people from clay is a shared ancient image: in Mesopotamian myth (Atrahasis) clay is mixed with a slain god’s blood, and in Egypt the god Khnum shapes people on a potter’s wheel. Genesis describes God shaping the man from dust and breathing life into him.' }
      ],
      entryIds: ['breath-of-life', 'lord-god'],
      keyFigureIds: ['god', 'adam']
    },
    {
      id: 'garden',
      era: 'beginnings',
      book: 'Genesis',
      order: 10,
      title: 'The Garden in Eden',
      ref: 'Genesis 2:8-17',
      quote: 'planted a garden eastward, in Eden',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#173320', skyBottom: '#3f7a4a', hill: '#0b1a10', stars: 0.05, sun: true },
      summary: 'The LORD God plants a garden in Eden, in the east, and puts the man there. The LORD God grows trees that are beautiful and good for food. Among them are the tree of life in the middle of the garden and the tree of the knowledge of good and evil. A river waters the garden and then divides into four rivers, the Pishon, Gihon, Hiddekel and Euphrates. The LORD God gives the man the job of tending the garden and lets him eat freely from its trees, except from the tree of the knowledge of good and evil. The LORD God warns that if the man eats from that tree, he will surely die.',
      understand: {
        keywords: [
          { term: 'Eden', entryId: 'eden', meaning: 'The region in the east where the garden was planted. The name is often linked to “delight,” though the word’s origin is debated.' },
          { term: 'to cultivate and keep it', entryId: 'dominion', meaning: 'Hebrew avad and shamar (serve and guard). The same pair is used for the Levites’ duties in the tabernacle (Numbers 3:7-8), which supports the garden-as-sanctuary reading.' },
          { term: 'the tree of life', entryId: 'tree-of-life', meaning: 'In the middle of the garden. It returns in Revelation 22.' },
          { term: 'the knowledge of good and evil', entryId: 'tree-of-knowledge', meaning: 'The one forbidden tree. What the “knowledge” is, is debated.' },
          { term: 'four rivers', entryId: 'rivers-of-eden', meaning: 'The Pishon, Gihon, Hiddekel and Euphrates. Hiddekel is another name for the Tigris. The locations of the Pishon and Gihon are uncertain.' }
        ],
        views: [
          { name: 'A real garden in a real place', summary: 'Eden was an actual garden in or near Mesopotamia. The unknown Pishon and Gihon may have been changed or lost by later events such as the flood.' },
          { name: 'A sanctuary-garden', summary: 'Eden is God’s dwelling place and a prototype of the temple: God walks in it, people serve and guard in it, and the tabernacle and temple later echo it with gold, cherubim and trees (Ezekiel 28:13-14).' },
          { name: 'A symbolic picture', summary: 'Eden is a literary picture of life with God, with a tree of life and a river of life, not a place anyone could find on a map.' }
        ]
      },
      connect: [
        { ref: 'Ezekiel 28:13-14', why: 'Eden is called “the garden of God,” described like a mountain sanctuary.' },
        { ref: 'Isaiah 51:3', why: 'The LORD will make Zion’s wilderness like Eden.' },
        { ref: 'Revelation 22:1-2', why: 'The river of the water of life and the tree of life return in the new creation.' },
        { ref: 'Proverbs 3:18', why: 'Wisdom is called a tree of life to those who hold her.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Ancient Near Eastern kings kept lush walled gardens beside their palaces, and temples were pictured with trees and water. Genesis presents Eden as God’s garden, with God as its owner and the man as its servant.' },
        { kind: 'ane', confidence: 'medium', text: 'Scholars are uncertain where the Pishon and Gihon were. Elsewhere in the Bible Cush usually means the region south of Egypt, which is part of why the Gihon is hard to place. The Tigris and Euphrates are the two great rivers that frame ancient Mesopotamia.' }
      ],
      entryIds: ['eden', 'rivers-of-eden', 'tree-of-life', 'tree-of-knowledge', 'tigris', 'euphrates', 'pishon', 'gihon'],
      keyFigureIds: ['god', 'adam'],
      historyIds: ['two-rivers']
    },
    {
      id: 'woman',
      era: 'beginnings',
      book: 'Genesis',
      order: 11,
      title: 'Naming the Animals and the Woman',
      ref: 'Genesis 2:18-25',
      quote: 'It is not good for the man to be alone',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#2a1a2e', skyBottom: '#8a5a6a', hill: '#150b14', stars: 0.25, sun: true },
      summary: 'The LORD God says that it is not good for the man to be alone and promises to make him a helper comparable to him. The LORD God brings the animals and birds to the man to see what he will call them. The man names them, but none is a helper comparable to him. The LORD God puts the man into a deep sleep, takes one of his ribs and closes the flesh over the spot. The LORD God makes a woman from the rib and brings her to the man. The man calls her “bone of my bones, and flesh of my flesh” and says she will be called woman because she was taken out of man. The passage says this is why a man leaves his parents, joins his wife, and the two become one flesh. Both are naked and feel no shame.',
      understand: {
        keywords: [
          { term: 'not good', entryId: 'very-good', meaning: 'The LORD God says the man should have a companion and promises to make a helper comparable to him (2:18).' },
          { term: 'name', entryId: 'naming-the-animals', meaning: 'The LORD God brings the animals to the man to see what he will call them, and the names he gives them stand (2:19).' },
          { term: 'a helper comparable to him', entryId: 'helper', meaning: 'The Hebrew phrase ezer kenegdo describes a helper who corresponds to the man.' },
          { term: 'rib', meaning: 'Hebrew tsela, which can also mean “side.” It is used of the sides of the tabernacle elsewhere.' },
          { term: 'one flesh', entryId: 'one-flesh', meaning: 'The union of marriage, quoted by Jesus and Paul.' }
        ],
        views: [
          { name: 'Distinct roles, equal worth', summary: 'The order of creation (man first, woman from man) and the word “helper” ground distinct roles for husband and wife within equal dignity and worth (compare 1 Timothy 2:13).' },
          { name: 'Mutual partnership', summary: '“Helper” (ezer) is used of God himself, the woman is a counterpart “comparable to him,” and Genesis 1:27-28 says both bear God’s image and gives both responsibility over the creatures. On this reading the passage stresses shared nature and mutual union (compare 1 Corinthians 11:11-12).' }
        ]
      },
      connect: [
        { ref: 'Matthew 19:4-6', why: 'Jesus quotes Genesis 1:27 and 2:24 to teach that marriage is God’s joining.' },
        { ref: 'Ephesians 5:31-32', why: 'Paul quotes “one flesh” and links marriage to Christ and the church.' },
        { ref: 'Psalm 121:1-2', why: 'The same Hebrew word for “helper” is used of the LORD, our help.' },
        { ref: '1 Corinthians 11:11-12', why: 'Paul says woman is not independent of man nor man of woman.' }
      ],
      context: [
        { kind: 'world', confidence: 'high', dateLabel: 'c. 700 BC (Hesiod)', text: 'In the Greek poet Hesiod’s story, the first woman, Pandora, is made as a punishment, a “beautiful evil.” In Genesis the woman is God’s answer to the man’s need and the completion of a very good creation.' }
      ],
      entryIds: ['helper', 'one-flesh', 'naming-the-animals'],
      keyFigureIds: ['god', 'adam', 'eve']
    }
  ];
  // Later books live in data/moments-*.js. In the browser each file appends itself to BT.moments after this one (see index.html);
  // in Node (tests, tools) they are all read here, so `require('./moments.js').moments` is always the whole line, in order.
  if (typeof module !== 'undefined') {
    const fs = require('node:fs');
    const path = require('node:path');
    const more = fs.readdirSync(__dirname).filter((f) => /^moments-.*\.js$/.test(f)).sort()
      .flatMap((f) => require(path.join(__dirname, f)).moments);
    module.exports = { moments: moments.concat(more).sort((a, b) => a.order - b.order) };
  } else {
    window.BT = Object.assign(window.BT || {}, { moments });
  }
})();
