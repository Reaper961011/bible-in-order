(function () {
  // Moments of Exodus 25-40 (era: tabernacle): the plans for the tent, the golden calf, the renewed covenant and the finished tabernacle.
  // Loaded after data/moments.js; see index.html. Same rules as moments-exodus-egypt.js.
  const moments = [
    {
      id: 'tabernacle-plans',
      era: 'tabernacle',
      book: 'Exodus',
      order: 61,
      title: 'The Plans for the Tabernacle',
      ref: 'Exodus 25:1-31:18',
      quote: 'that I may dwell among them',
      bibleDate: 'Forty days and forty nights on the mountain (24:18)',
      approxDate: null,
      mood: { skyTop: '#1a1810', skyBottom: '#b89a5a', hill: '#0e0c08', stars: 0.15, sun: true },
      bridge: 'Israel has agreed to obey the LORD’s commands and sealed the covenant with blood. Moses and the leaders have eaten in God’s presence (Exodus 24:1-11). Moses sets out with Joshua, then enters the cloud on Mount Sinai, where he spends forty days and nights (Exodus 24:12-18).',
      summary: 'The LORD tells Moses to collect materials from everyone willing to give and make a sanctuary where he can dwell among the Israelites. He shows Moses the pattern for the tabernacle and its furnishings. The ark is a wooden chest covered in gold that will hold the stone tablets. Its gold lid, called the mercy seat, has two winged figures called cherubim. The LORD will meet Moses above the lid, between them. A curtain will separate the ark from the rest of the tent, where the table for the bread and the gold lampstand will stand. The altar for burnt offerings will stand in the courtyard. Aaron and his sons will serve as priests after seven days of consecration. Aaron’s priestly garments include a breastpiece with twelve stones bearing the tribes’ names. The LORD gives instructions for morning and evening sacrifices, an incense altar, a payment of half a shekel from each man counted in a census, a basin for washing, and oil and incense reserved for worship. The LORD fills Bezalel of Judah with his Spirit and appoints Oholiab of Dan and other skilled workers to help him. He tells Israel to keep the Sabbath as a lasting sign between them and gives Moses the two stone tablets, written with the finger of God.',
      understand: {
        keywords: [
          { term: 'the pattern', meaning: 'God says that Moses is to make the tabernacle and all its furniture “after the pattern” he is shown (25:9, 25:40). Hebrews 8:5 says it is a copy and shadow of heavenly things.' },
          { term: 'the ark and the mercy seat', meaning: 'The ark holds the testimony, the two tablets, and the cover on top is the mercy seat (25:17-22). The Hebrew word for it, kapporet, is usually linked to the verb kaphar, which is used of atonement; God says he will meet Moses and speak with him from between the two cherubim.' },
          { term: 'filled with the Spirit of God', meaning: 'Bezalel is said to be filled with the Spirit of God (31:3), and the gift named is skill in craft. Oholiab is named to help him.' },
          { term: 'the Sabbath as a sign', meaning: 'The long plans for the tent end with the Sabbath (31:12-17). It is called a sign between God and Israel for all generations, and it ties the tabernacle to the creation pattern of six days and a seventh.' }
        ],
        views: [
          { name: 'The tabernacle as Eden restored', summary: 'Some readers see the tabernacle as a return to Eden. They point to images the stories share, including gold, cherubim and God’s presence with people, and see a tree in the shape of the lampstand.' },
          { name: 'The tabernacle as a pointer to Christ', summary: 'Christian readers have seen in the tent a pointer to Christ: John 1:14 says the Word “tabernacled” among us, and Hebrews 9 reads the tent, the priesthood and the blood in light of his work. Jewish readers see the tabernacle as the place of God’s presence among Israel.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 8:1-5', why: 'The writer says the priests serve in a copy and shadow of the heavenly things, and quotes God’s words to Moses to make everything by the pattern shown on the mountain.' },
        { ref: 'John 1:14', why: 'The Word became flesh and “dwelt” among us; the verb is related to the word for tent, and readers have heard in it an echo of the tabernacle.' },
        { ref: '1 Kings 8:10-13', why: 'When Solomon’s temple is finished, a cloud fills the house of the LORD, as it filled the tabernacle at the end of Exodus (40:34-35).' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Alan Millard has pointed out that Tutankhamun’s tomb held four gold-plated wooden shrines, each fitting inside the next and made to be taken apart, and that Egyptian craftsmen had made portable shrines and pavilions for many centuries. A gilded Anubis shrine from the same tomb stands on a sledge with carrying poles. Exodus describes boards of acacia wood joined by tenons (Exodus 26:15-17) and an ark of acacia wood overlaid with gold and carried on poles through rings (Exodus 25:10-14). The comparison shows that gold-covered wooden shrines that could be taken down and carried were familiar craftsmanship in Egypt. It does not show that Israel copied them, and a royal tomb shrine is not the ark. This comparison follows Millard’s article and general summaries of the finds.' }
      ],
      entryIds: ['sabbath'],
      keyFigureIds: ['moses', 'aaron', 'bezalel', 'oholiab'],
      historyIds: ['tabernacle-materials', 'tent-shrines', 'priestly-dress']
    },
    {
      id: 'golden-calf',
      landmark: true,
      era: 'tabernacle',
      book: 'Exodus',
      order: 62,
      title: 'The Golden Calf',
      ref: 'Exodus 32:1-35',
      quote: 'These are your gods, Israel',
      bibleDate: 'When Moses delayed coming down from the mountain (32:1)',
      approxDate: null,
      mood: { skyTop: '#1c1014', skyBottom: '#9a4a2a', hill: '#0c0608', stars: 0.2, sun: true },
      bridge: 'The LORD has given Moses instructions for the sanctuary and its priests. He has named Bezalel and Oholiab to work on it and handed Moses two stone tablets (Exodus 31:1-18). Meanwhile Aaron and Hur are with the people below (Exodus 24:14).',
      summary: 'Moses has been on the mountain so long that the people gather around Aaron and tell him to make gods to go before them, because they do not know what has become of Moses. Aaron tells them to bring the gold earrings of their wives, sons and daughters. He melts the gold, shapes it with a tool into a calf, and the people say, “These are your gods, Israel, which brought you up out of the land of Egypt.” Aaron builds an altar in front of it and announces a feast to the LORD for the next day. They rise early, offer burnt offerings and peace offerings, sit down to eat and drink, and get up to play. On the mountain, God tells Moses to go down at once: his people have corrupted themselves and quickly turned away, and he says he will destroy them and make a great nation of Moses instead. Moses pleads with God to remember his promise to Abraham, Isaac and Israel, and the LORD relents from the harm he said he would do. Moses comes down carrying the two stone tablets. When he sees the calf and the dancing, his anger burns, and he throws the tablets down and breaks them at the foot of the mountain. He burns the calf, grinds it to powder, scatters the powder on the water and makes the people drink it. Then he asks Aaron what the people did to him that he brought such a great sin on them. Aaron answers that Moses knows how set on evil the people are: they asked him for gods, he told them to take off their gold, and when he threw it into the fire, “out came this calf.” Moses sees that the people are out of control, and stands at the gate of the camp and calls, “Whoever is on Yahweh’s side, come to me!” All the sons of Levi gather to him. He tells them the LORD’s command: each man is to take his sword and go through the camp from gate to gate, killing his brother, friend and neighbour. The Levites do it, and about three thousand men of the people die that day. Moses tells the Levites to set themselves apart to the LORD today, each at the cost of his own son and brother, so that the LORD may give them a blessing. The next day Moses tells the people they have sinned a great sin, and goes back up to the LORD to see whether he can make atonement. He confesses the sin and asks God to forgive them, and if he will not, to blot Moses’ own name out of the book he has written. The LORD answers that he will blot out of his book whoever has sinned against him. He tells Moses to lead the people on to the place he spoke of, with his angel going before them, but warns that when the day comes he will punish their sin. Then the LORD sends a plague on the people because of the calf Aaron made.',
      understand: {
        keywords: [
          { term: 'These are your gods', meaning: 'The people’s words (32:4) are close to words spoken in 1 Kings 12:28 when Jeroboam sets up calves at Bethel and Dan. In Exodus the calf is said to have brought them out of Egypt, which only the LORD did.' },
          { term: 'a feast to the LORD', meaning: 'Aaron proclaims “a feast to the LORD” (32:5). Readers differ on whether the calf was meant as another god, or as a seat or image of the LORD, and so a breach of the second commandment more than the first. The text calls it their sin either way.' },
          { term: 'broke the tablets', meaning: 'Moses throws down the tablets in anger and breaks them (32:19). Jewish and Christian readers have both seen this as the sign of a covenant broken, before the new tablets in chapter 34.' },
          { term: 'blot me out of your book', meaning: 'Moses offers to be blotted out of the book God has written if the people cannot be forgiven (32:32). Moses puts his own standing before God at stake as he asks God to spare Israel. In Romans 9:3, Paul likewise imagines being cut off for the sake of his people.' }
        ],
        views: [
          { name: 'The calf as an idol of a rival god', summary: 'Some readers take the people to be turning to another god, the way Israel was drawn to the gods of the nations, with the calf a common image for strength in the ancient world.' },
          { name: 'The calf as an image of the LORD', summary: 'Others note that Aaron says it is a feast to the LORD (32:5), and take the calf as a forbidden image of the LORD himself, which broke the command against images.' }
        ]
      },
      connect: [
        { ref: 'Deuteronomy 9:7-21', why: 'Moses recalls the calf at the end of the wilderness years, and says he fell down before the LORD forty days and nights, and that the LORD was angry with Aaron too.' },
        { ref: '1 Kings 12:28-30', why: 'King Jeroboam makes two golden calves at Bethel and Dan and says in almost the same words, “Look and behold your gods, Israel, which brought you up out of the land of Egypt!”' },
        { ref: 'Acts 7:39-41', why: 'Stephen says that the fathers refused to obey Moses and in their hearts turned back to Egypt, and made a calf and brought a sacrifice to the idol.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'In 1990 Lawrence Stager’s team at Ashkelon found a small bronze calf in a pottery shrine in a Middle Bronze Age layer (the 1600s to 1500s BC). Grooves in the bronze still hold silver, so it was once covered in a sheet of silver. The excavator compared the calf with images associated with El and Baal. Which deity, if any, it represented at Ashkelon is uncertain. Commentators draw a comparison with the molten calf of Exodus 32:4, but that is a comparison and not evidence of a direct link. The find shows that calf images were part of worship in the region. It does not show what Aaron’s calf looked like or where the idea came from.' }
      ],
      entryIds: [],
      keyFigureIds: ['aaron', 'moses', 'god'],
      historyIds: ['calves-and-bulls']
    },
    {
      id: 'glory-request',
      era: 'tabernacle',
      book: 'Exodus',
      order: 63,
      title: 'Show Me Your Glory',
      ref: 'Exodus 33:1-23',
      quote: 'My presence will go with you',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#16141c', skyBottom: '#8a7a9a', hill: '#0a0810', stars: 0.3, sun: false },
      bridge: 'The people have made and worshipped a golden calf, and Moses has broken the tablets, ground the calf to powder and called the Levites to his side (Exodus 32:19-29). He has gone up again to the LORD to ask forgiveness, and the LORD has sent a plague on the people (Exodus 32:30-35).',
      summary: 'God tells Moses to leave Sinai with the people for the land he promised to Abraham, Isaac and Jacob. He will send an angel ahead of them, but he will not go up among them himself, because they are a stiff-necked people and he might destroy them on the way. The people mourn and strip off their ornaments. Moses used to pitch a tent well outside the camp and call it the Tent of Meeting. Anyone who seeks the LORD goes out to it. When Moses goes in, the pillar of cloud comes down and stands at the door, and the LORD speaks with Moses face to face, as a man speaks to his friend. Moses’ servant Joshua does not leave the tent. Moses says to the LORD: you tell me to lead these people, but you have not told me whom you will send with me, though you have said you know me by name and that I have found favour with you. If I have found favour, show me your ways, and remember that this nation is your people. The LORD answers, “My presence will go with you, and I will give you rest.” Moses replies that if God’s presence does not go with them, they should not go up from here, for how else will anyone know that he and the people have found favour? The LORD agrees, because Moses has found favour with him and he knows him by name. Then Moses asks, “Please show me your glory.” God says he will make all his goodness pass in front of Moses and will proclaim his name, and that he will be gracious to whom he will be gracious. But no one can see his face and live. He will put Moses in a cleft of the rock and cover him with his hand until he has passed by, and then Moses may see his back.',
      understand: {
        keywords: [
          { term: 'the tent of meeting', meaning: 'The tent Moses used to pitch outside the camp to speak with God (33:7-11). Exodus also uses this name for the tabernacle (29:42, 40:34). This scene follows the golden calf episode.' },
          { term: 'face to face', meaning: 'The LORD speaks to Moses “face to face, as a man speaks to his friend” (33:11). Yet when Moses asks to see his glory, God says that no one can see his face and live (33:20). Numbers 12:6-8 says that God speaks to other prophets in visions and dreams, but to Moses “mouth to mouth, even plainly, and not in riddles.”' },
          { term: 'stiff-necked', meaning: 'A picture of an animal that refuses to be turned (33:3, 33:5, 34:9). It is the word God uses of the people after the calf, and Moses uses it in his own plea for them.' },
          { term: 'his back', meaning: 'Moses may see only God’s back as he passes (33:23). It is a way of saying that God’s glory is shown in part and that he cannot be seen in full.' }
        ],
        views: []
      },
      connect: [
        { ref: 'John 1:14-18', why: 'John says that the Word became flesh and dwelt among us, and that we have seen his glory, and that no one has seen God at any time; the only Son has made him known.' },
        { ref: '2 Corinthians 3:7-18', why: 'Paul writes of the glory on Moses’ face and says that, with unveiled face, we see the glory of the Lord and are changed into the same image.' },
        { ref: '1 Kings 19:9-13', why: 'At Horeb, Elijah shelters in a cave. The LORD tells him to stand on the mountain and passes by. After wind, earthquake and fire, Elijah hears a still small voice.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'joshua', 'god'],
      historyIds: ['tent-shrines']
    },
    {
      id: 'covenant-renewed',
      era: 'tabernacle',
      book: 'Exodus',
      order: 64,
      title: 'The Covenant Renewed',
      ref: 'Exodus 34:1-35',
      quote: 'merciful and gracious God, slow to anger',
      bibleDate: 'Forty days and forty nights on the mountain again (34:28)',
      approxDate: null,
      mood: { skyTop: '#161c26', skyBottom: '#c8b080', hill: '#0a0e14', stars: 0.15, sun: true },
      bridge: 'The LORD has agreed to go with Moses and the people. When Moses asks to see his glory, the LORD says that he will pass before Moses and proclaim his name (Exodus 33:14-19). He will shelter Moses in a crack in the rock, because no one can see his face and live (Exodus 33:20-23).',
      summary: 'The LORD tells Moses to cut two stone tablets like the ones he broke and promises to write the same words on them. Moses goes up Mount Sinai with the tablets. The LORD comes down in a cloud, passes in front of him and announces his name. He describes himself as merciful, slow to anger and faithful, forgiving sin and holding the guilty to account across generations. Moses bows, asks the LORD to go with this stubborn people, and asks him to forgive them and take them as his own. The LORD renews the covenant and promises to do wonders and drive out the people of the land. Israel must make no treaties with them, tear down their altars and worship no other god. The LORD tells Israel again to keep the Sabbath and the appointed festivals, to dedicate their firstborn and to bring the first of their harvest. Moses stays on the mountain forty days and nights without food or water. The account says that the words of the covenant, the Ten Commandments, are written on the tablets. When Moses comes down, his face shines because he has spoken with the LORD. Aaron and the Israelites are afraid to approach, but Moses calls them back and gives them the LORD’s commands. He wears a veil between these encounters and removes it to speak with the LORD and pass on his commands.',
      understand: {
        keywords: [
          { term: 'merciful and gracious', meaning: 'The LORD’s own description of himself (34:6-7), a central statement of his character in the Old Testament. It is quoted or echoed in Numbers 14:18, Nehemiah 9:17, Psalm 103:8, Joel 2:13 and Jonah 4:2.' },
          { term: 'visiting the iniquity', meaning: 'A hard phrase in verse 7: God’s mercy is to thousands, and his judgement reaches to the third and fourth generation. Readers differ on how to take it; Ezekiel 18 later insists that each person answers for his own sin.' },
          { term: 'the ten words', meaning: 'Exodus 34:28 calls the inscription “the ten words” in Hebrew, rendered “the ten commandments” in the WEB. The LORD promises to write the same words as before (34:1) and tells Moses to write down the covenant terms (34:27). The commands in 34:12-26 focus on worship and festivals.' },
          { term: 'his face shone', meaning: 'The Hebrew word for “shone” (qaran) is related to the word for a horn, and some old translations pictured Moses with horns. The verb is usually taken to mean that his face sent out rays of light, and the text says he wore a veil (34:29-35).' }
        ],
        views: []
      },
      connect: [
        { ref: 'Nehemiah 9:17-19', why: 'In the Levites’ prayer the people recall that God is ready to pardon, gracious and merciful, slow to anger, and did not forsake them even when they made a calf.' },
        { ref: 'Jonah 4:2', why: 'Jonah echoes God’s description of himself in Exodus 34:6. He says that he expected God, who is gracious and slow to anger, to spare Nineveh.' },
        { ref: '2 Corinthians 3:12-18', why: 'Paul writes of the veil on Moses’ face and says that when a person turns to the Lord, the veil is taken away.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'Exodus 34:26 repeats the law “You shall not boil a young goat in its mother’s milk” (also Exodus 23:19 and Deuteronomy 14:21). For much of the twentieth century it was explained as a ban on a Canaanite ritual, and a line in an Ugaritic text, KTU 1.23, was read as “cook a kid in milk”. Jacob Milgrom argued that the link does not hold: the Ugaritic line, even when its broken part is restored, mentions boiling something in milk and not in its mother’s milk, and what was boiled may have been a plant and not a kid. Ratner and Zuckerman published new photographs of the line in 1986 and reread it, and other scholars have read the biblical law as a rule of kindness to animals. The rabbis later made it the basis for keeping meat and milk apart. The Ugaritic line does not settle what the law was first aimed at. This item rests on reference pages and abstracts, not on the 1986 article, so what Ratner and Zuckerman concluded is not stated here.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'god'],
      historyIds: ['shining-face-and-horns']
    },
    {
      id: 'tabernacle-built',
      era: 'tabernacle',
      book: 'Exodus',
      order: 65,
      title: 'The Tabernacle Is Finished',
      ref: 'Exodus 35:1-40:38',
      quote: 'the cloud covered the Tent of Meeting',
      bibleDate: 'The first day of the first month in the second year (40:17)',
      approxDate: null,
      mood: { skyTop: '#1a1a22', skyBottom: '#d8c090', hill: '#0c0c12', stars: 0.1, sun: true },
      bridge: 'Moses has brought down new tablets after the LORD renewed the covenant. His face shines after speaking with the LORD, so he covers it when he is done speaking to the people (Exodus 34:27-35). The people can now build the sanctuary the LORD asked for, so that he can dwell among them (Exodus 25:8).',
      summary: 'Moses gathers Israel, reminds them to rest on the Sabbath and asks everyone willing to bring materials for the sanctuary. Men and women bring metal, fabric, wood and other supplies. Skilled women spin thread, and people bring so much that Moses tells them to stop. Bezalel and Oholiab work with the other craftspeople to make the tent, its furnishings, the courtyard and the priests’ garments. Moses inspects their work and blesses them for doing as the LORD commanded. On the first day of the first month of the second year, Moses sets up the tabernacle. He puts the tablets in the ark and sets it behind the curtain, arranges the bread on the table, lights the lamps and burns incense on the golden altar. He offers sacrifices at the entrance and sets out water for washing. Then the cloud covers the Tent of Meeting, and the LORD’s glory fills the tabernacle, so that Moses cannot enter. When the cloud lifts, the Israelites set out, and as long as it stays, they remain camped. The whole community sees the cloud by day and fire in it by night throughout their journeys.',
      understand: {
        keywords: [
          { term: 'the tabernacle', meaning: 'The Hebrew word mishkan means “dwelling place.” It is built as a portable tent so that God’s presence can go with the people (25:8-9). The same verb gives the word shekinah, which later Jewish writing used for God’s dwelling presence.' },
          { term: 'as the LORD had commanded Moses', meaning: 'A phrase repeated again and again in chapters 39 and 40, at the end of each piece of work. Some readers hear an echo of the creation story, where the work is finished and blessed (Genesis 1:31-2:3), since Moses also sees the finished work and blesses it (39:43).' },
          { term: 'the glory filled the tabernacle', meaning: 'The glory of the LORD fills the tent so that even Moses cannot enter (40:34-35). It ends the book with God’s visible presence among the people, as the LORD promised when he told Moses to build the sanctuary.' },
          { term: 'the second year', meaning: 'The tabernacle is set up about a year after the exodus (40:17; see 19:1). The book of Leviticus follows and takes place at the tent, and Numbers 1:1 begins in the second year on the first day of the second month.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Leviticus 1:1', why: 'The next book begins with the LORD calling Moses and speaking to him from the tent of meeting.' },
        { ref: '1 Kings 8:10-11', why: 'When Solomon’s temple is dedicated the cloud fills the house so that the priests cannot stand to minister, as in Exodus 40:35.' },
        { ref: 'Revelation 21:3', why: 'John hears a loud voice saying that the dwelling place of God is with man, and he will dwell with them; the Greek verb for dwelling is related to the word for a tent.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'bezalel', 'oholiab', 'god'],
      historyIds: ['tabernacle-materials', 'priestly-dress']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
