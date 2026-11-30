(function () {
  // Evidence for the moments of 1-2 Kings. Same rule as data/evidence-judges.js: two or more checked claims for a moment; a single claim sits in Context.
  // Years given here belong to objects or reigns in the claims cited; none is the date a biblical book was written.
  const item = (id, title, confidence, argument, evidence, caveat, matters, connectsTo) => ({ id, title, argument, evidence, caveat, matters, confidence, connectsTo });
  const evidenceK = [
    { momentId: 'sheba-comes', items: [
      item('solomonic-gates-item', 'Three gates of one plan', 'medium', '1 Kings 9:15 says Solomon built Hazor, Megiddo and Gezer. Gates of one plan have been found at all three.',
        'The Encyclopaedia Judaica reports Yigael Yadin’s argument that a gate at Megiddo with three guardrooms on each side has the same plan as gates at Hazor and Gezer, and should be tied to Solomon’s building; its entry on Gezer says part of such a gate and of a double wall was found there.',
        'The plan the gates share is Yadin’s point; when they were built is debated, and some date them later than Solomon. The sources opened name that debate only in general terms, and no excavation report was read. A gate carries no name, and a common plan does not by itself show one builder.',
        'It is the best-known attempt to see Solomon’s building work in the ground, and a good example of how much turns on dating.', ['temple-built']),
      item('gold-of-ophir-sherd', '“Gold of Ophir” on a potsherd', 'medium', '1 Kings 9:28 and 10:11 speak of gold brought from Ophir. A sherd from Tell Qasile names it.',
        'The Encyclopaedia Judaica says that an inscription on a vessel from the excavations at Tell Qasile reads “Gold of Ophir for Beth-Horon”, and takes it to show that such gold was used in the land. Posen gives two readings of the last words.',
        'The sherd shows that “gold of Ophir” was a known kind of gold. It does not say where Ophir was, and it does not date Solomon’s ships or mention him. Beth-Horon may be the town of that name or the house of a Canaanite god; the sources leave both open.',
        'A phrase that sounds like legend in the story turns up as an ordinary term of trade on a vessel found in the land.', ['temple-built']),
      item('ezion-geber-item', 'Where was Ezion Geber?', 'low', '1 Kings 9:26 says Solomon built ships at Ezion Geber, near Eloth. Its place is uncertain.',
        'Nelson Glueck dug Tell el-Kheleifeh and took it for Ezion-Geber, a port with copper works. The Encyclopaedia Judaica says that later work showed a fortified site, perhaps a caravan station, and reports the proposal that the port was the island of Jazirat Far‘un, south of Eilat.',
        'Three answers are on record: Glueck’s; that Tell el-Kheleifeh is a fort of the eighth century or later and perhaps Elath; and the island. None is proved, the pottery report was not read, and no find at any of them names Solomon or his ships.',
        'It shows an identification, once printed on maps, that later study undid.', ['micaiah-and-ahab'])
    ] },
    { momentId: 'micaiah-and-ahab', items: [
      item('kurkh-stela-ahab', 'Ahab of Israel on an Assyrian stone', 'high', '1 Kings 16:29-22:40 tells of Ahab of Israel. An Assyrian king lists him among his enemies.',
        'The Kurkh Stela of Shalmaneser III, in the British Museum and dated to about 852 BC, records the battle of Qarqar. Its list of allies includes “2,000 chariots, 10,000 soldiers of Ahab of Israel”, in the translation given by the Center for Online Judaic Studies.',
        'The Bible does not mention the battle of Qarqar. Numbers in a royal victory text cannot be taken at face value, and the stone says nothing of Elijah, Naboth or Ramoth Gilead. The translation was read on the COJS page and not in the published edition.',
        'It is a record of Ahab from his own century, made by a foreign king who fought against him.', ['house-of-omri']),
      item('samaria-ivories', 'Ivories at Samaria', 'medium', '1 Kings 22:39 speaks of the ivory house that Ahab built. Carved ivories were found at Samaria.',
        'The Encyclopaedia Judaica reports a rich group of Phoenician ivories north of the palace, which the excavators thought came from the area of Ahab’s “Ivory House”, and sixty-three inscribed sherds from another building, which may belong to the days of Jeroboam II.',
        'The ivories are not firmly tied to Ahab; the link is what the excavators presumed, and other dates are possible. The sherds are receipts and name no king. The excavation reports were not read, and the encyclopedia gives both the finds and their reading.',
        'They give body to the luxury that Kings mentions and Amos condemns (Amos 3:15).', ['border-restored'])
    ] },
    { momentId: 'jehu-anointed', items: [
      item('tel-dan-house-of-david', 'The “House of David” on a stone from Dan', 'high', '2 Kings 8:28-29 and 9:14-28 tell how Joram of Israel and Ahaziah of Judah died. A king of Syria claimed to have killed them.',
        'Three pieces of a basalt stone with Aramaic writing were found at Tel Dan in 1993-1994. The museum text says they refer to the “House of David”, the earliest known mention of that royal house outside the Bible, and boast of killing Jehoram of Israel and Ahaziahu of Judah. The stone is thought to be Hazael’s.',
        'The two accounts disagree: in 2 Kings 9 it is Jehu who kills the two kings, and the museum text notes this without resolving it. Hazael’s name is not preserved, so that the stone is his is drawn from what it says. The description was read in the museum’s text, not in an edition.',
        'It names David’s royal house, and shows the same days from the enemy’s side.', ['house-for-david', 'hazael-weeping']),
      item('black-obelisk-of-jehu', 'Jehu on the Black Obelisk', 'high', '2 Kings 9:1-10:36 tells of Jehu’s reign. An Assyrian monument shows tribute from him.',
        'The Black Obelisk of Shalmaneser III, found at Nimrud and now in the British Museum, has rows of tribute bearers with captions. The museum reads the second row as tribute from the “House of Omri”, brought by the Jehu of the Bible, and dates the tribute to 841 BC and the obelisk to 825 BC.',
        'That the figure is the Jehu of Kings rests on the caption as the museum reads it. Kings mentions no tribute from Jehu to Assyria, and the caption calls him a man of Omri’s house, which he overthrew. The picture may follow a convention and need not be a likeness.',
        'It is the only picture thought to show a king of Israel made in his own time.', ['micaiah-and-ahab'])
    ] },
    { momentId: 'joash-crowned', items: [
      item('gath-and-hazael', 'The siege of Gath', 'medium', '2 Kings 12:17 says Hazael of Syria took Gath. The site usually taken for Gath was besieged and destroyed at about that time.',
        'Aren Maeir reports a trench about 2.5 km long and more than 5 m deep around Tell es-Safi on three sides, read as a siege work, and a destruction late in the ninth century. A 2021 Biblical Archaeology Society report ties the destruction firmly to Hazael and dates it to about 830 BC.',
        'No inscription at the site names Hazael. The link rests on the date of the destruction and on Kings itself, and calling the trench a siege work is the excavators’ reading. Both sources go back to the same excavation, and its full reports were not read.',
        'It may be the trace, in the ground, of an event to which Kings gives only half a verse.', ['hazael-weeping', 'david-and-goliath']),
      item('jehoash-tablet', 'The Jehoash tablet, and why it cannot be used', 'low', '2 Kings 12:4-12 describes repairs to the temple. A stone tablet that appeared on the market describes them too.',
        'In 2003 a committee of the Israel Antiquities Authority declared the so-called Jehoash Inscription a forgery, and the Geological Survey of Israel said its surface could not have formed under natural conditions. A group of Israeli scholars wrote that the committee’s conclusions were hasty and one-sided.',
        'The tablet has no known place of finding, and its genuineness is disputed, so it cannot be used as evidence for this chapter in either direction. The technical reports on it were not read; the two positions are given as they were reported.',
        'A reader may meet it presented as proof; this is why it is not offered as that here.', ['book-found'])
    ] },
    { momentId: 'last-kings-of-israel', items: [
      item('menahem-in-the-annals', 'Menahem’s tribute in Assyrian records', 'high', '2 Kings 15:19-20 says Menahem paid Pul of Assyria. The annals of Tiglath-pileser III list his payment.',
        'The annals list “the payment of … Menahem of the city Samaria” among western kings (RINAP 1). Galil notes two documents that name Menahem of Samaria among kings who paid tribute.',
        'The year is debated: Galil argues for 740 BC and reports Tadmor’s date of 738-737 BC for the list. The annals do not give the sum in Kings. That Pul is another name for Tiglath-pileser is not argued in the sources opened here, though 1 Chronicles 5:26 sets the names together.',
        'A king of ten years, given six verses in Kings, appears by name in the records of the empire he paid.', ['samaria-falls']),
      item('abel-beth-maacah-captured', 'Abel Beth Maacah taken', 'medium', '2 Kings 15:29 lists Abel Beth Maacah among the towns Tiglath Pileser took.',
        'The Encyclopaedia Judaica identifies it with Tell Abil, south of Metulla, and says that Assyrian inscriptions of the campaign of 733/32 BC mention the place, as Abil(m)akka. The excavators’ university page is a second source for the site.',
        'The mention in Assyrian inscriptions rests on the encyclopedia alone; the excavators’ page does not give it, and reports a gap in settlement in that period. The inscriptions themselves were not read. The record bears on the campaign and not on the story in 2 Samuel 20.',
        'It is one of the towns lost in the first carrying away of Israel, and its place on the map is fairly sure.', ['absalom-my-son'])
    ] },
    { momentId: 'sennacheribs-threat', items: [
      item('taylor-prism', 'Sennacherib’s own account', 'high', '2 Kings 18:13-16 says Sennacherib took Judah’s towns and Hezekiah paid him. Sennacherib’s records describe the same campaign.',
        'The Taylor Prism in the British Museum, dated 691 BC, records Sennacherib’s campaigns and “a description of the tribute received from Hezekiah, King of Judah in 701 BC”, in the words of the museum’s record.',
        'Both accounts agree that Assyria invaded and that Hezekiah paid, and neither says that Jerusalem was taken. They differ about the rest: the prism has nothing of the event in 2 Kings 19:35. It is a king’s boast of his victories. The museum’s record was read, not a translation of the whole text.',
        'It is the fullest case in which a campaign in Kings can be set beside the invader’s report.', ['angel-and-assyria']),
      item('lachish-reliefs-item', 'The siege of Lachish in stone', 'high', '2 Kings 18:14 places Sennacherib at Lachish. He had the siege carved on the walls of his palace.',
        'Reliefs from Sennacherib’s palace at Nineveh are in the British Museum (124904-124915). One panel is described as showing the beginning of an assault on Lachish, and is dated to 700-692 BC.',
        'The panels show an attack on Lachish under Sennacherib, which fits the setting. They do not show Hezekiah or Jerusalem, and palace art shows what the king wished to be seen. The museum’s descriptions were read, and not the excavation reports from Lachish itself.',
        'They are pictures, made at the time, of the war this chapter describes.', ['angel-and-assyria'])
    ] },
    { momentId: 'angel-and-assyria', items: [
      item('tirhakah-of-ethiopia', 'Tirhakah, king of Ethiopia', 'medium', '2 Kings 19:9 and Isaiah 37:9 name Tirhakah marching against Sennacherib.',
        'The Encyclopaedia Judaica knows him as Taharqa, fourth pharaoh of a line from Kush, who reigned from 690/89 to 664 BC and was later beaten by Assyria.',
        'The same entry says that for the campaign of 701 BC the mention looks out of its time, since the pharaoh then would have been Shebitku; it may stand for the dynasty. How he could lead an army then depends on how the reigns and the campaign are dated, which is argued. One reference work was read.',
        'The king is real; the difficulty in the date should be stated with him.', ['sennacheribs-threat']),
      item('death-of-sennacherib', 'The murder of Sennacherib', 'medium', '2 Kings 19:37 and Isaiah 37:37-38 say that two of Sennacherib’s sons killed him and fled to Ararat, and that Esar Haddon became king.',
        'The Biblical Archaeology Society reports Christopher Jones’s study of Assyrian letters and records: Sennacherib was killed in Nineveh in a plot led by his sons, probably with Urad-Mullissu at its head, who is taken to be Adrammelech; Esarhaddon took the city and the brothers fled toward Urartu.',
        'A Babylonian chronicle says that one son killed him; Kings names two. Sharezer and the temple of Nisroch have not been identified. The study was read in a report and not in full, and that Urad-Mullissu is Adrammelech is the usual view and not certain.',
        'The outline in Kings agrees with Assyria’s own records of a palace murder.', ['sennacheribs-threat'])
    ] },
    { momentId: 'shadow-goes-back', items: [
      item('siloam-tunnel-inscription', 'The inscription in the water tunnel', 'medium', '2 Kings 20:20 and 2 Chronicles 32:30 say Hezekiah brought water into the city. An inscription was found in a tunnel that does this.',
        'A Hebrew inscription found in 1880 near the southern end of the tunnel, now in Istanbul, tells how two teams cut toward each other until they met, and the water flowed from the spring to the pool, “a distance of one thousand and two hundred cubits”. Its script is dated to the late eighth century BC.',
        'The inscription names no king. Linking the tunnel with Hezekiah is a strong inference from the script’s date and from the two verses; the Center for Online Judaic Studies calls it almost certain. Other datings have been proposed, and the text was read in translation.',
        'It is the workmen’s own account of a work that the Bible credits to Hezekiah.', ['hezekiah-trusts']),
      item('merodach-baladan-item', 'Merodach Baladan of Babylon', 'high', '2 Kings 20:12 and Isaiah 39:1 say Merodach Baladan of Babylon sent messengers to Hezekiah.',
        'The Encyclopaedia Judaica identifies him with Marduk-apla-iddina, a Chaldean known from Assyrian inscriptions, who ruled Babylonia from 722/721 to 710 BC and again briefly from 703, and fought Sargon II and Sennacherib.',
        'The king is historical, and messengers to another enemy of Assyria would fit his policy; no record of them outside the Bible is cited. The entry doubts that an alliance was possible after Sennacherib’s campaign of 701. The order of the events in these chapters is debated. One reference work was read.',
        'It sets the visit in a known struggle, and shows why a sick king’s treasury might interest Babylon.', ['sennacheribs-threat']),
      item('western-hill-wall-item', 'A wall on the western hill', 'medium', '2 Chronicles 32:5 says Hezekiah built “the other wall outside”. Old fortifications have been found on Jerusalem’s western hill.',
        'The Encyclopaedia Judaica says that some of the fortifications uncovered on the western hill may be Hezekiah’s other wall. It describes Avigad’s find of a length of Iron Age city wall about 8 m thick, and further pieces that show the city then took in much of that hill.',
        'The identification is given only as a possibility, and nothing on the wall names a builder. The page read does not give the wall’s popular name or an exact date for it, and the excavation reports were not read. How fast the city grew, and why, is argued.',
        'It shows that the Jerusalem which faced Assyria was larger than David’s city.', ['city-of-david'])
    ] }
  ];
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceK };
  else window.BT.evidence = window.BT.evidence.concat(evidenceK);
})();
