(function () {
  // Moments of Joshua 1:1-8:35 (era: into-the-land, Part 13): the charge to Joshua, Rahab, the Jordan, Gilgal, Jericho, Achan, Ai and the altar on Ebal.
  // Loaded after data/moments-deuteronomy-farewell.js; see index.html. Same rules as the other moment files. No calendar date is given for the conquest.
  // `eventIds` names the research events a moment covers (research/data/events.json); it links the card to the reference view (#ot).
  const moments = [
    {
      id: 'joshua-commissioned',
      era: 'into-the-land',
      book: 'Joshua',
      order: 113,
      title: 'Be Strong and Courageous',
      ref: 'Joshua 1:1-18',
      quote: 'Be strong and courageous',
      bibleDate: 'After the death of Moses (1:1)',
      approxDate: null,
      mood: { skyTop: '#101a1c', skyBottom: '#a8905e', hill: '#08100e', stars: 0.2, sun: true },
      bridge: 'Moses has died in Moab, and Israel has mourned him for thirty days. Joshua, on whom Moses laid his hands, is now the one the people listen to (Deuteronomy 34:8-9). Israel is still east of the Jordan.',
      summary: 'After Moses dies, the LORD tells Joshua to lead the people across the Jordan into the land he is giving them. He promises to be with Joshua as he was with Moses and not to fail or forsake him (1:1-5). Three times in this speech he tells Joshua to be strong and courageous. Joshua is to keep the law Moses gave and to think about the book of the law day and night (1:6-9). Joshua tells the officers to have the people prepare food, because in three days they will cross (1:10-11). He reminds the tribes of Reuben and Gad and half of Manasseh, who already have land east of the river, that their fighting men must cross ahead of the others and help until their brothers also have rest (1:12-15). They promise to obey Joshua as they obeyed Moses, and they too tell him to be strong and courageous (1:16-18).',
      understand: {
        keywords: [
          { term: 'be strong and courageous', meaning: 'The words are said to Joshua by Moses before his death (Deuteronomy 31:7), then by the LORD (1:6, 1:7, 1:9) and by the people (1:18).' },
          { term: 'the book of the law', meaning: 'Joshua is told not to let it leave his mouth, to think about it day and night, and to do what is written in it (1:8). The chapter ties his success to this.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Deuteronomy 31:7-8', why: 'Moses gives Joshua the same charge before all Israel and says the LORD will go before him.' },
        { ref: 'Psalm 1:2-3', why: 'The psalm describes someone who thinks about the LORD’s law day and night and prospers like a tree beside water.' },
        { ref: 'Hebrews 13:5', why: 'The letter gives believers the promise that God will not leave or forsake them, words close to those spoken to Joshua.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['joshua', 'god'],
      historyIds: [],
      eventIds: ['ev-130-crossing-the-jordan-into-canaan']
    },
    {
      id: 'rahab-and-the-spies',
      era: 'into-the-land',
      book: 'Joshua',
      order: 114,
      title: 'Rahab and the Two Spies',
      ref: 'Joshua 2:1-24',
      quote: 'he is God in heaven above, and on earth beneath',
      bibleDate: 'Before the crossing, while Israel is at Shittim (2:1)',
      approxDate: null,
      mood: { skyTop: '#0a0e18', skyBottom: '#4a4a66', hill: '#06070c', stars: 0.7, sun: false },
      bridge: 'Joshua has told the people to get ready to cross within three days (Joshua 1:10-11). Before they move, he sends two men secretly to look over the land, and Jericho in particular (Joshua 2:1).',
      summary: 'Joshua sends two spies from Shittim, and they come to the house of Rahab, a prostitute in Jericho. The king hears of them and orders her to hand them over. She has hidden them on her roof under stalks of flax, and she tells the king’s men that the visitors left at dusk, so the men chase them toward the fords of the Jordan (2:1-7). Rahab tells the spies that she knows the LORD has given Israel the land. Her people have heard how he dried up the Red Sea and what happened to the Amorite kings Sihon and Og, and their courage has gone. She says the LORD is God in heaven above and on earth beneath (2:8-11). She asks them to spare her father’s family as she has spared them. They agree, if she keeps their business secret, ties a scarlet cord in her window and keeps her family indoors (2:12-20). She lets them down by a rope through the window, since her house is on the city wall. They hide in the hills for three days, then return and tell Joshua that the people of the land are melting with fear (2:15-24).',
      understand: {
        keywords: [
          { term: 'the scarlet line', meaning: 'The cord in the window marks the house where those inside will be kept safe (2:18-21). Two early Christian writings, 1 Clement (chapter 12) and Justin Martyr’s Dialogue with Trypho (chapter 111), read it as a sign of redemption through Christ’s blood. The chapter itself does not say so.' },
          { term: 'deal kindly', meaning: 'Rahab asks for the same loyal kindness she has shown the two men, and they promise to deal kindly and truly with her (2:12-14).' }
        ],
        views: [
          { name: 'Rahab’s false report: rewarded for mercy, not for the lie', summary: 'Augustine, in Against Lying (sections 32-35), says that what God rewarded in Rahab was her kindness to his people, that he mercifully overlooked the lie, and that it is not an example to follow. Hebrews 11:31 and James 2:25 praise her for receiving the messengers and do not mention what she told the king’s men.' },
          { name: 'Rahab’s false report: to save lives', summary: 'The other answer is that a lie to protect people from being killed is no wrong, or a lesser one. Augustine sets out that argument in order to reject it, and readers still divide over it. The chapter does not settle the question.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:31', why: 'Rahab is named among those who acted by faith, because she received the spies in peace.' },
        { ref: 'James 2:25', why: 'James uses Rahab as an example of faith shown in what a person does.' },
        { ref: 'Matthew 1:5', why: 'Matthew’s family line of Jesus names Rahab as the mother of Boaz.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['rahab', 'joshua', 'god'],
      historyIds: [],
      eventIds: ['ev-130-crossing-the-jordan-into-canaan']
    },
    {
      id: 'jordan-crossing',
      landmark: true,
      era: 'into-the-land',
      book: 'Joshua',
      order: 115,
      title: 'The Jordan Stands Still',
      ref: 'Joshua 3:1-4:24',
      quote: 'all Israel crossed over on dry ground',
      bibleDate: 'The people came up out of the Jordan on the tenth day of the first month (4:19)',
      approxDate: null,
      mood: { skyTop: '#0e1e26', skyBottom: '#7aa6a8', hill: '#071210', stars: 0.15, sun: true },
      bridge: 'The two spies have come back and reported that the people of the land are afraid of Israel (Joshua 2:23-24). Joshua moves the camp from Shittim to the bank of the Jordan, which is in flood at harvest time (Joshua 3:1, 3:15).',
      summary: 'After three days the officers tell the people to follow the ark of the covenant, keeping about two thousand cubits behind it. Joshua tells them to make themselves holy, because the next day the LORD will do wonders among them (3:1-6). The LORD says that on this day he will begin to make Joshua great in Israel’s eyes (3:7-8). The river is overflowing its banks. As soon as the feet of the priests carrying the ark touch the edge of the water, the water coming from upstream stops and stands in a heap far away, at the town of Adam, and the water below drains toward the Salt Sea. The priests stand on dry ground in the middle of the riverbed while the whole nation crosses opposite Jericho (3:9-17). Twelve men, one from each tribe, carry twelve stones out of the riverbed, and Joshua also sets twelve stones where the priests stood (4:1-14). When the priests come up, the water returns and overflows as before. At Gilgal, Joshua sets up the twelve stones, so that when children ask what they mean, they will be told that the LORD dried up the Jordan as he dried up the Red Sea (4:15-24).',
      understand: {
        keywords: [
          { term: 'the ark of the covenant', meaning: 'The chest from the tabernacle goes ahead of the people, carried by the priests. In this story the river stops when the priests’ feet touch it and returns when they leave it (3:13-17, 4:18).' },
          { term: 'memorial stones', meaning: 'The stones are to make children ask what happened, so that each generation is told (4:6-7, 4:21-24).' }
        ],
        views: [
          { name: 'A direct miracle', summary: 'Many readers hold that God stopped the river at that moment, at flood time, so that the crossing could not be explained by a shallow ford. The text stresses the timing: the water stops when the priests step into it.' },
          { name: 'A miracle through natural means', summary: 'Some suggest that God used a natural event, such as something blocking the river upstream, so that the wonder lay in its timing. Joshua names the place where the water stood (3:16) but describes no such cause and credits the LORD (4:23).' }
        ]
      },
      connect: [
        { ref: 'Exodus 14:21-22', why: 'Israel crossed the sea on dry ground when leaving Egypt. Joshua says the two crossings are alike (4:23).' },
        { ref: 'Psalm 114:3-5', why: 'The psalm sets the sea that fled beside the Jordan that was driven back.' },
        { ref: '2 Kings 2:8', why: 'Much later the Jordan is divided again, when Elijah strikes it with his cloak.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['joshua', 'god'],
      historyIds: [],
      eventIds: ['ev-130-crossing-the-jordan-into-canaan', 'ev-131-war-with-canaanites']
    },
    {
      id: 'gilgal-passover',
      era: 'into-the-land',
      book: 'Joshua',
      order: 116,
      title: 'Gilgal: the Manna Ceases',
      ref: 'Joshua 5:1-12',
      quote: 'The manna ceased on the next day',
      bibleDate: 'On the fourteenth day of the month at evening (5:10)',
      approxDate: null,
      mood: { skyTop: '#161820', skyBottom: '#b98a5a', hill: '#0c0a08', stars: 0.3, sun: false },
      bridge: 'Israel has crossed the Jordan and set up twelve stones at Gilgal, on the east edge of Jericho (Joshua 4:19-20). The kings west of the river hear what happened and lose heart (Joshua 5:1).',
      summary: 'The kings of the Amorites and Canaanites hear that the LORD dried up the Jordan, and their courage fails (5:1). At the LORD’s command, Joshua has the men born in the wilderness circumcised with flint knives, because they had not been circumcised on the journey. The generation that came out of Egypt as fighting men had died during the forty years because they would not listen to the LORD. The people stay in the camp until the men heal (5:2-8). The LORD says he has rolled away the shame of Egypt from them, and the place is called Gilgal (5:9). Israel keeps the Passover on the plains of Jericho. The next day they eat unleavened bread and roasted grain grown in the land. The day after that the manna stops, and from that year on they eat what Canaan produces (5:10-12).',
      understand: {
        keywords: [
          { term: 'circumcision', meaning: 'The sign of the covenant given to Abraham (Genesis 17:10-14). The law allows only the circumcised to eat the Passover (Exodus 12:48), and here the circumcising comes before the meal.' },
          { term: 'Gilgal', meaning: 'The text links the name with the LORD’s words that he has “rolled away” the shame of Egypt (5:9). The Hebrew word for rolling sounds like the name.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Exodus 16:35', why: 'Exodus says Israel ate manna for forty years, until they came to the border of Canaan.' },
        { ref: 'Exodus 12:48', why: 'The Passover law says that no uncircumcised person may eat the meal.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['joshua', 'god'],
      historyIds: [],
      eventIds: ['ev-131-war-with-canaanites']
    },
    {
      id: 'jericho-falls',
      landmark: true,
      era: 'into-the-land',
      book: 'Joshua',
      order: 117,
      title: 'The Walls of Jericho Fall',
      ref: 'Joshua 5:13-6:27',
      quote: 'the wall fell down flat',
      bibleDate: 'On the seventh day, at the dawning of the day (6:15)',
      approxDate: null,
      mood: { skyTop: '#141016', skyBottom: '#c8823e', hill: '#0e0806', stars: 0.2, sun: true },
      bridge: 'Israel has kept the Passover on the plains of Jericho and begun to eat the food of the land (Joshua 5:10-12). The city ahead is shut tight because of them (Joshua 6:1).',
      summary: 'Near Jericho, Joshua sees a man with a drawn sword who calls himself the commander of the LORD’s army. He takes neither side as Joshua puts the question, and he tells Joshua to take off his sandals because the place is holy (5:13-15). The LORD says he has given Jericho into Joshua’s hand. For six days the armed men march once around the city each day with the ark and seven priests blowing rams’ horns, while the people keep silent. On the seventh day they march around it seven times. At the long blast of the horns the people shout, the wall falls down flat, and they go straight in (6:1-20). Joshua has declared the city devoted to the LORD. Israel kills everyone in it, men and women, young and old, along with the animals, and burns the city; the silver, gold, bronze and iron go into the LORD’s treasury (6:17-19, 6:21, 6:24). Rahab and her relatives are brought out alive, as the spies had promised (6:22-23, 6:25). Joshua swears a curse on anyone who rebuilds Jericho (6:26-27).',
      understand: {
        keywords: [
          { term: 'devoted', meaning: 'The Hebrew idea is herem: something given over wholly to the LORD, which may not be kept or used. Here it covers the destruction of the people and animals and the handing over of the metals (6:17-19).' },
          { term: 'commander of the LORD’s army', meaning: 'Joshua bows to him and is told the ground is holy, as Moses was at the burning bush (5:14-15, Exodus 3:5). Justin Martyr took him to be the Word, the Son, appearing in human form (Dialogue with Trypho 61-62), and many Christians have followed him. Others take him for an angel. The text gives no name.' }
        ],
        views: [
          { name: 'The killing: God’s judgment', summary: 'Many readers point to passages that call this a judgment on the wickedness of the nations, delayed for generations (Genesis 15:16, Deuteronomy 9:4-5), and note that Rahab, who turned to Israel’s God, is spared with her family.' },
          { name: 'The killing: the language of ancient war reports', summary: 'K. Lawson Younger compared Joshua 9-12 with other war accounts of the ancient Near East and concluded that phrases such as “no survivors” belong to their overstated style. Kenneth Kitchen says something similar. The book itself later speaks of peoples still living in the land (13:1, 15:63). Other scholars, religious and not, reject this reading, and Younger’s study is of chapters 9-12 and not of Jericho.' },
          { name: 'The killing: a figure, or a hard question left open', summary: 'Origen, in his homilies on Joshua, read the wars as a picture of the fight against what keeps a person from God. Jerome Creach reads the command as a picture of complete devotion and the account as idealised. Charlie Trimm describes four kinds of answer Christians give, from defending the conquest to rethinking how the Old Testament is read. Many readers find the command deeply troubling. (These are summaries of the writers’ views; their books were not read here.)' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:30', why: 'The letter says the walls of Jericho fell by faith after the people had circled them for seven days.' },
        { ref: '1 Kings 16:34', why: 'When Hiel rebuilds Jericho in Ahab’s days, he loses two sons, and the book of Kings links this with Joshua’s curse.' },
        { ref: 'Deuteronomy 20:16-18', why: 'The law behind the command: the cities of these nations are to be destroyed so that they do not teach Israel to worship other gods.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Jericho (Joshua 6:2) has been dug several times at Tell es-Sultan. The Encyclopaedia Judaica reports work by Sellin and Watzinger, by Garstang (1930-36) and by Kenyon, and says that little remained from the fifteenth to thirteenth centuries BC, although the site was lived in to some degree in the thirteenth. The current Italian-Palestinian expedition reads some of this differently: its 2024 interim report finds a city wall from the Late Bronze Age, reports more building from that age than “little remained” suggests, and dates the end of the earlier Middle Bronze city by radiocarbon to 1550-1525 BC. Scholars disagree about how the finds relate to this chapter. Many hold that they do not show the destruction the story describes, and others read them differently. No date for the conquest is given here. This item rests on the encyclopedia entry, the expedition’s history page and its interim report, not on the older excavation reports.' }
      ],
      entryIds: [],
      keyFigureIds: ['joshua', 'rahab', 'god'],
      historyIds: [],
      eventIds: ['ev-131-war-with-canaanites']
    },
    {
      id: 'ai-and-achan',
      era: 'into-the-land',
      book: 'Joshua',
      order: 118,
      title: 'Achan, Ai and the Altar on Ebal',
      ref: 'Joshua 7:1-8:35',
      quote: 'Israel has sinned',
      bibleDate: 'In the morning the tribes are brought near, one by one (7:16)',
      approxDate: null,
      mood: { skyTop: '#101214', skyBottom: '#7a5a48', hill: '#070606', stars: 0.35, sun: false },
      bridge: 'Jericho has fallen and Joshua’s fame spreads through the land (Joshua 6:27). Everything in the city was devoted to the LORD, but one man has secretly kept some of it (Joshua 7:1).',
      summary: 'Achan, of the tribe of Judah, takes some of the devoted things. Joshua sends a small force against Ai. It is driven back and about thirty-six men die (7:1-5). Joshua falls on his face before the ark and asks why the LORD brought them over the Jordan. The LORD says Israel has sinned, stolen and hidden what was devoted, and cannot stand against its enemies until it is removed (7:6-15). Lots narrow the search from tribe to family to household to Achan. He confesses that he saw a fine robe, silver and gold, wanted them, and buried them under his tent. Israel takes him, with his children, animals and goods, to the valley of Achor. All Israel stones him; they burn them and raise a heap of stones, and the LORD’s anger turns away (7:16-26). The LORD then gives Ai into Joshua’s hand. An ambush takes the city while its men chase Israel’s pretended retreat. All its people, twelve thousand men and women, are killed, the city is burned and its king is hanged (8:1-29). On Mount Ebal, Joshua builds an altar of uncut stones, writes a copy of the law of Moses on stones, and reads all its words, blessing and curse, to the whole assembly, including women, children and foreigners (8:30-35).',
      understand: {
        keywords: [
          { term: 'the valley of Achor', meaning: 'The name is tied to the Hebrew word for “trouble”: Joshua asks why Achan has troubled Israel and says the LORD will trouble him (7:25-26). Hosea later calls this valley a door of hope (Hosea 2:15).' },
          { term: 'Mount Ebal and Mount Gerizim', meaning: 'Joshua carries out what Moses commanded: an altar, the law written on stones, and the tribes standing before the two mountains (8:30-33, Deuteronomy 27).' }
        ],
        views: [
          { name: 'Achan’s family: they shared in it', summary: 'The commentaries of Matthew Henry and Barnes hold that the family were put to death and must have known, since the goods were buried in the tent. Barnes adds that Achan had brought the ban on himself and his household. The text says the sons and daughters were taken with him but does not say what they knew.' },
          { name: 'Achan’s family: they came to see and be warned', summary: 'The law says children are not to be put to death for their fathers (Deuteronomy 24:16). The Jewish Encyclopedia reports that Rashi and Gersonides held that the children were brought only to witness and be warned, and that the stoning of “them” fell on the animals. Jamieson, Fausset and Brown allow this as possible. The wording shifts between “him” and “them” (7:25). Rashi’s own words were not read here.' }
        ]
      },
      connect: [
        { ref: 'Deuteronomy 27:4-8', why: 'Moses commanded the stones, the written law and the altar on Ebal that Joshua now makes.' },
        { ref: 'Hosea 2:15', why: 'The prophet says the LORD will turn the valley of Achor into a door of hope.' },
        { ref: '1 Chronicles 2:7', why: 'The family list of Judah remembers him as Achar, who brought trouble on Israel over the devoted thing.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['joshua', 'achan', 'god'],
      historyIds: [],
      eventIds: ['ev-131-war-with-canaanites']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
