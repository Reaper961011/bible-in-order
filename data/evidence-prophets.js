(function () {
  // Evidence for the moments of the prophets. Same rule as data/evidence-kings.js: two or more checked claims for a moment; a single claim sits in Context.
  const item = (id, title, confidence, argument, evidence, caveat, matters, connectsTo) => ({ id, title, argument, evidence, caveat, matters, confidence, connectsTo });
  const evidenceP = [
    { momentId: 'oracles-on-the-nations', items: [
      item('sargon-at-ashdod', 'Sargon takes Ashdod', 'medium', 'Isaiah 20:1 dates a sign by the year Sargon of Assyria’s officer took Ashdod.',
        'The Encyclopaedia Judaica says that in 712 BC Sargon II crushed a revolt led by Ashdod, which became the capital of an Assyrian province, and that excavation at Ashdod confirmed a destruction in his time.',
        'The campaign is a known event of Sargon’s reign. Isaiah’s walking barefoot is told only in the Bible. One reference work was read, and not the Assyrian text or the excavation reports, so the tie between the layer and the year rests on the encyclopedia’s account.',
        'It is the only place in the Bible that names Sargon, and it sets one of Isaiah’s signs beside a dated event.', ['samaria-falls']),
      item('tomb-of-the-steward', 'The tomb of a steward “over the house”', 'medium', 'Isaiah 22:15-16 rebukes Shebna, who is over the house, for cutting himself a tomb on high. Such a tomb was found across the Kidron.',
        'The Encyclopaedia Judaica describes an inscription cut over a burial cave near Jerusalem: “This is (the sepulcher of) … yahu who is over the House.” It takes this for the tomb Isaiah speaks of. Mykytiuk (2017) places it at a tomb in Silwan.',
        'The owner’s name is broken, and only its ending, -yahu, is left. Mykytiuk calls the link with Shebna tempting but not firm, since only two of the marks needed to identify a person survive. The inscription was read as these two sources give it, and not in the first publication.',
        'It shows that the office and the kind of tomb in Isaiah’s words were real, whoever lay in this one.', ['sennacheribs-threat'])
    ] },
    { momentId: 'scroll-burned', items: [
      item('gemariah-seal', 'The seal of Gemariah son of Shaphan', 'medium', 'Jeremiah 36:10 has the scroll read in the chamber of Gemariah son of Shaphan. A seal impression with that name was dug up in Jerusalem.',
        'The Center for Online Judaic Studies says that the clay sealing “Belonging to Gemaryahu son of Shaphan” was excavated by Yigal Shiloh with fifty others in the City of David, in a layer from shortly before the Babylonian conquest, and identifies it with the man in Jeremiah.',
        'That the owner is the Gemariah of Jeremiah 36 is the source’s identification, from the name and the date. The find is excavated and not doubted, unlike the sealings said to be Baruch’s and Jerahmeel’s, which are left out here because their genuineness is questioned. The excavation report was not read.',
        'It may be the mark of a man who asked the king not to burn the scroll (Jeremiah 36:25).', ['temple-sermon']),
      item('lachish-letters-item', 'Letters from the last days of Lachish', 'medium', 'Jeremiah 34:7 says Lachish and Azekah were the last walled towns holding out. Letters from that time were found at Lachish.',
        'The Encyclopaedia Judaica says that Starkey found the Lachish letters inside the gate, most of them sent to an army commander there, that Nebuchadnezzar destroyed the city about 588/586 BC, and that Jeremiah 34:7 refers to the stronghold.',
        'The letters belong to the city’s last period, and their tie to this verse is the encyclopedia’s. They do not mention Jeremiah’s scroll or the freeing of the slaves. The letters themselves and the excavation report were not read here, and readings of some lines are debated.',
        'They are the writing of soldiers in the war that this chapter describes.', ['sennacheribs-threat'])
    ] },
    { momentId: 'jeremiah-in-the-cistern', items: [
      item('jehucal-and-gedaliah-seals', 'Two officers’ seals', 'medium', 'Jeremiah 37:3 and 38:1 name Jehucal son of Shelemiah and Gedaliah son of Pashhur among Zedekiah’s men. Two sealings with those names were found.',
        'Biblical Archaeology Review reports that Eilat Mazar found the two sealings in the City of David in 2005 and 2008. Lawrence Mykytiuk (2009) accepts both as genuine finds from a controlled dig and dates them by their script to the late seventh or early sixth century BC.',
        'Mykytiuk grades the identifications as reasonable but uncertain, since other fathers and sons may have had these names. Finkelstein and others dispute the date of the building where they lay, so their place in the ground gives no firm date. The excavation report was not read.',
        'If they are the same men, two of those who put Jeremiah in the cistern have left their marks.', ['scroll-burned']),
      item('pharaoh-hophra', 'Pharaoh Hophra', 'medium', 'Jeremiah 37:5 says that Pharaoh’s army came out of Egypt during the siege, and 44:30 names Hophra.',
        'The Encyclopaedia Judaica identifies Hophra with the king whom Greek writers call Apries, of the Twenty-Sixth Dynasty, who reigned from 589 to 570 BC.',
        'Egyptian records do not mention his part in Zedekiah’s revolt, which is known only from Greek and biblical sources. The king is historical and reigned at the time of the siege; the march itself has no Egyptian witness. One reference work was read.',
        'It sets the brief hope of Jeremiah 37 beside the reign of a king who is known from other writings.', ['gedaliah-and-egypt'])
    ] },
    { momentId: 'jerusalem-burned', items: [
      item('nebo-sarsekim', 'Nebo-Sarsekim, the chief official', 'medium', 'Jeremiah 39:3 names officers of the king of Babylon who sat in the middle gate. One may appear on a tablet from Babylonia.',
        'A tablet in the British Museum, from Sippar and dated in Nebuchadnezzar’s ninth year, records a gift of gold to a temple by Nebo-Sarsekim, “chief eunuch”. Michael Jursa identified him with the official in Jeremiah.',
        'The tablet is some years older than the fall of Jerusalem. The title agrees with “Rabsaris” in the verse, but whether the Hebrew has one name there or two depends on how the words are divided. The tablet was known here through reports of it, not from an edition.',
        'A minor officer in one verse may be a known man with a receipt to his name.', ['jeremiah-in-the-cistern']),
      item('burned-jerusalem', 'A burned city', 'medium', '2 Kings 25:9 and Jeremiah 52:13 say the houses of Jerusalem were burned. Burning has been found in more than one part of the city.',
        'Two excavations reported in 2019 found ash with arrowheads, lamps and a gold and silver ornament on Mount Zion, and a large public building with burned beams and charred pottery in the Givati parking lot.',
        'The excavators ascribe the fires to the Babylonians because no other great destruction of the city is known in that period; the layers carry no inscription that says so. The reports are popular ones from the excavators, and the full publications were not read.',
        'The burning that Kings and Lamentations describe can be seen in the ground.', ['how-the-city-sits'])
    ] },
    { momentId: 'gedaliah-and-egypt', items: [
      item('gedaliah-over-the-house', 'A seal of Gedaliah “who is over the house”', 'low', '2 Kings 25:22-25 and Jeremiah 40:5 tell of Gedaliah the governor. A sealing with that name was found at Lachish.',
        'The Encyclopaedia Judaica says that a seal impression reading “(belonging) to Gedaliah who is over the house” was found at the city gate of Lachish, and that its owner has been identified with the governor.',
        'The impression names a royal steward called Gedaliah, and gives no father’s name. That he is the son of Ahikam is a proposal, probable at best; another man named in Jeremiah 38:1 has the same name. Only the encyclopedia was read, and not the first publication.',
        'It shows the name and a high office together at the right time, and no more than that.', ['jeremiah-in-the-cistern']),
      item('baalis-of-ammon', 'Baalis, king of Ammon', 'low', 'Jeremiah 40:14 says that Baalis king of Ammon sent Ishmael to kill Gedaliah. A stamp from Ammon may name him.',
        'The Encyclopaedia Judaica describes a stamp impression from Ammonite territory, “belonging to Milkomor, servant of Baal-yasha”, which some scholars, Herr and Shea among them, connect with Baalis.',
        'The same entry says that the two names are distinct in origin, so the identification is doubtful; its defenders explain the difference by how the name was heard in Hebrew. Whether the stamp names this king is unsettled. The debate was read in the entry’s account of it.',
        'If it is he, a king named once in the Bible is known from his own land.', ['rehoboam-and-shishak'])
    ] },
    { momentId: 'writing-on-the-wall', items: [
      item('belshazzar-son-of-nabonidus', 'Belshazzar, the king’s son', 'high', 'Daniel 5:1-2 and 5:30 tell of Belshazzar the king. Outside the Bible his name was long unknown, until it was read on clay.',
        'A cylinder of King Nabonidus from Ur, in the British Museum (91128), records work on a temple and prays for the king and for “Belshazzar, his son”.',
        'The cylinder shows that Belshazzar was the son of Nabonidus. It does not call him king, and does not connect him with Nebuchadnezzar, whom Daniel 5 calls his father. How the titles in Daniel fit this is argued: some say that the word means a forefather, others that the story has joined two reigns. The cylinder does not settle it.',
        'A name once thought invented is certain; the questions about it are still open.', ['jehoiachin-freed']),
      item('nabonidus-chronicle', 'How Babylon fell', 'high', 'Daniel 5:30-31 says Belshazzar was killed in the night and the kingdom passed to others. A Babylonian chronicle tells of the city’s fall.',
        'The Nabonidus Chronicle, in the Livius translation, says that Sippar was taken without battle, that Nabonidus fled, and that Ugbaru, governor of Gutium, with the army of Cyrus entered Babylon without battle. A broken passage mentions a crown prince.',
        'The chronicle agrees that Babylon fell to Cyrus’s army in Nabonidus’s reign. It does not name Belshazzar in the part read, nor tell of a killing that night, nor name a Darius the Mede. Those differences remain, and how to relate the two accounts is debated. It was read in translation.',
        'It is the other side’s account of the night that Daniel 5 describes.', ['daniel-at-court'])
    ] },
    { momentId: 'temple-rebuilt', items: [
      item('yehud-coins', 'Coins of Yehud', 'medium', 'Ezra 5:8 calls the land “the province of Judah”. Small silver coins bear its name in Aramaic, Yehud.',
        'The Encyclopaedia Judaica describes silver coins of the late fifth and early fourth centuries BC inscribed Yehud, of at least six types. They are dated by their style and by the coins of Athens that they copy.',
        'The coins are later than the events of Ezra 5-6, and who issued them is not certain. They show that Judah was a province under its Aramaic name in the Persian period, and say nothing of the rebuilding of the temple. Only the encyclopedia entry was read.',
        'A small province under Persia can be held in the hand, with its own name on its money.', ['remember-me']),
      item('yehud-stamps', 'Jars stamped Yehud', 'high', 'Ezra 5:8 and Nehemiah 5:14-15 speak of Judah and its governors. Hundreds of jar handles from the land are stamped with its name.',
        'Ben Efraim, for the Israel Antiquities Authority, counts more than 530 stamped handles of this kind. Stern (2017) says that they come from the six districts of the province, and two have been found abroad, which some read as jars sent as tax and others as trade.',
        'The stamps run over several centuries, and most do not belong to the years of Darius. They bear on how the province was run, as a unit that gathered and marked its goods, and not on any event in Ezra. The two studies were read in summary.',
        'The province that asked leave to build left its name on hundreds of jars.', ['wall-rebuilt'])
    ] }
  ];
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceP };
  else window.BT.evidence = window.BT.evidence.concat(evidenceP);
})();
