(function () {
  // The people of Exodus. Six full records (Moses, Aaron, Miriam, Pharaoh, Jethro, Joshua) and eleven stubs.
  // Same rules as the Genesis people files: no age the text does not give, relations only between people who have records and always
  // mutual, readings that belong to a tradition are said to be readings. Exodus does not name the Pharaoh, and neither does this file.
  const people = [
    {
      id: 'moses',
      name: 'Moses',
      nameMeaning: 'Pharaoh’s daughter says, “Because I drew him out of the water” (Exodus 2:10), linking the name with a Hebrew verb for drawing out. Scholars have also linked it to an Egyptian word associated with birth, as in Thutmose. The origin of the name is debated.',
      era: 'egypt',
      lifespan: '120 years (Deuteronomy 34:7); eighty when he speaks to Pharaoh (Exodus 7:7)',
      role: 'The Hebrew child raised in Pharaoh’s house who leads Israel out of Egypt and receives the law at Sinai.',
      sketch: 'Moses is born to a Levite family while Pharaoh is having Hebrew boys thrown into the Nile. His mother hides him three months, then places him in a papyrus basket among the reeds. Pharaoh’s daughter finds him and takes him as her son (Exodus 2:1-10). Grown, he kills an Egyptian who is beating a Hebrew and flees to Midian, where he marries Zipporah (2:11-22). He is tending Jethro’s flock when God speaks to him from the burning bush and sends him back to Pharaoh, and Moses objects that he is not eloquent; God gives him Aaron as his speaker (3:1-4:17). He stands before Pharaoh through the plagues, leads the people out after the Passover and across the sea (7:8-14:31), and sings with them on the far shore (15:1). In the wilderness he strikes the rock and holds up his hands as Israel fights Amalek (17:1-13), appoints judges on Jethro’s advice (18:13-26), and goes up Mount Sinai, where the LORD gives Israel the commandments and laws (19:20-24:18). When the people make the golden calf, he breaks the tablets, intercedes for them, and asks to see God’s glory (32:1-33:23). He cuts new tablets, comes down with a shining face (Exodus 34:4, 34:29-35) and sets up the tabernacle (40:16-33). On the plains of Moab he teaches Israel the law and charges Joshua to lead the people across the Jordan (Deuteronomy 31:1-13). The LORD shows Moses the land from Mount Nebo, and Moses dies in Moab. Deuteronomy remembers him as the prophet whom the LORD knew face to face (Deuteronomy 34:1-12). Hebrews 3:5 calls him faithful as a servant in God’s house.',
      contributions: [
        'Led Israel out of Egypt (Exodus 12:31-42)',
        'Received the law at Sinai (Exodus 20:1-21, 24:12-18)',
        'Interceded for Israel after the golden calf (Exodus 32:11-14, 32:30-32)',
        'Set up the tabernacle as God commanded (Exodus 40:16-33)'
      ],
      relations: { parents: ['amram', 'jochebed'], spouses: ['zipporah'], children: [] },
      historyIds: [],
      refs: ['Exodus 2:1-10', 'Exodus 3:1-4:17', 'Exodus 14:21-31', 'Exodus 19:20-25', 'Exodus 32:11-14', 'Exodus 34:29-35', 'Deuteronomy 34:5-12', 'Hebrews 3:1-6'],
      seeAlso: ['aaron', 'miriam', 'zipporah', 'jethro', 'joshua', 'god'],
      tier: 'full'
    },
    {
      id: 'aaron',
      name: 'Aaron',
      nameMeaning: 'Exodus does not explain the name.',
      era: 'egypt',
      lifespan: '123 years (Numbers 33:39); eighty-three when he speaks to Pharaoh (Exodus 7:7)',
      role: 'Moses’ older brother, his spokesman before Pharaoh, and the first high priest of Israel.',
      sketch: 'Aaron is a Levite and Moses’ brother (Exodus 6:20). He is also Miriam’s brother. When Moses says he cannot speak well, God sends Aaron to speak for him, and Aaron meets him at the mountain of God (4:14-16, 4:27-30). He throws down his staff before Pharaoh and it becomes a serpent, and stretches out his staff over the waters at the first plagues (7:8-12, 7:19). He and Hur hold up Moses’ hands in the battle against Amalek (17:10-12). Aaron goes up the mountain with Moses, his sons Nadab and Abihu, and seventy elders (24:1-11). When Moses goes up again for forty days, he tells the elders to take any disputes to Aaron and Hur (24:14-18). When the people ask him for gods, Aaron makes the golden calf from their gold and proclaims a feast to the LORD (32:1-6); when Moses asks him what the people did, he says that he threw the gold into the fire “and out came this calf” (32:22-24). Yet God had already named Aaron and his sons as priests (28:1), and Moses washes and clothes him in the holy garments and anoints him when the tabernacle is set up (29:4-9, 40:12-15). Hebrews 5:1-4 says that no one takes the honour of priest for himself, but is called by God as Aaron was.',
      contributions: [
        'Spoke for Moses before Pharaoh (Exodus 4:14-16, 7:1-2)',
        'Made the golden calf at the people’s demand (Exodus 32:1-6)',
        'Served as Israel’s first high priest, with his sons as priests (Exodus 28:1, 40:12-15)'
      ],
      relations: { parents: ['amram', 'jochebed'], spouses: [], children: ['nadab', 'abihu', 'eleazar', 'ithamar'] },
      historyIds: ['priestly-dress'],
      refs: ['Exodus 4:14-16', 'Exodus 7:8-12', 'Exodus 17:8-13', 'Exodus 24:1-11', 'Exodus 28:1-4', 'Exodus 32:1-6', 'Exodus 32:21-24', 'Hebrews 5:1-4'],
      seeAlso: ['moses', 'miriam', 'nadab', 'abihu', 'hur'],
      tier: 'full'
    },
    {
      id: 'miriam',
      name: 'Miriam',
      nameMeaning: 'Exodus does not explain the name.',
      era: 'egypt',
      role: 'The sister of Moses and Aaron, called a prophet, who leads the women in song at the sea.',
      sketch: 'Exodus first mentions Moses’ sister without a name, watching from a distance after their mother places the basket among the reeds, and speaking to Pharaoh’s daughter to offer a Hebrew nurse (Exodus 2:4-8). Many readers take her to be Miriam, who is named as the sister of Aaron when she takes a tambourine after the crossing of the sea and leads all the women in dancing; the text calls her “the prophetess” (15:20-21). Exodus 6:20 does not list her among the children of Amram and Jochebed, but Numbers 26:59 does. Numbers 12 tells how she and Aaron speak against Moses. She is struck with a skin disease and kept outside the camp for seven days. Numbers 20:1 says she dies at Kadesh and is buried there. Micah 6:4 names her with Moses and Aaron as one of those God sent before Israel.',
      contributions: [
        'Watched over the baby Moses on the Nile (Exodus 2:4-8, if the sister is Miriam)',
        'Led the women’s song and dance after the sea (Exodus 15:20-21)'
      ],
      relations: { parents: ['amram', 'jochebed'], spouses: [], children: [] },
      historyIds: [],
      refs: ['Exodus 2:4-8', 'Exodus 15:20-21', 'Numbers 12:1-15', 'Numbers 26:59', 'Micah 6:4'],
      seeAlso: ['moses', 'aaron'],
      tier: 'full'
    },
    {
      id: 'pharaoh-of-the-exodus',
      name: 'Pharaoh of the exodus',
      nameMeaning: '“Pharaoh” is a title, not a name. It comes from an Egyptian phrase often rendered “great house,” and Exodus gives no personal name for this king.',
      era: 'egypt',
      role: 'The Egyptian king who refuses Moses’ demand to let Israel go and later pursues the Israelites to the sea.',
      sketch: 'Exodus calls this king only “Pharaoh,” and does not name him or say which dynasty he belonged to. Scholars who date the exodus early and those who date it late propose different kings, and the debate is unsettled. An earlier king fears the Israelites’ growing numbers, forces them to build storage cities and orders the Hebrew boys thrown into the Nile (Exodus 1:8-10, 1:11-22). The king of Egypt dies while Moses is in Midian. The Pharaoh whom Moses and Aaron confront asks, “Who is Yahweh, that I should listen to his voice to let Israel go?” Then he makes the work harder (5:2-9). Through the plagues his heart is hardened, sometimes by himself and sometimes by God, and he promises and then breaks his promise to let the people go (8:15, 9:12). After the death of the firstborn he calls Moses and Aaron by night and tells them to go (12:29-32), then changes his mind and pursues them with six hundred chosen chariots (14:5-9). The sea covers the chariots and horsemen of Pharaoh’s army (14:28). Exodus does not say in so many words that Pharaoh himself dies there, though Psalm 136:15 says that God overthrew Pharaoh and his army in the Red Sea.',
      contributions: [
        'Increased the forced labour begun by an earlier Pharaoh (Exodus 1:11-22, 5:2-9)',
        'Refused the LORD’s demand to let the people go through nine plagues (Exodus 5:1-10:29)',
        'Let Israel go after the death of the firstborn, then pursued them (Exodus 12:31-32, 14:5-9)'
      ],
      relations: { parents: [], spouses: [], children: [] },
      historyIds: ['goshen-and-avaris', 'exodus-date', 'pharaoh-and-the-gods'],
      refs: ['Exodus 1:8-22', 'Exodus 5:1-9', 'Exodus 9:13-16', 'Exodus 12:29-32', 'Exodus 14:5-9', 'Exodus 14:26-28', 'Psalm 136:10-15', 'Romans 9:17'],
      seeAlso: ['moses', 'aaron', 'pharaoh-of-joseph'],
      tier: 'full'
    },
    {
      id: 'jethro',
      name: 'Jethro',
      nameMeaning: 'Exodus does not explain the name. Zipporah’s father is called Reuel in Exodus 2:18, and Moses’ father-in-law, the priest of Midian, is called Jethro in Exodus 3:1. Many readers take these as two names for one man. Numbers 10:29 and Judges 4:11 also name Hobab, and translations differ on how he was related to Moses.',
      era: 'sinai',
      role: 'Moses’ father-in-law and a priest of Midian who advises him to share the work of judging disputes.',
      sketch: 'When shepherds drive away the Midianite priest’s seven daughters, Moses helps them. Their father Reuel invites Moses to eat and gives him Zipporah as a wife (Exodus 2:16-21). Many readers identify Reuel with Jethro. Moses keeps his flock when God speaks from the bush, and asks his leave before going back to Egypt (3:1, 4:18). After the exodus, Jethro brings Zipporah and her two sons to Moses at the mountain of God, rejoices at all the LORD has done, says that now he knows the LORD is greater than all gods, and offers a burnt offering and sacrifices, and Aaron and the elders eat with him before God (18:1-12). The next day he sees Moses judging the people from morning to evening and tells him that the task is too heavy for one person; he advises him to teach the people God’s statutes and to appoint capable, God-fearing, trustworthy men as judges over thousands, hundreds, fifties and tens (18:13-23). Moses does what he says, and Jethro goes home (18:24-27).',
      contributions: [
        'Commonly identified with Reuel, who welcomed Moses and gave him Zipporah in marriage (Exodus 2:16-21, 3:1)',
        'Confessed that the LORD is greater than all gods and offered a sacrifice (Exodus 18:10-12)',
        'Advised Moses to appoint judges over the people (Exodus 18:17-23)'
      ],
      relations: { parents: [], spouses: [], children: ['zipporah'] },
      historyIds: [],
      refs: ['Exodus 2:16-21', 'Exodus 3:1', 'Exodus 18:1-12', 'Exodus 18:13-27'],
      seeAlso: ['moses', 'zipporah'],
      tier: 'full'
    },
    {
      id: 'joshua',
      name: 'Joshua',
      nameMeaning: 'Exodus does not explain the name. The Hebrew form is commonly understood as “the LORD saves,” and Numbers 13:16 says that Moses gave the name Joshua to Hoshea son of Nun.',
      era: 'sinai',
      lifespan: '110 years (Joshua 24:29)',
      role: 'Moses’ assistant, who leads Israel’s men against Amalek and later leads Israel into the land.',
      sketch: 'Joshua first appears at Rephidim, where Moses tells him to choose men and fight Amalek, and he defeats Amalek with the edge of the sword while Moses holds up his hands (Exodus 17:9-13). God tells Moses to rehearse the oath against Amalek in Joshua’s hearing (17:14). As Moses’ assistant, Joshua sets out with him towards the mountain and later hears the commotion as Moses comes down (24:13, 32:17). After the golden calf, when Moses pitches the tent of meeting outside the camp, Joshua the son of Nun, a young man, does not leave the tent (33:11). Numbers 27:18-23 says that Moses lays his hands on him at God’s command, and the book of Joshua tells how he leads Israel across the Jordan and into the land. Joshua 24:29 says that he dies at 110, and Hebrews 4:8 recalls his leadership in the land.',
      contributions: [
        'Led Israel’s men against Amalek (Exodus 17:9-13)',
        'Accompanied Moses toward the mountain and stayed at the tent of meeting as his assistant (Exodus 24:13-18, 33:11)',
        'Later led Israel into the land (Joshua 1:1-9)'
      ],
      relations: { parents: [], spouses: [], children: [] },
      historyIds: [],
      refs: ['Exodus 17:9-14', 'Exodus 24:13', 'Exodus 33:11', 'Numbers 27:18-23', 'Joshua 1:1-9'],
      seeAlso: ['moses', 'hur'],
      tier: 'full'
    },
    {
      id: 'amram',
      name: 'Amram',
      era: 'egypt',
      role: 'A Levite, the father of Moses, Aaron and Miriam, who married his father’s sister Jochebed.',
      relations: { parents: [], spouses: ['jochebed'], children: ['moses', 'aaron', 'miriam'] },
      refs: ['Exodus 2:1', 'Exodus 6:18-20', 'Numbers 26:58-59'],
      seeAlso: ['jochebed', 'moses'],
      tier: 'stub'
    },
    {
      id: 'jochebed',
      name: 'Jochebed',
      era: 'egypt',
      role: 'A Levite woman, the mother of Moses, Aaron and Miriam, who hid the baby Moses for three months.',
      relations: { parents: [], spouses: ['amram'], children: ['moses', 'aaron', 'miriam'] },
      refs: ['Exodus 2:1-3', 'Exodus 6:20', 'Numbers 26:59', 'Hebrews 11:23'],
      seeAlso: ['amram', 'moses'],
      tier: 'stub'
    },
    {
      id: 'pharaohs-daughter',
      name: 'Pharaoh’s daughter',
      era: 'egypt',
      role: 'The Egyptian princess who finds Moses’ basket among the reeds, arranges for his own mother to nurse him and takes him as her son.',
      refs: ['Exodus 2:5-10', 'Acts 7:21', 'Hebrews 11:24'],
      seeAlso: ['moses'],
      tier: 'stub'
    },
    {
      id: 'shiphrah',
      name: 'Shiphrah',
      era: 'egypt',
      role: 'A midwife to the Hebrews who feared God and refused Pharaoh’s order to kill their baby boys. The WEB calls her a Hebrew midwife, and some translations leave her own origin open.',
      refs: ['Exodus 1:15-21'],
      seeAlso: ['puah', 'pharaoh-of-the-exodus'],
      tier: 'stub'
    },
    {
      id: 'puah',
      name: 'Puah',
      era: 'egypt',
      role: 'A midwife to the Hebrews who, with Shiphrah, feared God and let their baby boys live. The WEB calls her a Hebrew midwife, and some translations leave her own origin open.',
      refs: ['Exodus 1:15-21'],
      seeAlso: ['shiphrah', 'pharaoh-of-the-exodus'],
      tier: 'stub'
    },
    {
      id: 'zipporah',
      name: 'Zipporah',
      era: 'egypt',
      role: 'A daughter of the priest of Midian, Moses’ wife and the mother of Gershom and Eliezer.',
      relations: { parents: ['jethro'], spouses: ['moses'], children: [] },
      refs: ['Exodus 2:21-22', 'Exodus 4:24-26', 'Exodus 18:2-6'],
      seeAlso: ['moses', 'jethro'],
      tier: 'stub'
    },
    {
      id: 'hur',
      name: 'Hur',
      era: 'sinai',
      role: 'A leader who, with Aaron, holds up Moses’ hands in the battle with Amalek and helps Aaron hear disputes while Moses is on Mount Sinai.',
      refs: ['Exodus 17:10-12', 'Exodus 24:14', 'Exodus 31:2'],
      seeAlso: ['aaron', 'moses'],
      tier: 'stub'
    },
    {
      id: 'nadab',
      name: 'Nadab',
      era: 'tabernacle',
      role: 'Aaron’s eldest son, who goes up the mountain with Moses and the seventy elders and is appointed a priest.',
      relations: { parents: ['aaron'], spouses: [], children: [] },
      refs: ['Exodus 6:23', 'Exodus 24:1', 'Exodus 24:9', 'Exodus 28:1'],
      seeAlso: ['aaron', 'abihu'],
      tier: 'stub'
    },
    {
      id: 'abihu',
      name: 'Abihu',
      era: 'tabernacle',
      role: 'Aaron’s second son, who goes up the mountain with Moses and is appointed a priest.',
      relations: { parents: ['aaron'], spouses: [], children: [] },
      refs: ['Exodus 6:23', 'Exodus 24:1', 'Exodus 24:9', 'Exodus 28:1'],
      seeAlso: ['aaron', 'nadab'],
      tier: 'stub'
    },
    {
      id: 'bezalel',
      name: 'Bezalel',
      era: 'tabernacle',
      role: 'A craftsman of the tribe of Judah, filled with the Spirit of God, who leads the work of making the tabernacle and its furnishings.',
      refs: ['Exodus 31:1-5', 'Exodus 35:30-35', 'Exodus 36:1-2', 'Exodus 37:1'],
      seeAlso: ['oholiab', 'hur'],
      tier: 'stub'
    },
    {
      id: 'oholiab',
      name: 'Oholiab',
      era: 'tabernacle',
      role: 'A craftsman of the tribe of Dan who works with Bezalel on the tabernacle.',
      refs: ['Exodus 31:6', 'Exodus 35:34-35', 'Exodus 36:1-2'],
      seeAlso: ['bezalel'],
      tier: 'stub'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
