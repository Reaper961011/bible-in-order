(function () {
  // Moments of Exodus 1–15 (era: egypt). Loaded after data/moments.js and appended to BT.moments; see index.html.
  // Same rules as the Genesis files: `quote` is a short phrase from the World English Bible (the reader text), `bibleDate` uses the text’s own words,
  // `approxDate` stays null (the date of the exodus is debated, so no moment claims one), and `context` holds only outside-the-text notes that were checked.
  // History items are attached in Phase 3; the few already in data/history.js that fit are used here.
  const moments = [
    {
      id: 'new-king',
      era: 'egypt',
      book: 'Exodus',
      order: 43,
      title: 'A New King and a Growing People',
      ref: 'Exodus 1:1-22',
      quote: 'the more they multiplied',
      bibleDate: 'After Joseph and his generation died',
      approxDate: null,
      mood: { skyTop: '#2a2218', skyBottom: '#9a7a4a', hill: '#16110a', stars: 0.1, sun: true },
      bridge: 'Jacob dies in Egypt and is buried in Canaan (Genesis 49:29-50:14). Before Joseph dies at 110, he tells his brothers that God will bring them out of Egypt to the land promised to Abraham, Isaac and Jacob (Genesis 50:24-26). Exodus begins by naming the sons who came to Egypt with Jacob (Exodus 1:1-5).',
      summary: 'After Joseph, his brothers and their generation die, the Israelites multiply and spread throughout Egypt. A new king who did not know Joseph fears that they might join Egypt’s enemies in a war and escape. The Egyptians put overseers over the Israelites and force them to build the storage cities of Pithom and Raamses for Pharaoh. The Israelites keep multiplying, and the Egyptians subject them to harsh labour making bricks and working in the fields. Pharaoh orders the Hebrew midwives, Shiphrah and Puah, to kill boys at birth. They fear God and let the boys live, and God gives the midwives families of their own. Pharaoh then orders all his people to throw every newborn Hebrew boy into the Nile and let the girls live.',
      understand: {
        keywords: [
          { term: 'a king who did not know Joseph', meaning: 'Exodus does not name this king or say how many generations passed after Joseph (1:8). Which Pharaoh it was, and when, is debated; see the History tab and the note on the date of the exodus.' },
          { term: 'Hebrew', meaning: 'The word used for the people in the midwives’ story (1:15-19) and in other scenes with outsiders. The narrator also calls them the sons or people of Israel (1:7, 1:9).' },
          { term: 'Pithom and Raamses', meaning: 'Store cities the Israelites build for Pharaoh (1:11). Their locations and what their names might tell us about the date of the exodus are debated.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 15:13-14', why: 'God had told Abram that his descendants would be strangers in a land not theirs, be enslaved and afflicted four hundred years, and then come out with great possessions.' },
        { ref: 'Acts 7:17-19', why: 'Stephen retells this part of the story: the people grew as the time of the promise drew near, and a king who did not know Joseph dealt cunningly with them.' },
        { ref: 'Hebrews 11:23', why: 'The writer names the faith of Moses’ parents, who hid him because they saw he was a beautiful child and were not afraid of the king’s command.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['shiphrah', 'puah', 'pharaoh-of-the-exodus'],
      historyIds: ['goshen-and-avaris', 'exodus-date', 'bricks-and-foreign-labour']
    },
    {
      id: 'moses-born',
      era: 'egypt',
      book: 'Exodus',
      order: 44,
      title: 'Moses in the Basket',
      ref: 'Exodus 2:1-10',
      quote: 'I drew him out of the water',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#1a2a2a', skyBottom: '#8a9a6a', hill: '#0c1410', stars: 0.05, sun: true },
      bridge: 'Shiphrah and Puah have refused Pharaoh’s order to kill Hebrew boys at birth, and God has been good to them (Exodus 1:15-21). Pharaoh then orders all his people to throw newborn Hebrew boys into the Nile (Exodus 1:22).',
      summary: 'A Levite couple has a son. His mother sees that he is a fine child and hides him for three months. When she can hide him no longer, she seals a papyrus basket with tar and pitch, puts him inside and leaves the basket among the reeds at the Nile’s edge. The boy’s sister watches from a distance. Pharaoh’s daughter comes to bathe, spots the basket and sends a servant to fetch it. When she opens it, she sees the baby crying and takes pity on him. She recognises him as one of the Hebrew children. The boy’s sister offers to find a nurse and brings his own mother. Pharaoh’s daughter promises the mother wages to nurse him. When he is older, his mother brings him back to Pharaoh’s daughter, who takes him as her son and names him Moses, saying, “Because I drew him out of the water.”',
      understand: {
        keywords: [
          { term: 'the basket', meaning: 'The Hebrew word for Moses’ basket is tevah, which the Bible uses elsewhere only for Noah’s ark (Genesis 6-9). Both vessels are sealed and carry someone to safety through water. Some readers see this as an echo of Noah’s rescue.' },
          { term: 'Moses', meaning: 'Pharaoh’s daughter explains the name as “because I drew him out of the water” (2:10). The Hebrew verb for drawing out sounds like the name; scholars also note that the name resembles an Egyptian word meaning “born of” or “child,” found in names such as Thutmose. Some scholars see no conflict between the two; Exodus gives only the Hebrew explanation.' },
          { term: 'his sister', meaning: 'The text does not name her here. Exodus 15:20 calls Miriam the sister of Aaron, and 6:20 names Amram and Jochebed as the parents of Aaron and Moses, so many readers identify the watching sister as Miriam. That is an inference; Exodus 2 does not say it.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Exodus 6:20', why: 'Exodus 2 leaves the parents unnamed. This passage identifies them as Amram and Jochebed and says that Jochebed had two sons, Aaron and Moses.' },
        { ref: 'Acts 7:20-22', why: 'Stephen says Moses was beautiful before God, was nursed three months in his father’s house, and was educated in all the wisdom of the Egyptians.' },
        { ref: 'Genesis 6:14', why: 'The word for Moses’ basket (tevah) is otherwise used only for Noah’s ark, which is sealed with pitch (6:14).' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'jochebed', 'amram', 'miriam', 'pharaohs-daughter'],
      historyIds: []
    },
    {
      id: 'moses-midian',
      era: 'egypt',
      book: 'Exodus',
      order: 45,
      title: 'Moses Flees to Midian',
      ref: 'Exodus 2:11-25',
      quote: 'a foreigner in a foreign land',
      bibleDate: 'When Moses had grown up; many days later the king of Egypt died',
      approxDate: null,
      mood: { skyTop: '#2a1a14', skyBottom: '#c8905a', hill: '#1a100a', stars: 0.1, sun: true },
      bridge: 'After his mother nurses him, Moses becomes the son of Pharaoh’s daughter, who had rescued him from the Nile (Exodus 2:5-10). The story moves ahead to Moses as an adult. Hebrews 11:24-26 says he chose to share his people’s suffering.',
      summary: 'As an adult, Moses goes out to see his fellow Hebrews at work. When he sees an Egyptian beating one of them, he looks around, kills the Egyptian and hides the body in the sand. The next day Moses tries to stop a Hebrew man from striking another. The man asks who made Moses their judge and whether he means to kill him too. Moses realises that people know what he did. Pharaoh hears about it and tries to kill him, so Moses flees to Midian. At a well he helps the seven daughters of Reuel, the priest of Midian, after shepherds drive them away. Reuel welcomes Moses into his household, and Moses marries his daughter Zipporah. They have a son, Gershom, whose name recalls Moses’ life as a foreigner. In Egypt the king dies, and the Israelites cry out under slavery. God hears them, remembers his covenant with Abraham, Isaac and Jacob, and takes notice of their suffering.',
      understand: {
        keywords: [
          { term: 'Reuel and Jethro', meaning: 'The priest of Midian is called Reuel in 2:18 and Jethro in 3:1 and 18:1. Readers commonly take these as two names for one man; Exodus does not explain why. Numbers 10:29 names Hobab as a son of Reuel the Midianite and calls someone “Moses’ father-in-law,” and the Hebrew leaves open whether that is Hobab or Reuel; Judges 4:11 calls Hobab the father-in-law. So the identification is a common reading, not something the text states.' },
          { term: 'Midian', meaning: 'The land where Moses finds refuge; Genesis 25:2 makes Midian a son of Abraham by Keturah. Where it lay is discussed; it is usually placed east or southeast of the Sinai peninsula.' },
          { term: 'Gershom', meaning: 'Moses’ own explanation of the name is a play on the Hebrew for “foreigner” there (2:22). It shows how he sees his own place, a stranger first in Egypt and now in Midian.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Acts 7:23-29', why: 'Stephen says Moses was about forty years old when he visited his brothers, and that he supposed they would understand that God was giving them deliverance by his hand.' },
        { ref: 'Hebrews 11:24-27', why: 'The writer reads Moses’ choice to share ill-treatment with God’s people, rather than the passing pleasures of sin, as an act of faith.' },
        { ref: 'Exodus 18:1-4', why: 'Jethro hears what God has done for Israel and takes Zipporah and her two sons to Moses. The account repeats the explanation of Gershom’s name and gives the meaning of Eliezer’s.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Moses flees to “the land of Midian” and is taken in by “the priest of Midian” (Exodus 2:15-16). Excavators at Qurayyah, a large walled oasis in north-west Saudi Arabia, say it may have been a centre of the land of Midian, but the link between the site and the Midianites of the Bible is unconfirmed. The site made the painted pottery once called Midianite and now called Qurayyah Painted Ware; tests on its clay show it was made there and traded north into the southern Levant, and it turns up at Timna. Its dating is still debated. The pottery shows a settled, trading people in that region. It does not show that Moses lived there or place Jethro, and the exact location meant by Midian in Exodus remains uncertain.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'jethro', 'zipporah', 'pharaoh-of-the-exodus'],
      historyIds: []
    },
    {
      id: 'burning-bush',
      landmark: true,
      era: 'egypt',
      book: 'Exodus',
      order: 46,
      title: 'The Burning Bush',
      ref: 'Exodus 3:1-4:17',
      quote: 'I AM WHO I AM',
      bibleDate: 'Not dated in the text; Moses is later said to be eighty when he speaks to Pharaoh (7:7)',
      approxDate: null,
      mood: { skyTop: '#1a1210', skyBottom: '#c8602a', hill: '#0e0806', stars: 0.2, sun: true },
      bridge: 'Moses has settled in Midian with his wife and son. Back in Egypt the king has died, and the Israelites cry out under slavery. God hears them and remembers his covenant with Abraham, Isaac and Jacob (Exodus 2:15-25).',
      summary: 'Moses is tending the flock of his father-in-law Jethro when he reaches Horeb, the mountain of God. The angel of the LORD appears in a bush that burns without being consumed. When Moses comes closer to look, God calls to him from the bush and tells him to take off his sandals because he is on holy ground. God identifies himself as the God of Abraham, Isaac and Jacob. The LORD has heard Israel’s cries. He promises to bring the Israelites to a good land and sends Moses to Pharaoh to lead them out of Egypt. Moses asks why he should be the one to go and what name he should give the Israelites. God promises to be with him, says “I AM WHO I AM,” and tells him to say that the LORD, the God of their ancestors, sent him. When Moses worries that the people will not believe him, God gives him three signs: a staff that becomes a snake, a hand that turns white with disease and is healed, and river water that will turn to blood when poured on dry ground. Moses says he struggles to speak and asks God to send someone else. The LORD is angry with him but appoints his brother Aaron to speak for him.',
      understand: {
        keywords: [
          { term: 'I AM WHO I AM', meaning: 'God’s answer to Moses’ question about his name (3:14). The Hebrew, ehyeh asher ehyeh, can also be read “I will be who I will be.” The next verse gives the name that English Bibles often print as the LORD in capitals, and the WEB prints as Yahweh (3:15). Its sound is close to a form of the verb “to be,” and what the connection means is discussed.' },
          { term: 'holy ground', meaning: 'The first use of the word “holy” for a place in the Bible. Moses is told to take off his sandals (3:5). The same command is given to Joshua in Joshua 5:15.' },
          { term: 'the angel of the LORD', meaning: 'Exodus says the angel of the LORD appeared in the flame (3:2), and in the next verse God calls to Moses from the bush. Readers differ on whether the angel is a messenger or a way God himself appears.' },
          { term: 'a land flowing with milk and honey', meaning: 'The first time the Bible uses this phrase (3:8). It describes the good and broad land God promises, and it returns again and again in the books that follow.' }
        ],
        views: [
          { name: 'The Christian reading', summary: 'Some Christian readers hear the voice from the bush as the voice of the Son before his birth; others take it as God speaking through his angel. Many also hear an echo of the name in Jesus’ “I am” sayings in John (for example John 8:58). Exodus itself speaks only of God and his angel.' },
          { name: 'The Jewish reading', summary: 'Jewish tradition treats the name as given for Israel to know and to hold in reverence. Out of reverence it is not spoken aloud in ordinary reading, and readers say Adonai, “my Lord,” in its place.' }
        ]
      },
      connect: [
        { ref: 'Acts 7:30-34', why: 'Stephen retells the scene and says the voice from the bush is the voice of the God of Abraham, Isaac and Jacob.' },
        { ref: 'Mark 12:26', why: 'Asked about the dead being raised, Jesus points to “the Bush,” where God calls himself the God of Abraham, Isaac and Jacob (Mark 12:26). In the next verse he concludes that God is God of the living.' },
        { ref: 'John 8:58', why: 'Jesus says, “Before Abraham came into existence, I AM.” Readers differ on how closely this echoes Exodus 3:14, and the Christian reading takes the echo as deliberate.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Temple lists from Soleb, under Amenhotep III, and Amarah West, under Ramesses II, both include a Shasu entry with the name Yhw. The Amarah West list also names a place often identified as Seir. The Shasu were nomadic herdsmen from the lands east and south of Egypt. Yhw is a place name in both lists. Raphael Giveon was the first to link it with the name of the God of Israel given in Exodus 3:15, and Michael Astour argued that its Egyptian spelling matches the Hebrew four-letter name very closely; if it is the same name, it is the earliest known writing of it. Others, such as Hen, hold that it is only a place name, whose location cannot be fixed, and who the Shasu were is also disputed. The lists record a name in use and do not mention Israel or Moses. The Amara West list may have drawn on the earlier Soleb list.' }
      ],
      entryIds: ['lord-god'],
      keyFigureIds: ['moses', 'aaron', 'god'],
      historyIds: ['name-of-god']
    },
    {
      id: 'before-pharaoh',
      era: 'egypt',
      book: 'Exodus',
      order: 47,
      title: 'Let My People Go',
      ref: 'Exodus 4:18-6:1',
      quote: 'Let my people go',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#241a18', skyBottom: '#8a5a3a', hill: '#120c0a', stars: 0.1, sun: true },
      bridge: 'At the burning bush, God sends Moses to bring Israel out of Egypt, gives him signs to show the people and appoints Aaron to speak for him (Exodus 3:10, 4:1-17). Moses asks Jethro to let him return to his people in Egypt (Exodus 4:18).',
      summary: 'Moses leaves Midian for Egypt with his wife Zipporah, their sons and the staff God told him to take. The LORD tells him that the men who wanted to kill him are dead. The LORD says he will harden Pharaoh’s heart so that Pharaoh refuses to let Israel go. He tells Moses to warn Pharaoh that Israel is God’s firstborn son. If Pharaoh refuses to let Israel go, God will kill Pharaoh’s firstborn son. At a lodging place on the way, the LORD seeks to kill someone. The WEB names Moses, while the Hebrew leaves the name unstated. Zipporah circumcises her son, casts the foreskin at his feet and calls him a bridegroom of blood. The LORD then lets him alone. Aaron meets Moses at the mountain of God. Together they gather Israel’s elders, and Aaron delivers the LORD’s message and performs the signs. The people believe and worship when they hear that the LORD has seen their suffering. Moses and Aaron ask Pharaoh to let Israel go into the wilderness to hold a feast to the LORD. Pharaoh refuses. He makes the Israelites gather their own straw for bricks while keeping the same daily quota. The Egyptian taskmasters beat the Israelite foremen, who blame Moses and Aaron. Moses asks why God sent him if his visit only made things worse. The LORD answers that Pharaoh will be compelled to drive Israel out.',
      understand: {
        keywords: [
          { term: 'the God of the Hebrews', meaning: 'What Moses and Aaron call the LORD when they first speak to Pharaoh (5:3). Pharaoh asks, “Who is Yahweh, that I should listen to his voice to let Israel go?” (5:2).' },
          { term: 'Israel is my firstborn son', meaning: 'God’s message to Pharaoh (4:22-23). It says why Israel matters to God and sets up the tenth plague, in which Egypt’s firstborn die. Hosea 11:1 also calls Israel God’s son.' },
          { term: 'Zipporah and the circumcision', meaning: 'The WEB names Moses as the person the LORD meets (4:24-26). The Hebrew uses pronouns that leave it unclear who is in danger and whose feet Zipporah touches with the foreskin. Some readers understand the danger to be to her son. The reason for the encounter is also unclear.' },
          { term: 'straw for bricks', meaning: 'Exodus says the Israelites were given straw for the bricks and are now made to find it themselves (5:7-8). A wall painting in the tomb of Rekhmire at Thebes shows foreign workers, including Semites and Nubians, making bricks under overseers; it does not name the Israelites.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Hosea 11:1', why: 'Hosea recalls God’s words: “When Israel was a child, then I loved him, and called my son out of Egypt.”' },
        { ref: 'Matthew 2:15', why: 'Matthew applies Hosea 11:1, itself looking back to the exodus, to Jesus’ return from Egypt.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'zipporah', 'pharaoh-of-the-exodus'],
      historyIds: ['pharaoh-and-the-gods', 'bricks-and-foreign-labour']
    },
    {
      id: 'i-am-the-lord',
      era: 'egypt',
      book: 'Exodus',
      order: 48,
      title: 'I Am the LORD',
      ref: 'Exodus 6:2-7:7',
      quote: 'I will take you to myself for a people. I will be your God',
      bibleDate: 'Moses is eighty and Aaron eighty-three when they speak to Pharaoh (7:7)',
      approxDate: null,
      mood: { skyTop: '#171220', skyBottom: '#6b4a2e', hill: '#0c0a0e', stars: 0.4, sun: false },
      bridge: 'Pharaoh’s refusal has made life harder for the Israelites. When Moses asks God why he sent him, the LORD says that Pharaoh will be compelled to drive Israel out (Exodus 5:22-6:1).',
      summary: 'The LORD tells Moses that he appeared to Abraham, Isaac and Jacob as God Almighty. He says they did not know him by his name, which the WEB renders as “Yahweh.” He has heard the Israelites groaning under slavery and remembers his covenant with their ancestors. He promises to free them from Egypt, take them as his people and give them the land he promised their ancestors. The Israelites are too discouraged by their harsh slavery to listen. Moses asks why Pharaoh would listen when his own people have not, and says that he is unfit to speak. The LORD charges Moses and Aaron with bringing Israel out. A family list identifies them as descendants of Levi and names their parents, Amram and Jochebed. When Moses again asks how Pharaoh will listen, the LORD tells him that Aaron will speak to Pharaoh on his behalf. The LORD will harden Pharaoh’s heart and perform signs and great acts of judgement so that the Egyptians know who brought Israel out. Moses is eighty and Aaron eighty-three when they speak to Pharaoh.',
      understand: {
        keywords: [
          { term: 'I am the LORD', entryId: 'lord-god', meaning: 'God repeatedly introduces what he will do by giving his name (6:2, 6:6, 6:7, 6:8 and 6:29). The WEB renders the name as Yahweh, and many Bibles print it as the LORD. The same words close the promise in 7:5, where Egypt will know that he is the LORD when he brings Israel out.' },
          { term: 'God Almighty', meaning: 'The name under which God says he appeared to Abraham, Isaac and Jacob (6:3). The Hebrew is El Shaddai, which Genesis uses, for example in God’s words to Abram (Genesis 17:1). The meaning of Shaddai is uncertain.' },
          { term: 'redeem', meaning: 'God says he will redeem Israel with an outstretched arm (6:6). The Hebrew word, ga’al, is used of a relative who buys back a family member from slavery or debt (Leviticus 25:47-49). Here God acts as the one who buys his people back.' },
          { term: 'the four promises', meaning: 'In 6:6–7 God promises to bring Israel out, free them from slavery, redeem them and take them as his people. Verse 8 adds the promise of the land. One explanation in the Jerusalem Talmud links these four promises to the four cups at the Passover meal, while the same passage gives other explanations (Pesachim 10:1).' },
          { term: 'uncircumcised lips', meaning: 'Moses’ own words for himself (6:12, 6:30). The text does not say what the difficulty is; in 4:10 he calls himself slow of speech. “Uncircumcised” is used of the ear in Jeremiah 6:10 and of the heart in Leviticus 26:41, so it seems to mean not fit or not open for the task.' },
          { term: 'a God to Pharaoh', meaning: 'God says he has made Moses as God to Pharaoh and Aaron his prophet (7:1). The meaning is that Moses will speak God’s word and Aaron will carry it, as 4:16 already says. It does not make Moses divine.' },
          { term: 'the heads of their fathers’ houses', meaning: 'A short genealogy (6:14-25) of the first three sons of Jacob, Reuben, Simeon and Levi. It stops at Levi and follows his line to Aaron and Moses, and gives the ages of Levi (137), Kohath (133) and Amram (137). Readers differ on whether it is complete or selective, which bears on how the 430 years of 12:40 is read.' }
        ],
        views: [
          { name: 'They knew the name, not what it meant', summary: 'Genesis has the fathers using the name; Abraham calls on it in Genesis 12:8. On this reading 6:3 means that they never saw God act under that name as the one who keeps his promise, which Israel is now about to see.' },
          { name: 'Two accounts of the name', summary: 'Critical scholars note that Genesis uses the name from its early chapters (Genesis 4:26), while Exodus 3 and 6 speak as if it were first made known to Moses. They take these as the accounts of different sources, set side by side in the final text.' },
          { name: 'A question, not a statement', summary: 'A few readers take the second half of 6:3 as a question: “and by my name Yahweh was I not known to them?” The Hebrew has no question word, which is why most do not read it that way.' }
        ]
      },
      connect: [
        { ref: 'Genesis 17:1', why: 'God introduces himself to Abram as God Almighty, the name under which Exodus 6:3 says he appeared to the ancestors of Israel.' },
        { ref: 'Exodus 3:13-15', why: 'At the burning bush God tells Moses to say that the LORD, the God of the fathers, has sent him, and that this is his name forever.' },
        { ref: 'Exodus 4:14-16', why: 'Aaron is first named as Moses’ spokesman, who will be a mouth for him, as 7:1-2 says again.' },
        { ref: 'Exodus 29:45-46', why: 'Of the tabernacle God says he will dwell among Israel and be their God, and they will know that he is the LORD who brought them out, taking up the words of 6:7.' }
      ],
      context: [
        { kind: 'ane', confidence: 'low', text: 'The family tree of Levi in Exodus 6:14-25 includes several names that are probably Egyptian. Phinehas, Aaron’s grandson (6:25), is an Egyptian name that was common from the end of the Eighteenth Dynasty, as the Egyptologist Alan Gardiner noted. Hophni, the name of a later priest (1 Samuel 1:3), has been derived from an Egyptian word, and Merari, a son of Levi (Exodus 6:16, 6:19), may also be Egyptian, though that one is less certain. Moses is the best-known case, and the moment on his birth treats the name in its Evidence tab. Some scholars, such as Richard Friedman and William Propp, have used these names to argue that the Levites included a group that had lived in Egypt. Others reply that Israelites could take Egyptian names through contact with Egypt, and that names do not show that anyone left Egypt in a body. The list gives no date for the names. This item rests on secondary articles and not on Gardiner’s own study.' }
      ],
      entryIds: ['lord-god'],
      keyFigureIds: ['moses', 'aaron', 'amram', 'jochebed'],
      historyIds: ['name-of-god', 'pharaoh-and-the-gods']
    },
    {
      id: 'nine-plagues',
      era: 'egypt',
      book: 'Exodus',
      order: 49,
      title: 'The First Nine Plagues',
      ref: 'Exodus 7:8-10:29',
      quote: 'my name may be declared throughout all the earth',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#1a1014', skyBottom: '#7a3a3a', hill: '#0c0608', stars: 0.2, sun: false },
      bridge: 'The LORD has told Moses that Aaron will speak for him and warned that Pharaoh will refuse to listen. The LORD will free Israel through signs and acts of judgement (Exodus 7:1-5). Moses and Aaron do as he commands (Exodus 7:6-7).',
      summary: 'The LORD tells Moses and Aaron what to do before Pharaoh. Aaron throws down his staff, and it becomes a snake. Pharaoh’s magicians do the same, but Aaron’s staff swallows theirs. Pharaoh refuses to listen. The LORD sends nine plagues. The Nile turns to blood, killing its fish and leaving the Egyptians unable to drink its water. Frogs cover the land, and Pharaoh promises to let Israel go if the LORD removes them. Once they die, he changes his mind. Aaron strikes the dust and it turns to lice, a sign the magicians cannot copy. Then flies swarm over Egypt except in Goshen, where Israel lives. A disease kills Egyptian livestock but spares Israel’s. Boils break out on people and animals. Before sending hail and lightning, the LORD warns the Egyptians to bring their people and livestock inside. The storm strikes those left in the fields and damages crops, but there is no hail in Goshen. Locusts eat what the hail left, and three days of darkness follow, while the Israelites have light at home. Pharaoh repeatedly refuses to release Israel. Pharaoh withdraws his promises when the plagues end, and the account also says that the LORD hardens his heart. After the darkness, Pharaoh says the people can go only if they leave their livestock. Moses refuses, and Pharaoh orders him away.',
      understand: {
        keywords: [
          { term: 'the finger of God', meaning: 'What Pharaoh’s own magicians say about the plague the WEB calls lice, when they cannot copy it (8:18-19). The Hebrew is literally “the finger of God,” and the WEB renders it “God’s finger.”' },
          { term: 'hardened heart', meaning: 'Exodus uses three different Hebrew words for the hardening. Pharaoh hardens his own heart (8:15, 8:32, 9:34), and the LORD is also said to harden it (9:12, 10:1). The LORD had told Moses beforehand that he would do so (4:21, 7:3).' },
          { term: 'sign and wonder', meaning: 'The plagues are called signs and wonders (7:3). They are meant to show who the LORD is, to Israel and to Egypt (7:5, 9:14-16).' },
          { term: 'Goshen', meaning: 'The region where the Israelites live. Goshen is explicitly spared the flies (8:22) and hail (9:26). The text says Israel’s livestock survive (9:4-7) and the Israelites have light at home (10:23). Genesis 47:6 puts Goshen in the best part of Egypt.' }
        ],
        views: [
          { name: 'Pharaoh hardened his own heart', summary: 'Some readers stress that the first hardenings are Pharaoh’s own choice, and that God’s hardening later confirms what he has already chosen. On this reading the story is about the guilt of Pharaoh.' },
          { name: 'God hardened Pharaoh’s heart', summary: 'Others stress that God announces the hardening beforehand (4:21, 7:3) and that Paul uses the story to speak of God’s freedom in mercy (Romans 9:17-18). On this reading the story is about God’s purpose, which includes Pharaoh’s refusal.' },
          { name: 'Both, as one story', summary: 'Many readers hold that Exodus presents both without resolving them, and that a human refusal and God’s purpose are told side by side. The history of the debate runs through Jewish and Christian commentary.' }
        ]
      },
      connect: [
        { ref: 'Romans 9:17-18', why: 'Paul quotes Exodus 9:16 and says God has mercy on whom he wills and hardens whom he wills.' },
        { ref: 'Exodus 12:12', why: 'God says that on the night of Passover he will execute judgments on all the gods of Egypt, which many readers take as a clue to what the plagues are aimed at.' },
        { ref: 'Psalm 78:43-51', why: 'The psalmist retells the plagues as part of Israel’s story, in a different order and with different details from Exodus.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'The Admonitions of Ipuwer is an Egyptian poem of lament in which a wise man describes a land in turmoil, including a line that the river is blood. Popular writers link it with the first plague (Exodus 7:20). The only surviving copy is from Egypt’s 19th Dynasty. The date of composition is uncertain, though its language and institutions suggest a late Middle Kingdom setting to some scholars. They read it as lament literature, not as a record of events, and it speaks of Asiatics arriving in Egypt, not leaving. The line about the river appears among descriptions of widespread disorder. The similarity to Exodus 7:20 does not identify either text with the same event.' },
        { kind: 'ane', confidence: 'low', text: 'When Aaron’s rod becomes a serpent and the magicians of Egypt do the same (Exodus 7:10-12), some commentators have pointed to Egyptian snake charmers. Snake charming was a well-known trade in Egypt, and snake-shaped wands of wood and bronze have been found. An older explanation says that a charmer can press a cobra’s neck so that it goes stiff like a stick. Scott Noegel argued in 1996 that this does not fit the text: the trick turns a snake into a staff and not the other way round, and Moses is told to pick up the serpent by the tail (4:4), which would not suit that method. He reads the Egyptian parallels as literary and not as a description of a stage trick. Exodus does not name the magicians. Paul names two, Jannes and Jambres, in 2 Timothy 3:8, and a pair of that name appears in later Jewish and Christian writings. None of this shows how the sign should be understood, and the text presents it as the work of the LORD. This item rests on summaries of the scholarship, not on Noegel’s article.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'pharaoh-of-the-exodus'],
      historyIds: ['pharaoh-and-the-gods']
    },
    {
      id: 'passover',
      landmark: true,
      era: 'egypt',
      book: 'Exodus',
      order: 50,
      title: 'The Passover and the Tenth Plague',
      ref: 'Exodus 11:1-12:36',
      quote: 'I will pass over you',
      bibleDate: 'The tenth day and the fourteenth day of the first month (12:2-6)',
      approxDate: null,
      mood: { skyTop: '#140c10', skyBottom: '#5a2030', hill: '#08040a', stars: 0.5, sun: false },
      bridge: 'During the plague of darkness, Pharaoh offers to let the people go if they leave their livestock behind. Moses refuses, and Pharaoh orders him away (Exodus 10:21-29). The LORD tells Moses that one more plague will make Pharaoh drive them out (Exodus 11:1).',
      summary: 'The LORD tells Moses that after one more plague Pharaoh will drive the Israelites out. Moses warns that at about midnight Egypt’s firstborn will die, human and animal, while Israel will be spared. The LORD makes this Israel’s first month of the year. On the tenth day each household is to choose a year-old male sheep or goat without defect, sharing with a neighbour if the household is too small. On the evening of the fourteenth they are to kill it, mark the sides and top of the doorway with its blood, and eat it roasted with unleavened bread and bitter herbs. They are to eat dressed for travel and stay indoors until morning. The blood marks the homes the LORD will pass over. Israel is to remember the day each year and eat unleavened bread for seven days, starting that evening. The people obey. At midnight the firstborn in Egypt die, from Pharaoh’s firstborn to the firstborn of a prisoner in the dungeon, as well as the firstborn of the livestock. Pharaoh tells Moses and Aaron to take the people and their flocks and go. The Egyptians urge them to leave quickly and give them the silver, gold and clothing they ask for.',
      understand: {
        keywords: [
          { term: 'Passover (pesach)', meaning: 'God says that when he sees the blood he will “pass over” the houses (12:13, 12:23, 12:27). The Hebrew verb pasach can mean pass over, spare or protect, and it gives the festival its name.' },
          { term: 'unleavened bread', meaning: 'Bread without yeast, eaten because they left in haste (12:34, 12:39). The Feast of Unleavened Bread lasts seven days, starting on the evening of the fourteenth in the first month (12:15-20).' },
          { term: 'firstborn', meaning: 'The last plague takes Egypt’s firstborn, as God had said Israel was his own firstborn son (4:22-23). Afterward the firstborn of Israel are set apart for God (13:1-2, 13:11-15).' },
          { term: 'memorial', meaning: 'The Passover is to be kept every year as a memorial for all generations, and parents are to explain it to their children (12:14, 12:26-27). Jewish households still retell it in the Seder meal.' }
        ],
        views: [
          { name: 'The Christian reading', summary: 'The New Testament calls Christ our Passover lamb (1 Corinthians 5:7) and the Lamb of God (John 1:29). In the first three Gospels the Last Supper is a Passover meal (Luke 22:7-20); John dates the meal differently. Exodus itself speaks of a household lamb and does not mention the Messiah.' },
          { name: 'The Jewish reading', summary: 'Jewish tradition keeps the Passover as the founding memory of freedom, and the Haggadah says that each person should see himself or herself as having come out of Egypt. The Seder retells the story in the order of its questions and symbols.' }
        ]
      },
      connect: [
        { ref: '1 Corinthians 5:7', why: 'Paul calls Christ the church’s Passover sacrifice and uses the image of removing old yeast to call for a change in conduct.' },
        { ref: 'Luke 22:7-20', why: 'Jesus eats the Passover with his disciples and gives the bread and cup a new meaning.' },
        { ref: 'Deuteronomy 16:1-8', why: 'Moses restates the Passover for the land: it is to be kept in the month of Abib, in the place the LORD will choose.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'Exodus names the store cities the Israelites built as Pithom and Raamses (Exodus 1:11), and says they set out “from Rameses” (12:37). Raamses is generally identified with Pi-Ramesses, the capital of Ramesses II at Qantir in the eastern Nile Delta. Mahmoud Hamza Ali identified Qantir as Pi-Ramesses in 1928, and later excavations there and at nearby Tell el-Dab‘a, the older city of Avaris, supported the identification. On the night of the tenth plague Pharaoh “called for Moses and Aaron by night” (12:31), but the text does not say in which city. If Raamses is Pi-Ramesses, it places one of the story’s locations in the eastern Delta. The identification alone gives no date for the exodus or name for the Pharaoh.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'aaron', 'pharaoh-of-the-exodus'],
      historyIds: ['passover-meal', 'passover-and-the-calendar', 'pharaoh-and-the-gods']
    },
    {
      id: 'leaving-egypt',
      era: 'egypt',
      book: 'Exodus',
      order: 51,
      title: 'Out of Egypt',
      ref: 'Exodus 12:37-13:22',
      quote: 'a pillar of cloud',
      bibleDate: 'After 430 years (12:40-41)',
      approxDate: null,
      mood: { skyTop: '#161a26', skyBottom: '#b08a5a', hill: '#0c0e14', stars: 0.4, sun: true },
      bridge: 'After the death of Egypt’s firstborn, Pharaoh tells Moses and Aaron to take the people and their livestock and leave (Exodus 12:29-32). The Egyptians urge them to hurry and give them the silver, gold and clothing they ask for (Exodus 12:33-36).',
      summary: 'The Israelites leave Rameses for Succoth. Exodus counts about six hundred thousand men on foot, besides children, and says that others join them, along with large flocks and herds. They bake unleavened bread from the dough they brought because they were made to leave before it could rise. Exodus counts four hundred and thirty years in Egypt and sets apart the night of departure for remembrance. The LORD gives further rules for the Passover. A foreign resident who wants to keep it can take part if all the males in his household are circumcised. The LORD claims Israel’s firstborn as his own. Moses tells the people to give him the firstborn male animals, with a separate rule for donkeys, and to redeem their firstborn sons. They are to tell their children how the LORD brought them out when they explain these practices and the Feast of Unleavened Bread. Moses takes Joseph’s bones, as Joseph had made the Israelites swear to do. God leads the people through the wilderness towards the Red Sea because they might turn back to Egypt if they meet war on the shorter road. They camp at Etham. The LORD leads them in a pillar of cloud by day and gives them light in a pillar of fire by night.',
      understand: {
        keywords: [
          { term: 'six hundred thousand', meaning: 'The count of men on foot (12:37); Numbers 1:46 gives a total of 603,550. Readers differ on how to take it. A minority of scholars propose that the Hebrew word for “thousand” (eleph) can also mean a clan or military unit, which would give a far smaller total; most keep “thousand” and discuss whether the figure is meant literally.' },
          { term: 'four hundred and thirty years', meaning: 'The time the Israelites lived in Egypt (12:40-41). The Hebrew text, which the WEB follows, says “in Egypt.” The Septuagint and the Samaritan Pentateuch add Canaan (“in Egypt and in the land of Canaan,” or in the reverse order), which some read as counting the patriarchs’ years too, and so a shorter stay in Egypt. Paul reckons four hundred and thirty years from the promise to the law (Galatians 3:17).' },
          { term: 'a mixed multitude', meaning: 'Others who go up with the Israelites (12:38). The text does not say who they were; later Numbers 11:4 speaks of a rabble among them who craved other food, which some readers link with this group.' },
          { term: 'the bones of Joseph', meaning: 'Joseph had made the sons of Israel swear that God would visit them and that they would carry his bones up from Egypt (Genesis 50:25). Exodus records that Moses did it (13:19); Joshua 24:32 says they were buried at Shechem.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Genesis 50:24-25', why: 'Joseph’s last words: God will surely visit you, and you shall carry up my bones from here.' },
        { ref: 'Galatians 3:17', why: 'Paul counts four hundred and thirty years from the promise to Abraham to the giving of the law.' },
        { ref: 'Numbers 33:3-5', why: 'Moses’ later list of the Israelites’ stages begins with the journey from Rameses to Succoth, on the day after the Passover.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'joseph'],
      historyIds: ['exodus-date', 'passover-and-the-calendar']
    },
    {
      id: 'red-sea',
      landmark: true,
      era: 'egypt',
      book: 'Exodus',
      order: 52,
      title: 'Crossing the Sea',
      ref: 'Exodus 14:1-31',
      quote: 'Stand still, and see',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#0e1626', skyBottom: '#4a6a8a', hill: '#080c14', stars: 0.5, sun: false },
      bridge: 'The LORD has led the Israelites into the wilderness in a pillar of cloud by day and fire by night (Exodus 13:17-22). He tells them to turn back and camp by the sea, where Pharaoh will think they are trapped (Exodus 14:1-4).',
      summary: 'The LORD tells Moses to have the Israelites turn back and camp by the sea, near Pihahiroth. Pharaoh will think they are trapped, and the LORD will harden his heart so that he pursues them. Pharaoh and his servants regret losing the Israelites’ labour, and Pharaoh pursues them with his army and chariots. Trapped between the army and the sea, the Israelites cry out to the LORD and tell Moses they would rather have stayed in Egypt. Moses tells them to stand firm and trust the LORD to fight for them. The LORD tells Moses to send the people forward and stretch his hand over the sea. The angel of God and the pillar of cloud move behind Israel, keeping the camps apart all night. The LORD drives the sea back with a strong east wind, and the Israelites cross on dry ground with water on both sides. The Egyptian army follows. The LORD throws the army into confusion, and the Egyptians try to flee. At God’s command Moses stretches out his hand again. The sea returns and covers everyone in Pharaoh’s army who followed Israel into it. When the Israelites see the Egyptians dead on the shore, they fear the LORD and put their trust in him and in Moses.',
      understand: {
        keywords: [
          { term: 'Red Sea (yam suph)', meaning: 'The Hebrew name yam suph is often understood as “Sea of Reeds.” The Greek Old Testament translated it as “Red Sea,” as many later Bibles do. The name alone leaves the crossing open to several proposed locations.' },
          { term: 'dry ground', meaning: 'The Hebrew word for the dry ground in this chapter (yabbashah) is the word used for the dry land that appears at creation (Genesis 1:9-10). Some writers see the crossing as an echo of creation.' },
          { term: 'the east wind', meaning: 'God drives the sea back by a strong east wind all night (14:21). The text says both that the wind did it and that the waters stood as a wall on right and left (14:22).' },
          { term: 'the salvation of the LORD', meaning: 'What the people are told to see (14:13). The word “salvation” here is about being delivered from danger, and the rest of the Bible keeps returning to this event when it speaks of salvation.' }
        ],
        views: [
          { name: 'The crossing as a miracle', summary: 'Many Jewish and Christian readers take the text as it stands: God divided the sea and Israel crossed between walls of water (14:22, 14:29), while the Egyptian forces that pursued them into the sea drowned.' },
          { name: 'The crossing as a use of natural forces', summary: 'Other readers start with the strong east wind the LORD sends (14:21) and propose that it exposed a crossing in shallow water at the right moment.' },
          { name: 'Where it happened', summary: 'The route and the place are unknown. Proposals include the northern Gulf of Suez, the Bitter Lakes region and Lake Timsah, and the Gulf of Aqaba. The text names Pi Hahiroth, Migdol and Baal Zephon (14:2), and none of the three has been located for certain.' }
        ]
      },
      connect: [
        { ref: 'Hebrews 11:29', why: 'The writer says that by faith they passed through the Red Sea as on dry land, while the Egyptians were drowned when they tried the same.' },
        { ref: '1 Corinthians 10:1-2', why: 'Paul says that all our fathers were under the cloud and all passed through the sea, and were baptized into Moses in the cloud and in the sea.' },
        { ref: 'Psalm 106:9-12', why: 'The psalm remembers that God rebuked the Red Sea and led them through the deep, and that then they believed his words and sang his praise.' }
      ],
      context: [],
      entryIds: [],
      keyFigureIds: ['moses', 'pharaoh-of-the-exodus', 'god'],
      historyIds: ['chariots-of-the-late-bronze-age']
    },
    {
      id: 'song-at-the-sea',
      era: 'egypt',
      book: 'Exodus',
      order: 53,
      title: 'The Song at the Sea',
      ref: 'Exodus 15:1-21',
      quote: 'my strength and song',
      bibleDate: 'Not dated in the text',
      approxDate: null,
      mood: { skyTop: '#1a2236', skyBottom: '#d0a06a', hill: '#0c1020', stars: 0.2, sun: true },
      bridge: 'The sea has closed over the Egyptian forces. When the Israelites see the Egyptians dead on the shore, they put their trust in the LORD and in Moses (Exodus 14:26-31).',
      summary: 'Moses and the Israelites sing to the LORD for saving them at the sea. The song recalls how Pharaoh’s forces meant to overtake Israel and divide the plunder. At the LORD’s breath the waters piled up, and at his wind they swept over the chariots and their riders. The song asks who among the gods can compare with the LORD in holiness and power. It praises him for leading the people he rescued, describes the fear of the surrounding peoples, and looks ahead to the LORD settling Israel on his mountain, where he will reign forever. The prophet Miriam, Aaron’s sister, takes a tambourine. The women follow her with tambourines and dancing, and she leads them in the song’s opening refrain about the horse and its rider thrown into the sea.',
      understand: {
        keywords: [
          { term: 'Who is like you among the gods', meaning: 'The question praises the LORD as beyond comparison (15:11). It follows the Passover judgement on the gods of Egypt (12:12).' },
          { term: 'Miriam the prophet', meaning: 'Exodus calls her “the prophetess” (15:20), the first time the Bible’s text gives that title to a woman. Exodus names her as the sister of Aaron, and Micah 6:4 names Moses, Aaron and Miriam as those God sent before Israel.' },
          { term: 'poetry', meaning: 'The song is in Hebrew verse, with matching lines, and is often counted among the oldest poetry in the Bible. How old the poem is, and whether the wording we have is the earliest form, is discussed.' },
          { term: 'holy habitation', meaning: 'The song calls God’s dwelling a holy place and looks ahead to the LORD settling Israel on his mountain (15:13, 15:17). Readers connect this image with the tabernacle and the temple.' }
        ],
        views: []
      },
      connect: [
        { ref: 'Revelation 15:2-4', why: 'In John’s vision those who have conquered the beast stand by a sea of glass and sing the song of Moses, the servant of God, and the song of the Lamb.' },
        { ref: 'Psalm 118:14', why: 'The psalmist takes up the opening line: “Yah is my strength and song, and he has become my salvation.”' },
        { ref: 'Micah 6:4', why: 'Micah says God brought Israel up from the land of Egypt and sent before them Moses, Aaron and Miriam.' }
      ],
      context: [
        { kind: 'ane', confidence: 'medium', text: 'The Song of the Sea (Exodus 15:1-18) is written in poetry, and its Hebrew is different from the prose around it. In their study of early Israelite poetry, Frank Cross and David Noel Freedman argued that its archaic forms and its likeness to Ugaritic verse, which uses the same kind of parallel lines and word pairs, mark it as one of the oldest texts in the Bible. Other scholars hold that a later writer could have copied an old style on purpose, and the question is usually put as whether the poem is archaic or only archaizing (Brian Russell, 2007). The dates proposed for it run from the thirteenth century to the fifth century BC. The poem’s style does not show when the crossing happened, and it does not settle whether the poem was sung close to the events it describes. This item rests on summaries of the scholarship, not on Cross and Freedman’s book.' }
      ],
      entryIds: [],
      keyFigureIds: ['moses', 'miriam'],
      historyIds: ['women-victory-songs']
    }
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
