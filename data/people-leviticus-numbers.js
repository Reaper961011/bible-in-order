(function () {
  // The people of Leviticus and Numbers who are not already in the Genesis and Exodus files. Four full records (Eleazar, Phinehas, Caleb, Balaam) and eleven stubs.
  // Same rules as data/people-exodus.js: no age the text does not give, relations only between people who have records and always mutual,
  // readings that belong to a tradition are said to be readings. Aaron’s record (data/people-exodus.js) now lists Eleazar and Ithamar as children.
  const people = [
    {
      id: 'eleazar',
      name: 'Eleazar',
      nameMeaning: 'The text does not explain the name. The Hebrew is commonly understood as “God has helped.”',
      era: 'holiness',
      role: 'Aaron’s son who succeeds him as high priest, helps Moses take the census and helps Joshua divide the land.',
      sketch: 'Eleazar is one of the four sons born to Aaron and Elisheba (Exodus 6:23). After his brothers Nadab and Abihu die, he and his brother Ithamar serve as priests in their father’s lifetime (Numbers 3:2-4). He is made overseer of the Levite leaders and is given charge of the oil, the incense and the daily offering (3:32, 4:16). He gathers the bronze censers of Korah’s men so that they can be hammered into a covering for the altar (16:36-40). On Mount Hor, Moses takes Aaron’s garments and puts them on Eleazar, and Aaron dies there (20:25-28). He helps Moses take the second census (26:1-4). He is to seek the LORD’s guidance for Joshua by the Urim (27:21). After the war on Midian, he tells the soldiers how to purify the plunder (31:21-24). The LORD names him with Joshua to divide the land (34:17), and Joshua 24:33 says he died and was buried at Gibeah, the hill of his son Phinehas.',
      contributions: [
        'Served alongside Ithamar after Nadab and Abihu died (Numbers 3:2-4)',
        'Succeeded Aaron as high priest on Mount Hor (Numbers 20:25-28)',
        'Helped Moses count the people again and, with Joshua, divide the land (Numbers 26:1-4, 34:17)'
      ],
      relations: { parents: ['aaron'], spouses: [], children: ['phinehas'] },
      historyIds: [],
      refs: ['Exodus 6:23-25', 'Numbers 3:2-4', 'Numbers 20:25-28', 'Numbers 26:1-4', 'Numbers 34:17', 'Joshua 24:33'],
      seeAlso: ['aaron', 'ithamar', 'phinehas'],
      tier: 'full'
    },
    {
      id: 'ithamar',
      name: 'Ithamar',
      era: 'holiness',
      role: 'One of Aaron’s four sons. He oversees the Gershonites and Merarites in their work at the tabernacle.',
      relations: { parents: ['aaron'], spouses: [], children: [] },
      refs: ['Exodus 6:23', 'Leviticus 10:6-7', 'Numbers 4:28', 'Numbers 4:33'],
      seeAlso: ['aaron', 'eleazar'],
      tier: 'stub'
    },
    {
      id: 'phinehas',
      name: 'Phinehas',
      nameMeaning: 'The text does not explain the name.',
      era: 'moab',
      role: 'Eleazar’s son and Aaron’s grandson, who stops the plague at Peor and receives the LORD’s covenant of peace.',
      sketch: 'Phinehas is born to Eleazar and a daughter of Putiel (Exodus 6:25). At Peor, the Israelite Zimri brings the Midianite Cozbi into the camp. Phinehas kills them both, and the plague stops. The LORD says Phinehas turned away his anger and made atonement for Israel, and promises him peace and a lasting priesthood for his descendants (Numbers 25:6-15). He goes with the army against Midian carrying the holy vessels and the trumpets (31:6). Joshua 22:13-32 has him lead the delegation that questions the eastern tribes about the altar by the Jordan, and Judges 20:28 names him standing before the ark in a later generation. Psalm 106:30-31 says that when he stood up and executed judgment the plague was stopped, and that this was counted to him as righteousness.',
      contributions: [
        'Stopped the plague at Peor (Numbers 25:7-8)',
        'Received the LORD’s covenant of peace and a perpetual priesthood (Numbers 25:10-13)',
        'Accompanied the army against Midian (Numbers 31:6)'
      ],
      relations: { parents: ['eleazar'], spouses: [], children: [] },
      historyIds: [],
      refs: ['Exodus 6:25', 'Numbers 25:6-13', 'Numbers 31:6', 'Joshua 22:13-32', 'Psalm 106:28-31'],
      seeAlso: ['eleazar', 'zimri', 'cozbi'],
      tier: 'full'
    },
    {
      id: 'caleb',
      name: 'Caleb',
      nameMeaning: 'The text does not explain the name.',
      era: 'wilderness-march',
      lifespan: 'eighty-five years old when he asks for Hebron (Joshua 14:10)',
      role: 'The scout from Judah who urges Israel to enter the land. He and Joshua are the only men from the first military census who remain at the second.',
      sketch: 'Caleb son of Jephunneh is the leader of the tribe of Judah among the twelve men sent to spy out the land (Numbers 13:6). When the others give an evil report, he stills the people and says, “Let’s go up at once, and possess it; for we are well able to overcome it!” (13:30). With Joshua he tears his clothes and says the land is very good and the LORD is with them (14:6-9). The LORD says that Caleb has “another spirit” and has followed him fully. Caleb will enter the land, and his descendants will possess it (14:24). Only Caleb and Joshua remain from the first military census when Israel is counted again in Moab (26:64-65). In Joshua 14:6-14 Caleb, then eighty-five, reminds Joshua of Moses’ promise and is given Hebron.',
      contributions: [
        'Spied out the land and urged Israel to take it (Numbers 13:30)',
        'Was promised entry to the land and an inheritance for his descendants (Numbers 14:24)',
        'Received Hebron as his inheritance (Joshua 14:6-14)'
      ],
      relations: { parents: [], spouses: [], children: ['achsah'] },
      historyIds: [],
      refs: ['Numbers 13:1-33', 'Numbers 14:5-9', 'Numbers 14:24', 'Numbers 26:64-65', 'Joshua 14:6-14'],
      seeAlso: ['joshua', 'moses'],
      tier: 'full'
    },
    {
      id: 'korah',
      name: 'Korah',
      era: 'wilderness-march',
      role: 'A Levite of the family of Kohath who led a rising against Moses and Aaron, and whose sons did not die with him.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 16:1-35', 'Numbers 26:9-11', 'Jude 1:11'],
      seeAlso: ['moses', 'aaron', 'dathan', 'abiram'],
      tier: 'stub'
    },
    {
      id: 'dathan',
      name: 'Dathan',
      era: 'wilderness-march',
      role: 'A Reubenite who refuses Moses’ summons with his brother Abiram. The ground swallows him and his household.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 16:1-3', 'Numbers 16:12-14', 'Numbers 16:31-33'],
      seeAlso: ['abiram', 'korah', 'moses'],
      tier: 'stub'
    },
    {
      id: 'abiram',
      name: 'Abiram',
      era: 'wilderness-march',
      role: 'A Reubenite, brother of Dathan, who joined the rising against Moses.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 16:1-3', 'Numbers 16:12-14', 'Numbers 26:9-11'],
      seeAlso: ['dathan', 'korah', 'moses'],
      tier: 'stub'
    },
    {
      id: 'hobab',
      name: 'Hobab',
      era: 'wilderness-march',
      role: 'Reuel’s son, a Midianite whom Moses asks to guide Israel through the wilderness.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 10:29-32', 'Judges 4:11'],
      seeAlso: ['moses', 'jethro'],
      tier: 'stub'
    },
    {
      id: 'sihon',
      name: 'Sihon',
      era: 'wilderness-march',
      role: 'The king of the Amorites at Heshbon who refused Israel passage and was defeated.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 21:21-31', 'Deuteronomy 2:26-37', 'Judges 11:19-22'],
      seeAlso: ['og', 'moses'],
      tier: 'stub'
    },
    {
      id: 'og',
      name: 'Og',
      era: 'wilderness-march',
      role: 'The king of Bashan who came out against Israel at Edrei and was defeated.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 21:33-35', 'Deuteronomy 3:1-11'],
      seeAlso: ['sihon', 'moses'],
      tier: 'stub'
    },
    {
      id: 'balaam',
      name: 'Balaam',
      nameMeaning: 'The text does not explain the name.',
      era: 'moab',
      role: 'A seer from Pethor whom Balak summons to curse Israel. He blesses Israel three times and speaks further oracles.',
      sketch: 'Balaam son of Beor is called from Pethor by the River by Balak king of Moab, who offers the fee for divination if he will curse Israel (Numbers 22:5-7). The LORD first refuses to let him go and later grants permission on condition that he obey. On the way, Balaam’s donkey sees the angel blocking the road before Balaam does (22:12, 22:20-35). From three heights he blesses Israel. In the first oracle he asks, “How shall I curse whom God has not cursed?” (23:8). In the fourth oracle he sees a star coming out of Jacob and a scepter rising out of Israel (24:17). He is killed with the sword in the war on Midian (31:8, Joshua 13:22), and Moses says the Midianite women acted on his counsel at Peor (31:16). Deuteronomy 23:4-5 recalls that Moab hired him and that the LORD turned the curse into a blessing. The New Testament uses his name as a warning (2 Peter 2:15, Jude 1:11, Revelation 2:14), and a plaster inscription found at Deir Alla in Jordan names a seer Balaam son of Beor, as the Evidence tab of his moment explains.',
      contributions: [
        'Was summoned by Balak to curse Israel (Numbers 22:5-7)',
        'Spoke blessings over Israel instead of a curse (Numbers 23:7-24:24)',
        'Died in the war on Midian (Numbers 31:8)'
      ],
      relations: { parents: [], spouses: [], children: [] },
      historyIds: [],
      refs: ['Numbers 22:5-7', 'Numbers 22:22-35', 'Numbers 23:7-12', 'Numbers 24:15-19', 'Numbers 31:8', 'Numbers 31:16', 'Deuteronomy 23:4-5', '2 Peter 2:15-16'],
      seeAlso: ['balak', 'moses'],
      tier: 'full'
    },
    {
      id: 'balak',
      name: 'Balak',
      era: 'moab',
      role: 'The king of Moab, son of Zippor, who hired Balaam to curse Israel.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 22:1-7', 'Numbers 23:1-6', 'Micah 6:5'],
      seeAlso: ['balaam'],
      tier: 'stub'
    },
    {
      id: 'zimri',
      name: 'Zimri',
      era: 'moab',
      role: 'An Israelite, a leader of a house of Simeon, killed by Phinehas with Cozbi at Peor.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 25:6-15'],
      seeAlso: ['cozbi', 'phinehas'],
      tier: 'stub'
    },
    {
      id: 'cozbi',
      name: 'Cozbi',
      era: 'moab',
      role: 'Zur’s daughter, a Midianite woman killed by Phinehas alongside Zimri at Peor.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 25:6-18'],
      seeAlso: ['zimri', 'phinehas'],
      tier: 'stub'
    },
    {
      id: 'daughters-of-zelophehad',
      name: 'The daughters of Zelophehad',
      era: 'moab',
      role: 'Mahlah, Noah, Hoglah, Milcah and Tirzah. They ask for a share of land among their father’s relatives, and the LORD gives a law for daughters to inherit when their father has no son.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Numbers 26:33', 'Numbers 27:1-11', 'Numbers 36:1-12', 'Joshua 17:3-6'],
      seeAlso: ['moses', 'joshua'],
      tier: 'stub'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
