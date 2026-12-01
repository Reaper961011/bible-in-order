(function () {
  // Moments of Deuteronomy 27-34 (era: covenant-and-farewell, Part 12): the stones and the blessings and curses at Ebal and Gerizim, the covenant
  // at Moab and the choice of life, Joshua, the song and the blessing, and the death of Moses on Nebo. Loaded after data/moments-deuteronomy-law.js;
  // see index.html. Same rules as the other moment files. The curses of chapter 28 are said plainly and not dwelt on. The death of Moses is told in
  // the text’s own words and shows no body; its picture and its animation are light and dust only (data/art-landmarks.js, js/miracles.js).
  const moments = [
    {
      id: 'ebal-and-gerizim',
      landmark: true,
      era: 'covenant-and-farewell',
      book: 'Deuteronomy',
      order: 109,
      title: 'Blessings and Curses on Ebal and Gerizim',
      ref: 'Deuteronomy 27:1-28:68',
      quote: 'Cursed is he who doesn’t uphold the words of this law by doing them',
      bibleDate: 'On the day they pass over the Jordan (27:2)',
      approxDate: null,
      mood: { skyTop: '#121722', skyBottom: '#b07a4c', hill: '#07080c', stars: 0.35, sun: true },
      bridge: 'Israel has declared the LORD their God, and the LORD has declared Israel his people (Deuteronomy 26:16-19). Moses and the elders now tell Israel how to mark the crossing of the Jordan (Deuteronomy 27:1-8).',
      summary: 'Moses and the elders tell Israel to set up large stones on Mount Ebal after crossing the Jordan, coat them with plaster and write the law on them. The people are also to build an altar of uncut stones, bring offerings and share a meal there before the LORD (27:1-8). Moses and the Levitical priests tell Israel they have become the LORD’s people and must obey him (27:9-10). Moses assigns six tribes to Mount Gerizim for the blessing and six to Mount Ebal for the curse. The Levites are to pronounce twelve curses, and the people are to answer “Amen” to each. The curses include making an idol in secret, dishonouring parents, moving a boundary marker, misleading a blind person, denying justice to foreigners, orphans and widows, breaking laws about sexual conduct and killing someone in secret or for a bribe. The last curse is on anyone who fails to uphold the law by doing what it says (27:11-26). Moses promises that if Israel obeys the LORD, he will bless their children, crops and livestock, send rain and give them victory in battle (28:1-14). If Israel disobeys, the LORD warns of sickness, drought, defeat, ruined crops and the loss of their homes and children. An enemy siege will bring hunger so severe that some eat their own children. The LORD will scatter Israel among the nations. The final curse describes the LORD taking the people back to Egypt in ships, where they will offer themselves for sale as slaves and find no buyers (28:15-68).',
      understand: {
        keywords: [
          { term: 'Amen', meaning: 'A Hebrew word meaning “it is so” or “so be it.” In 27:15-26 the people say it after each curse, taking the curse on themselves if they break the law.' },
          { term: 'stones coated with plaster', meaning: 'Stones covered with a smooth layer of lime plaster for writing. The text says the words of the law are to be written on them (27:3, 27:8), and does not say how many words that includes.' },
          { term: 'head and not the tail', meaning: 'A way of saying first rather than last (28:13). The curses reverse it, so that the foreigner rises and Israel sinks (28:43-44).' }
        ],
        views: [
          { name: 'Blessings and curses beside ancient treaties', summary: 'Ancient treaties often set out curses for breaking the agreement. Some, including Hittite treaties, also give blessings. Scholars have compared the curses in Deuteronomy 28 with Neo-Assyrian treaties and with other ancient Near Eastern texts. Some propose a direct link with an Assyrian treaty, while others explain the similarities through wider traditions of making treaties and curses.' },
          { name: 'How the curses have been read', summary: 'Jewish and Christian readers have long seen the exiles in 2 Kings 17 and 25 and later scatterings in these chapters, and many scholars think the curse of 28:36 and 28:64 was shaped in light of those events. Others hold that Moses foresaw them. The chapters have also been misused by later readers to say that later suffering was deserved; the text does not say so, and the book itself goes on to promise return (30:1-10). Many readers find the siege passage (28:53-57) among the hardest in the Bible.' },
          { name: 'Ebal or Gerizim?', summary: 'The Masoretic Hebrew text used by the WEB says the stones are set up on Mount Ebal (27:4), the mountain of the curse. The Hebrew Samaritan Pentateuch has Mount Gerizim, the mountain of the blessing and the Samaritans’ holy place, a reading also found in a Greek manuscript and an Old Latin witness. Scholars are divided on which reading is original. The text of Joshua 8:30-35 puts the altar on Ebal.' }
        ]
      },
      connect: [
        { ref: 'Joshua 8:30-35', why: 'Joshua builds the altar on Mount Ebal, writes the law on stones and reads the blessings and curses, with the people standing half before Gerizim and half before Ebal.' },
        { ref: 'Deuteronomy 11:26-32', why: 'The first command to set the blessing on Gerizim and the curse on Ebal.' },
        { ref: '2 Kings 25:1-21', why: 'The siege and the exile of Judah, which many readers connect with the curses in chapter 28.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['treaty-forms-and-deuteronomy']
    },
    {
      id: 'choose-life',
      landmark: true,
      era: 'covenant-and-farewell',
      book: 'Deuteronomy',
      order: 110,
      title: 'The Covenant at Moab: Choose Life',
      ref: 'Deuteronomy 29:1-30:20',
      quote: 'choose life, that you may live',
      bibleDate: 'In the land of Moab, in addition to the covenant at Horeb (29:1)',
      approxDate: null,
      mood: { skyTop: '#16212a', skyBottom: '#cba867', hill: '#0a0b0d', stars: 0.2, sun: true },
      bridge: 'The final curse warns that the LORD would take Israel back to Egypt in ships (Deuteronomy 28:68). Moses now gathers Israel to enter the covenant at Moab (Deuteronomy 29:1-15).',
      summary: 'The LORD commands Moses to make a covenant with Israel in Moab, in addition to the covenant at Horeb. Moses recalls the signs in Egypt, the forty years in the wilderness and the defeat of Sihon and Og. He says that even with all they have seen, the LORD has yet to give them the understanding to take it in (29:1-9). Leaders, families and resident foreigners all stand before the LORD to enter the covenant. It includes those who are absent as well (29:10-15). Moses warns that anyone who turns to other gods and assumes they will be safe will face the covenant’s curses. If Israel abandons the covenant, later generations and people from other nations will see the ruined land and hear why the LORD drove its people out. Moses says that what the LORD has revealed belongs to Israel and their children so they can keep the law (29:16-29). If Israel remembers these words in exile and returns to the LORD with all their heart and soul, he will gather them from the nations and bring them home. The LORD will circumcise their hearts so they can love him and live (30:1-10). Moses says the command is within reach. The word is already in their mouths and hearts so they can act on it (30:11-14). With heaven and earth as witnesses, Moses sets life and death before Israel. He calls them to choose life by loving the LORD, obeying him and holding fast to him (30:15-20).',
      understand: {
        keywords: [
          { term: 'secret things', meaning: 'The Hebrew word means what is hidden, and the line (29:29) contrasts what God has kept to himself with what he has made known so that his people may act on it. It has been used for many centuries to speak of the limits of what a reader can know.' },
          { term: 'circumcise the heart', meaning: 'A figure for a change within the person. In 10:16 Moses calls Israel to give up its stubbornness. In 30:6 the LORD changes their hearts so they can love him fully.' },
          { term: 'turn your captivity', meaning: 'To release a people from captivity and restore them (30:3). Here the LORD promises to gather Israel from the nations and bring them back to their land (30:3-5).' }
        ],
        views: [
          { name: 'The word near you', summary: 'Moses says that the commandment is within reach (30:11–14). In the Talmud’s story about an oven, Rabbi Yehoshua answers a heavenly voice by quoting “It is not in heaven.” Rabbi Yirmeya explains that the Torah has already been given and the judges are to follow the majority (Bava Metzia 59b). Paul uses the passage to speak of Christ and the word of faith (Romans 10:6–10).' },
          { name: 'Exile and return, from where?', summary: 'Moses speaks of being scattered among the nations and of returning (30:1-5). Jewish and Christian tradition have read this as spoken by Moses before the event, and many have seen it fulfilled in the return from Babylon and in later hopes of return. Many modern scholars think the passage was shaped in or after the exile, speaking to people already scattered. The text itself says only that Moses speaks to the people on the plains of Moab.' },
          { name: 'Choice, and a heart the LORD gives', summary: 'The chapter says that the choice is set before the people (30:19), and that the LORD himself will circumcise their hearts to love him (30:6), and earlier that he had not yet given them a heart to know (29:4). Jewish and Christian traditions have thought differently about how choice and grace fit together, and some Christian traditions disagree with each other. The text sets the two side by side and does not explain how they fit.' }
        ]
      },
      connect: [
        { ref: 'Romans 10:5-13', why: 'Paul quotes 30:12-14 about the word being near, and applies it to the word of faith in Christ.' },
        { ref: 'Joshua 24:14-24', why: 'At Shechem Joshua sets a choice before Israel, “choose today whom you will serve,” which echoes 30:19.' },
        { ref: 'Jeremiah 31:31-34', why: 'A later prophet speaks of a new covenant written on the heart, which readers have set beside 30:6.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'god'],
      historyIds: ['centralised-worship-and-josiah']
    },
    {
      id: 'joshua-song-blessing',
      era: 'covenant-and-farewell',
      book: 'Deuteronomy',
      order: 111,
      title: 'Joshua, the Song and the Blessing',
      ref: 'Deuteronomy 31:1-33:29',
      quote: 'Be strong and courageous',
      bibleDate: 'Moses says, “I am one hundred twenty years old today” (31:2)',
      approxDate: null,
      mood: { skyTop: '#161826', skyBottom: '#8a5a50', hill: '#08080f', stars: 0.5, sun: false },
      bridge: 'Moses has called Israel to choose life by loving and obeying the LORD (Deuteronomy 30:19-20). He now tells the people that Joshua will lead them across the Jordan (Deuteronomy 31:1-8).',
      summary: 'Moses tells Israel that he is 120 years old and the LORD has said he will not cross the Jordan. He tells Israel to take courage because the LORD will go ahead of them, and he encourages Joshua before the whole people (31:1-8). Moses gives the law to the priests and elders and tells them to read it aloud every seventh year during the Feast of Booths, so everyone, including children and resident foreigners, can learn it (31:9-13). At the Tent of Meeting, the LORD appears in a pillar of cloud and tells Moses that Israel will turn to other gods after his death. Moses writes and teaches a song that will testify against Israel when trouble comes. The LORD commissions Joshua to lead Israel into the land (31:14-23). Moses tells the Levites to place the book of the law beside the ark as a witness (31:24-30). The song calls heaven and earth to listen and praises the LORD as the faithful and just Rock. It recalls how he cared for Israel in the wilderness like an eagle for its young, and how Israel grew prosperous and turned to other gods (32:1-18). The LORD threatens disaster, then shows compassion when his people’s strength is gone. The song ends with the LORD avenging his servants and making atonement for his land and people (32:19-43). Moses and Joshua recite the song, and Moses tells Israel to teach their children to keep the law because their life depends on it (32:44-47). The LORD tells Moses to climb Mount Nebo to see the land and die there. As with Aaron, Moses failed to uphold the LORD’s holiness at Meribah Kadesh (32:48-52). Before he dies, Moses blesses Israel. The blessing opens with the LORD coming from Sinai, speaks of the tribes without naming Simeon, and ends by calling Israel happy because the LORD saves and protects them (33:1-29).',
      understand: {
        keywords: [
          { term: 'the Song of Moses', meaning: 'Deuteronomy 32:1-43, a poem Moses is told to teach Israel to witness against it. A different song of Moses, at the sea, is in Exodus 15.' },
          { term: 'Jeshurun', meaning: 'A poetic name for Israel (32:15, 33:5, 33:26), often taken to mean “upright one.” It is used in the song and the blessing, and in Isaiah 44:2.' },
          { term: 'the man of God', meaning: 'The title given to Moses in 33:1, at the head of his blessing. The book of Joshua also calls Moses the servant of the LORD, as 34:5 does.' }
        ],
        views: [
          { name: 'The nations and the sons of God (32:8-9)', summary: 'In the Hebrew text that this site follows, the Most High set the bounds of the nations “according to the number of the children of Israel” (32:8). A Dead Sea Scrolls copy has “sons of God,” and Greek copies read “sons of God” or “angels of God.” On those readings, some scholars understand the song to describe the nations assigned to heavenly beings and Israel as the LORD’s own portion (32:9). Many scholars hold that the scroll reading is older and the Hebrew text was changed later; others defend the Hebrew text. The History item on the Song and the sons of God sets out the evidence, and this site does not choose.' },
          { name: '“Vengeance is mine”', summary: 'The song says that vengeance and recompense belong to the LORD (32:35). In the New Testament it is quoted in Romans 12:19 and Hebrews 10:30, in Romans to forbid personal revenge and in Hebrews as a warning. The text in Deuteronomy is about the LORD’s own justice and his people’s enemies, and later Christians and Jews have read it differently.' },
          { name: 'The tribes in the blessing', summary: 'Simeon is the only tribe not named in the blessing. Readers have said that Simeon’s land lay inside Judah’s (Joshua 19:1), or that it recalls Jacob’s words about Simeon and Levi in Genesis 49:5-7, or that a name dropped out. The text gives no reason.' }
        ]
      },
      connect: [
        { ref: 'Joshua 1:1-9', why: 'The LORD tells Joshua after Moses’ death, “Be strong and courageous,” in words that echo 31:6-8.' },
        { ref: 'Genesis 49:1-28', why: 'The blessing of Jacob on his twelve sons, which readers compare with Moses’ blessing of the tribes.' },
        { ref: 'Romans 12:19', why: 'Paul quotes the line “Vengeance belongs to me; I will repay,” from the Song of Moses.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'The Dead Sea Scroll 4QDeut-j reads “sons of God” in Deuteronomy 32:8, where the Hebrew text behind the WEB reads “children of Israel.” Greek Septuagint manuscripts have “angels of God” or “sons of God.” Ronald Hendel argues that a copyist changed an older reading to avoid suggesting that other gods exist. Others defend “children of Israel” as the older reading. The surviving manuscripts show that the verse circulated in more than one form. This account comes from reference summaries.' },
        { kind: 'ane', confidence: 'low', text: 'Deuteronomy 33:2 describes the LORD coming from Sinai and shining out from Seir and Mount Paran, and Habakkuk 3:3 names Teman and Paran in the same way. At Kuntillet Ajrud, a desert site in the Sinai, texts from about the early eighth century BC call on “YHWH of Teman” and “YHWH of Samaria”, and one jar inscription reads “I have blessed you by YHWH of Teman and his asherah”. Some scholars read Teman, “the south”, as linking the inscription with these poems and as showing that some Israelites placed the LORD’s home in the southern desert. Others reply that such place-names are common for many gods, and the Biblical Archaeology Society notes that the readings of the site remain uncertain, including the meaning of “asherah”. The inscription does not show where the LORD was first worshipped. This item rests on reference summaries and journal abstracts, not on the excavation reports.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'joshua', 'god'],
      historyIds: ['song-of-moses-and-the-sons-of-god']
    },
    {
      id: 'death-of-moses',
      landmark: true,
      era: 'covenant-and-farewell',
      book: 'Deuteronomy',
      order: 112,
      title: 'The Death of Moses',
      ref: 'Deuteronomy 34:1-12',
      quote: 'no man knows where his tomb is to this day',
      bibleDate: 'On Mount Nebo, at the end of the forty years (34:1)',
      approxDate: null,
      mood: { skyTop: '#0f1320', skyBottom: '#d0a46a', hill: '#06070b', stars: 0.5, sun: true },
      bridge: 'After blessing the tribes, Moses climbs Mount Nebo as the LORD directed, to see the land Israel is about to enter (Deuteronomy 32:48-52, 33:1-29, 34:1-4).',
      summary: 'Moses climbs Mount Nebo from the plains of Moab and reaches the top of Pisgah opposite Jericho. The LORD shows him the land, from Gilead to Dan, west to the sea and south to Zoar. The LORD tells Moses that this is the land he promised to Abraham, Isaac and Jacob. Moses can see it, but he will not cross into it (34:1-4). Moses dies in Moab as the LORD said. The account says he was buried in the valley opposite Beth Peor and that no one knows where his grave is. He was 120 years old when he died and still had his sight and strength. Israel mourns him for thirty days on the plains of Moab (34:5-8). Joshua son of Nun is full of wisdom because Moses laid his hands on him, and Israel listens to Joshua (34:9). The book closes by saying that no prophet has arisen in Israel like Moses, whom the LORD knew face to face. It remembers the signs the LORD sent him to perform in Egypt and the deeds Moses did before Israel (34:10-12).',
      understand: {
        keywords: [
          { term: 'Nebo and Pisgah', meaning: 'Nebo is a mountain in Moab, in the range called Abarim (32:49), and Pisgah is its top. The account describes Moses seeing an expanse that includes the western sea and lands on both sides of the Jordan. The History item on the plains of Moab says where the sites are usually placed.' },
          { term: 'to this day', meaning: 'The phrase “to this day” in 34:6 means the writer is looking back from a later time. Readers have explained this in different ways, as described below.' },
          { term: 'face to face', meaning: 'The LORD knew Moses face to face (34:10). Exodus 33:11 compares their conversation to speaking with a friend. Numbers 12:6-8 describes the LORD speaking to Moses “mouth to mouth,” more directly than to other prophets.' }
        ],
        views: [
          { name: 'Who wrote the last verses?', summary: 'The Talmud preserves two readings of the last eight verses. Rabbi Yehuda, or according to another attribution Rabbi Nehemya, says Joshua wrote them. Rabbi Shimon says God dictated them to Moses, who wrote them in tears (Bava Batra 15a). Modern scholars often understand the references to Moses’ grave and to the prophets since his death as the words of a narrator looking back. The text leaves the narrator unnamed.' },
          { name: 'No prophet like Moses', summary: 'Deuteronomy 34:10 says that no prophet like Moses had arisen in Israel since his death. Maimonides’ seventh principle of faith describes Moses as greater than all the other prophets (Commentary on Mishnah Sanhedrin 10:1). Acts 3:22–26 applies the promise of a prophet like Moses in 18:15 to Jesus, and Hebrews 3:1–6 says Jesus is worthy of greater glory than Moses.' },
          { name: 'Why Moses does not enter', summary: 'The reason is given differently in the book. Moses says the LORD was angry with him “for your sakes” (1:37, 3:26), and the LORD says Moses trespassed at the waters of Meribah (32:51), which Numbers 20:12 describes as a failure to trust and to treat the LORD as holy. The text does not harmonise the accounts, and readers have long discussed why so great a leader should be kept from the land.' }
        ]
      },
      connect: [
        { ref: 'Joshua 1:1-2', why: 'The first words of the next book: after the death of Moses the LORD tells Joshua to arise and cross the Jordan.' },
        { ref: 'Matthew 17:1-3', why: 'Moses and Elijah appear with Jesus on the mountain, which is a Christian reading of how Moses is remembered.' },
        { ref: 'Numbers 27:12-23', why: 'The LORD first tells Moses to go up Mount Abarim to see the land, and has him lay his hand on Joshua.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Siyagha, the peak with the Byzantine Memorial Church of Moses, is the traditional Mount Nebo lookout. The town of Nebo named in Numbers 32:3, 32:38 is usually identified with Khirbet al-Mukhayyat, about two and a half kilometres to the south-east. The ninth-century BC Mesha Stele records King Mesha of Moab taking Nebo from Israel. The inscription attests the town’s name, and the location of Moses’ grave remains unknown (34:6). This account comes from reference summaries.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'joshua', 'god'],
      historyIds: ['plains-of-moab-and-nebo']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
