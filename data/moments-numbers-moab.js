(function () {
  // Moments of Numbers 22-36 (era: moab, Part 9): Balaam, Peor, the second census, the last laws, the war on Midian, the tribes east of the Jordan,
  // and the borders and cities of refuge. Loaded after data/moments-numbers-wilderness.js; see index.html. Same rules as data/moments-leviticus.js.
  // The hard chapters (25 and 31) say what the text says, plainly, and show how they are read; nothing is dwelt on.
  const moments = [
    {
      id: 'balak-and-balaam',
      landmark: true,
      era: 'moab',
      book: 'Numbers',
      order: 88,
      title: 'Balak and Balaam',
      ref: 'Numbers 22:1-24:25',
      quote: 'How shall I curse whom God has not cursed?',
      bibleDate: 'In the plains of Moab beyond the Jordan at Jericho (22:1)',
      approxDate: null,
      mood: { skyTop: '#12141e', skyBottom: '#c0884a', hill: '#08080e', stars: 0.35, sun: true },
      bridge: 'After defeating Sihon and Og, Israel camps across the Jordan from Jericho. Balak, the king of Moab, has seen what Israel did to the Amorites and seeks help from Balaam (Numbers 21:21-35, 22:1-7).',
      summary: 'Israel camps in the plains of Moab across the Jordan from Jericho. Balak son of Zippor, king of Moab, is afraid after Israel’s victory over the Amorites. He sends elders of Moab and Midian to ask Balaam son of Beor to curse Israel. God forbids Balaam to go or curse the people because they are blessed. Balak sends more prominent officials. This time God lets Balaam go on condition that he does only what God tells him (22:1-21). God is angry when Balaam goes, and the LORD’s angel stands in the road with a drawn sword. The donkey sees the angel, but Balaam cannot see him. The donkey turns into a field, and Balaam strikes her to get her back on the road. Farther along, the angel blocks a path between two vineyard walls. The donkey presses against a wall and crushes Balaam’s foot. Balaam strikes her again. The angel then stands where there is no room to turn, so the donkey lies down. Balaam strikes her a third time.\n\nThe LORD lets the donkey speak. She asks why Balaam has struck her, and Balaam says she has made a fool of him. The donkey asks whether she has ever acted this way before, and Balaam says no. The LORD opens Balaam’s eyes, and he finally sees the angel and the sword. The angel tells Balaam that if the donkey had not turned aside, Balaam would have been killed. Balaam admits he has sinned and offers to turn back. The angel tells him to go on with Balak’s men and say only what the angel tells him to say (22:22-35). Balak takes Balaam to three places to curse Israel. At the first two, Balaam goes aside for a word from the LORD and returns with a blessing. At Peor, he sees Israel camped by tribes. The Spirit of God comes on him and he blesses Israel again. Balak is angry and sends him home. Before leaving, Balaam speaks of a star and sceptre rising from Israel and striking Moab, then gives further oracles about other peoples (22:36-24:25).',
      understand: {
        keywords: [
          { term: 'Balaam son of Beor', meaning: 'He is a seer from “Pethor, which is by the River” (22:5), the River usually being the Euphrates, who is hired for his word. The text speaks of his “divination” (22:7), and in 24:1 says that this time he did not go to seek omens.' },
          { term: 'the angel of the LORD with a drawn sword', meaning: 'The angel stands in the road three times and the donkey sees him, while Balaam does not (22:23-27). When the LORD opens his eyes, Balaam bows his head and falls on his face (22:31).' },
          { term: 'the star and the scepter', meaning: 'An oracle near the end of the episode (24:17) looks ahead to a ruler out of Israel who will strike Moab. The words “star” and “scepter” are used of a king.' }
        ],
        views: [
          { name: 'Prophet or diviner?', summary: 'Balak’s messengers bring a diviner’s fee. Balaam receives visions and speaks the words the LORD gives him (22:7, 23:5, 24:3-4). The New Testament speaks of him as a warning, for greed and for leading Israel astray (2 Peter 2:15, Jude 1:11, Revelation 2:14), and Numbers 31:16 says the Midianite women acted on his advice at Peor. Jewish tradition has also judged him harshly, though some sources respect the words he spoke.' },
          { name: 'The star: readings', summary: 'Many Jewish readers have taken the star and scepter of 24:17 as a king, and some as David, who defeated Moab (2 Samuel 8:2). In the second century AD some applied it to Simon bar Kosiba, called Bar Kokhba, “son of the star.” Christian readers have taken it as pointing to the Messiah, and some have linked it with the star the wise men followed (Matthew 2:1-2). The text itself does not name the ruler.' },
          { name: 'The talking donkey', summary: 'Numbers says that the LORD gave the donkey speech (22:28). Some readers take the scene as a miracle exactly as told, as 2 Peter 2:16 appears to, and others read it as a story told with irony, in which the animal sees what the seer cannot. The text does not comment.' }
        ]
      },
      connect: [
        { ref: '2 Peter 2:15-16', why: 'The writer says false teachers have followed “the way of Balaam,” who loved the wages of wrongdoing and was rebuked by a speechless donkey speaking with a human voice.' },
        { ref: 'Micah 6:5', why: 'The LORD tells Israel to remember what Balak king of Moab devised and what Balaam answered, so that they may know his righteous acts.' },
        { ref: 'Matthew 2:1-2', why: 'Wise men from the east come to Jerusalem after seeing the star of the one they call king of the Jews. Some readers hear an echo of Balaam’s star.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In 1967 excavators at Tell Deir Alla in the Jordan Valley found fragments of a text written in red and black ink on plaster, which names Balaam son of Beor as a “seer of the gods” who receives a warning in a night vision. Erhard Blum reports an archaeological date around 800 BC, while Jo Ann Hackett placed the inscription around 700 BC. The name and patronymic match those in Numbers 22:5, and the accounts tell different stories. The text is difficult to read, scholars differ on how to translate it, and its story differs from the one in Numbers: the gods come to him with a warning of disaster, and no curse of Israel is named. It shows that a seer of this name was remembered east of the Jordan, and it does not show that the Numbers account is history. This item rests on reference summaries.' }
      ],
      entryIds: [],
      keyFigureIds: ['balaam', 'balak', 'god'],
      historyIds: ['balaam-the-diviner']
    },
    {
      id: 'baal-of-peor',
      era: 'moab',
      book: 'Numbers',
      order: 89,
      title: 'Baal of Peor',
      ref: 'Numbers 25:1-18',
      quote: 'my covenant of peace',
      bibleDate: 'While Israel stayed in Shittim (25:1)',
      approxDate: null,
      mood: { skyTop: '#180e12', skyBottom: '#8a3a3a', hill: '#0a0508', stars: 0.2, sun: false },
      bridge: 'Balaam has blessed Israel and gone home (Numbers 24:25). Israel is still camped on the plains of Moab at Shittim, where Moabite women invite the Israelites to sacrifices to their gods (Numbers 25:1-3).',
      summary: 'At Shittim, Israelite men have sexual relations with Moabite women. The women invite them to sacrifices, and the Israelites eat and bow before their gods. The LORD is angry because Israel has joined itself to Baal of Peor. He tells Moses to take the leaders and hang them up in the sun so his anger will turn away. Moses tells the judges to kill the men under them who joined Baal of Peor (25:1-5). While the people are weeping at the Tent of Meeting, Zimri, a Simeonite leader, brings a Midianite woman named Cozbi into the camp. Phinehas, son of Eleazar and grandson of Aaron, follows them and kills them both. The plague stops after killing 24,000 people (25:6-9, 25:14-15). The LORD says that Phinehas turned away his anger and made atonement for Israel. He promises Phinehas a covenant of peace and a lasting priesthood for his descendants. The LORD tells Moses to strike the Midianites because they deceived Israel at Peor (25:10-18).',
      understand: {
        keywords: [
          { term: 'Baal of Peor', meaning: 'Peor is a mountain in Moab (23:28), and the “Baal” here is the local god worshipped there. Hosea 9:10 and Psalm 106:28 recall the event, and Psalm 106:28 says they “ate the sacrifices of the dead.”' },
          { term: 'covenant of peace', meaning: 'The LORD’s answer to Phinehas is a “covenant of peace” (25:12) and a perpetual priesthood for him and his descendants (25:13). Judges 20:28 names Phinehas, son of Eleazar, as the one who stood before the ark in a later generation.' },
          { term: 'the Midianite woman', meaning: 'She is named Cozbi, a leader’s daughter (25:15). The LORD tells Moses to strike the Midianites for their part in the events at Peor (25:17-18), and Israel goes to war against them in chapter 31.' }
        ],
        views: [
          { name: 'Phinehas’s zeal', summary: 'Psalm 106:30-31 says that Phinehas “stood up and executed judgment, so the plague was stopped,” and that it was reckoned to him for righteousness. Jewish and Christian readers have often praised his zeal for the LORD. Others warn against treating the act as a pattern. In the Babylonian Talmud, Rav Hisda says that a court would not instruct a person who asked about acting as Phinehas did (Sanhedrin 82a). The text reports the act and the LORD’s answer and does not give a lesson beyond that.' },
          { name: 'Idolatry or sexual sin?', summary: 'The text joins the two: the people “began to play the prostitute” with the daughters of Moab, and bow to their gods (25:1-3). Some readers take the sexual language as a picture of unfaithfulness to the LORD, as the prophets often do. Others take it plainly as both. The text does not separate them.' },
          { name: 'The chiefs and the sentence', summary: 'The LORD’s command in 25:4 is hard to read: the Hebrew verb used is rare, and translators render it “hang,” “impale” or “expose.” The sentence on those who joined Baal Peor is then given to the judges (25:5). The text does not say how many died this way, and gives the plague’s total only (25:9).' }
        ]
      },
      connect: [
        { ref: 'Psalm 106:28-31', why: 'The psalm remembers Peor, the plague, and Phinehas standing up, which was counted to him for righteousness.' },
        { ref: 'Revelation 2:14', why: 'The letter to Pergamum accuses some there of holding the teaching of Balaam, who taught Balak to put a stumbling block before Israel, to eat food sacrificed to idols and to commit sexual immorality.' },
        { ref: 'Numbers 31:15-16', why: 'Moses says the Midianite women, by Balaam’s advice, led Israel into the trespass at Peor.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Israel “joined himself to Baal Peor” at Shittim (Numbers 25:1-3). Baal of Peor means “lord of Peor.” Numbers 23:28 describes Peor as a height overlooking the wasteland, and ancient and modern scholars place it somewhere in the hills of Moab. Several sites have been proposed near Mount Nebo, but Peor and nearby Beth-peor have not been identified with certainty. Some reference works suggest the god was a local form of Baal, and others that he was Chemosh, the chief god of Moab, under a local title; the Bible itself names Chemosh as Moab’s god (Numbers 21:29). Beth-peor, a town nearby, later fell to Reuben (Joshua 13:20). Eusebius places Beth-peor near Mount Peor and six Roman miles from Livias. Modern proposals include Khirbet ‘Uyun Musa and Ras el-Mushaqqar, both near Mount Nebo. Nothing found outside the Bible describes what was done at Peor, and Numbers 25 does not say. This item rests on Bible dictionaries and reference pages.' }
      ],
      entryIds: [],
      keyFigureIds: ['phinehas', 'zimri', 'cozbi', 'moses', 'eleazar'],
      historyIds: []
    },
    {
      id: 'second-census',
      era: 'moab',
      book: 'Numbers',
      order: 90,
      title: 'The Second Census and Zelophehad’s Daughters',
      ref: 'Numbers 26:1-27:23',
      quote: 'Give to us a possession among the brothers of our father',
      bibleDate: 'After the plague (26:1)',
      approxDate: null,
      mood: { skyTop: '#161a1a', skyBottom: '#a8b098', hill: '#0a0c0a', stars: 0.1, sun: true },
      bridge: 'The plague at Peor has ended (Numbers 25:8-9). The LORD tells Moses and Eleazar to count the men able to go to war, and the new count will guide the division of the land (Numbers 26:1-4, 26:52-56).',
      summary: 'After the plague, the LORD tells Moses and Eleazar to count the men aged twenty and older who are able to go to war. In the plains of Moab they count 601,730. The LORD says the land is to be assigned by lot, with larger groups receiving more. The Levite males aged one month and older are counted separately and total 23,000. Of the men counted in the first military census, only Caleb and Joshua remain (26:1-4, 26:51-65). Zelophehad’s five daughters from Manasseh ask to inherit their father’s land because he died without sons. The LORD grants their request and gives a law of inheritance. A daughter inherits if her father leaves no son. If he leaves no daughter, the land passes to his brothers, then his father’s brothers, then the nearest relative (27:1-11). The LORD tells Moses to climb a mountain in Abarim to see the land before he dies, recalling that Moses disobeyed him at Meribah. Moses asks him to appoint a leader for Israel. At the LORD’s command Moses lays his hands on Joshua and commissions him before Eleazar and the people (27:12-23).',
      understand: {
        keywords: [
          { term: 'by lot', meaning: 'The land is to be divided by lot (26:55), with larger tribes getting larger shares (26:54). Later accounts of the division are in Joshua 13-21.' },
          { term: 'the daughters of Zelophehad', meaning: 'Mahlah, Noah, Hoglah, Milcah and Tirzah are named in 26:33 and 27:1. Their case is one of several in Numbers where a question put to Moses leads the LORD to give a new law (compare 9:6-14, 15:32-36 and 36:1-12).' },
          { term: 'Joshua commissioned', meaning: 'Joshua is described as “a man in whom is the Spirit” (27:18), and is to stand before Eleazar the priest, who will ask counsel by the Urim (27:21). He has been with Moses since Exodus 17:9 and was one of the two faithful spies.' }
        ],
        views: [
          { name: 'Counting again', summary: 'The second total, 601,730, is close to the first, 603,550 (1:46), after forty years of wandering and many deaths. Readers who take the numbers literally see a people kept in being by the LORD; those who read the numbers in other ways (see the first census) say the similarity points to a literary pattern. This site does not decide.' },
          { name: 'A daughter’s inheritance', summary: 'Readers praise the ruling as an early recognition of the rights of women to hold property, even if they inherit only when there is no son. Others point out that the rule is qualified in chapter 36, which requires the heiresses to marry within their tribe. Both readings are drawn from the text.' }
        ]
      },
      connect: [
        { ref: 'Numbers 36:1-12', why: 'Leaders of Manasseh raise a concern about land passing to another tribe through marriage. The LORD tells the daughters to marry within their father’s tribe, and they do.' },
        { ref: 'Joshua 17:3-6', why: 'In the land, the daughters of Zelophehad remind Eleazar and Joshua of the LORD’s command, and are given an inheritance among their father’s brothers.' },
        { ref: 'Deuteronomy 34:9', why: 'After Moses’ death Joshua is full of the spirit of wisdom because Moses had laid his hands on him, and Israel obeys him.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Numbers 27:1-8 gives a daughter’s right to inherit when there is no son. Legal tablets from Nuzi, a northern Mesopotamian town, include a few cases where a father names a daughter as his heir, studied by J. Paradise in 1980 and by Zafrira Ben-Barak in 2006, and they are the closest parallel found. Assyriologists treat the Nuzi texts as a northern peculiarity and an exception to Babylonian law, so they do not show a common rule. Nothing found outside the Bible matches the rule of Numbers 36:6-9 that heiresses marry within their father’s tribe or clan. This item rests on summaries and not on the tablets.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'eleazar', 'joshua', 'caleb', 'daughters-of-zelophehad'],
      historyIds: ['numbers-census-figures']
    },
    {
      id: 'offerings-and-vows',
      era: 'moab',
      book: 'Numbers',
      order: 91,
      title: 'Offerings and Vows',
      ref: 'Numbers 28:1-30:16',
      quote: 'he shall not break his word',
      bibleDate: 'The LORD speaks to Moses on the plains of Moab (26:3, 28:1)',
      approxDate: null,
      mood: { skyTop: '#181612', skyBottom: '#b49860', hill: '#0c0a06', stars: 0.1, sun: true },
      bridge: 'Moses has commissioned Joshua before Eleazar and the congregation (Numbers 27:22-23). The LORD now specifies which offerings Israel is to bring at set times (Numbers 28:1-2).',
      summary: 'The LORD gives Israel a schedule of offerings. Each day they are to offer a lamb in the morning and another in the evening. The Sabbath, the start of each month, the Feast of Unleavened Bread and the Feast of Weeks have additional offerings (28:1-31). So do the day of trumpets, the Day of Atonement, the seven days of the Feast of Booths and its closing assembly on the eighth day (29:1-40). Moses tells the tribal leaders that a man who makes a vow to the LORD or binds himself by an oath must keep it. A father may cancel a vow made by a daughter still living in his house. A husband may cancel his wife’s vow when he first hears it. In either case, silence on that day allows the vow to stand. A widow or divorced woman remains bound by her vow (30:1-16).',
      understand: {
        keywords: [
          { term: 'the daily offering', meaning: 'Two lambs a year old are offered every day, one in the morning and one at twilight (28:3-8). It is the base on which every other offering in the list is added.' },
          { term: 'vows', meaning: 'A vow is a promise to the LORD. An oath can also bind someone to carry out what they have pledged (30:2). The law treats them seriously, and Ecclesiastes 5:4-5 later warns that it is better not to vow than to vow and not pay.' }
        ],
        views: [
          { name: 'The law of women’s vows', summary: 'The chapter lets a father or husband cancel a daughter’s or wife’s vow on the day he hears it (30:3-15). Some readers see a protection of the household from rash promises that it would have to pay for. Others see a law that puts a woman’s promise to God under a man’s control. A widow’s or divorced woman’s vow stands in full (30:9), and no similar rule is given for a son living at home.' },
          { name: 'Christian reading on oaths', summary: 'Jesus tells his hearers not to swear at all, but to let their “yes” be yes and their “no” be no (Matthew 5:33-37). Christians have read this in different ways, some as ending oaths and some as asking for honest speech.' }
        ]
      },
      connect: [
        { ref: 'Leviticus 23:1-44', why: 'The calendar of feasts that Numbers 28-29 now sets out with the offerings for each one.' },
        { ref: 'Matthew 5:33-37', why: 'Jesus says “Don’t swear at all,” and tells his hearers to let their word be simple.' },
        { ref: 'Ecclesiastes 5:4-5', why: 'The Preacher says it is better not to vow than to vow and not pay.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: []
    },
    {
      id: 'war-on-midian',
      era: 'moab',
      book: 'Numbers',
      order: 92,
      title: 'War on Midian',
      ref: 'Numbers 31:1-54',
      quote: 'there lacks not one man of us',
      bibleDate: 'On the plains of Moab, before Moses is gathered to his people (31:2)',
      approxDate: null,
      mood: { skyTop: '#161214', skyBottom: '#7a5a50', hill: '#0a0808', stars: 0.2, sun: false },
      bridge: 'The LORD has told Moses to strike the Midianites for deceiving Israel at Peor (Numbers 25:16-18). He now commands Moses to carry this out before his death (Numbers 31:1-2).',
      summary: 'The LORD tells Moses to avenge Israel against Midian before he dies. Moses sends 12,000 men, a thousand from each tribe, along with Phinehas, the sanctuary vessels and the trumpets (31:1-6). The army kills the Midianite men, including five kings, and kills Balaam son of Beor. The soldiers burn the settlements and bring back women and children as captives, along with livestock and goods (31:7-12). Moses is angry with the officers for sparing the women. He says they led Israel into disobedience at Peor on Balaam’s advice. He orders the soldiers to kill the boys and the women who have had sex with a man, and to keep the other girls alive for themselves (31:13-18). The soldiers and captives who have killed or touched the dead must stay outside the camp for seven days and undergo purification. Eleazar tells the soldiers to purify goods with water and also with fire if the objects can withstand it (31:19-24). The plunder, including captives, is divided between the army and the people. Eleazar and the Levites receive separate shares. The officers report that none of their men are missing and bring gold to make atonement (31:25-54).',
      understand: {
        keywords: [
          { term: 'vengeance', meaning: '“Yahweh’s vengeance on Midian” (31:3) is a war of punishment for the matter of Peor. The text names Midian as the enemy in 25:17-18 and 31:16, though chapter 22 had spoken of the elders of Midian with the elders of Moab.' },
          { term: 'the holy vessels and the trumpets', meaning: 'Phinehas goes with the army carrying the holy vessels and the trumpets for the alarm (31:6), which marks the war as a sacred one.' },
          { term: 'purification after war', meaning: 'Everyone who has killed or touched the dead is to stay outside the camp seven days and be purified on the third and seventh days (31:19-20). This follows the cleansing schedule for contact with the dead in Numbers 19:11-19.' }
        ],
        views: [
          { name: 'How the war is read', summary: 'Some readers take chapter 31 as a record of what happened, and as a judgment on Midian for Peor. Others note that Midianites appear again as a strong people in Judges 6-8, and that ancient war reports often use “every” and “all” for effect, so that the chapter’s numbers and totals may be idealised. Scholars differ on how much of it records an event.' },
          { name: 'The captives', summary: 'Moses orders the death of the boys and of the women who had had sex with a man. He orders that the other girls be kept alive (31:17–18). The captives are counted and divided between the fighters and the congregation, with portions assigned to Eleazar and the Levites (31:25–47). The account gives no further details about their lives.' },
          { name: 'The holy war reading', summary: 'Some see in the chapter an example of the ban in war, in which the LORD himself is said to take vengeance on those who led Israel into idolatry, and others see in it an account that Israel told about itself. The History item on holy war sets out how these chapters have been read.' }
        ]
      },
      connect: [
        { ref: 'Deuteronomy 21:10-14', why: 'Deuteronomy gives rules for a man who wants to marry a woman captured in war, which readers connect with the girls kept alive in Numbers 31:18.' },
        { ref: 'Judges 6:1-6', why: 'Midian is a strong people who oppress Israel for seven years, so Midian appears again in a later biblical account.' },
        { ref: 'Numbers 25:16-18', why: 'The LORD’s command to treat the Midianites as enemies, because of Peor and Cozbi, is the starting point for this war.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Numbers 31:1-3 names Midian as the enemy. Painted pottery made at Qurayyah in the Hejaz, in north-west Arabia, was long called Midianite pottery. Excavators at Qurayyah date the earliest style to the seventeenth to fifteenth centuries BC, and its later style appears at Timna from the late fourteenth to the twelfth century BC, at the earliest settlement of Kadesh-barnea, and as far north as Gezer and Amman. The label Midianite is a modern link between this ware and the people the Bible calls Midian. Excavators found a kiln that shows this painted pottery was made at Qurayyah. The ware alone cannot identify its makers or users as the Midianites of Numbers, or establish a connection with a war. This item rests on summaries.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'eleazar', 'phinehas', 'balaam'],
      historyIds: ['holy-war-in-numbers']
    },
    {
      id: 'east-of-the-jordan',
      era: 'moab',
      book: 'Numbers',
      order: 93,
      title: 'The Tribes East of the Jordan',
      ref: 'Numbers 32:1-42',
      quote: 'be sure your sin will find you out',
      bibleDate: 'On the plains of Moab, with Israel’s herds in view of Jazer and Gilead (32:1)',
      approxDate: null,
      mood: { skyTop: '#16181a', skyBottom: '#98a878', hill: '#0a0c08', stars: 0.1, sun: true },
      bridge: 'Israel now holds the land it took from Sihon and Og. Reuben and Gad see that part of it is suitable for their livestock and ask to settle there (Numbers 21:21-35, 32:1-5).',
      summary: 'Reuben and Gad have many animals and see that Jazer and Gilead are good for grazing. They ask Moses, Eleazar and Israel’s leaders for land east of the Jordan (32:1-5). Moses asks whether they intend to stay there while the other tribes go to battle. He recalls how the scouts discouraged Israel from entering Canaan and how the LORD made that generation wander forty years (32:6-15). Reuben and Gad offer to build towns for their families and pens for their livestock, then go across the Jordan to fight with the rest of Israel. They promise to return home only after all Israel has received its land. Moses agrees and tells Eleazar, Joshua and the tribal leaders to give Reuben and Gad Gilead if their fighting men cross the river with the other tribes (32:16-32). Moses assigns the former kingdoms of Sihon and Og to Reuben, Gad and half of Manasseh. Reuben and Gad build and name towns. The family of Machir takes Gilead, Jair takes villages, and Nobah takes Kenath and its villages (32:33-42).',
      understand: {
        keywords: [
          { term: 'Jazer and Gilead', meaning: 'These are lands east of the Jordan that Israel has taken from the Amorites (21:24-32). The request identifies their land as suitable for livestock (32:1-4).' },
          { term: 'your sin will find you out', meaning: 'Moses’ warning (32:23) is attached to the promise the tribes have made. If they do not keep it, the failure will be known to the LORD and will come back on them.' }
        ],
        views: [
          { name: 'A fair bargain or a lack of faith?', summary: 'Moses first hears the request as the spies’ fault again, that the tribes want to stay behind (32:6-15). Their answer settles the question by promising to fight in the front. Some readers note that the LORD does not rebuke them, and the arrangement stands in Joshua 22:1-6, and others see in the request a sign that the tribes put their herds ahead of the whole land.' },
          { name: 'The edge of the land', summary: 'The borders the LORD sets out in Numbers 34:1-12 lie west of the Jordan, so the eastern tribes settle outside the land as those borders describe it. Joshua 22 later shows the unity of the tribes being tested at the river’s edge. The text does not comment on the difference.' }
        ]
      },
      connect: [
        { ref: 'Joshua 22:1-6', why: 'After the conquest, Joshua praises the eastern tribes for keeping their promise and sends them home with a blessing.' },
        { ref: 'Deuteronomy 3:12-20', why: 'Moses tells again how he gave the land of Gilead to Reuben, Gad and half of Manasseh, on the condition that they cross armed before their brothers.' },
        { ref: 'Numbers 14:1-4', why: 'The Israelites weep and want to go back to Egypt. Moses fears that Reuben and Gad’s request will discourage the people from entering Canaan again.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Numbers 32:3 and 32:34 name Ataroth among the towns the tribe of Gad asked for and built. The Mesha Stele, a Moabite inscription now in the Louvre and dated by scholars to about 840 BC, says that the men of Gad had lived in Ataroth, and that King Mesha took the town and killed its people as an offering to Chemosh and Moab. Mesha’s ninth-century inscription associates Gad with Ataroth and says the people of Gad had lived there for a long time. This gives a point of comparison for Numbers 32, but it does not date the events in that chapter. This item rests on reference summaries, and translators differ on some lines of the stele.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'eleazar', 'joshua'],
      historyIds: []
    },
    {
      id: 'stages-borders-refuge',
      era: 'moab',
      book: 'Numbers',
      order: 94,
      title: 'The Stages, the Borders and the Cities of Refuge',
      ref: 'Numbers 33:1-36:13',
      quote: 'six cities of refuge',
      bibleDate: 'In the plains of Moab by the Jordan at Jericho (33:50)',
      approxDate: null,
      mood: { skyTop: '#101a1c', skyBottom: '#b8b080', hill: '#080e0c', stars: 0.15, sun: true },
      bridge: 'Moses has assigned land east of the Jordan to Reuben, Gad and half of Manasseh (Numbers 32:33). Numbers looks back over Israel’s journey from Egypt to Moab before giving further instructions for the land across the river (Numbers 33:1-2, 33:48-56).',
      summary: 'At the LORD’s command Moses records Israel’s camps from Rameses in Egypt to the plains of Moab (33:1-49). The LORD tells Israel to drive out the inhabitants of Canaan, destroy their images and places of worship, and settle the land. If the Israelites let the inhabitants stay, those people will harass them and the LORD will do to Israel what he intended to do to them (33:50-56). The LORD sets the borders of Canaan and appoints Eleazar, Joshua and tribal leaders to divide the land (chapter 34). The tribes must give the Levites forty-eight towns with pasture. Six are cities of refuge, three on each side of the Jordan. A person who kills someone unintentionally may flee there from the avenger of blood. The congregation judges the case. If the killing was unintentional, the person must stay in the city until the high priest dies. A murderer must be put to death on the testimony of more than one witness, and no ransom may take the place of the sentence (chapter 35). Leaders of Gilead object that the land of Zelophehad’s daughters could pass to another tribe through marriage. The LORD lets the daughters choose whom to marry within their father’s tribe, so they marry within Manasseh and their land stays in the tribe. The book closes in the plains of Moab (chapter 36).',
      understand: {
        keywords: [
          { term: 'the stages of the journey', meaning: 'Chapter 33 lists the camps from Rameses to the plains of Moab (33:3-49). Many of the names are not known elsewhere, and scholars differ on how to match them with places on the ground. The route is therefore not settled.' },
          { term: 'avenger of blood', meaning: 'The avenger of blood (35:12, 35:19) is a close relative of the dead person who is responsible for putting a murderer to death. A person who killed unintentionally can take shelter until trial and remain under protection in the city after the ruling (35:12, 35:19-28).' },
          { term: 'the death of the high priest', meaning: 'The person who killed unintentionally stays in the city of refuge until the death of the high priest, and then may go home (35:25-28).' }
        ],
        views: [
          { name: 'Drive out the inhabitants', summary: 'The command to drive out “all the inhabitants of the land” (33:52) is part of the book’s account of the land. Readers differ on how to take it: as a literal instruction, as language that Israel used about the conquest and which Joshua and Judges show was not carried out in full, or as a call to avoid the idols of the land. Many Jewish and Christian readers read it with the passages on holy war, and find it among the hardest in the Bible.' },
          { name: 'Cities of refuge', summary: 'The law tries to separate killing without intent from murder, gives the congregation authority to judge the case, and protects an unintentional killer inside the city of refuge until the high priest dies. Some scholars see here an early step toward courts that replaced family revenge. The same law bars a ransom for a murderer (35:31).' },
          { name: 'The heiresses and the tribe', summary: 'Chapter 36 answers a problem raised by chapter 27: land that passes to daughters could pass to another tribe if they married out. The solution is that they marry within their own tribe (36:6-9). Some readers see a limit on the daughters’ choice, and others see a law that protects the tribe’s land and still lets them choose their husbands within it.' }
        ]
      },
      connect: [
        { ref: 'Joshua 20:1-9', why: 'Israel designates six cities of refuge, three on each side of the Jordan, following the LORD’s instructions to Moses.' },
        { ref: 'Deuteronomy 7:1-6', why: 'Moses tells Israel again to destroy the nations of the land and make no covenant with them, and gives the reason that they are a holy people.' },
        { ref: 'Numbers 27:1-11', why: 'The daughters of Zelophehad first ask for an inheritance in chapter 27; chapter 36 finishes the case.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Numbers 33:1-49 lists the places where Israel camped from Rameses to the plains of Moab, and says that Moses wrote down their stages at the LORD’s command (33:2). Some scholars, such as G. I. Davies in a 1973 lecture, set the list beside other ancient itineraries and argue that it was a separate document before it was placed here. Some commentators count about forty camping places between the start and the end and think the number may be a pattern and not a tally. The list names many places that the stories of the journey do not mention, and it does not say where its stations were, so the route is debated. Davies compares the itinerary with other lists of travel stages and argues that the list in Numbers 33:1-49 once circulated separately.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'eleazar', 'joshua', 'daughters-of-zelophehad'],
      historyIds: ['cities-of-refuge']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
