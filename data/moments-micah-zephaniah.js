(function () {
  // Moments of Micah (era micah-of-moresheth, Part 34) and Zephaniah (era zephaniah-in-josiahs-days, Part 38), placed by their own headings.
  const { book } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const m = book('Micah', 'micah-of-moresheth');
  const z = book('Zephaniah', 'zephaniah-in-josiahs-days');
  const J = 'Judah';
  const M = ['ev-220-prophecies-of-micah'];
  const Z = ['ev-235-prophecies-of-zephaniah'];
  const moments = [
    m('micah-samaria-and-jerusalem', 231, 'Hear, You Peoples', 'Micah 1:1-3:12', 'Zion for your sake will be plowed like a field', 'In the days of Jotham, Ahaz and Hezekiah, kings of Judah (1:1)', {
      sky: 'ash', realm: J,
      bridge: 'Isaiah speaks in Jerusalem to kings (Isaiah 7:3, 30:1-2). In the same days a man from the country town of Moresheth speaks of both capitals (Micah 1:1).',
      summary: 'The LORD comes out of his place, and the mountains melt under him. It is for the sin of Samaria, which will be a heap in the field, and of Jerusalem. Micah wails, and goes stripped, over the towns of his own countryside (1:1-16). Woe to those who plan evil on their beds and carry it out at morning light: they covet fields and seize them, and oppress a man and his house. The people tell him not to prophesy. But the LORD will gather the remnant of Israel like sheep, and their king will pass on before them (2:1-13). He tells the rulers of Israel that they eat the flesh of his people, who should know justice. The prophets cry peace when they have something to eat. “But as for me, I am full of power by Yahweh’s Spirit, and of judgment, and of might, to declare to Jacob his disobedience.” Heads judge for bribes and priests teach for a price, and they lean on the LORD and say that no disaster will come. “Therefore Zion for your sake will be plowed like a field, and Jerusalem will become heaps of rubble” (3:1-12).',
      k: [['covet fields and seize them', 'The wrong done to Naboth (1 Kings 21), now common (2:2).'], ['plowed like a field', 'In Jeremiah’s days elders quote this verse when he is threatened with death (Jeremiah 26:17-19).']],
      c: [['Jeremiah 26:18-19', 'Micah’s word remembered from Hezekiah’s days.'], ['Amos 2:6-7', 'The poor trampled in the north.'], ['Exodus 20:17', 'You shall not covet.']],
      fig: ['micah', 'god'], ev: M
    }),
    m('ruler-from-bethlehem', 232, 'A Ruler from Bethlehem', 'Micah 4:1-5:15', 'But you, Bethlehem Ephrathah', 'In the days named in the heading (1:1)', {
      sky: 'night', lm: true, realm: J,
      bridge: 'Micah has said that Zion will be plowed like a field (Micah 3:12). His next word is of the same mountain.',
      summary: 'In the latter days the mountain of the LORD’s house will be established above the hills, and peoples will stream to it to be taught his ways. “They will beat their swords into plowshares, and their spears into pruning hooks… But every man will sit under his vine and under his fig tree. No one will make them afraid” (4:1-5). The LORD will gather the lame and the driven away, and make them a strong nation. Zion must go to Babylon like a woman in labor, and there be rescued (4:6-13). She is besieged, and the judge of Israel is struck on the cheek. “But you, Bethlehem Ephrathah, being small among the clans of Judah, out of you one will come out to me who is to be ruler in Israel; whose goings out are from of old, from ancient times.” He will stand and shepherd in the strength of the LORD, and be great to the ends of the earth; “He will be our peace” (5:1-6). The remnant of Jacob will be like dew among many peoples, and like a lion. The LORD will cut off horses, chariots, witchcraft and carved images (5:7-15).',
      k: [['Bethlehem Ephrathah', 'David’s town (1 Samuel 17:12), small among Judah’s clans (5:2).'], ['from ancient times', 'The ruler’s origin is old (5:2). The words can be taken of David’s line or of more than that.'], ['plowshares', 'The vision is given almost word for word in Isaiah 2:2-4.']],
      c: [['Matthew 2:4-6', 'The chief priests quote this to Herod.'], ['Isaiah 2:2-4', 'The same vision of the mountain.'], ['John 7:42', 'The Christ comes from Bethlehem, where David was.'], ['1 Samuel 16:1', 'A king found at Bethlehem.']],
      fig: ['micah', 'god'], ev: M
    }),
    m('what-does-the-lord-require', 233, 'What Does the LORD Require?', 'Micah 6:1-7:20', 'What does Yahweh require of you', 'In the days named in the heading (1:1)', {
      sky: 'dawn', realm: J,
      bridge: 'Micah has spoken of a ruler from Bethlehem who will be their peace (Micah 5:2-5). Now the LORD brings a case, with the mountains to hear it.',
      summary: 'The LORD has a case against his people. What has he done to them, and how has he burdened them? He brought them up from Egypt, and sent Moses, Aaron and Miriam. Someone asks how to come before God: with calves a year old, thousands of rams, ten thousands of rivers of oil, a firstborn child? “He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?” (6:1-8). False scales and the works of Ahab’s house are still kept (6:9-16). The godly man has perished from the earth; a man’s enemies are those of his own house. “But as for me, I will look to Yahweh. I will wait for the God of my salvation.” When he falls he will rise; when he sits in darkness, the LORD will be a light to him (7:1-13). Shepherd your people with your staff, he prays. “Who is a God like you, who pardons iniquity… He doesn’t retain his anger forever, because he delights in loving kindness.” He will cast all their sins into the depths of the sea, and give truth to Jacob, as he swore from the days of old (7:14-20).',
      k: [['act justly, love mercy, walk humbly', 'The answer to the question about offerings (6:6-8).'], ['Who is a God like you', 'The question plays on Micah’s own name, which means “who is like…?” (7:18).']],
      c: [['Amos 5:21-24', 'Justice before feasts.'], ['Hosea 6:6', 'Mercy, and not sacrifice.'], ['Matthew 23:23', 'Jesus on justice, mercy and faith.'], ['Matthew 10:35-36', 'Jesus quotes the words about one’s own house.']],
      fig: ['micah', 'god'], ev: M
    }),
    z('great-day-of-the-lord', 246, 'The Great Day of the LORD', 'Zephaniah 1:1-2:3', 'The great day of Yahweh is near', 'In the days of Josiah the son of Amon, king of Judah (1:1)', {
      sky: 'storm', realm: J,
      bridge: 'Josiah has died at Megiddo, and Judah has mourned for him (2 Chronicles 35:22-25). Zephaniah’s heading sets his words in the days of that king (Zephaniah 1:1).',
      summary: 'The LORD will sweep everything from the surface of the earth, people and animals, birds and fish. He will stretch out his hand against Judah, and cut off what is left of Baal, those who worship the army of the sky on the housetops, and those who swear by the LORD and by Malcam as well (1:1-6). Be silent, for his day is at hand. A cry will come from the fish gate. He will search Jerusalem with lamps and punish those settled on their dregs, who say in their heart, “Yahweh will not do good, neither will he do evil” (1:7-13). “The great day of Yahweh is near. It is near and hurries greatly.” It is a day of wrath, of distress and anguish, of trouble and ruin, of darkness and gloom, of trumpet and alarm against the fortified cities. Silver and gold will not be able to deliver them (1:14-18). Gather together, before the appointed time. “Seek Yahweh, all you humble of the land… Seek righteousness. Seek humility. It may be that you will be hidden in the day of Yahweh’s anger” (2:1-3).',
      k: [['the day of Yahweh', 'The theme of the book. Amos had called it darkness and not light (Amos 5:18).'], ['settled on their dregs', 'Like wine left undisturbed (1:12): people sure that God does nothing.'], ['hidden', 'Zephaniah’s name means “the LORD has hidden” (2:3).']],
      c: [['Amos 5:18-20', 'The day of the LORD is darkness.'], ['Joel 2:1-2', 'A day of darkness and gloominess.'], ['2 Kings 23:4-5', 'What Josiah cleared away.'], ['2 Peter 3:10', 'The day of the Lord will come as a thief.']],
      fig: ['zephaniah', 'god'], ev: Z
    }),
    z('zephaniah-nations', 247, 'Nineveh Will Be Desolate', 'Zephaniah 2:4-3:8', 'This is the joyous city that lived carelessly', 'In the days of Josiah (1:1)', {
      sky: 'ash', realm: J,
      bridge: 'Zephaniah has called the humble of the land to seek the LORD before his day comes (Zephaniah 2:3).',
      summary: 'Gaza will be forsaken and Ashkelon a desolation, and the sea coast will be pastures for the remnant of Judah (2:4-7). Moab and Ammon, who reproached his people, will be like Sodom and Gomorrah (2:8-11). The Cushites too will be killed by his sword (2:12). He will make Nineveh a dry place like the wilderness. Herds will lie down in it, and the pelican and the porcupine lodge in its capitals. “This is the joyous city that lived carelessly, that said in her heart, ‘I am, and there is no one besides me.’ How she has become a desolation” (2:13-15). Then he turns to the rebellious, oppressing city that did not draw near to her God: Jerusalem. Her princes are roaring lions, her judges evening wolves, her prophets arrogant, her priests profane. Yet the LORD in her is righteous: every morning he brings his justice to light. He cut off nations, and called her to fear him and receive correction. “Therefore wait for me”, he says, until he rises to gather the nations and pour out on them his indignation (3:1-8).',
      k: [['Nineveh', 'A great city of Assyria, where Sennacherib lived (2:13; 2 Kings 19:36). Judah had paid Assyria since Ahaz (2 Kings 16:7-8).'], ['every morning', 'The LORD’s justice set beside the city’s injustice (3:5).']],
      c: [['Nahum 3:7', 'Nineveh is laid waste.'], ['Isaiah 47:8', 'Babylon says the same of itself.'], ['Lamentations 3:22-23', 'His mercies are new every morning.']],
      fig: ['zephaniah', 'god'], ev: Z
    }),
    z('he-will-sing-over-you', 248, 'He Will Rejoice Over You with Singing', 'Zephaniah 3:9-20', 'He will rejoice over you with singing', 'In the days of Josiah (1:1)', {
      sky: 'gold', realm: J,
      bridge: 'Zephaniah has told Jerusalem, city of roaring lions and evening wolves, to wait for the LORD (Zephaniah 3:3, 3:8).',
      summary: 'Then the LORD will purify the lips of the peoples, that they may all call on his name and serve him shoulder to shoulder. From beyond the rivers of Cush his worshipers will bring his offering (3:9-10). In that day Jerusalem will not be disappointed, for he will take away the proudly exulting ones, and leave an afflicted and poor people who take refuge in his name. They will not do iniquity or speak lies, and will lie down, and no one will make them afraid (3:11-13). “Sing, daughter of Zion! Shout, Israel!” The LORD has taken away their judgments and thrown out their enemy; the King of Israel is among them. “Yahweh, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing” (3:14-17). He will deal with those who afflict her, save the lame, gather those driven away, and give them praise and honor. “At that time I will bring you in, and at that time I will gather you” (3:18-20).',
      k: [['purify the lips', 'A cleansed speech for all peoples (3:9). Some hear in it the undoing of Babel (Genesis 11:7-9).'], ['among you', 'Said twice: the king is in the midst of the city (3:15, 3:17).']],
      c: [['Genesis 11:7-9', 'Languages confused at Babel.'], ['Isaiah 62:5', 'As a bridegroom rejoices, so your God will rejoice over you.'], ['Luke 15:7', 'Joy in heaven.'], ['John 12:13-15', 'Don’t be afraid, daughter of Zion; your King comes.']],
      fig: ['zephaniah', 'god'], ev: Z
    })
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
