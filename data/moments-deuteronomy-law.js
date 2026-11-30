(function () {
  // Moments of Deuteronomy 11-26 (era: law-at-moab, Part 11, second half): blessing and curse set before Israel, the one place of worship, the laws
  // on prophets, food, tithes and release, feasts, judges, king and prophet, refuge and war, family and daily life, and the firstfruits creed.
  // Loaded after data/moments-deuteronomy-speeches.js; see index.html. Same rules as the other moment files: every cited verse was read against
  // its sentence, disputed points are shown as disputed, Christian and Jewish readings are labelled as such, and the hard laws (13, 20, 21-25) say
  // what the text says, plainly and not graphically, and show how they have been read. Where a later Jewish or Christian reading is given from
  // general knowledge and was not checked in the sources, docs/fix-list.md says so under "Deuteronomy review".
  const moments = [
    {
      id: 'blessing-and-curse-set',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 102,
      title: 'A Blessing and a Curse',
      ref: 'Deuteronomy 11:1-32',
      quote: 'I set before you today a blessing and a curse',
      bibleDate: 'Moses speaks of what their own eyes have seen (11:2-7)',
      approxDate: null,
      mood: { skyTop: '#142029', skyBottom: '#8aa05a', hill: '#0a0c0c', stars: 0.2, sun: true },
      bridge: 'Moses has taught that the LORD requires fear, love and service, and that Israel is to love the foreigner (Deuteronomy 10:12-19). He now tells them to love the LORD and keep his charge, and describes the land they are about to enter (Deuteronomy 11:1, 11:10).',
      summary: 'Moses addresses the Israelites who saw what the LORD did in Egypt and the wilderness. He recalls how the sea covered Pharaoh’s pursuing army and how the earth swallowed Dathan and Abiram and their households (11:1-7). Israel must keep the commands to take possession of the land and live there for many years (11:8-9). Unlike Egypt, where the people irrigated their crops, the land of hills and valleys depends on rain. Moses says the LORD watches over it throughout the year (11:10-12). If Israel serves the LORD, he will send rain in season so crops and livestock thrive. If they worship other gods, he will withhold the rain, their crops will fail, and they will perish from the land (11:13-17). Moses tells them to take these words to heart, bind them on their hands and between their eyes, teach them to their children and write them on their doorposts and gates (11:18-21). If they remain faithful, the LORD will drive out stronger nations and give Israel land extending from the wilderness and Lebanon, and from the Euphrates to the western sea (11:22-25). Moses sets a blessing and a curse before them. Once they cross the Jordan, they are to pronounce the blessing at Mount Gerizim and the curse at Mount Ebal (11:26-32).',
      understand: {
        keywords: [
          { term: 'blessing and curse', meaning: 'The two outcomes the covenant sets before Israel. In 11:26-28 they are given as a choice, and in chapters 27 and 28 they are spoken out in full.' },
          { term: 'Gerizim and Ebal', meaning: 'Two mountains facing each other at Shechem. Moses gives fuller instructions in chapter 27. Joshua 8:30-35 describes the ceremony after Israel crosses the Jordan.' },
          { term: 'the land watered by the foot', meaning: 'Moses contrasts irrigated fields in Egypt with a land that drinks rain. The Hebrew says “with your foot,” and scholars differ on what method, if any, the phrase describes. The text makes rain a matter of trust in the LORD.' }
        ],
        views: [
          { name: 'Does obedience always bring rain?', summary: 'Deuteronomy sets out the covenant as a cause and effect: obey and the rain falls, turn away and it stops (11:13-17). Many readers take this as the terms of the covenant for the nation as a whole, in a time and place where drought was the threat. The books of Job and Ecclesiastes, and Jesus in Luke 13:1-5 and John 9:1-3, push back on reading every misfortune of a person as that person’s own punishment. The text itself does not say how far the rule reaches.' },
          { name: 'Who sends the rain?', summary: 'Many scholars note that Baal, the storm god of the peoples around Israel, was the god thought to give rain, and read 11:13-17 as saying that the LORD, and not Baal, gives it. The passage does not name Baal here, so this is a reading of the setting, and the text itself does not make the point in so many words.' }
        ]
      },
      connect: [
        { ref: 'Deuteronomy 28:1-14', why: 'The blessings Moses sets out in full, with the matching curses that follow.' },
        { ref: 'Joshua 8:30-35', why: 'Joshua builds an altar on Mount Ebal and reads the blessings and the curses before the people, with half of them facing Gerizim and half Ebal.' },
        { ref: 'Luke 13:1-5', why: 'Jesus asks whether those killed by a falling tower were worse sinners than others, and says no, which pushes against a simple reading of blessing and curse for each person.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['egypt-and-canaan-water']
    },
    {
      id: 'one-place',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 103,
      title: 'One Place of Worship',
      ref: 'Deuteronomy 12:1-32',
      quote: 'the place which Yahweh your God shall choose',
      bibleDate: 'Moses speaks of the days they live in the land the LORD has given (12:1)',
      approxDate: null,
      mood: { skyTop: '#151a24', skyBottom: '#a28458', hill: '#090a0e', stars: 0.25, sun: true },
      bridge: 'Moses has set a blessing and a curse before the people and told them to set them on Gerizim and Ebal (Deuteronomy 11:26-29). He now begins the statutes themselves, with the place and manner of worship (Deuteronomy 12:1).',
      summary: 'Moses tells Israel to destroy the places where the nations worshipped their gods, along with their altars, sacred pillars, Asherah poles and images (12:1-4). After Israel crosses the Jordan and settles safely, they must bring their sacrifices, tithes, vows and other offerings to the place the LORD chooses. Households are to eat and rejoice there with the Levites, who have no land inheritance (12:5-14, 12:17-19). People may slaughter animals for ordinary meals in their own towns. Anyone may eat that meat, whether ritually clean or unclean. They must pour the blood on the ground because the blood is the life (12:15-16, 12:20-25). Sacred offerings, including those promised by a vow, still belong at the chosen place (12:26-28). Moses warns Israel against copying the nations’ worship, including burning children as offerings. Israel must follow what he commands without adding to it or taking anything away (12:29-32).',
      understand: {
        keywords: [
          { term: 'the place the LORD will choose', meaning: 'The phrase “the place which Yahweh your God shall choose” comes many times in the book and the name of the place is never given. Later Jewish and Christian tradition read it as Jerusalem, and the Samaritans read it as Mount Gerizim.' },
          { term: 'to put his name there', meaning: 'A way of saying that the LORD dwells at the place by his name, not by being confined to a building. 1 Kings 8:27-29 uses the same language of the temple.' },
          { term: 'high places', meaning: 'Local hilltop sanctuaries. Chapter 12 directs Israel to destroy the nations’ places of worship and bring sacrifices to the site the LORD chooses. First Kings 3:2-4 shows Israelites still sacrificing at local shrines before the temple was built.' }
        ],
        views: [
          { name: 'A command for the land, or a reform for later days', summary: 'Jewish and Christian tradition has held that Moses gave this command on the plains of Moab for the time when the people would have settled, and that the place was at first Shiloh and then Jerusalem. Many modern scholars think the command fits better with the reform of King Josiah, when a “book of the law” was found in the temple and the high places were removed (2 Kings 22:8, 23:4-20), and hold that the core of Deuteronomy took shape around then. Others hold that it is older and that the law was not carried out until then. The History item on this sets the views out side by side. This site does not choose.' },
          { name: 'Which place?', summary: 'The text does not name the place. Jews and most Christians have understood it as Jerusalem, and Samaritans hold that it is Mount Gerizim, near Shechem. Each community has read the verses, and some verses elsewhere in the book, to support its own place.' },
          { name: 'Meat at home', summary: 'Deuteronomy 12:15-25 allows people to slaughter animals for meals in their own towns. Leviticus 17:3-9 requires Israelites who slaughter an ox, lamb or goat to bring it to the tent of meeting. Some readers see Deuteronomy as adapting the rule to life across a larger territory.' }
        ]
      },
      connect: [
        { ref: '2 Kings 22:8-13', why: 'Hilkiah tells Shaphan he found the book of the law. Shaphan reads it to Josiah, who tears his clothes.' },
        { ref: '2 Kings 23:4-14', why: 'Josiah removes the high places and the objects of Baal worship, as 12:2-3 commands.' },
        { ref: 'Leviticus 17:1-9', why: 'Leviticus requires Israelites to bring their animals to the entrance of the tent of meeting. Deuteronomy 12:15-25 allows slaughter in their own towns for ordinary meals.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Excavators at Tel Arad found a temple inside a Judean fortress, with an altar of uncut stones and a small inner room. The temple went out of use. Yohanan Aharoni proposed two stages of closure under Hezekiah and Josiah, the kings who removed local shrines in 2 Kings 18:4 and 23:8. In 2002 Ze’ev Herzog argued that the evidence better supports a single closure under Hezekiah. The date and reasons for the temple’s closure are disputed. This account comes from reference summaries.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['centralised-worship-and-josiah']
    },
    {
      id: 'prophets-food-tithes',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 104,
      title: 'False Prophets, Food, Tithes and Release',
      ref: 'Deuteronomy 13:1-15:23',
      quote: 'However there will be no poor with you',
      bibleDate: 'Moses speaks of the law for the land (13:1)',
      approxDate: null,
      mood: { skyTop: '#1b1718', skyBottom: '#946648', hill: '#0a0707', stars: 0.2, sun: false },
      bridge: 'Moses has told Israel where to bring their offerings and warned them against copying the nations’ worship (Deuteronomy 12:26-32). He now says what is to happen if a prophet, a family member or a whole city leads them to other gods (Deuteronomy 13:1).',
      summary: 'Moses says the LORD may test Israel’s loyalty through a prophet whose sign comes true. If the prophet urges Israel to worship other gods, the people must reject the message and put the prophet to death. The same penalty applies if a close relative or friend secretly urges someone to serve other gods. If a report concerns an entire town, Israel must investigate first. If the report is confirmed, the law calls for killing the inhabitants and livestock and burning the town and its plunder (13:1-18). As the LORD’s people, Israel must refrain from cutting their skin or shaving their foreheads in mourning. Moses lists which animals they may eat and forbids boiling a young goat in its mother’s milk (14:1-21). Each year a household sets aside a tenth of its produce and eats from it at the place the LORD chooses. If the journey is too far to carry the tithe, they can take its value in money and buy food and drink there. Every third year the tithe for that year is stored locally to feed Levites, resident foreigners, orphans and widows (14:22-29). At the end of every seventh year creditors are to release what fellow Israelites owe them. Moses tells Israel to lend freely to the poor even as the year of release approaches (15:1-11). A Hebrew man or woman sold into service is to go free after six years with provisions from the household’s flock, grain and wine. A servant who chooses to stay is marked by having an ear pierced and remains in service for life (15:12-18). The firstborn males of herds and flocks are set apart for the LORD and eaten at the chosen place. Animals with defects are eaten locally instead of sacrificed, and their blood is poured on the ground (15:19-23).',
      understand: {
        keywords: [
          { term: 'the ban', meaning: 'The Hebrew herem, setting a thing apart for the LORD by destroying it. In 13:15-17 it is used of a city that has turned to other gods.' },
          { term: 'release', meaning: 'The Hebrew shemittah, “letting drop.” Every seventh year a debt was to be released (15:1-3), a rule tied to a seven-year cycle. Leviticus 25 also uses a seven-year cycle for the land’s rest and gives separate rules for the Jubilee.' },
          { term: 'Hebrew servant', meaning: 'This law concerns a Hebrew man or woman sold into service. Normally the household must release the servant with supplies in the seventh year. The law gives a separate rule for a servant who chooses to stay (15:12–17).' }
        ],
        views: [
          { name: 'Death for leading others to other gods', summary: 'The penalties in chapter 13 are severe: death for the prophet, the family member and the city that turns. Many scholars compare them with loyalty oaths in Near Eastern treaties, which require anyone who hears of a plot against the king to report it, and read worship of another god as treason against the covenant’s king. Sanhedrin 71a records a teaching that a city was never condemned under this law. Rabbi Yonatan disagrees and says he sat on the ruins of such a city. Christian traditions differ on how much of the civil law of Deuteronomy applies today; many hold that these penalties belonged to the nation of Israel. Many readers of all traditions find chapter 13 hard.' },
          { name: 'No poor, and the poor always', summary: 'Moses says there will be no poor if Israel obeys (15:4), and a few lines later that the poor will never cease (15:11). Many readers take the first as the ideal the law is meant to bring about, and the second as the way things will be because Israel will not obey perfectly. Others see a plain tension left by the writer. Jesus’ saying “you always have the poor with you” (Mark 14:7) echoes 15:11.' },
          { name: 'Release for the servant', summary: 'Compare Exodus 21:2-6, which has a male servant go free in the seventh year, and Leviticus 25:39-43, which has Israelite servants go free in the jubilee. Deuteronomy adds women (15:12), and requires a gift for the freed servant (15:13-14). The slavery of foreigners, which Leviticus 25:44-46 allows, is not repeated here. The History item on release and debt slavery sets out the comparison, and readers differ on whether the laws belong to one system or to different times.' }
        ]
      },
      connect: [
        { ref: 'Leviticus 11:1-23', why: 'The earlier list of clean and unclean animals that 14:3-21 repeats with some changes.' },
        { ref: 'Exodus 21:1-6', why: 'The law of the Hebrew servant at Sinai, to compare with 15:12-18.' },
        { ref: 'Matthew 7:15-20', why: 'Jesus tells his hearers to beware false prophets and to know them by their fruits.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 14:1 forbids Israelites to cut themselves or shave the front of the head for the dead, and Leviticus 19:27-28 gives a similar rule. The details of the custom are unclear, and commentators connect it with the mourning rites of neighbouring peoples. The closest picture in the Bible is 1 Kings 18:28, where the prophets of Baal cut themselves as they call on their god. Some devotional pages say that Ugaritic texts describe priests gashing themselves in mourning for Baal, but that reading was not confirmed from a scholarly edition, so it is not used here. The law shows that such mourning was known and that Israel was told not to practise it. It does not say which neighbours practised it.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['release-year-and-debt-slavery', 'exodus-slave-laws', 'jubilee-and-release-edicts']
    },
    {
      id: 'feasts-judges-king',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 105,
      title: 'Feasts, Judges, the King and the Prophet',
      ref: 'Deuteronomy 16:1-18:22',
      quote: 'that which is altogether just',
      bibleDate: 'Moses speaks of the feasts and the offices in the land (16:1)',
      approxDate: null,
      mood: { skyTop: '#171b27', skyBottom: '#9d7d5e', hill: '#0a0a0f', stars: 0.2, sun: true },
      bridge: 'Moses has set the law of release and of firstborn animals before the people (Deuteronomy 15:1-23). He now gives the yearly feasts and the offices of judge, king, priest and prophet (Deuteronomy 16:1).',
      summary: 'Moses gives Israel three annual festivals to celebrate at the place the LORD chooses. Passover and the Feast of Unleavened Bread recall the departure from Egypt. The Feast of Weeks comes seven weeks after the start of the grain harvest, and the seven-day Feast of Booths follows the gathering of grain and grapes. Moses includes servants, Levites, foreigners, orphans and widows in the celebrations of Weeks and Booths. He requires all Israelite men to appear at the three feasts with gifts according to what the LORD has given them (16:1-17). Israel must appoint judges and officers in each town to judge fairly and refuse bribes (16:18-20). An accusation of worshipping other gods must be investigated. If confirmed by two or three witnesses, the accused is to be stoned, with the witnesses taking the lead. Difficult cases must go to the Levitical priests and the judge at the place the LORD chooses. Their ruling is binding, and the law prescribes death for anyone who defiantly rejects it (17:8-13). If Israel asks for a king, the king must be an Israelite the LORD chooses. He must limit his horses, wives and wealth and read his own copy of the law throughout his life, so he keeps it and does not set himself above his people (17:14-20). Levi receives no territory as an inheritance and is supported through offerings (18:1-8). Moses forbids Israel to imitate the nations’ practices of passing children through fire, divination, sorcery and consulting the dead (18:9-14). He says the LORD will raise up a prophet like him and give that prophet words for Israel to obey. A prophet who speaks for other gods or claims the LORD gave a message he did not give is to die. A prediction made in the LORD’s name that fails to come true shows that the LORD did not speak it (18:15-22).',
      understand: {
        keywords: [
          { term: 'Booths', meaning: 'The Feast of Booths, or Tabernacles, is a seven-day harvest feast in which Israel lived in huts, recalling the wilderness (Leviticus 23:42-43). Here it is a feast of rejoicing for the household and the poor.' },
          { term: 'a king like the nations', meaning: 'The people’s own request in 17:14, the same wish they express in 1 Samuel 8:5. The law allows a king and then limits him.' },
          { term: 'a prophet like Moses', meaning: 'The Hebrew can mean one prophet or a line of prophets. The verse at 18:18 has the LORD say, “I will put my words in his mouth.”' }
        ],
        views: [
          { name: 'The law of the king', summary: 'The rules against many horses, wives and gold (17:16-17) are not said to be about any one king. Many readers have heard in them a comment on Solomon, who gathered all three (1 Kings 10:26-11:3), but the text does not say so. Some scholars read the passage as a limit on the king, who is under the same law as everyone, and others as a later comment from people who had seen what kings did. The History item on the king, the prophet and the judge sets the passage beside other law codes.' },
          { name: 'The prophet like Moses', summary: 'Jewish tradition has taken 18:15 as the promise of prophets after Moses, and some have also seen it as Joshua. The last verses of the book say that no prophet has risen in Israel like Moses (34:10). In the New Testament, Peter and Stephen apply 18:15 to Jesus (Acts 3:22-23, 7:37), which is the Christian reading. Samaritans expected a Moses-like figure, and a collection of quotations found at Qumran includes 18:18-19. These are different readings of one verse.' },
          { name: 'Two tests of a prophet', summary: 'In chapter 13 a prophet whose sign comes true is still to be rejected if he leads Israel to other gods, and in chapter 18 a prophet whose word does not come true is not the LORD’s. The tests answer different cases. Readers have seen them as two parts of one rule, loyalty to the LORD and truth of the word, and have noted that the second does not by itself tell the people in advance whom to trust.' }
        ]
      },
      connect: [
        { ref: '1 Samuel 8:4-9', why: 'The elders ask Samuel for a king “like all the nations,” the words of 17:14.' },
        { ref: 'Acts 3:19-23', why: 'Peter says Moses told Israel that the LORD would raise up a prophet like him, and applies it to Jesus.' },
        { ref: 'Jeremiah 28:8-9', why: 'Jeremiah tests Hananiah’s word by whether it comes to pass, as in 18:22.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Deuteronomy 16 ties the feasts to the farming year: Passover to the month of Abib, Weeks to seven weeks from when the sickle is first put to the standing grain, and Booths to the gathering in from the threshing floor and winepress (Deuteronomy 16:1, 16:9-10, 16:13). The Gezer calendar is a small limestone tablet found by R. A. S. Macalister at Gezer in 1908 and now in the Istanbul Archaeology Museums. It lists the tasks of a farming year in an early alphabetic script that scholars classify as Hebrew or Phoenician, from the olive harvest and sowing to flax, barley and fruit. It is usually dated to the tenth century BC, but it was not found in a dated layer, so the date is uncertain. It names no festival, and scholars differ on its purpose: a farmers’ reminder, a school exercise or something else. It shows how one writer at Gezer marked the year by farming tasks, which helps explain the seasonal language used for the festivals in Deuteronomy. It does not show that the feasts were kept at that time. This item rests on reference pages, not on the publication of the tablet.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['king-prophet-and-judge']
    },
    {
      id: 'refuge-witnesses-war',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 106,
      title: 'Refuge, Witnesses and War',
      ref: 'Deuteronomy 19:1-21:9',
      quote: 'at the mouth of two witnesses',
      bibleDate: 'Moses speaks of the days when the LORD cuts off the nations (19:1)',
      approxDate: null,
      mood: { skyTop: '#16151a', skyBottom: '#855a48', hill: '#09080b', stars: 0.25, sun: false },
      bridge: 'After giving rules for priests and prophets, Moses turns to cases of killing and false testimony, then to the rules for war (Deuteronomy 18:1-22, 19:1-21:9).',
      summary: 'Moses tells Israel to set aside three cities for a person who kills accidentally and without prior hatred to reach before a relative of the dead person can take revenge. If the LORD extends Israel’s territory as promised and Israel keeps his commands, they are to add three more cities. A murderer who flees there must be handed over by the elders of his town (19:1-13). Israel must leave neighbours’ boundary markers in place. A charge requires two or three witnesses. If the judges find that a witness lied, that witness is to receive the penalty they sought for the accused (19:14-21). Before battle a priest tells Israel that the LORD will fight for them. The officers excuse men who have yet to dedicate a new house, enjoy the produce of a new vineyard or marry their betrothed, and they send fearful men home (20:1-9). Moses gives separate rules for distant cities and cities in the land Israel is to inherit. A distant city that accepts terms becomes subject to forced labour. If it fights and falls, Israel is to kill the men and take the women, children, livestock and goods. In the cities of the named nations, Israel is to leave nothing alive, so those peoples cannot teach Israel to worship their gods. Israel must spare food-bearing trees in a siege (20:10-20). If a slain person is found and the killer is unknown, elders and judges measure the distance to nearby towns. The elders of the nearest town perform a rite with a young cow, declare that they neither killed the person nor saw it happen, and ask the LORD to clear Israel of guilt for the death (21:1-9).',
      understand: {
        keywords: [
          { term: 'avenger of blood', meaning: 'A family member who was expected to take vengeance for a killing. The cities of refuge protected a person who had killed without intending to until a hearing could be held.' },
          { term: 'life for life, eye for eye', meaning: 'The principle of equal measure, called the talion. It appears in Exodus 21:23-25 and Leviticus 24:19-20, and here it is applied to a false witness.' },
          { term: 'forced laborers', meaning: 'The Hebrew mas means a labour gang or tribute. A city that makes peace is spared but made to work for Israel (20:11).' }
        ],
        views: [
          { name: 'Two kinds of cities', summary: 'The text gives one rule for distant cities and a harsher one for the cities of the peoples named in 20:17. Many readers take the first as the ordinary law of war in the ancient world, which also offered peace, and the second as the one-time command about the nations of the land that is discussed on the moment about those nations. The rule for distant cities still has men killed and women and children taken, and many readers find that hard. The text does not dwell on it, and this site does not decide whether either rule was carried out as written.' },
          { name: 'How “eye for eye” was read', summary: 'The Mishnah lists payments for injury, and the Talmud reads “an eye for an eye” in Exodus as requiring compensation for an injury (Mishnah Bava Kamma 8:1; Bava Kamma 83b). Jesus takes up the saying in Matthew 5:38–42 and calls his hearers to turn the other cheek. Here in Deuteronomy the formula is applied to a false witness.' }
        ]
      },
      connect: [
        { ref: 'Numbers 35:9-34', why: 'Numbers calls for six cities of refuge. Deuteronomy 19 calls for three in the land Israel is about to enter, with three more if its territory expands.' },
        { ref: 'Exodus 21:23-25', why: 'The same “life for life, eye for eye” in the context of a quarrel that harms a pregnant woman.' },
        { ref: 'Matthew 5:38-42', why: 'Jesus quotes “an eye for an eye” and tells his hearers not to resist an evil person.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Deuteronomy 19:14 forbids moving a neighbour’s boundary marker, set in the inheritance the LORD gives. The same ban is in Proverbs 22:28 and 23:10. The Egyptian Instruction of Amenemope has a saying against moving the boundary stone of cultivated land and against taking a widow’s boundary (chapter 6, from column 7, line 12), and most scholars think Proverbs 22:17-23:10 draws on it, though a minority favour a shared earlier source. Where Amenemope speaks of a dreaded thing, Proverbs says the LORD pleads the cause of the fatherless. One scholar treats Deuteronomy 19:14 as a later development of the Proverbs saying. The likeness shows that guarding field boundaries was a concern of the wider ancient world, and it does not show that Deuteronomy copied an Egyptian text. This item rests on reference pages and articles, not on the text of Amenemope.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['holy-war-in-numbers', 'cities-of-refuge']
    },
    {
      id: 'family-and-daily-life',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 107,
      title: 'Laws of Family and Daily Life',
      ref: 'Deuteronomy 21:10-25:19',
      quote: 'The fathers shall not be put to death for the children',
      bibleDate: 'Moses goes on speaking to Israel on the plains of Moab (21:10)',
      approxDate: null,
      mood: { skyTop: '#171a20', skyBottom: '#a08060', hill: '#0a0a0c', stars: 0.2, sun: true },
      bridge: 'Moses has given the laws of the court and of war, ending with the killing in the open country that no one can explain (Deuteronomy 21:1-9). He turns to the laws of the household, the neighbour and the stranger (Deuteronomy 21:10).',
      summary: 'Moses gives laws for households and community life. A man who wants to marry a captive woman must allow her a month to mourn her parents. If he later rejects her, he must let her go free and may neither sell her nor treat her as a slave. A firstborn son keeps his double share of the inheritance even if his father favours another wife. Parents who accuse a persistently rebellious son of disobedience, gluttony and drunkenness bring him before the elders, and the men of the town are to stone him. A body hung on a tree after execution must be buried that day (21:10-23). Israel must return lost property, put railings around roofs to prevent falls and keep certain crops and fabrics separate (22:1-12). If a husband falsely accuses his bride of not having been a virgin, the elders discipline and fine him and he may never divorce her. If the charge is found true, she is to be stoned. Both parties to adultery are to die. The law also gives different rulings for sex with a betrothed woman in town where she does not cry out, and for a man forcing a betrothed woman in the open country where no one comes to help her. In the first case both are put to death, in the second only the man. A man found to have seized and had sex with an unbetrothed virgin must pay her father, marry her and never divorce her (22:13-29). The laws exclude Ammonites and Moabites from the LORD’s assembly, citing their refusal of aid and the hiring of Balaam to curse Israel. Third-generation descendants of Edomites and Egyptians may enter. An enslaved person who escapes from a master may choose where to live and must be allowed to stay. An Israelite may charge interest to a foreigner, but must lend to fellow Israelites without interest (23:3-8, 23:15-20). A man may not remarry a former wife after her second marriage ends. A newlywed is exempt from military and public duties for a year (24:1-5). Poor workers must be paid the same day. No one may be executed for a parent’s or child’s offence. Israel must give fair treatment to foreigners, orphans and widows and leave part of the harvest for them (24:14-22). An ox may eat while treading grain. When brothers live together and one dies without a son, the surviving brother is to marry the widow, with a public ceremony if he refuses. Israel must also use honest weights and measures. Moses tells them to remember how Amalek attacked those lagging behind and to wipe out Amalek’s memory once the LORD gives Israel rest (25:4-10, 25:13-19).',
      understand: {
        keywords: [
          { term: 'the captive woman', meaning: 'The Hebrew speaks of a woman taken in war whom a soldier wants as a wife (21:11). The rules restrain him: a month’s mourning, no sale, and her release if he no longer wants her.' },
          { term: 'tokens of virginity', meaning: 'The Hebrew expression means evidence of virginity (22:14–17). Verse 17 describes the parents spreading out a cloth before the elders. The passage leaves the contents of the cloth unstated.' },
          { term: 'certificate of divorce', meaning: 'The Hebrew sefer keritut, “a document of cutting off.” 24:1-4 does not command divorce; it assumes it and forbids the first husband to remarry the woman after another marriage.' }
        ],
        views: [
          { name: 'The captive woman and the stubborn son', summary: 'The captive-woman law limits what a soldier may do. Some readers see it as a protection for a woman who had no other, and some rabbinic sources describe it as a concession to human desire; others find that it still accepts the taking of women in war. The stubborn-son law prescribes death for a son who persists in disobedience and whom his parents accuse of gluttony and drunkenness. Many readers have found it troubling. In Sanhedrin 71a, Rabbi Shimon says the law was given to be studied and that such a son never existed. Rabbi Yonatan disagrees and says he sat on the grave of a son executed under the law. The text itself does not say whether it ever was.' },
          { name: 'The laws on virginity, adultery and rape', summary: 'Chapter 22 treats a bride’s virginity, adultery, a pledged woman, and the seizing of a woman. The laws protect a wife from a false charge and protect a betrothed woman attacked in the open country, but the last rule, that a man who seizes an unbetrothed virgin pays the father and marries her, appears to many readers to bind a woman to her attacker. Some scholars read verses 28-29 as rape, and others read them as seduction. The law requires the man to pay the woman’s father, marry her and never divorce her, and in its stated terms it gives no choice to the woman. Many readers today find it troubling. The text does not say what the woman thought, and this site does not resolve the question.' },
          { name: 'Ammonites, Moabites and the assembly', summary: 'Moses gives Israel’s treatment on the road and the hiring of Balaam as reasons for excluding Ammonites and Moabites from the assembly (23:3–6). Ruth, a Moabite, is David’s great-grandmother (Ruth 4:13–22). Mishnah Yevamot 8:3 reads the ban as applying to male Ammonite and Moabite converts and allows women immediately. Deuteronomy allows descendants of Edomites and Egyptians to enter in the third generation (23:7–8).' },
          { name: 'Divorce', summary: 'The law in 24:1-4 does not say what “some unseemly thing” is. In the first century the Jewish teachers of the house of Shammai read it narrowly and those of Hillel broadly. Jesus, asked about it, says that Moses allowed it because of their hardness of heart (Matthew 19:3-9; Mark 10:2-12), and Christian traditions differ on what that means for divorce today.' }
        ]
      },
      connect: [
        { ref: 'Ruth 4:13-22', why: 'Ruth the Moabite becomes the great-grandmother of David, which readers set beside the exclusion in 23:3-6.' },
        { ref: 'Matthew 19:3-9', why: 'Jesus answers a question about divorce by recalling that Moses permitted it because of hardness of heart.' },
        { ref: 'Galatians 3:13', why: 'Paul quotes 21:23, “cursed is everyone who hangs on a tree,” in his reading of what Christ did, which is a Christian reading of the verse.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 23:19-20 forbids charging a fellow Israelite interest on money, food or anything else that is lent, but allows it on loans to a foreigner. Interest was lawful and common elsewhere in the ancient Near East. Sources give about 20 per cent on silver and 33 and a third per cent on grain in Babylon, and higher rates in Assyria and at Nuzi, with figures that differ from source to source. One survey says that only Israel’s law condemned lending at interest to one’s own kin. Some scholars argue that Deuteronomy is the first to protect every Israelite borrower, because unlike Exodus 22:25 and Leviticus 25:35-37 it does not limit the rule to the poor. The rates vary between sources, and the law-code section numbers cited on popular pages conflict, so none are given here. This item rests on reference pages and a journal article, not on the law collections.' },
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 25:5-10 says that when brothers live together and one dies without a son, his brother is to marry the widow so that the first son carries on the dead man’s name. A brother who refuses is shamed before the elders, and the widow takes his shoe off his foot and spits in his face. Marriage of a widow to her dead husband’s brother is known elsewhere in the region. One scholarly overview lists the Hittite laws, the Middle Assyrian laws and the Nuzi tablets as parallels, and one article treats the Hittite rule as the closest, while another says the Assyrian rule is about a father’s control over his sons’ marriages and is not true levirate marriage. What the sources say about the Nuzi tablets differs, and no parallel was found for the shoe ceremony, which is the most distinctive part of the Hebrew law. Rabbinic teachers differed over whether marriage or halitzah, the ceremony of removing the shoe, should take precedence. This item rests on scholarly overviews and reference pages, not on the law collections.' },
        { kind: 'ane', confidence: 'medium', text: 'Deuteronomy 25:13-16 forbids carrying two weights, a heavy and a light, and calls anyone who deals dishonestly detestable to the LORD. Hundreds of inscribed stone weights from Iron Age Judah survive, and many were made to a standard with a shekel of about 11.3 grams. The dome-shaped limestone weights are dated from the late eighth to the early sixth century BC. The weights show that fixed standards were in use in Judah and that the Bible’s concern with false weights belongs to a world of daily trade. They do not show that anyone cheated, or that this law was enforced. One study argues that the weights are not “royal” weights and have nothing to do with Josiah’s reform. This item rests on a catalogue abstract and reference pages, and was checked by an outside reviewer, but the publications of the weights were not read for this site.' },
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 24:1-4 speaks of a husband writing his wife a certificate of divorce and putting it in her hand. An Aramaic writ of divorce from Wadi Murabba’at, in the Judean desert, from a man named Joseph to a woman named Miriam, is dated by one source to 71 or 72 AD and follows the form that later Jewish law set out. It shows that a written certificate was in use by about AD 71 to 72, or by about AD 111 to 112 if the first editors’ reading of the dating formula is right. It is much later than Deuteronomy and does not show how early the practice began, or how the law was understood when it was written. Jewish and Christian readers differ on what grounds 24:1 allows a divorce, and the Mishnah records disputes about it (from general knowledge, not checked here). This item rests on a catalogue summary and article abstracts, not on the edition of the papyrus.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['law-codes-and-the-covenant-laws', 'tassels-and-fringes', 'tamar-and-levirate']
    },
    {
      id: 'firstfruits-and-creed',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 108,
      title: 'The Firstfruits and the Creed',
      ref: 'Deuteronomy 26:1-19',
      quote: 'My father was a Syrian ready to perish',
      bibleDate: 'When you have come into the land that the LORD gives you (26:1)',
      approxDate: null,
      mood: { skyTop: '#1a2128', skyBottom: '#b99860', hill: '#0b0c0e', stars: 0.15, sun: true },
      bridge: 'Moses has ended the laws of daily life by telling Israel to remember Amalek (Deuteronomy 25:17-19). He closes the long teaching of the statutes with an act of thanksgiving in the land (Deuteronomy 26:1).',
      summary: 'Once Israel settles in the land, each worshipper is to take some of the first produce in a basket to the place the LORD chooses. The worshipper tells the priest that they have entered the land the LORD promised, and the priest sets the basket before the altar (26:1-4). The worshipper begins, “My father was a Syrian ready to perish.” That ancestor went down to Egypt with few people, and there they became a great nation. When the Egyptians enslaved them, they cried to the LORD. He heard them, brought them out and gave them the land. The worshipper presents the first produce from that land and celebrates with the household, the Levites and resident foreigners (26:5-11). In the third year, after sharing the tithe with Levites, resident foreigners, orphans and widows, the worshipper declares that they have followed the command and asks the LORD to bless Israel and its land (26:12-15). Israel declares the LORD their God and promises to obey him. The LORD declares Israel his own people and promises to give them honour among the nations (26:16-19).',
      understand: {
        keywords: [
          { term: 'firstfruits', meaning: 'The first produce of a harvest, brought to the LORD in thanks. Exodus 23:19 and Leviticus 23:10 give other instructions for bringing the first produce.' },
          { term: 'a Syrian ready to perish', meaning: 'The Hebrew arami oved avi. The word translated “Syrian” is “Aramean,” and oved can mean perishing, wandering or lost. The father is most often taken to be Jacob.' },
          { term: 'treasured people', meaning: 'The same phrase as in 7:6 and 14:2, “a people for his own possession.” In 26:17-19 each side declares the other: the LORD declares Israel his people, and Israel declares the LORD its God.' }
        ],
        views: [
          { name: 'Which father, and what did he do?', summary: 'The WEB reads “my father was a Syrian ready to perish,” and another common translation is “a wandering Aramean was my father.” The Passover Haggadah reads the words as referring to Laban the Aramean, who sought to destroy Jacob. Many readers take the father to be Jacob, who lived with Laban the Aramean (Genesis 25:20, 31:20) and then went down to Egypt; some think of Abraham. The text does not name him.' },
          { name: 'A short creed', summary: 'The recitation in 26:5-9 is a short telling of Israel’s story as a statement of faith, and Jewish tradition built on it in the Passover Haggadah, which explains it line by line. Some scholars have thought it to be among the oldest statements of Israel’s faith, while others date it late, and the matter is debated. Christian readers have also seen in the practice of firstfruits a pattern for gifts of thanks.' }
        ]
      },
      connect: [
        { ref: 'Exodus 23:16-19', why: 'An earlier law on bringing the firstfruits of the ground to the house of the LORD.' },
        { ref: 'Genesis 31:17-21', why: 'Jacob goes in secret from Laban the Aramean, a scene some readers connect with “my father was a wandering Aramean.”' },
        { ref: '1 Corinthians 15:20-23', why: 'Paul calls Christ the firstfruits of those who have fallen asleep, which is a Christian reading of the image.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Deuteronomy 26:1-11 tells the worshipper to bring a basket of firstfruits to the place the LORD chooses and to recite how Israel came into the land. The Mishnah, put in writing about AD 200, describes how this was remembered at the Temple in Jerusalem (Bikkurim 3): people from the towns went up in procession, led by an ox with gilded horns, and recited the passage in the Temple. It is a later Jewish teaching about the practice, and it does not show how the rite was kept in the time of Moses or of the kings. This item rests on an English text of the Mishnah as summarised in a fact-check, not on a critical edition.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: []
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
