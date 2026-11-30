(function () {
  // Moments of Genesis 3–11 (era: early-world). Loaded after data/moments.js and appended to BT.moments; see index.html.
  // Same rules as moments.js: `quote` is a short phrase from the World English Bible (the reader text), `bibleDate` uses the text’s own words,
  // `approxDate` stays null where Genesis gives no date, and `context` holds only outside-the-text notes that were checked.
  const moments = [
    {
      id: 'fall',
      landmark: true,
      era: 'early-world',
      book: 'Genesis',
      order: 12,
      title: 'The Serpent and the Fall',
      ref: 'Genesis 3:1-24',
      quote: 'Has God really said',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#2a1218', skyBottom: '#7a3b2a', hill: '#14090a', stars: 0.3, sun: true },
      summary: 'The serpent asks the woman if God has forbidden them to eat from every tree. She answers that they may eat the garden’s fruit except from the tree in the middle, and says that God warned them they would die if they ate it or touched it. The serpent says they will not die. Their eyes will open, the serpent tells her, and they will be like God, knowing good and evil (3:1-5).\n\nThe woman sees that the fruit is good for food, pleasing to look at and desirable for gaining wisdom. She eats it and gives some to her husband, who is with her. He eats too. They realize they are naked, make coverings from fig leaves and hide when they hear the LORD God in the garden. When the LORD God calls to the man, the man says he hid because he was afraid and naked. The LORD God asks if he ate from the forbidden tree. The man says the woman gave him the fruit. The woman says the serpent deceived her (3:6-13).\n\nThe LORD God curses the serpent for what it did and declares hostility between its offspring and the woman’s. The LORD God tells the woman that childbirth will be painful and her husband will rule over her. Because the man has eaten from the forbidden tree, the LORD God curses the ground and tells the man he will have to work for food until he returns to the dust from which he was made. The man names his wife Eve because she will be the mother of all the living. The LORD God clothes them with animal skins. To keep the man from eating from the tree of life and living forever, the LORD God sends him out of Eden and stations cherubim and a flaming sword to guard the way to the tree (3:14-24).',
      understand: {
        keywords: [
          { term: 'knowing good and evil', meaning: 'The serpent promises it (3:5), and afterwards God says the man has become like one of us, knowing good and evil (3:22). What this knowledge is, whether moral discernment, experience of evil or the claim to decide for oneself, is debated.' },
          { term: 'He will bruise your head', meaning: 'God’s words to the serpent (3:15). Christian readers have long seen here the first promise of the gospel, with Christ as the woman’s offspring. Genesis itself does not say who “he” is, only that the offspring of the woman and of the serpent will be at enmity.' },
          { term: 'sin', meaning: 'The word does not appear in Genesis 3. It first appears in 4:7, when God tells Cain that sin crouches at the door. Paul later reads the story as the entrance of sin and death into the world (Romans 5:12).' },
          { term: 'cherubim', meaning: 'Guardians set east of the garden, with a flaming sword, to guard the way to the tree of life (3:24).' }
        ],
        views: [
          { name: 'Original sin (Augustine and much of Western Christianity)', summary: 'Adam’s sin affects all his descendants, who are born with a fallen nature. Augustine drew on Romans 5:12-21 for this reading.' },
          { name: 'Ancestral sin (Eastern Orthodox Christianity)', summary: 'The Fall is real, but what is inherited is chiefly mortality and a weakened nature, not inherited guilt. This tradition reads Romans 5:12 as “because all sinned.”' },
          { name: 'The Jewish reading', summary: 'Jewish tradition has generally taken the story as a real act of disobedience but not as a fall that changed human nature for everyone after. Jewish teachers differ on how the inclination to evil relates to it.' }
        ]
      },
      connect: [
        { ref: 'Romans 5:12-21', why: 'Paul sets Adam’s trespass beside Christ’s obedience; Christians read this passage in different ways (see the views above).' },
        { ref: '1 Corinthians 15:21-22', why: 'Death came through a man, and so does the resurrection of the dead: “in Adam all die, so also in Christ all will be made alive.”' },
        { ref: 'Revelation 12:9', why: 'The old serpent is called the devil and Satan; Genesis 3 itself does not name him.' },
        { ref: 'Revelation 22:2', why: 'The tree of life returns in the new Jerusalem, and its leaves are for the healing of the nations.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In the Epic of Gilgamesh the hero finds a plant that renews youth, but a snake carries it off while he bathes and he goes home still mortal. Both stories tell of a snake and of immortality lost. In Genesis the man and woman choose, are questioned by God and sent from the garden, and the serpent is a creature God made.' }
      ],
      entryIds: [],
      keyFigureIds: ['god', 'adam', 'eve'],
      historyIds: ['serpent-in-the-ancient-world']
    },
    {
      id: 'cain-abel',
      era: 'early-world',
      book: 'Genesis',
      order: 13,
      title: 'Cain and Abel',
      ref: 'Genesis 4:1-16',
      quote: 'Am I my brother’s keeper?',
      bibleDate: 'As time passed',
      approxDate: null,
      mood: { skyTop: '#1d2230', skyBottom: '#5a4a52', hill: '#0f0f16', stars: 0.4, sun: false },
      summary: 'Eve gives birth to Cain, then Abel. Cain farms the ground and Abel keeps sheep. Cain brings the LORD some of his produce, and Abel brings some of the firstborn of his flock and their fat. The LORD accepts Abel and his offering, but does not accept Cain and his offering. Cain is angry. The LORD asks why and warns Cain that sin is crouching at the door and wants to master him, but Cain must rule over it (4:1-7).\n\nCain invites his brother into the field and kills him there. The LORD asks where Abel is, and Cain answers, “I don’t know. Am I my brother’s keeper?” The LORD tells Cain that Abel’s blood cries out from the ground. Because Cain has shed his brother’s blood, the soil will no longer yield its strength to him and Cain will have to wander. Cain fears that whoever finds him will kill him, so the LORD warns that anyone who kills Cain will face sevenfold vengeance and gives Cain a sign to protect him. Cain leaves the LORD’s presence and settles in Nod, east of Eden (4:8-16).',
      understand: {
        keywords: [
          { term: 'respected', meaning: 'The WEB says the LORD “respected” Abel and his offering but did not respect Cain’s (4:4-5). Genesis does not say why. Hebrews 11:4 says Abel offered by faith, and 1 John 3:12 says Cain’s deeds were evil and his brother’s righteous.' },
          { term: 'sin crouches at the door', meaning: 'The first use of the word “sin” in the Bible (4:7). It is pictured as crouching at the door, and Cain is told that he is to rule over it.' },
          { term: 'a sign', meaning: 'God sets a sign for Cain so that no one will strike him (4:15). The text does not say what the sign was; the phrase “the mark of Cain” comes from older translations.' }
        ],
        views: [
          { name: 'His own family', summary: 'Genesis 5:4 says Adam became the father of other sons and daughters, and Cain’s fear that “whoever finds me will kill me” (4:14) may be of his relatives as the family grew.' },
          { name: 'Other people as well', summary: 'Some readers think the story assumes people outside Adam’s line, since Cain finds a wife and builds a city (4:17). Genesis does not explain where they came from.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:4', why: 'Abel offered by faith a more excellent sacrifice, and “being dead, still speaks.”' },
        { ref: '1 John 3:12', why: 'Cain killed his brother because his own deeds were evil and his brother’s righteous.' },
        { ref: 'Matthew 23:35', why: 'Jesus names “righteous Abel” first in the line of righteous blood shed on the earth.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In Genesis 4:8 the World English Bible has Cain say to Abel, “Let’s go into the field.” That sentence is not in the Masoretic Hebrew text, which says only that Cain spoke to Abel. It is in the Samaritan Pentateuch, the Greek Septuagint and the Vulgate. The Syriac is sometimes cited as well, but its reading is disputed, and one secondary source reports that the Dead Sea Scroll 4QGen-b lacks the words. Every form says that Cain killed Abel in the field. The variants show that the verse was copied in more than one form, and they do not show which form is older. This item rests on reference pages and a textual-criticism blog summary, not on the critical editions.' }
      ],
      entryIds: [],
      keyFigureIds: ['cain', 'abel', 'adam', 'eve', 'god'],
      historyIds: ['farmers-shepherds-cities', 'altars-and-offerings']
    },
    {
      id: 'flood',
      landmark: true,
      era: 'early-world',
      book: 'Genesis',
      order: 15,
      title: 'Noah and the Flood',
      ref: 'Genesis 6:9-9:17',
      quote: 'Noah walked with God',
      bibleDate: 'In the six hundredth year of Noah’s life, in the second month, on the seventeenth day of the month',
      approxDate: null,
      mood: { skyTop: '#0c1424', skyBottom: '#3a5268', hill: '#080b12', stars: 0.3, sun: false },
      bridge: 'The LORD sees how wicked human beings have become and says he will wipe them out, along with the animals. Noah finds favor with the LORD (Genesis 6:5-8).',
      summary: 'Noah lives rightly and walks with God, but the earth is corrupt and full of violence. God tells Noah that because of this violence, a flood will destroy life on the earth. God promises to make a covenant with Noah and tells him to build a large wooden ship, seal it with pitch to keep water out, and stock it with food. Noah is to take his family and animals aboard to keep them alive (6:9-22). The LORD gives further instructions about the animals, including seven pairs of each clean animal and a single pair of each unclean animal. Noah obeys, and the LORD shuts him in (7:1-16).\n\nWater bursts up from the deep and rain falls for forty days and nights. The rising water lifts the ship and covers even the high mountains. Everything that breathes on dry land dies. Noah and those aboard the ship survive (7:11-24). God remembers Noah and the animals and sends a wind. The waters recede, and the ship comes to rest on the mountains of Ararat. Noah sends out a raven and then a dove. The first time, the dove finds nowhere to land. The second time, she brings back a fresh olive leaf, so Noah knows the waters have gone down. When Noah sends her out again, she does not return (8:1-12).\n\nOnce the earth is dry, God tells Noah to bring his family and the animals out. Noah builds an altar and offers some of the clean animals and birds. The LORD says he will never again strike every living thing as he has done (8:13-22). God blesses Noah and his sons, gives them animals for food but forbids eating the blood, and requires an accounting for taking human life because God made people in his image. God makes a covenant with Noah, his descendants and every living creature, promising never again to destroy the earth by a flood. God sets the rainbow in the clouds as the sign of that promise (9:1-17).',
      understand: {
        keywords: [
          { term: 'ship', meaning: 'Where the WEB says “ship,” most English versions say “ark.” Genesis gives its size as 300 cubits long, 50 wide and 30 high, with three levels and a door in its side (6:15-16).' },
          { term: 'the fountains of the great deep', meaning: 'Both the waters below and the windows of the sky are opened (7:11), a picture that looks back to the waters above and below in Genesis 1.' },
          { term: 'covenant', meaning: 'God’s promise to Noah, his sons and every living creature that the waters will never again destroy all flesh (9:8-17). The rainbow is its sign (9:12-13).' }
        ],
        views: [
          { name: 'The whole earth', summary: 'The wording of 7:19-23 is meant literally: the waters covered the whole globe, and every land creature and person outside the ship died. This is the reading many Christians hold.' },
          { name: 'The world the writer knew', summary: 'Genesis uses “all the earth” of wide regions elsewhere (41:57 says the famine was severe in “all the earth” and that all countries came to Egypt), so the flood covered the inhabited world of the story and not necessarily the whole globe. Christians who hold this reading also take the account as true history.' }
        ]
      },
      connect: [
        { ref: 'Matthew 24:37-39', why: 'Jesus says that the coming of the Son of Man will be as the days of Noah.' },
        { ref: '1 Peter 3:20', why: 'Peter says God waited patiently while Noah built the ship, in which eight people were saved through water.' },
        { ref: 'Hebrews 11:7', why: 'By faith Noah, warned about things not yet seen, prepared a ship for the saving of his house.' },
        { ref: 'Isaiah 54:9', why: 'The LORD compares his promise to the waters of Noah: as he swore they would not again cover the earth, so he swears not to be angry with his people.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['noah', 'shem', 'ham', 'japheth', 'god'],
      historyIds: ['ark-cubits-and-pitch', 'flood-stories', 'noahs-neighbours']
    },
    {
      id: 'babel',
      landmark: true,
      era: 'early-world',
      book: 'Genesis',
      order: 16,
      title: 'The Tower of Babel',
      ref: 'Genesis 11:1-9',
      quote: 'let’s make a name for ourselves',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#1b1a2e', skyBottom: '#7a6a52', hill: '#0d0c14', stars: 0.2, sun: true },
      bridge: 'The list of Noah’s descendants has ended with the nations dividing over the earth after the flood (Genesis 10:32). It names Babel as the beginning of Nimrod’s kingdom (Genesis 10:10). This card tells how all these peoples came to be scattered across the earth.',
      summary: 'Everyone speaks the same language. People settle on a plain in Shinar and make bricks. They plan a city and a tower reaching to the sky so they can make a name for themselves and stay together (11:1-4). The LORD comes down to see what they are building. The LORD says that with one people and one language, this is only the beginning of what they can do. The LORD confuses their speech so they cannot understand one another and scatters them across the earth. The people stop building the city. It is called Babel because that is where the LORD confused their language (11:5-9).',
      understand: {
        keywords: [
          { term: 'Shinar', meaning: 'The plain where the city is built (11:2). Genesis 10:10 lists Babel first among the cities of Nimrod’s kingdom in the land of Shinar.' },
          { term: 'bricks and tar', meaning: 'The people make bricks, burn them thoroughly and use tar for mortar (11:3). The History tab sets this beside what is known of Mesopotamian building.' },
          { term: 'Babel', meaning: 'Genesis links the name Babel to the LORD confusing the language of the whole earth there (11:9). Babel is also the Hebrew name of Babylon.' }
        ],
        views: [
          { name: 'A story of pride', summary: 'The builders want a tower that reaches the sky and a name for themselves (11:4); many readers take this as human pride set against God.' },
          { name: 'A refusal to spread out', summary: 'The builders build so that they will not be scattered (11:4), and God had told Noah’s family to be fruitful, multiply and fill the earth (9:1). On this reading the sin is staying together against that command.' }
        ]
      },
      connect: [
        { ref: 'Genesis 10:8-10', why: 'Nimrod’s kingdom begins with Babel in the land of Shinar.' },
        { ref: 'Genesis 9:1', why: 'God blesses Noah and his sons and tells them to be fruitful, multiply and replenish the earth.' },
        { ref: 'Acts 2:5-11', why: 'At Pentecost people from every nation hear the apostles in their own languages. Many Christians see this as a reversal of Babel, a link Acts does not itself draw.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'A cuneiform tablet from Babylon known as the Esagila tablet describes Etemenanki, the temple tower of the god Marduk, as seven stages with a base 180 cubits square, about 90 metres. Excavations after 1913 found a base of about 91 metres square, so the base figure matches. Whether the other figures are real or ideal is debated, and the tower known from these sources was built or rebuilt in the first millennium BC. Genesis 11 describes a tower of burnt brick and tar in the city it calls Babel, the Hebrew name for Babylon. The account gives no name for the tower.' }
      ],
      entryIds: [],
      keyFigureIds: ['god'],
      historyIds: ['tower-of-babel', 'table-of-nations', 'nimrod-and-the-first-kingdoms']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
