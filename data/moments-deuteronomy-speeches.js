(function () {
  // Moments of Deuteronomy 1-10 (eras: moses-first-speech, Part 10, and the first half of law-at-moab, Part 11): Moses looks back, the ten words again,
  // the Shema, the nations of the land, the wilderness remembered and the calf recalled. Loaded after data/moments-numbers-moab.js; see index.html.
  // Same rules as data/moments-numbers-moab.js: every cited verse was read against its sentence; disputed points are shown as disputed; Christian and
  // Jewish readings are labelled as such; the hard chapter (7) says what the text says and shows how it is read. Dates are the text’s own words.
  const moments = [
    {
      id: 'moses-looks-back',
      era: 'moses-first-speech',
      book: 'Deuteronomy',
      order: 95,
      title: 'Moses Looks Back',
      ref: 'Deuteronomy 1:1-3:29',
      quote: 'These are the words which Moses spoke',
      bibleDate: 'In the fortieth year, in the eleventh month, on the first day of the month (1:3)',
      approxDate: null,
      mood: { skyTop: '#1a1f2e', skyBottom: '#b98a5a', hill: '#0b0c12', stars: 0.3, sun: true },
      bridge: 'Numbers closes on the plains of Moab beside the Jordan, opposite Jericho (Numbers 36:13). There Moses addresses all Israel and recalls how they came from Horeb to Moab (Deuteronomy 1:1-5).',
      summary: 'Moses addresses Israel east of the Jordan in Moab, in the fortieth year, after Israel defeats King Sihon and King Og (1:1-5). He recalls how the LORD told Israel at Horeb to leave the mountain and take possession of the promised land. Moses appointed tribal leaders to share his burden and told the judges to hear cases fairly, bringing him the hardest cases (1:6-18). At Kadesh Barnea the people asked to send scouts. The scouts brought back fruit and said the land was good, but the people feared its inhabitants and refused to go in (1:19-33). The LORD barred the rebellious generation from the land, singled out Caleb for his faithfulness, and named Joshua as the one who would lead Israel in. Moses says the LORD was angry with him too and barred him from entering. The children the people feared would be taken would inherit the land (1:34-40). Israel attacked anyway, against the LORD’s warning, and the Amorites drove them back (1:41-46). Moses recalls that the LORD told Israel to leave the lands of Esau’s descendants, Moab and Ammon alone. Thirty-eight years passed between leaving Kadesh Barnea and crossing the Zered brook, by which time that generation of fighting men had died (2:1-23). Sihon refused Moses’ request for passage and came out to fight. Israel defeated him and then Og, and Moses allotted their land to Reuben, Gad and half of Manasseh. Their fighting men were to cross the Jordan and help the other tribes secure their land before returning home (2:24-3:22). The LORD refused Moses’ request to cross the Jordan. He told him to look at the land from Pisgah and to commission and encourage Joshua, who would lead the people across (3:23-29).',
      understand: {
        keywords: [
          { term: 'Deuteronomy', meaning: 'The English name comes from the Greek for “second law,” from the phrase in 17:18 about writing out “a copy of this law.” In Hebrew the book is called Devarim, “words,” from its first line. Most of the book consists of Moses’ speeches to Israel.' },
          { term: 'Horeb', meaning: 'Deuteronomy usually calls the covenant mountain Horeb (5:2). Exodus uses both Horeb and Sinai (Exodus 3:1, 19:11), and Moses’ blessing also names Sinai (33:2). Many readers take the names to refer to the same mountain.' },
          { term: 'beyond the Jordan', meaning: 'In 1:1 the phrase means the east side, where Moses stands. In the same book it can also be used from the other point of view, so the words do not settle by themselves where the writer was standing.' }
        ],
        views: [
          { name: 'One event, told twice', summary: 'Moses’ retelling differs from the earlier books in places. The people ask for spies (1:22), while Numbers 13:1-2 has the LORD tell Moses to send them. Moses says the LORD was angry with him “for your sakes” (1:37), while Numbers 20:12 says he and Aaron did not trust the LORD at Meribah. Many readers combine the accounts: the people asked, the LORD agreed, and Moses is looking at the event from the people’s side. Other scholars take the differences to show that Deuteronomy draws on its own traditions and shapes the story for its listeners. The text itself does not comment.' },
          { name: 'Who is speaking, and when?', summary: 'The book introduces its main speeches as Moses’ words to Israel in Moab (1:1-5). Jewish and Christian tradition commonly attributes the book to Moses, with the ending added after his death. Many scholars propose that later writers shaped older material into the book’s present form. The History item on Josiah explains why some connect the book with his reform.' }
        ]
      },
      connect: [
        { ref: 'Numbers 13:1-3', why: 'The sending of the spies as Numbers tells it: the LORD tells Moses to send men, and Moses sends them from the wilderness of Paran.' },
        { ref: 'Numbers 21:21-35', why: 'The defeat of Sihon and Og, which Moses retells here in 2:24-3:11.' },
        { ref: 'Joshua 1:1-2', why: 'After Moses’ death the LORD tells Joshua to arise and cross the Jordan, which is the commission Moses is told to give in 3:28.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 3:11 says that Og, the last of the Rephaim, had a “bedstead of iron”, nine cubits long and four wide, and asks whether it is not in Rabbah of the Ammonites. The Hebrew word for “bed” is rare, and some study Bibles think it may mean a sarcophagus; “iron” may mean iron-coloured stone, that is, black basalt. By a man’s cubit the object would be about 4.1 by 1.8 metres. Rabbah was the capital of Ammon, where the modern city of Amman stands. A. R. Millard discussed the verse in a 1990 article, “King Og’s Iron Bed: Fact or Fancy?” Some popular pages say that a basalt sarcophagus or bed found in Amman matches the description, but those claims were not checked against excavation reports. No surviving object has been shown to be Og’s, and the verse does not say what the object was used for.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god', 'caleb', 'sihon', 'og'],
      historyIds: ['plains-of-moab-and-nebo', 'kadesh-edom-moab-and-the-kings-highway']
    },
    {
      id: 'keep-the-law',
      era: 'moses-first-speech',
      book: 'Deuteronomy',
      order: 96,
      title: 'Keep the Law, Remember Horeb',
      ref: 'Deuteronomy 4:1-49',
      quote: 'You shall not add to the word which I command you',
      bibleDate: 'Still in the speech on the plains of Moab (4:1)',
      approxDate: null,
      mood: { skyTop: '#1b2230', skyBottom: '#9a7a58', hill: '#0a0b11', stars: 0.35, sun: false },
      bridge: 'Moses has finished the story of the road from Horeb to the Jordan (Deuteronomy 3:29). He now turns to the people and tells them to listen to the statutes he is teaching (Deuteronomy 4:1).',
      summary: 'Moses tells Israel to keep the laws he is teaching so they can live and enter the land. They must neither add to his commands nor take anything away (4:1-2). Moses points to Baal Peor. The LORD destroyed those who followed Baal, while those who stayed faithful to the LORD are still alive (4:3-4). If Israel keeps these laws, the surrounding nations will recognise their wisdom. Moses asks what other nation has such just laws or a god so near when they call (4:5-8). He tells them to teach their children and grandchildren what they witnessed at Horeb. The LORD spoke from the fire, but Israel saw no form. For that reason they must make no image to worship. They must also guard against worshipping the sun, moon or stars. Moses reminds them that the LORD brought them out of Egypt to be his people (4:9-24). If they turn to idols, the LORD will scatter them among the nations. If they seek him there with all their heart and soul, they will find him, because he is merciful and remembers his covenant (4:25-31). Moses recalls the voice from the fire and the signs in Egypt. The LORD showed Israel these things so they would know that he alone is God (4:32-40). Moses sets aside Bezer, Ramoth and Golan, east of the Jordan, as places of refuge for someone who kills a neighbour unintentionally and without prior hatred (4:41-43). The chapter places Moses’ teaching in the valley across from Beth Peor, in the territory Israel took from Sihon and Og (4:44-49).',
      understand: {
        keywords: [
          { term: 'statutes and ordinances', meaning: 'The two words Moses uses for the laws he is about to teach (4:1, 4:5). Chapters 5 to 26 are that teaching, so this is the opening of the whole body of law in the book.' },
          { term: 'no form', meaning: 'At Horeb Israel heard the LORD speak from the fire and saw no visible form (4:12). Moses gives that as the reason Israel must make no image to worship (4:15-18).' },
          { term: 'jealous God', meaning: 'The Hebrew word means a zeal that will not share what is owed to it. It is the language of a covenant or marriage, and 4:24 pairs it with “a devouring fire.”' }
        ],
        views: [
          { name: 'One God, or one God for Israel?', summary: 'Moses says that the LORD is God and there is no other (4:35, 39). Earlier he says the LORD allotted the sun, moon and stars to all peoples (4:19). Some scholars connect that line with the allotment of the nations in Deuteronomy 32:8–9 and hear an echo of an older understanding. Other readers take the heavenly bodies to be things the LORD gives all peoples for their use. The debate concerns what the allotment means in 4:19.' },
          { name: 'The warning of exile (4:25-31)', summary: 'Moses speaks of being scattered among the nations and of seeking the LORD from there. Jewish and Christian tradition have read this as a warning given before the event, which was later fulfilled in the exile. Many modern scholars think the passage was shaped or added in the time of the exile, speaking to people already scattered. Both readers agree on what the passage says, and differ on when it was written. This site does not choose.' }
        ]
      },
      connect: [
        { ref: 'Exodus 20:4-6', why: 'The prohibition of carved images, which Moses explains here by recalling that Israel heard the LORD at Horeb but saw no form.' },
        { ref: 'Numbers 25:1-9', why: 'The Baal Peor story that Moses recalls in 4:3-4.' },
        { ref: 'Deuteronomy 19:1-13', why: 'The law of the cities of refuge, which Moses gives in full later; the three cities named in 4:41-43 are the east-bank ones.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 4:41-43 sets apart three cities east of the Jordan for a person who kills without intending to, and the first is Bezer in the wilderness, for the Reubenites. A Moabite inscription of the ninth century BC, the Mesha Stele, found at Dibon, says in line 27 that Mesha rebuilt Beth-bamoth and Bezer because they were in ruins. The two texts are linked only by the name. Older commentaries cross-refer the stele to Deuteronomy 4:43, but the sources found do not argue that Mesha’s Bezer is the Bezer of Deuteronomy, or that it served as a city of refuge. This item rests on a translation of the stele and on reference pages.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['centralised-worship-and-josiah']
    },
    {
      id: 'ten-words-again',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 97,
      title: 'The Ten Words Again',
      ref: 'Deuteronomy 5:1-33',
      quote: 'made a covenant with us in Horeb',
      bibleDate: 'Moses called all Israel and said to them (5:1)',
      approxDate: null,
      mood: { skyTop: '#16141f', skyBottom: '#7c5a48', hill: '#08070c', stars: 0.4, sun: false },
      bridge: 'After introducing the law in the valley opposite Beth Peor, Moses calls the people together and reminds them of the covenant the LORD made at Horeb (Deuteronomy 4:44-46, 5:1-5).',
      summary: 'Moses gathers Israel to hear the laws and tells them that the LORD made the covenant at Horeb with the people standing before him that day (5:1-5). He repeats the Ten Commandments, beginning with the LORD’s declaration that he brought Israel out of slavery in Egypt. The LORD commands Israel to serve him alone, make no idols and never misuse his name. Everyone in the household is to rest on the seventh day, including servants, resident foreigners and animals. Moses tells Israel to remember their own servitude in Egypt and how the LORD brought them out (5:6-15). The commandments also call Israel to honour their parents and forbid murder, adultery, theft, false testimony and coveting what belongs to a neighbour (5:16-21). Moses recalls that the LORD spoke these words to the whole assembly from the fire and gave him two stone tablets with the words on them (5:22). The tribal leaders and elders feared that hearing more would kill them. They asked Moses to listen on their behalf and promised to do what he reported (5:23-27). The LORD approved their request and sent them back to their tents. He told Moses to stay and receive the laws he was to teach them for life in the land (5:28-33).',
      understand: {
        keywords: [
          { term: 'the ten words', meaning: 'The Hebrew phrase behind “Ten Commandments” is literally “the ten words” (4:13, 10:4). Moses calls them “these words” in 5:22.' },
          { term: 'with us, who are all of us here alive today', meaning: 'The covenant is not left in the past. Moses speaks as though each hearer stood at Horeb, which shapes how every later generation is meant to hear the law.' },
          { term: 'Sabbath: keep, and why', meaning: 'Exodus 20:8 says “Remember the Sabbath day” and grounds it in creation (Exodus 20:11). Deuteronomy 5:12 says “Observe the Sabbath day” and connects that rest to Israel’s release from servitude in Egypt (5:12-15). Both passages extend the rest to servants and livestock.' }
        ],
        views: [
          { name: 'Why the two versions differ', summary: 'Some Jewish teachers have held that “remember” and “keep” were spoken together in one utterance, and the Friday evening hymn Lekha Dodi has the line. Many modern scholars take the differences to show that Deuteronomy is Moses preaching on the words, adapting them to his listeners. Others hold that both are the words of one speaker for two occasions. The text does not explain the changes.' },
          { name: 'Numbering the words', summary: 'Jewish, Catholic and Lutheran, and other Protestant traditions count the ten words differently, as on the moment about the ten words at Sinai. The count does not change what is said.' }
        ]
      },
      connect: [
        { ref: 'Exodus 20:1-17', why: 'The ten words as first given at Sinai, to compare with Moses’ retelling.' },
        { ref: 'Exodus 20:18-21', why: 'The same scene of the people’s fear and Moses going near, as Exodus tells it.' },
        { ref: 'Hebrews 12:18-21', why: 'The writer to the Hebrews recalls the fire, darkness and trumpet blast and the people begging that no further word be spoken to them.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Deuteronomy 5:15 gives the reason for the Sabbath as the LORD bringing Israel out of slavery in Egypt, while Exodus 20:11 gives it as the LORD resting after creation. A scroll from Qumran, 4QDeut-n (4Q41), gives both reasons in its text of Deuteronomy, adding the creation reason from Exodus. The addition is reported as unique to this manuscript, and the scroll is not a full copy of Deuteronomy, so it shows one scribe’s way of joining the two forms and not a settled text. This item rests on reference pages and article summaries, not on the scroll edition.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['treaty-forms-and-sinai', 'treaty-forms-and-deuteronomy']
    },
    {
      id: 'shema',
      landmark: true,
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 98,
      title: 'Hear, Israel',
      ref: 'Deuteronomy 6:1-25',
      quote: 'Hear, Israel: Yahweh is our God. Yahweh is one.',
      bibleDate: 'Moses speaks of the commandments for the land they are crossing to possess (6:1)',
      approxDate: null,
      mood: { skyTop: '#17202c', skyBottom: '#c89a5a', hill: '#0a0b10', stars: 0.25, sun: true },
      bridge: 'At Horeb the people asked Moses to hear the LORD on their behalf (Deuteronomy 5:27-31). Moses now teaches Israel to love the LORD and to pass his words on to their children (Deuteronomy 6:1-9).',
      summary: 'Moses says the LORD gave him commands to teach Israel so that they and their children may obey him and flourish in the land (6:1-3). “Hear, Israel: Yahweh is our God. Yahweh is one. You shall love Yahweh your God with all your heart, with all your soul, and with all your might” (6:4-5). Moses tells them to take these words to heart and teach them to their children throughout the day, at home and on the road. They are to tie them on their hands, wear them between their eyes and write them on their doorposts and gates (6:6-9). When Israel lives in cities they did not build and enjoys cisterns they did not dig and vineyards they did not plant, they must remember that the LORD brought them out of slavery. They are to worship him alone, avoid the gods of their neighbours and refrain from testing him as they did at Massah (6:10-19). When their children ask why the LORD gave these laws, parents are to tell them how the LORD freed them from Pharaoh to give them the promised land and commanded them to obey for their own good (6:20-25).',
      understand: {
        keywords: [
          { term: 'Shema', meaning: 'The Hebrew word for “Hear,” the first word of 6:4. The name Shema is given to the whole passage, which in Jewish practice is said morning and evening. The Shema in the daily prayers also includes 11:13-21 and Numbers 15:37-41.' },
          { term: 'frontlets, and the doorposts', meaning: 'The Hebrew words behind “sign” and “frontlets” are ot and totafot. The word for “doorposts” gives the name mezuzah. Whether the text intends the words to be worn and posted literally or as a figure of speech is a question readers have answered differently.' },
          { term: 'with all your heart, soul and might', meaning: 'The words name the whole person: the inner life and the will, the life itself, and strength or resources. The Gospel accounts that quote this command also include “mind” (Matthew 22:37, Mark 12:30, Luke 10:27).' }
        ],
        views: [
          { name: 'How to translate 6:4', summary: 'The four Hebrew words following “Hear, Israel” have no explicit verb. Translators supply verbs and punctuation in different ways. The WEB reads “Yahweh is our God. Yahweh is one.” Another rendering is “Yahweh our God, Yahweh alone.” The difference is between saying that the LORD is a single God, and saying that the LORD alone is Israel’s God. The Hebrew allows each.' },
          { name: 'Jewish and Christian readings of the oneness', summary: 'Jewish tradition holds God’s oneness to be absolute, and the Shema has been spoken as the statement of faith in the morning and evening and at death. Christian readers hold that Jesus called this the first commandment (Mark 12:29-30), and many hold that one God in three persons is consistent with “one.” Jewish readers do not accept that, and the two traditions differ here. This site shows both and does not decide.' },
          { name: 'Literal or figurative signs', summary: 'In Jewish practice the words of the Shema are written on parchment and put in the leather boxes called tefillin worn on the arm and forehead, and in the mezuzah on the doorpost; this is how 6:8-9 has been understood for many centuries. Some readers, ancient and modern, take the verses as figurative: keep the words close, in everything one does. The text does not say which was meant.' }
        ]
      },
      connect: [
        { ref: 'Mark 12:28-34', why: 'Asked which commandment comes first, Jesus quotes Deuteronomy 6:4-5 and then names love for one’s neighbour. The scribe says loving God and one’s neighbour matters more than burnt offerings and sacrifices.' },
        { ref: 'Deuteronomy 11:13-21', why: 'The second paragraph of the Shema as used in Jewish prayer, which repeats the signs on the hand and the doorposts.' },
        { ref: 'Matthew 4:7', why: 'Jesus answers the tempter with Deuteronomy 6:16, “You shall not test the Lord your God.”' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['shema-mezuzah-tefillin']
    },
    {
      id: 'nations-and-idols',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 99,
      title: 'The Nations of the Land',
      ref: 'Deuteronomy 7:1-26',
      quote: 'a people for his own possession',
      bibleDate: 'Moses speaks of the day the LORD brings them into the land (7:1)',
      approxDate: null,
      mood: { skyTop: '#161219', skyBottom: '#7a4a3c', hill: '#08060a', stars: 0.3, sun: false },
      bridge: 'Moses has told Israel to love the LORD and not follow the gods of the peoples around them (Deuteronomy 6:14). He now says what Israel is to do about the nations who live in the land (Deuteronomy 7:1).',
      summary: 'Moses names seven nations in the land: the Hittites, Girgashites, Amorites, Canaanites, Perizzites, Hivites and Jebusites. When the LORD hands these nations over to Israel, Moses commands Israel to “utterly destroy them,” make no treaties and show no mercy. He forbids marriage with them, saying they would lead Israel’s children to serve other gods. Israel is to demolish their altars, pillars and Asherah poles and burn their carved images (7:1-5). Moses says the LORD chose Israel as his own people out of love and to keep the oath he swore to their ancestors. They were the fewest of all peoples when he freed them from Pharaoh (7:6-8). The LORD keeps his covenant with those who love and obey him, and repays those who hate him (7:9-11). If Israel obeys, the LORD will bless their children, crops and livestock and keep them from sickness (7:12-16). If Israel is afraid of the nations, Moses tells them to remember what the LORD did to Pharaoh. The LORD will drive those nations out “little by little” so the wild animals do not multiply too quickly (7:17-24). Israel must burn the images and leave the silver and gold on them, so the idols do not become a trap (7:25-26).',
      understand: {
        keywords: [
          { term: 'utterly destroy', meaning: 'The Hebrew verb is related to ḥerem, a ban that puts a person or thing beyond ordinary use. In this command it requires destruction. The word is used in 7:2 and 20:17, and in the Hebrew Bible of cities and nations under this command, and of idols.' },
          { term: 'seven nations', meaning: 'A list of peoples who lived in the land before Israel. The lists in the Hebrew Bible vary in how many and which they name, and the number seven may be a way of saying “all of them.”' },
          { term: 'treasured people', meaning: 'The phrase “a people for his own possession” (7:6) reappears in 14:2 and 26:18. Exodus 19:5 has the same idea.' }
        ],
        views: [
          { name: 'A command taken as written', summary: 'Many readers, past and present, take this as a command given once to Israel for the conquest, at the LORD’s own order, and not as a model for any later time. Deuteronomy gives the reason as the danger of idolatry (7:4, 20:18) and as the nations’ wickedness (9:4-5). Some of them hold that the command belongs only to that moment, and that nobody can lawfully claim it now.' },
          { name: 'Conquest language, not a plan', summary: 'Other scholars point out that “utterly destroy” was the way ancient kings described their victories, in inscriptions that claim everyone was killed, though other evidence shows the people were still there. They note that the Hebrew Bible itself says the peoples remained (Judges 1:27-36, Joshua 13:1-6), that Deuteronomy 7:2-3 forbids intermarriage with them as if they would still be alive, and that 7:22 says they will be driven out “little by little.” Readers who take this view hold that the command is exaggerated rhetoric aimed at keeping Israel faithful. Others reply that the book clearly means a real command.' },
          { name: 'Later Jewish and Christian use', summary: 'Maimonides says the seven nations had disappeared as distinct peoples. He still counts the command among those that apply across generations, explaining that it could only be carried out if those peoples could be identified (Sefer HaMitzvot, positive commandment 187). Some Christians read this command as limited to the conquest and understand later Christian language about battle in spiritual terms.' }
        ]
      },
      connect: [
        { ref: 'Deuteronomy 20:10-18', why: 'The law of war, where the same “utterly destroy” is said of the cities of the nations, and a different rule is given for cities far away.' },
        { ref: 'Joshua 11:15-23', why: 'The conquest as Joshua tells it, where Joshua “left nothing undone of all that Yahweh commanded Moses.”' },
        { ref: 'Judges 1:27-36', why: 'The list of towns the tribes did not drive out, so that the peoples remained.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['holy-war-in-numbers']
    },
    {
      id: 'remember-the-wilderness',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 100,
      title: 'Remember the Wilderness',
      ref: 'Deuteronomy 8:1-9:6',
      quote: 'Man does not live by bread only',
      bibleDate: 'Moses speaks of the forty years in the wilderness (8:2)',
      approxDate: null,
      mood: { skyTop: '#1a2028', skyBottom: '#a8805a', hill: '#0b0b10', stars: 0.25, sun: true },
      bridge: 'Moses has told Israel that the LORD will drive the nations out little by little (Deuteronomy 7:22). He now asks them to remember the whole road, forty years long, that has brought them to this place (Deuteronomy 8:2).',
      summary: 'Moses tells Israel to remember how the LORD led them through forty years in the wilderness to humble them and test whether they would keep his commands. He let them go hungry and then fed them manna so they would learn that “man does not live by bread only, but man lives by every word that proceeds out of Yahweh’s mouth” (8:1-3). Their clothes did not wear out and their feet did not swell. Moses compares the LORD’s discipline to that of a father teaching his child (8:4-6). Israel is about to enter a land with streams and springs, grain and fruit, olive trees and honey, iron and copper (8:7-9). When their food, homes, herds and wealth increase, they are to thank the LORD and remember that he brought them out of Egypt, provided for them in the wilderness and gives them the ability to become prosperous (8:10-18). Moses warns that if Israel turns to other gods, they will perish like the nations the LORD is driving out (8:19-20). The LORD will cross the Jordan ahead of them and bring down nations stronger than they are. Moses says the LORD is removing those nations because of their wickedness and giving Israel the land to keep his oath to Abraham, Isaac and Jacob. He calls Israel “a stiff-necked people” (9:1-6).',
      understand: {
        keywords: [
          { term: 'humble and test', meaning: 'The two verbs of 8:2 and 8:16: the wilderness is described as a school, to show what Israel would do when hungry and with no one to depend on but God.' },
          { term: 'manna', meaning: 'The food the LORD gave Israel in the wilderness. Moses says it was unknown to them and their ancestors (8:3). Exodus 16 and Numbers 11 describe what it was like.' },
          { term: 'stiff-necked', meaning: 'A figure from an ox that will not take the yoke. It is used of Israel in Exodus 32:9 and 33:3 and again in 9:13 and 10:16 of this book.' }
        ],
        views: [
          { name: 'Not because of Israel’s merit', summary: 'Moses says the nations lose the land because of their wickedness and Israel receives it because of the LORD’s oath to their ancestors (9:4-6). Jewish and Christian readers alike have taken this as a warning against pride. How the other nations are to be judged is the question raised again on the moment about the nations of the land.' },
          { name: 'Bread and the word in the Gospels', summary: 'Christian readers know 8:3 from the Gospels, where Jesus answers the tempter with “It is written, ‘Man shall not live by bread alone, but by every word that proceeds out of the mouth of God’” (Matthew 4:4). In that reading, Jesus stands in the place Israel stood in the wilderness and does not fail. Jewish readers read the same verse as a teaching that Israel’s life depends on God’s word, and do not take it as pointing to Jesus.' }
        ]
      },
      connect: [
        { ref: 'Exodus 16:1-21', why: 'The giving of the manna, which Moses recalls in 8:3 and 8:16.' },
        { ref: 'Matthew 4:1-4', why: 'Jesus, tempted in the wilderness for forty days, answers with Deuteronomy 8:3.' },
        { ref: 'Hosea 13:4-6', why: 'A later prophet tells the same story of being fed in the wilderness and then forgetting the LORD when satisfied.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Moses describes the land as “a land whose stones are iron, and out of whose hills you may dig copper” (Deuteronomy 8:9). Copper is well attested in the region south and east of the land: archaeologists have found shallow mining pits across Feinan and Timna where copper was dug over at least two thousand years, and Khirbat en-Nahas in Feinan has huge heaps of slag from smelting. The verse describes the land Israel will enter, not those mining districts, and the sources found do not say that Israel’s own hills held ore. The word “iron” is usually read as iron ore, but no source found confirms iron ore in the hills of this region. This item rests on reference pages and a Biblical Archaeology Society report. The copper evidence for Edom is on the Evidence tab of the moment at Meribah and the death of Aaron.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: []
    },
    {
      id: 'calf-recalled',
      era: 'law-at-moab',
      book: 'Deuteronomy',
      order: 101,
      title: 'The Golden Calf Recalled',
      ref: 'Deuteronomy 9:7-10:22',
      quote: 'Therefore love the foreigner',
      bibleDate: 'Moses recalls the forty days and forty nights on the mountain (9:9)',
      approxDate: null,
      mood: { skyTop: '#1a1418', skyBottom: '#8a5a44', hill: '#09070a', stars: 0.35, sun: false },
      bridge: 'Moses has called Israel stubborn (Deuteronomy 9:6). He now recalls their rebellions, beginning with the calf they made at Horeb (Deuteronomy 9:7-16).',
      summary: 'Moses recalls how Israel provoked the LORD in the wilderness. At Horeb he went up the mountain and fasted forty days and nights to receive the stone tablets of the covenant. The LORD told him to go down because the people had made a cast-metal image, and threatened to destroy them (9:7-14). Moses saw the calf and smashed the tablets before the people. He fasted another forty days and nights and pleaded for Israel and for Aaron. The LORD listened. Moses burned the calf, ground it to dust and threw the dust into the stream from the mountain (9:15-21). Moses also recalls Israel’s rebellions at Taberah, Massah, Kibroth Hattaavah and Kadesh Barnea, then recounts how he asked the LORD to remember Abraham, Isaac and Jacob and spare their descendants (9:22-29). At the LORD’s instruction Moses made a chest of acacia wood and cut two new tablets. The LORD wrote the commandments on them again, and Moses put them in the chest (10:1-5). The account notes that Aaron died at Moserah and his son Eleazar succeeded him as priest. The LORD set apart the tribe of Levi to carry the ark, minister and bless in his name. The tribe received no land inheritance (10:6-9). Moses says the LORD spared the people and told him to lead them onward to the promised land (10:10-11). He calls Israel to love and serve the LORD with all their heart and soul, give up their stubbornness and love foreigners, remembering that Israel lived as foreigners in Egypt (10:12-22).',
      understand: {
        keywords: [
          { term: 'circumcise the heart', meaning: 'A figure for opening oneself to the LORD, not only keeping the outward sign. The phrase comes again in 30:6 and in Jeremiah 4:4; Paul uses the idea in Romans 2:28-29.' },
          { term: 'Levi’s inheritance', meaning: 'The tribe of Levi has no allotment of land because “Yahweh is his inheritance” (10:9). It lives on the tithes and offerings and in cities set apart for it.' },
          { term: 'the foreigner', meaning: 'The Hebrew ger means a foreigner living among another people, often with fewer inherited rights than the people born there. Israel is told to love foreigners because the Israelites themselves lived as foreigners in Egypt (10:19).' }
        ],
        views: [
          { name: 'Moses tells the story differently', summary: 'Here Moses makes the chest before he receives the replacement tablets (10:1-5). In Exodus the work on the ark follows the account of the replacement tablets, and Bezalel makes it (Exodus 34:1-4, 37:1). Aaron dies at Moserah (10:6) while Numbers has him die on Mount Hor (Numbers 20:28, 33:38), and the places named in 10:6-7 are listed in a different order from Numbers 33. Many readers combine the accounts, taking Moses’ ark as a temporary chest or the places as neighbours. Others read the differences as separate traditions about the same events. The text does not explain them, and this site does not resolve them.' },
          { name: 'Aaron and the calf', summary: 'Exodus 32 says Aaron made the calf, and Aaron is not punished there. Here Moses says the LORD was so angry with Aaron that he would have destroyed him, and that Moses prayed for him (9:20). Deuteronomy adds Moses’ prayer for Aaron to the story.' }
        ]
      },
      connect: [
        { ref: 'Exodus 32:1-35', why: 'The making of the calf as Exodus tells it.' },
        { ref: 'Numbers 33:30-38', why: 'Numbers lists Moseroth in its itinerary and places Aaron’s death later, at Mount Hor. Deuteronomy 10:6 places his death at Moserah.' },
        { ref: 'Romans 2:28-29', why: 'Paul speaks of circumcision that is of the heart, in the spirit, in words that echo 10:16.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'god', 'eleazar'],
      historyIds: ['calves-and-bulls']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
