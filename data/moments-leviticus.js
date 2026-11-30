(function () {
  // Moments of Leviticus (era: holiness, Part 7): the offerings, the priests, the Day of Atonement, the holiness laws, the feasts, the jubilee and vows.
  // Loaded after data/moments.js; see index.html. Same rules as the Exodus files: the LORD (not Yahweh) in our own sentences, the text’s own words for time,
  // no calendar dates, disputed points shown as disputed, Christian and Jewish readings labelled as readings, hard laws stated plainly and not softened or dwelt on.
  const moments = [
    {
      id: 'offerings',
      era: 'holiness',
      book: 'Leviticus',
      order: 66,
      title: 'The Offerings',
      ref: 'Leviticus 1:1-7:38',
      quote: 'it shall be accepted for him to make atonement for him',
      bibleDate: 'The LORD calls to Moses from the Tent of Meeting (1:1)',
      approxDate: null,
      mood: { skyTop: '#1c1410', skyBottom: '#b5683a', hill: '#0e0806', stars: 0.1, sun: true },
      bridge: 'When the tabernacle was set up, the LORD’s glory filled it, and Moses could not enter (Exodus 40:34-35). Now the LORD calls to Moses from inside the tent and gives him instructions for Israel’s offerings (Leviticus 1:1-2).',
      summary: 'From the Tent of Meeting, the LORD teaches Moses what the Israelites are to offer. For a burnt offering from the herd, the worshipper lays a hand on the animal’s head and the priest burns the offering on the altar. The offering makes atonement for the worshipper (1:1-9). For a grain offering brought by an Israelite, the priest burns a portion and keeps the rest for the priests. A priest’s own grain offering is burned in full (chapter 2, 6:19-23). For a peace offering, the priests burn the fat, take their share of the meat and allow anyone who is clean to eat the rest (chapters 3 and 7). The laws give different sin offerings for priests, the whole assembly, rulers and ordinary Israelites who sin unintentionally. They also cover cases such as a witness failing to speak or someone making a rash oath (4:1-5:13). A guilt offering requires a ram for wrongs such as misusing sacred property or cheating a neighbour. In those cases the offender must also restore what was lost and add a fifth (5:14-6:7). The priests must keep the altar fire burning, and the people must eat neither the fat of cattle, sheep or goats nor the blood of any bird or animal (6:13, 7:22-27).',
      understand: {
        keywords: [
          { term: 'atonement', meaning: 'The phrase “make atonement” comes up again and again (1:4, 4:20, 5:6). Scholars debate whether the Hebrew verb behind it first meant to cover or to wipe clean, but in these chapters the priest makes atonement for the people by offering the sacrifice, and the text says they are forgiven (4:20).' },
          { term: 'unintentionally', meaning: 'The sin offering of chapter 4 is for sins done “unintentionally” (4:2), or “unwittingly” (4:22, 4:27), meaning by mistake or without realising. Numbers 15:30-31 says that a sin done defiantly was handled differently.' },
          { term: 'holy and most holy', meaning: 'Some portions are “most holy” and may be eaten only by the priests in a holy place (6:25-26), and others may be shared more widely. The levels of holiness in the law run from the ordinary camp inward to the Most Holy Place.' }
        ],
        views: [
          { name: 'What the offerings do: a substitute', summary: 'Many readers, Jewish and Christian, have understood the laying on of a hand (1:4) as the worshipper placing himself with the animal, which then takes his place at the altar. The text says the animal is accepted “for him” and does not explain how.' },
          { name: 'What the offerings do: cleansing the sanctuary', summary: 'The Jewish scholar Jacob Milgrom argued that the sin offering’s blood mainly cleansed the sanctuary of the impurity and sin that built up around it, and not the person. Other scholars accept part of this and keep the idea of substitution too. The two readings are debated.' },
          { name: 'Christian and Jewish readings', summary: 'Hebrews 10:1–14 contrasts the repeated sacrifices with Christ’s single offering. In a rabbinic story set after the temple’s destruction, Yohanan ben Zakkai teaches that acts of loving-kindness can make atonement (Avot de-Rabbi Natan 4:5). The Talmud also connects studying the laws of offerings with bringing them (Menachot 110a).' }
        ]
      },
      connect: [
        { ref: 'Hebrews 10:1-14', why: 'The writer says the law is a shadow of the good things to come and that the repeated offerings could never make worshippers perfect. He contrasts them with Christ’s one offering.' },
        { ref: 'Psalm 51:16-17', why: 'David says the LORD does not delight in sacrifice as such, but in a broken spirit; the prophets and psalmists keep the offerings and ask that the heart go with them.' },
        { ref: 'Genesis 8:20-21', why: 'Noah’s burnt offering after the flood is an earlier offering of the same kind, and the LORD smells the pleasing aroma and answers with a promise.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'god'],
      historyIds: ['sacrifice-in-the-ancient-world']
    },
    {
      id: 'priests-ordained',
      era: 'holiness',
      book: 'Leviticus',
      order: 67,
      title: 'The Priests Ordained; Fire from the LORD',
      ref: 'Leviticus 8:1-9:24',
      quote: 'they shouted, and fell on their faces',
      bibleDate: 'Seven days of ordination, then on the eighth day (9:1)',
      approxDate: null,
      mood: { skyTop: '#1a1210', skyBottom: '#c2602a', hill: '#0c0605', stars: 0.1, sun: true },
      bridge: 'The LORD has given instructions for the offerings and the priests’ share (Leviticus 7:28-36). Moses now carries out the instructions he received on Mount Sinai for appointing Aaron and his sons as priests (Exodus 29:1-37).',
      summary: 'Moses gathers Israel at the entrance to the Tent of Meeting. He washes Aaron and his sons, clothes them for their work as priests and anoints the tabernacle and Aaron with oil (8:1-13). Moses presents the offerings for their consecration. He puts blood from the ram on the right ear, right thumb and right big toe of Aaron and each of his sons, then sprinkles them and their garments with oil and blood (8:14-30). Aaron and his sons stay at the entrance for seven days. On the eighth day, Aaron makes offerings for himself and for the people, then lifts his hands and blesses them (8:33-36, 9:1-22). Moses and Aaron enter the tent. When they come out and bless the people, the LORD’s glory appears and fire from the LORD consumes the burnt offering and the fat on the altar. The people shout and fall on their faces (9:23-24).',
      understand: {
        keywords: [
          { term: 'consecration', meaning: 'The ram of consecration (8:22) takes its name from a Hebrew phrase usually explained as “filling the hand,” which is thought to refer to the priest being given his portion and his work (compare Exodus 29:9).' },
          { term: 'the glory of the LORD', meaning: 'At the end of Exodus the glory fills the tabernacle (Exodus 40:34-35). In Leviticus 9:23 it appears to “all the people” after Aaron offers the sacrifices and he and Moses bless the people.' },
          { term: 'fire from before the LORD', meaning: 'The fire comes out “from before” the LORD and burns up what is on the altar (9:24). Chapter 10 uses the same words for the fire that kills Nadab and Abihu (10:2), so the fire that accepts the offering and the fire that judges are described alike.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Exodus 29:1-37', why: 'These are the instructions for the ordination that Leviticus 8 now carries out, step by step.' },
        { ref: '1 Kings 18:38', why: 'On Mount Carmel the fire of the LORD falls and consumes the offering, the same kind of sign as at the first altar of the tabernacle.' },
        { ref: '2 Chronicles 7:1-3', why: 'At the dedication of Solomon’s temple fire comes down from heaven and consumes the offering, and the people bow down, as they did in Leviticus 9:24.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'nadab', 'abihu', 'god'],
      historyIds: ['sacrifice-in-the-ancient-world']
    },
    {
      id: 'nadab-and-abihu',
      era: 'holiness',
      book: 'Leviticus',
      order: 68,
      title: 'Nadab and Abihu',
      ref: 'Leviticus 10:1-20',
      quote: 'I will show myself holy to those who come near me',
      bibleDate: 'On the day the fire fell (9:24, 10:1)',
      approxDate: null,
      mood: { skyTop: '#140e14', skyBottom: '#8a4a3a', hill: '#080508', stars: 0.25, sun: false },
      bridge: 'On the eighth day of the ordination, fire from the LORD consumed Aaron’s offering on the altar, and the people fell on their faces (Leviticus 9:23-24). Now two of Aaron’s newly ordained sons bring their own fire and incense before the LORD.',
      summary: 'Nadab and Abihu, two of Aaron’s sons, each put fire and incense in a censer and offer “strange fire” the LORD had not commanded. Fire comes out from before the LORD and kills them. Moses tells Aaron that the LORD will show himself holy to those who come near him and be glorified before all the people. Aaron remains silent (10:1-3). Moses calls Aaron’s cousins, Mishael and Elzaphan, to carry the bodies outside the camp. He tells Aaron and his surviving sons, Eleazar and Ithamar, to stay at the tent entrance and leave the mourning to the rest of Israel (10:4-7). The LORD tells Aaron that the priests must avoid wine and strong drink when they enter the tent, distinguish holy from common and clean from unclean, and teach Israel the law (10:8-11). Moses is angry with Eleazar and Ithamar because the goat of the people’s sin offering was burned. Its blood had not been brought into the inner sanctuary, so the priests should have eaten the meat in a holy place. Aaron asks whether the LORD would have been pleased if he had eaten it after what had happened to him that day. Moses accepts his answer (10:16-20).',
      understand: {
        keywords: [
          { term: 'strange fire', meaning: 'The Hebrew can mean foreign or unauthorised fire. Leviticus identifies it as fire the LORD had not commanded them to offer (10:1).' },
          { term: 'Aaron was silent', meaning: 'The WEB says Aaron “held his peace” (10:3). Readers have understood his silence as grief, submission or shock.' }
        ],
        views: [
          { name: 'Why the two died: later Jewish readings', summary: 'The text gives no reason beyond the unauthorised fire. Later rabbinic writings offered several reasons, among them that the two were drunk (the law about wine comes straight after, in 10:8-11), that they entered the Most Holy Place, or that they offered without being asked.' },
          { name: 'Why the two died: Christian readings', summary: 'Christian writers have taken the story as a warning that God is to be approached as he has said and not as people choose, and as a sign of how serious the priestly work was, which Hebrews 5:1-4 says no one takes on himself. Some readers find the story hard, since the text says little about what they did.' }
        ]
      },
      connect: [
        { ref: 'Leviticus 16:1-2', why: 'The Day of Atonement law opens by recalling the death of Aaron’s two sons when they came near before the LORD, and restricts when Aaron may enter the Most Holy Place.' },
        { ref: 'Numbers 3:2-4', why: 'The list of Aaron’s sons says Nadab and Abihu died before the LORD when they offered strange fire in the wilderness of Sinai and had no children, so only Eleazar and Ithamar served as priests.' },
        { ref: 'Hebrews 5:1-4', why: 'The writer says no one takes the honour of the priesthood for himself, but is called by God, as Aaron was.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Leviticus 10:6 and 10:12 name Eleazar and Ithamar as Aaron’s surviving sons. In the Samaritan Pentateuch, and in a Hebrew scroll from Qumran (4QpaleoExod-m), both brothers also appear beside Nadab and Abihu in Exodus 24:1 and 24:9, where the Hebrew text behind the WEB names only the older two. The readings show that the list of those who went up the mountain was not copied in one form. They do not say why the names were added. This item rests on a scholarly handout and a Dead Sea Scrolls translation site, not on the scroll edition.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'nadab', 'abihu', 'eleazar', 'ithamar'],
      historyIds: []
    },
    {
      id: 'clean-and-unclean',
      era: 'holiness',
      book: 'Leviticus',
      order: 69,
      title: 'Clean and Unclean',
      ref: 'Leviticus 11:1-15:33',
      quote: 'be holy; for I am holy',
      bibleDate: 'The LORD speaks to Moses and Aaron (11:1)',
      approxDate: null,
      mood: { skyTop: '#16181a', skyBottom: '#9aa08a', hill: '#0c0e0c', stars: 0.1, sun: true },
      bridge: 'The LORD has told Aaron that priests must distinguish between holy and ordinary things and between clean and unclean things (Leviticus 10:10). The laws that follow apply those distinctions to food, childbirth, skin conditions and bodily discharges.',
      summary: 'The LORD tells Moses and Aaron which creatures Israel may eat. Land animals must both chew the cud and have split hooves, and water creatures must have fins and scales. The law lists birds that may not be eaten and permits certain insects, including locusts. Touching a carcass can make someone unclean until evening (11:1-40). Chapter 12 sets periods of purification after childbirth and requires offerings when those periods end. In chapters 13 and 14 priests examine suspected skin conditions and spreading marks on cloth, leather or walls. A person with certain skin conditions must live outside the camp while the condition lasts, and there are rites and offerings for returning to the community after healing (13:45-46, 14:1-32). Chapter 15 covers bodily discharges and prescribes washing, waiting or offerings, depending on the case. The LORD tells Israel to be holy because he is holy and to keep the tabernacle among them from becoming defiled (11:44-45, 15:31).',
      understand: {
        keywords: [
          { term: 'unclean', meaning: 'Uncleanness in these chapters is a state that keeps a person from the sanctuary until it passes, usually after washing and waiting. Ordinary parts of life, such as childbirth, can bring on this temporary state.' },
          { term: 'leprosy', meaning: 'The Hebrew term tsaraath covers several skin conditions and can also describe spreading marks on cloth and walls (13:47-59, 14:33-53). The WEB uses the traditional word “leprosy” for the skin conditions, a broader category than Hansen’s disease.' }
        ],
        views: [
          { name: 'Why these animals? Health', summary: 'Some have argued that the lists protect health, for example by avoiding pork. Many scholars doubt this as the main reason, since the text never gives it and the list has items that are not obviously dangerous.' },
          { name: 'Why these animals? Boundaries and symbols', summary: 'Early in her work, Mary Douglas linked some forbidden animals with the way Leviticus groups creatures. She later emphasised the place of animals in the covenant and the different uses of purity and prohibition in the book. Other readers see the rules as marking Israel out or teaching obedience. The reasons for the lists remain debated.' },
          { name: 'Christian and Jewish readings', summary: 'Jewish tradition keeps these laws as the basis of kashrut, the dietary rules, and as a way to sanctify daily life. Christians have read them differently: many take Mark 7:19 to mean that Jesus declared all foods clean, and in Acts 10:9-16 Peter is told in a vision not to call unclean what God has made clean. Christians have used these passages to say the food laws are not binding on followers of Christ.' }
        ]
      },
      connect: [
        { ref: 'Mark 7:14-23', why: 'Jesus says evil comes from within the heart. Many Christians understand the verse about food and digestion as declaring all foods clean.' },
        { ref: 'Acts 10:9-16', why: 'Peter sees a sheet of animals let down from heaven and is told to kill and eat, and is told not to call unclean what God has made clean. He later applies the vision to people (10:28).' },
        { ref: 'Leviticus 20:25-26', why: 'The LORD says again that Israel must separate clean from unclean and not make themselves abominable by animals or birds, because he has set them apart from the peoples.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Leviticus 11:7-8 calls the pig unclean. Brian Hesse found few pig bones at Iron Age highland sites and higher numbers at some Philistine sites. Hesse and Paula Wapnish cautioned that low pig bone counts are not unique to Israelite sites. Lidar Sapir-Hen and colleagues describe low pig bone counts at many sites in the early Iron Age, with higher counts at some northern Israelite sites in the later Iron Age while counts in Judah stayed low. They consider whether those later differences may help explain the development of Judah’s pork taboo.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron'],
      historyIds: ['purity-and-impurity']
    },
    {
      id: 'day-of-atonement',
      landmark: true,
      era: 'holiness',
      book: 'Leviticus',
      order: 70,
      title: 'The Day of Atonement',
      ref: 'Leviticus 16:1-34',
      quote: 'on this day shall atonement be made for you',
      bibleDate: 'After the death of the two sons of Aaron (16:1); once a year, on the tenth day of the seventh month (16:29)',
      approxDate: null,
      mood: { skyTop: '#161214', skyBottom: '#c8a46a', hill: '#0a0808', stars: 0.2, sun: true },
      bridge: 'The purity laws warn Israel against defiling the tabernacle (Leviticus 15:31). Recalling how Aaron’s sons died when they came near the LORD, chapter 16 sets out when and how Aaron may enter the Most Holy Place (Leviticus 16:1-2).',
      summary: 'After the deaths of Aaron’s sons, the LORD tells Moses that Aaron may enter the Most Holy Place only as instructed, because the LORD appears in the cloud over the cover of the ark (16:1-2). Aaron bathes and puts on linen garments. He casts lots over two goats for the people, one for the LORD as a sin offering and one to be sent into the wilderness (16:3-10). Aaron offers a bull for himself and his household. He takes burning incense behind the veil so that its cloud covers the cover of the ark, then sprinkles the bull’s blood on it and in front of it. Next he kills the goat for the LORD and does the same with its blood. He makes atonement for the sanctuary, the tent and the altar (16:11-20). Aaron lays both hands on the live goat, confesses Israel’s sins over it and has it led into the wilderness. He then changes clothes and makes burnt offerings for himself and the people (16:21-28). On the tenth day of the seventh month, both Israelites and foreigners living among them must deny themselves and do no work. The priest is to make atonement for Israel once a year (16:29-34).',
      understand: {
        keywords: [
          { term: 'the scapegoat (Azazel)', meaning: 'The WEB translates the Hebrew word azazel as “scapegoat” in 16:8, 10 and 26. Scholars disagree whether it names a place, a goat that “goes away,” or a being in the wilderness, and the text does not say.' },
          { term: 'afflict your souls', meaning: 'The people are told to “afflict” themselves on the Day of Atonement (16:29, 31), called Yom Kippur in Jewish practice. Mishnah Yoma 8:1 understands this to include fasting and other forms of abstinence.' },
          { term: 'the mercy seat', meaning: 'The cover of the ark in the Most Holy Place (16:2). The LORD says he will appear in the cloud above it. Aaron sprinkles the blood of the bull and the goat on it and in front of it (16:14-15).' }
        ],
        views: [
          { name: 'The two goats: one act or two?', summary: 'One goat is killed as a sin offering for the LORD, and the other is sent into the wilderness carrying the people’s sins. Some readers see two parts of one act of atonement. The blood cleanses the sanctuary, and the live goat carries away the sins confessed over it.' },
          { name: 'Christian reading', summary: 'The letter to the Hebrews reads the day as a pointer to Christ: the high priest enters the Most Holy Place once a year with blood that is not his own, and Christ entered once with his own blood (Hebrews 9:6-14, 9:24-26). Some Christians have also taken the goat sent away as a picture of Christ carrying sins away, though the New Testament does not say so directly.' },
          { name: 'Jewish reading', summary: 'Jewish tradition observes Yom Kippur with fasting, prayer and repentance. Mishnah Yoma 8:9 teaches that the day atones for wrongs against God and that wrongs against another person call for seeking that person’s forgiveness.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 9:6-14', why: 'The writer describes the high priest entering once a year with blood, and says Christ entered the Holy Place once for all by his own blood, which cleanses the conscience.' },
        { ref: 'Leviticus 23:26-32', why: 'The calendar of feasts repeats that the tenth day of the seventh month is a day of atonement, on which no work is done and the people afflict themselves.' },
        { ref: 'Isaiah 53:4-6', why: 'The suffering servant bears the griefs and iniquities of others; Christians have read these verses alongside the two goats, and Jewish readers have read them in other ways, among them as the people of Israel.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Scholars have set the two goats of Leviticus 16:7-10 beside Hittite rituals. The rituals called Ambazzi and Huwarlu, as they are described, use live animals to carry evil away, and a Hittite bird ritual uses two birds, one for a blood rite and one to carry the evil away. The Hittite rituals are not the same as the Day of Atonement: they lack the confession of the people’s sins over the animal by a priest, and the yearly day and the sanctuary. The parallels show that rituals of removal were known in the region. They do not show that Israel borrowed this one. This item rests on a summary of the scholarship and not on the Hittite texts, and the dating of those texts is not given here.' }
      ],
      entryIds: [],
      keyFigureIds: ['aaron', 'moses', 'nadab', 'abihu', 'god'],
      historyIds: ['scapegoat-and-azazel']
    },
    {
      id: 'holy-living',
      era: 'holiness',
      book: 'Leviticus',
      order: 71,
      title: 'Blood and Holy Living',
      ref: 'Leviticus 17:1-20:27',
      quote: 'you shall love your neighbor as yourself',
      bibleDate: 'The LORD speaks to Moses (17:1, 18:1, 19:1, 20:1)',
      approxDate: null,
      mood: { skyTop: '#161a14', skyBottom: '#a8b070', hill: '#0a0c08', stars: 0.1, sun: true },
      bridge: 'After setting out the yearly rite that cleanses Israel from its sins, the LORD tells Moses to speak to Aaron, his sons and all Israel. The next laws tell them where to make sacrifices, how to handle blood and how to live as a people set apart for the LORD (Leviticus 16:30, 17:1-2, 20:26).',
      summary: 'The LORD requires Israel to bring any bull, lamb or goat they slaughter to the Tent of Meeting as an offering. Hunters must drain the blood of the animals or birds they catch and cover it with earth. Israelites and foreigners living among them must not eat blood, because life is in the blood and the LORD gives it on the altar to make atonement (17:1-14). The LORD tells Israel to avoid the practices of Egypt and Canaan. He forbids sex with close relatives, with a neighbour’s wife, with a woman during her period or with animals. He forbids a man from lying with a man as with a woman and forbids giving children to Molech (18:3-30). Israel must leave the edges of fields and the gleanings for the poor and the foreigner, pay workers promptly and judge fairly. The people must love their neighbours and the foreigners living among them as themselves, remembering they lived as foreigners in Egypt (19:9-18, 19:33-34). When a man has sex with a woman who is pledged to marry another man and is still enslaved, the WEB says the two are to be punished. The wording is difficult, and some translations call for an inquiry. The law forbids putting the two to death because she was not free. It requires the man to bring a ram as a guilt offering so the priest can make atonement for him and his sin can be forgiven (19:20-22). Chapter 20 sets penalties for some of the acts already forbidden. These include stoning for giving children to Molech and for being a medium, and death for certain sexual offences (20:1-27).',
      understand: {
        keywords: [
          { term: 'the life is in the blood', meaning: 'Leviticus 17:11 gives the reason for the ban on eating blood: “the life of the flesh is in the blood,” which the LORD has given on the altar to make atonement.' },
          { term: 'Molech', meaning: 'Molech is named in 18:21 and 20:2-5 in connection with giving children, and the Hebrew is usually understood as a child sacrifice. Scholars debate what exactly the rite was. Some read it as passing children through fire in dedication, and the text itself treats it as an abomination.' },
          { term: 'love your neighbour', meaning: '19:18 is the verse Jesus quotes as the second great commandment (Matthew 22:39). Leviticus 19:34 gives the same command about foreigners who live among the Israelites.' }
        ],
        views: [
          { name: 'The sexual laws: how they are read', summary: 'The laws of 18:6-23 and 20:10-21 are plain: they forbid the relations listed, and chapter 20 gives penalties, including death, for many. Jewish tradition has kept them as binding. Christian traditions generally keep the rules about close kin and adultery, and differ on how the verses about men lying with men (18:22, 20:13) apply, some taking them as a lasting moral teaching and others as part of laws that belonged to Israel in its time.' },
          { name: 'Moral, civil and ceremonial law', summary: 'Many Christian teachers divide the law into moral, civil and ceremonial parts, treating the first as lasting. Some Jewish and Christian scholars say the text gives no such division, since chapter 19 puts laws about theft, mixed fabrics and eating blood together under the call to be holy.' },
          { name: 'The laws about slaves', summary: 'In the WEB, Leviticus 19:20 prescribes punishment for both people and rules out putting them to death because the woman was enslaved. Some translations render the punishment clause as an inquiry. Readers differ: some see a harsh sign of how little a slave’s standing was worth, others a limit that the law set within a world where slavery was assumed. The laws of Leviticus 25:39-46 on slaves are in the moment on the jubilee.' }
        ]
      },
      connect: [
        { ref: 'Matthew 22:34-40', why: 'Jesus names the two great commandments, to love God and to love your neighbour as yourself, and quotes Leviticus 19:18 for the second.' },
        { ref: 'Romans 1:24-27', why: 'Paul speaks of same-sex relations in the same breath as a wider picture of human sin; readers differ on how it connects to Leviticus 18:22 and what it asks of Christians today.' },
        { ref: 'Luke 10:25-37', why: 'A lawyer asks who his neighbour is. Jesus tells the story of the Samaritan and asks which traveller acted as the wounded man’s neighbour. The lawyer answers that it was the one who showed him mercy.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'god'],
      historyIds: ['molech-and-topheth']
    },
    {
      id: 'priests-feasts-lamp',
      era: 'holiness',
      book: 'Leviticus',
      order: 72,
      title: 'Priests, Feasts and the Lamp',
      ref: 'Leviticus 21:1-24:23',
      quote: 'You shall have one kind of law',
      bibleDate: 'The LORD speaks to Moses; the feasts of the LORD in their seasons (23:4)',
      approxDate: null,
      mood: { skyTop: '#12141a', skyBottom: '#7a8aa8', hill: '#0a0a0e', stars: 0.4, sun: false },
      bridge: 'The LORD has told the Israelites to be holy because he has set them apart (Leviticus 20:26). He now gives particular rules to the priests and sets the days when Israel is to rest and gather for worship.',
      summary: 'The LORD sets rules for Aaron’s sons. They may become unclean for certain close relatives who die, while the high priest must avoid every dead body. Priests with specified physical conditions may eat their share of the holy food but may not approach the altar or veil. The laws also say who may eat the priests’ portions and how to select animals for offerings (chapters 21 and 22). Chapter 23 gives Israel the weekly Sabbath and the appointed occasions, including Passover, Unleavened Bread, the first sheaf of the harvest, the Feast of Weeks, the day of trumpets, the Day of Atonement and the Feast of Booths. Aaron is to tend the lamps from evening to morning, and twelve loaves of sacred bread are set out every Sabbath (24:1-9). A man with an Israelite mother, Shelomith, and an Egyptian father fights with an Israelite and blasphemes the LORD’s name. He is held until the LORD tells Moses that the witnesses must lay their hands on his head and the congregation must stone him outside the camp (24:10-16). The LORD gives laws for killing people or animals and for injuring another person, including “eye for eye, tooth for tooth.” The same law applies to foreigners and those born in Israel. The people carry out the sentence (24:17-23).',
      understand: {
        keywords: [
          { term: 'the appointed feasts', meaning: 'Chapter 23 lists the feasts by the day and month (23:5, 23:24, 23:27, 23:34), and later Jewish practice keeps them as Passover, Shavuot (Weeks), Rosh Hashanah (trumpets), Yom Kippur and Sukkot (Booths).' },
          { term: 'the Name', meaning: 'The man “blasphemed the Name” (24:11), a way of speaking of the LORD’s own name. Later Jewish practice avoids pronouncing it, and this site follows the usual English practice of writing “the LORD.”' }
        ],
        views: [
          { name: 'Eye for eye', summary: 'The law of equal penalty (24:19-20) is read in several ways. Many scholars think it set a limit, so that punishment could not exceed the harm. Jewish tradition, in the Talmud, took it to mean the offender pays money for the loss (Bava Kamma 83b-84a). Jesus speaks of it and tells his hearers not to resist an evil person (Matthew 5:38-39), and Christians have read that as going beyond the law.' },
          { name: 'The blasphemer', summary: 'The story is hard. The man has an Egyptian father and an Israelite mother, and the text names his mother, Shelomith, and her tribe, Dan (24:11). The verses stress that the same law applies to the foreigner and the native-born (24:16, 24:22). Readers differ on why the story is placed here, after the laws of the lamp and bread and before the laws for killing and injury, and on whether the death penalty for blasphemy is a lasting rule or belonged to Israel as a nation under the LORD’s rule.' }
        ]
      },
      connect: [
        { ref: 'Matthew 5:38-42', why: 'Jesus quotes “an eye for an eye” and tells his hearers not to resist an evil person, to turn the other cheek and to go the second mile.' },
        { ref: 'Numbers 15:32-36', why: 'In another story set in the camp a man found gathering sticks on the Sabbath is also held until the LORD says what is to be done, and is also stoned outside the camp.' },
        { ref: 'Exodus 21:22-25', why: 'The law of equal penalty first appears in the covenant laws, in a case where men fighting strike a pregnant woman.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'The Gezer calendar is a small limestone slab, thought to date from the tenth century BC, that lists the farming tasks of one year, from the harvest of olives and the sowing of grain to the gathering of fruit. It does not come from a secure layer, so its date rests on its script. It names no festival, and scholars disagree about its purpose: a farmers’ almanac, a school exercise, a record for taxes or a song. Its year seems to begin in the autumn, which some link with the feast of Ingathering (Exodus 23:16, Leviticus 23:34); that is a proposal and not a consensus, and whether its language is Hebrew or Phoenician is also debated. It records a local farming cycle that can be compared with the agricultural seasons named in Leviticus. This item rests on summaries.' }
      ],
      entryIds: ['sabbath'],
      keyFigureIds: ['moses', 'aaron', 'god'],
      historyIds: []
    },
    {
      id: 'jubilee-and-blessings',
      era: 'holiness',
      book: 'Leviticus',
      order: 73,
      title: 'The Sabbath Year, the Jubilee, Blessings and Warnings',
      ref: 'Leviticus 25:1-26:46',
      quote: 'proclaim liberty throughout the land to all its inhabitants',
      bibleDate: 'On Mount Sinai (25:1); in the fiftieth year (25:10)',
      approxDate: null,
      mood: { skyTop: '#14181a', skyBottom: '#7aa890', hill: '#0a100c', stars: 0.2, sun: true },
      bridge: 'The calendar in Leviticus 23 sets apart days for rest and worship. On Mount Sinai the LORD gives Moses a longer cycle of rest for the land Israel is to receive, beginning with the seventh year (Leviticus 25:1-4).',
      summary: 'On Mount Sinai the LORD tells Moses that every seventh year the Israelites must let the land rest from sowing, pruning and harvesting. They may eat what grows on its own (25:1-7). After counting seven sets of seven years, Israel must sound a trumpet on the Day of Atonement and set apart the fiftieth year as a jubilee. People are to return to their families and recover their family land, which belongs to the LORD and cannot be sold permanently (25:8-28). A house in a walled city normally has a one-year period for buying it back and does not return at the jubilee, but Levite houses are an exception (25:29-34). If a poor Israelite sells himself to another Israelite, he is to serve as a hired worker and be released with his children at the jubilee. Israelites may buy enslaved men and women from neighbouring nations and from families of foreigners living among them, including people born in the land. They may hold them permanently and pass them to their children (25:44-46). If an Israelite sells himself to a foreigner, he can buy his freedom, be bought back by a relative or be released with his children in the jubilee (25:47-55). The LORD promises rain, harvests, peace and his presence if Israel obeys. He warns that disobedience will bring sickness, defeat, famine and exile. When the people confess, humble themselves and accept the consequences, the LORD will remember his covenant and the land (26:3-45).',
      understand: {
        keywords: [
          { term: 'jubilee', meaning: 'The name comes from the Hebrew yovel, a ram’s horn, which sounds the jubilee (25:9). The text counts seven Sabbaths of years, forty-nine years, and then makes the fiftieth year holy (25:8-10); scholars debate whether the jubilee year was the fiftieth or the forty-ninth.' },
          { term: 'the land is mine', meaning: 'The reason given for not selling land permanently is that the land is the LORD’s and the Israelites are “strangers and live as foreigners” with him (25:23).' }
        ],
        views: [
          { name: 'Was the jubilee ever kept?', summary: 'The Bible does not record a jubilee being kept. Jeremiah 34:8-17 describes a release of slaves that was announced and then reversed, and Nehemiah 5:1-13 describes a cancellation of debts. Some scholars treat the law as an ideal that was never fully put into practice, and others think it was kept in part or in some periods. The evidence is thin, and this site does not decide.' },
          { name: 'The slavery laws', summary: 'The chapter forbids treating an Israelite as a slave and ruling over him harshly (25:39-43), but allows slaves to be bought from the nations and kept for life, and left to one’s children (25:44-46). The same text therefore treats the two groups differently. Jews and Christians have read this in many ways. Some see in it the limits of a law given in a world where slavery was assumed, and others point to later teaching that all are made in God’s image (Genesis 1:27) and that in Christ there is neither slave nor free (Galatians 3:28). In the nineteenth century the verses were quoted both for and against slavery.' },
          { name: 'Christian reading', summary: 'Jesus reads from Isaiah in the synagogue at Nazareth, “to proclaim release to the captives” (Luke 4:16-21), and many Christians have heard in this the language of the jubilee. Others say the link is a possible echo and not a statement.' }
        ]
      },
      connect: [
        { ref: 'Luke 4:16-21', why: 'Jesus reads the scroll of Isaiah, which speaks of release and the LORD’s favour, and says that it is fulfilled in their hearing; many readers hear the jubilee in the phrase.' },
        { ref: 'Jeremiah 34:8-17', why: 'The people of Jerusalem agree to free their Hebrew slaves and then take them back. Jeremiah refers to the law releasing a Hebrew slave after six years of service (34:14).' },
        { ref: 'Nehemiah 5:1-13', why: 'Nehemiah is angry that the poor have had to pledge their fields and sell their children, and makes the nobles give back what they took and stop charging interest.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'A Babylonian edict of King Ammisaduqa cancelled certain debts and released some people held for debt, as other edicts called misharum did. Leviticus 25 sets a recurring year for returning family land and releasing Israelites from service. General debt release is addressed separately in Deuteronomy 15:1-3. The Hebrew word for liberty in Leviticus 25:10, deror, is related to the Akkadian word andurarum, which means release. The edicts were issued by kings at their own choice, while Leviticus sets a fixed cycle. The laws use different arrangements. The Babylonian king issued the edict, while Leviticus sets a recurring year for return of land and release from service. This item rests on reference summaries and not on the edict itself.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['jubilee-and-release-edicts']
    },
    {
      id: 'vows-and-tithes',
      era: 'holiness',
      book: 'Leviticus',
      order: 74,
      title: 'Vows and Tithes',
      ref: 'Leviticus 27:1-34',
      quote: 'the tithe of the land',
      bibleDate: 'The LORD speaks to Moses (27:1)',
      approxDate: null,
      mood: { skyTop: '#18160e', skyBottom: '#b8a05a', hill: '#0e0c06', stars: 0.1, sun: true },
      bridge: 'The LORD closes the blessings and warnings with a promise to remember his covenant (Leviticus 26:44-45). The final chapter sets out how to value people, animals and property dedicated to the LORD, and when they may be bought back (Leviticus 27:1-25).',
      summary: 'The LORD tells Moses how to value a person dedicated by a vow. The amounts depend on age and sex. For ages twenty to sixty the law sets fifty shekels of silver for a man and thirty for a woman. If the person making the vow cannot afford the amount, the priest sets what he can pay (27:1-8). A person who dedicates an animal fit for sacrifice may not exchange it. To buy back an unclean animal, a house or a family field, the owner pays the assessed value plus a fifth (27:9-19). A dedicated family field that is not bought back goes to the priests at the jubilee. If the dedicated field was purchased, it goes back to the original landholder (27:20-25). Firstborn animals already belong to the LORD. Anything placed under a ban cannot be sold or bought back, and the law requires the death of a person under the ban (27:26-29). A tenth of the land’s produce belongs to the LORD and can be bought back for its value plus a fifth. Every tenth animal in the herd or flock belongs to the LORD and cannot be exchanged or bought back (27:30-33). The book closes by saying that the LORD gave these commandments to Moses for Israel on Mount Sinai (27:34).',
      understand: {
        keywords: [
          { term: 'tithe', meaning: 'The tithe (27:30-33) is one tenth of the land’s produce and every tenth animal from the herds or flocks. Other laws speak of tithes used in different ways (Numbers 18:21-24, Deuteronomy 14:22-29), and scholars debate how these fit together.' },
          { term: 'devoted (herem)', meaning: 'A thing or person “devoted” to the LORD is set apart and cannot be bought back (27:28-29). The same word is used for the ban on the cities of Canaan in war, and the way the two are related is debated.' }
        ],
        views: [
          { name: 'Why are persons valued differently?', summary: 'The shekel values in 27:3-7 differ by age and sex, with a man of working age set higher than a woman. Some scholars read them as estimates of labour value, as a price to redeem a vow of service to the sanctuary, and not as a statement of worth. Others see in them the unequal standing of women in their world.' },
          { name: 'Devoted persons', summary: '27:29 says a person under the ban “shall surely be put to death.” Some readers connect it with the ban in war (Joshua 6:17-21), others say the passage speaks only of what law and sacred rule required in rare cases. The text gives no examples here, and readers differ.' }
        ]
      },
      connect: [
        { ref: 'Numbers 30:1-2', why: 'Leviticus explains how to value what a person dedicates. Numbers says a man who makes a vow to the LORD must keep his word.' },
        { ref: 'Deuteronomy 14:22-29', why: 'Deuteronomy gives its own law of the tithe, to be eaten before the LORD at the central place and given to the Levites and the poor every third year.' },
        { ref: 'Malachi 3:8-10', why: 'Malachi calls on the people to bring the whole tithe into the storehouse and promises blessing if they do.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: []
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
