(function () {
  // The people of Kings and 2 Chronicles who are not already in an earlier file. Same rules as the other people files; kings of the two kingdoms who share a name
  // are told apart by their kingdom.
  const { stub, full } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const S = 'solomon-the-king';
  const T = 'two-kingdoms';
  const E = 'elijah-and-ahab';
  const H = 'jehoshaphat-and-judah';
  const L = 'elisha-the-prophet';
  const U = 'jehu-and-after';
  const N = 'end-of-israel';
  const Z = 'hezekiah-the-king';
  const M = 'manasseh-to-josiah';
  const people = [
    stub('adonijah', 'Adonijah', S, 'David’s son who makes himself king, and is later put to death by Solomon.', ['1 Kings 1:5-53', '1 Kings 2:13-25'], ['solomon'], { parents: ['david'] }),
    stub('benaiah', 'Benaiah', S, 'One of David’s mighty men, Solomon’s captain.', ['2 Samuel 23:20-23', '1 Kings 1:32-38', '1 Kings 2:25-35'], ['joab']),
    stub('hiram-the-craftsman', 'Hiram the craftsman', S, 'A bronze worker of Tyre whose mother was of Naphtali; he casts the temple’s pillars and sea.', ['1 Kings 7:13-47', '2 Chronicles 2:13-14'], ['hiram', 'solomon']),
    stub('queen-of-sheba', 'The queen of Sheba', S, 'A queen who comes to test Solomon with hard questions. The text does not name her.', ['1 Kings 10:1-13', 'Matthew 12:42'], ['solomon']),
    stub('hadad', 'Hadad the Edomite', S, 'An adversary of Solomon, who had fled to Egypt as a child.', ['1 Kings 11:14-22'], ['solomon']),
    stub('rezon', 'Rezon', S, 'An adversary of Solomon, who reigned in Damascus.', ['1 Kings 11:23-25'], ['solomon']),
    stub('ahijah', 'Ahijah of Shiloh', S, 'The prophet who tears his cloak in twelve pieces before Jeroboam.', ['1 Kings 11:29-39', '1 Kings 14:1-18'], ['jeroboam']),
    full('jeroboam', 'Jeroboam', S, 'The first king of the northern tribes, who sets up golden calves at Bethel and Dan.', ['1 Kings 11:26-40', '1 Kings 12:20-33', '1 Kings 13:1-6', '1 Kings 14:20'], ['rehoboam', 'ahijah'], {}, {
      sketch: 'Jeroboam son of Nebat is an able young man whom Solomon sets over the work of Joseph’s house (1 Kings 11:26-28). Ahijah promises him ten tribes (11:31). Israel makes him king, and he sets a golden calf in Bethel and one in Dan so that the people will not go up to Jerusalem (12:20, 12:28-29). His hand dries up at the altar and is restored (13:4-6). He reigns twenty-two years (14:20), and Kings measures the later kings of Israel by his sin.',
      did: ['Became king of the ten tribes (1 Kings 12:20)', 'Set up the calves at Bethel and Dan (1 Kings 12:28-30)']
    }),
    stub('rehoboam', 'Rehoboam', T, 'Solomon’s son, whose harsh answer divides the kingdom.', ['1 Kings 12:1-24', '1 Kings 14:21-31', '2 Chronicles 12:1-16'], ['jeroboam'], { parents: ['solomon'], children: ['abijah'] }),
    stub('shemaiah', 'Shemaiah', T, 'The man of God who turns back Rehoboam’s army, and speaks when Shishak comes.', ['1 Kings 12:22-24', '2 Chronicles 12:5-8'], ['rehoboam']),
    stub('shishak', 'Shishak', T, 'The king of Egypt who takes the treasures of Jerusalem.', ['1 Kings 14:25-26', '2 Chronicles 12:2-9'], ['rehoboam']),
    stub('man-of-god-from-judah', 'The man of God from Judah', T, 'The prophet who cries against the altar at Bethel. The text does not name him.', ['1 Kings 13:1-32', '2 Kings 23:17-18'], ['jeroboam']),
    stub('abijah', 'Abijah', T, 'Rehoboam’s son, king of Judah three years; Kings calls him Abijam.', ['1 Kings 15:1-8', '2 Chronicles 13:1-22'], ['rehoboam'], { parents: ['rehoboam'], children: ['asa'] }),
    stub('asa', 'Asa', T, 'A king of Judah who relies on the LORD, and late in life on Syria.', ['1 Kings 15:9-24', '2 Chronicles 14:2-15', '2 Chronicles 16:7-12'], ['abijah'], { parents: ['abijah'], children: ['jehoshaphat'] }),
    stub('zerah', 'Zerah', T, 'The Ethiopian who comes against Asa with a great army.', ['2 Chronicles 14:9-13'], ['asa']),
    stub('azariah-son-of-oded', 'Azariah son of Oded', T, 'A prophet who tells Asa that the LORD is with them while they are with him.', ['2 Chronicles 15:1-8'], ['asa']),
    stub('hanani', 'Hanani', T, 'The seer whom Asa puts in prison.', ['2 Chronicles 16:7-10'], ['asa'], { children: ['jehu-son-of-hanani'] }),
    stub('nadab-king', 'Nadab of Israel', T, 'Jeroboam’s son, king two years.', ['1 Kings 15:25-31'], ['baasha']),
    stub('baasha', 'Baasha', T, 'The king of Israel who ends Jeroboam’s house.', ['1 Kings 15:27-34', '1 Kings 16:1-7'], ['nadab-king'], { children: ['elah-king'] }),
    stub('elah-king', 'Elah of Israel', T, 'Baasha’s son, killed by Zimri.', ['1 Kings 16:8-14'], ['zimri-king'], { parents: ['baasha'] }),
    stub('zimri-king', 'Zimri of Israel', T, 'A captain of chariots who reigns seven days.', ['1 Kings 16:9-20'], ['elah-king']),
    stub('tibni', 'Tibni', T, 'Omri’s rival for the throne of Israel.', ['1 Kings 16:21-22'], ['omri']),
    stub('omri', 'Omri', T, 'The king of Israel who builds Samaria.', ['1 Kings 16:16-28', 'Micah 6:16'], ['ahab'], { children: ['ahab'] }),
    stub('ahab', 'Ahab', T, 'A king of Israel who marries Jezebel and serves Baal, and is faced by Elijah.', ['1 Kings 16:29-33', '1 Kings 18:16-20', '1 Kings 21:1-29', '1 Kings 22:29-40'], ['elijah', 'jezebel'], { parents: ['omri'], spouses: ['jezebel'], children: ['ahaziah-of-israel', 'jehoram-of-israel'] }),
    stub('jezebel', 'Jezebel', T, 'A princess of Sidon, Ahab’s wife, who promotes Baal and has Naboth killed.', ['1 Kings 16:31', '1 Kings 18:4', '1 Kings 21:5-16', '2 Kings 9:30-37'], ['ahab'], { spouses: ['ahab'], children: ['ahaziah-of-israel', 'jehoram-of-israel'] }),
    full('elijah', 'Elijah', E, 'The prophet of drought and fire, who hears a still small voice and is taken up by a whirlwind.', ['1 Kings 17:1-24', '1 Kings 18:20-46', '1 Kings 19:1-18', '2 Kings 2:1-14', 'Malachi 4:5', 'James 5:17-18'], ['elisha', 'ahab'], {}, {
      sketch: 'Elijah the Tishbite, of Gilead, announces a drought to Ahab (1 Kings 17:1). Ravens feed him, and a widow’s jar does not run out (17:6, 17:16). On Carmel fire falls at his prayer (18:38). He flees from Jezebel to Horeb and hears a still small voice (19:8-13). He faces Ahab over Naboth (21:17-24). He goes up by a whirlwind into heaven (2 Kings 2:11). Malachi promises his coming, and the Gospels speak of him with John the Baptist and at the transfiguration (Malachi 4:5, Matthew 17:3, 17:10-13).',
      did: ['Announced the drought and prayed for rain (1 Kings 17-18)', 'Called Israel back to the LORD on Carmel (1 Kings 18)', 'Called Elisha to follow him (1 Kings 19:19-21)']
    }),
    stub('widow-of-zarephath', 'The widow of Zarephath', E, 'A widow of Sidon who feeds Elijah and whose son is raised. The text does not name her.', ['1 Kings 17:9-24', 'Luke 4:26'], ['elijah']),
    stub('obadiah-of-ahabs-house', 'Obadiah of Ahab’s house', E, 'The steward who hides a hundred prophets in caves. He is not said to be the prophet of the book of Obadiah.', ['1 Kings 18:3-16'], ['elijah', 'ahab']),
    full('elisha', 'Elisha', E, 'Elijah’s servant and heir, whose signs meet both the poor and the great.', ['1 Kings 19:19-21', '2 Kings 2:9-15', '2 Kings 4:1-44', '2 Kings 5:8-14', '2 Kings 6:5-18', '2 Kings 13:14-21'], ['elijah', 'gehazi'], {}, {
      sketch: 'Elisha son of Shaphat is plowing when Elijah throws his cloak on him (1 Kings 19:19). He sees Elijah taken, and divides the Jordan with the fallen cloak (2 Kings 2:12-14). He gives a widow oil, raises the Shunammite’s son, heals Naaman, makes iron float, and leads a blinded army to Samaria and has it fed (4:1-7, 4:32-37, 5:10-14, 6:6, 6:18-23). He weeps over what Hazael will do (8:11-12). A dead man revives on touching his bones (13:21).',
      did: ['Asked for a double portion of Elijah’s spirit (2 Kings 2:9)', 'Healed Naaman the Syrian (2 Kings 5)', 'Fed his enemies and sent them home (2 Kings 6:22-23)']
    }),
    stub('ben-hadad', 'Ben Hadad', E, 'The name of kings of Syria who fight Israel.', ['1 Kings 15:18-20', '1 Kings 20:1-34', '2 Kings 6:24', '2 Kings 8:7-15'], ['ahab', 'hazael']),
    stub('naboth', 'Naboth', E, 'A man of Jezreel killed for his vineyard.', ['1 Kings 21:1-16'], ['ahab', 'jezebel']),
    stub('micaiah', 'Micaiah', E, 'The prophet who tells Ahab the truth about Ramoth Gilead.', ['1 Kings 22:8-28', '2 Chronicles 18:7-27'], ['ahab']),
    full('jehoshaphat', 'Jehoshaphat', E, 'A king of Judah who teaches the law, appoints judges, and goes to battle with singers.', ['1 Kings 22:41-50', '2 Chronicles 17:3-9', '2 Chronicles 19:4-11', '2 Chronicles 20:1-30'], ['asa'], { parents: ['asa'], children: ['jehoram-of-judah'] }, {
      sketch: 'Jehoshaphat son of Asa seeks the God of his father (2 Chronicles 17:3-4). He sends teachers with the book of the law through Judah and sets judges in its towns (17:7-9, 19:5-7). He allies himself with Ahab and is rebuked for it (19:2). When a great army comes he proclaims a fast, and sends singers before his men, and the enemy is destroyed (20:3, 20:21-22). He reigns twenty-five years (1 Kings 22:42).',
      name: 'The text does not explain the name; in Hebrew it means “the LORD judges”.',
      did: ['Had the law taught in Judah (2 Chronicles 17:7-9)', 'Appointed judges (2 Chronicles 19:5-11)', 'Met an invasion with prayer and praise (2 Chronicles 20)']
    }),
    stub('ahaziah-of-israel', 'Ahaziah of Israel', E, 'Ahab’s son, who sends to ask the god of Ekron.', ['1 Kings 22:51-53', '2 Kings 1:2-18'], ['elijah'], { parents: ['ahab', 'jezebel'] }),
    stub('jehu-son-of-hanani', 'Jehu son of Hanani', H, 'A seer who rebukes Baasha and Jehoshaphat.', ['1 Kings 16:1-7', '2 Chronicles 19:2-3'], ['jehoshaphat'], { parents: ['hanani'] }),
    stub('jahaziel', 'Jahaziel', H, 'A Levite of the sons of Asaph who says that the battle is God’s.', ['2 Chronicles 20:14-17'], ['jehoshaphat']),
    stub('jehoram-of-israel', 'Jehoram (Joram) of Israel', L, 'Ahab’s son, killed by Jehu on Naboth’s ground.', ['2 Kings 3:1-12', '2 Kings 9:14-26'], ['jehu'], { parents: ['ahab', 'jezebel'] }),
    stub('mesha', 'Mesha', L, 'The king of Moab, a sheep breeder, who rebels against Israel.', ['2 Kings 3:4-27'], ['jehoram-of-israel']),
    stub('widow-with-the-oil', 'The widow with the oil', L, 'The widow of a prophet, whose oil fills every container she borrows. The text does not name her.', ['2 Kings 4:1-7'], ['elisha']),
    stub('shunammite-woman', 'The Shunammite woman', L, 'She makes a room for Elisha; her son dies and is raised. The text does not name her.', ['2 Kings 4:8-37', '2 Kings 8:1-6'], ['elisha']),
    stub('gehazi', 'Gehazi', L, 'Elisha’s servant, who lies for gain and becomes a leper.', ['2 Kings 4:12-31', '2 Kings 5:20-27', '2 Kings 8:4-5'], ['elisha', 'naaman']),
    stub('naaman', 'Naaman', L, 'The commander of Syria’s army, healed of leprosy in the Jordan.', ['2 Kings 5:1-19', 'Luke 4:27'], ['elisha']),
    stub('girl-who-served-naaman', 'The girl in Naaman’s house', L, 'A captive from Israel who speaks of the prophet in Samaria. The text does not name her.', ['2 Kings 5:2-4'], ['naaman']),
    stub('four-lepers-at-samaria', 'The four lepers at Samaria’s gate', L, 'Outcasts who find the Syrian camp empty and carry the news.', ['2 Kings 7:3-11'], []),
    stub('hazael', 'Hazael', L, 'The servant who becomes king of Syria, over whom Elisha weeps.', ['1 Kings 19:15', '2 Kings 8:8-15', '2 Kings 10:32-33', '2 Kings 12:17-18'], ['elisha']),
    stub('jehoram-of-judah', 'Jehoram of Judah', L, 'Jehoshaphat’s son, who kills his brothers and receives a letter from Elijah.', ['2 Kings 8:16-24', '2 Chronicles 21:1-20'], ['athaliah'], { parents: ['jehoshaphat'], spouses: ['athaliah'], children: ['ahaziah-of-judah', 'jehosheba'] }),
    stub('ahaziah-of-judah', 'Ahaziah of Judah', L, 'King of Judah one year, killed in Jehu’s revolt.', ['2 Kings 8:25-29', '2 Kings 9:27-29', '2 Chronicles 22:1-9'], ['jehu'], { parents: ['jehoram-of-judah', 'athaliah'], children: ['joash-of-judah'] }),
    stub('athaliah', 'Athaliah', L, 'Queen of Judah, of Ahab’s family, who destroys the royal house.', ['2 Kings 8:26', '2 Kings 11:1-16', '2 Chronicles 22:2-12'], ['joash-of-judah'], { spouses: ['jehoram-of-judah'], children: ['ahaziah-of-judah'] }),
    stub('jehu', 'Jehu', U, 'The captain anointed king of Israel to end the house of Ahab.', ['1 Kings 19:16', '2 Kings 9:1-37', '2 Kings 10:1-36', 'Hosea 1:4'], ['jezebel'], { children: ['jehoahaz-of-israel'] }),
    stub('jehosheba', 'Jehosheba', U, 'The king’s daughter who hides the baby Joash.', ['2 Kings 11:2-3', '2 Chronicles 22:11-12'], ['joash-of-judah'], { parents: ['jehoram-of-judah'], spouses: ['jehoiada'] }),
    stub('jehoiada', 'Jehoiada', U, 'The priest who crowns Joash and guides him.', ['2 Kings 11:4-17', '2 Kings 12:2-9', '2 Chronicles 24:15-16'], ['joash-of-judah'], { spouses: ['jehosheba'], children: ['zechariah-son-of-jehoiada'] }),
    stub('joash-of-judah', 'Joash of Judah', U, 'The boy king hidden in the temple, who later turns away.', ['2 Kings 11:2-21', '2 Kings 12:1-21', '2 Chronicles 24:1-27'], ['jehoiada'], { parents: ['ahaziah-of-judah'], children: ['amaziah'] }),
    stub('zechariah-son-of-jehoiada', 'Zechariah son of Jehoiada', U, 'The priest’s son stoned in the court of the temple.', ['2 Chronicles 24:20-22'], ['joash-of-judah'], { parents: ['jehoiada'] }),
    stub('jehoahaz-of-israel', 'Jehoahaz of Israel', U, 'Jehu’s son, who begs the LORD for help against Syria.', ['2 Kings 13:1-9'], ['hazael'], { parents: ['jehu'], children: ['jehoash-of-israel'] }),
    stub('jehoash-of-israel', 'Jehoash of Israel', U, 'The king who weeps over Elisha and strikes the ground three times.', ['2 Kings 13:10-25', '2 Kings 14:8-16'], ['elisha'], { parents: ['jehoahaz-of-israel'], children: ['jeroboam-the-second'] }),
    stub('amaziah', 'Amaziah', U, 'A king of Judah who beats Edom and then bows to its gods.', ['2 Kings 14:1-20', '2 Chronicles 25:1-28'], ['jehoash-of-israel'], { parents: ['joash-of-judah'], children: ['uzziah'] }),
    stub('jeroboam-the-second', 'Jeroboam the Second', U, 'King of Israel forty-one years, in whose days Amos and Hosea spoke.', ['2 Kings 14:23-29', 'Amos 1:1', 'Hosea 1:1'], ['jonah'], { parents: ['jehoash-of-israel'], children: ['zechariah-of-israel'] }),
    full('jonah', 'Jonah', U, 'A prophet of Israel sent to Nineveh, who flees and is swallowed by a great fish.', ['2 Kings 14:25', 'Jonah 1:1-17', 'Jonah 2:1-10', 'Jonah 4:1-11', 'Matthew 12:39-41'], ['jeroboam-the-second'], {}, {
      sketch: 'Jonah son of Amittai, of Gath Hepher, speaks in the days of Jeroboam the Second (2 Kings 14:25). Sent to Nineveh, he takes ship the other way, is thrown into the sea, and is three days and nights in the belly of a fish (Jonah 1:3, 1:15-17). He prays, is put out on dry land, goes to Nineveh, and is angry when God spares it (2:1-10, 3:3-4, 4:1). Jesus speaks of the sign of Jonah (Matthew 12:39-41).',
      did: ['Foretold the restored border of Israel (2 Kings 14:25)', 'Fled from God and was brought back (Jonah 1-2)', 'Called Nineveh to account (Jonah 3:4)']
    }),
    stub('zechariah-of-israel', 'Zechariah of Israel', N, 'The last king of Jehu’s house, who reigns six months.', ['2 Kings 15:8-12'], ['shallum'], { parents: ['jeroboam-the-second'] }),
    stub('shallum', 'Shallum', N, 'King of Israel for one month.', ['2 Kings 15:10-15'], ['menahem']),
    stub('menahem', 'Menahem', N, 'A king of Israel who pays tribute to Pul of Assyria.', ['2 Kings 15:14-22'], ['pekahiah'], { children: ['pekahiah'] }),
    stub('pekahiah', 'Pekahiah', N, 'Menahem’s son, killed by Pekah.', ['2 Kings 15:22-26'], ['pekah'], { parents: ['menahem'] }),
    stub('pekah', 'Pekah', N, 'A king of Israel who attacks Judah with Rezin of Syria.', ['2 Kings 15:25-31', '2 Kings 16:5', 'Isaiah 7:1'], ['rezin']),
    stub('hoshea', 'Hoshea', N, 'The last king of Israel.', ['2 Kings 15:30', '2 Kings 17:1-6'], ['shalmaneser']),
    stub('tiglath-pileser', 'Tiglath Pileser', N, 'A king of Assyria who takes the north of Israel and helps Ahaz.', ['2 Kings 15:29', '2 Kings 16:7-10'], ['ahaz']),
    stub('uzziah', 'Uzziah (Azariah)', N, 'King of Judah fifty-two years, struck with leprosy in the temple.', ['2 Kings 15:1-7', '2 Chronicles 26:1-23', 'Isaiah 6:1'], ['jotham-of-judah'], { parents: ['amaziah'], children: ['jotham-of-judah'] }),
    stub('azariah-the-priest', 'Azariah the priest', N, 'The chief priest who resists King Uzziah.', ['2 Chronicles 26:17-20'], ['uzziah']),
    stub('jotham-of-judah', 'Jotham of Judah', N, 'Uzziah’s son, who governs for him and then reigns sixteen years.', ['2 Kings 15:32-38', '2 Chronicles 27:1-9'], ['uzziah'], { parents: ['uzziah'], children: ['ahaz'] }),
    stub('ahaz', 'Ahaz', N, 'A king of Judah who calls on Assyria and shuts the temple.', ['2 Kings 16:1-20', '2 Chronicles 28:1-27', 'Isaiah 7:1-12'], ['isaiah'], { parents: ['jotham-of-judah'], children: ['hezekiah'] }),
    stub('rezin', 'Rezin', N, 'The king of Syria who attacks Judah with Pekah.', ['2 Kings 16:5-9', 'Isaiah 7:1-8'], ['pekah']),
    stub('oded', 'Oded', N, 'A prophet of Israel who has Judah’s captives sent home.', ['2 Chronicles 28:9-11'], ['pekah']),
    stub('shalmaneser', 'Shalmaneser', N, 'The king of Assyria who besieges Samaria.', ['2 Kings 17:3-6', '2 Kings 18:9'], ['hoshea']),
    full('isaiah', 'Isaiah', N, 'A prophet of Judah who sees the LORD enthroned, and speaks to Ahaz and Hezekiah.', ['Isaiah 1:1', 'Isaiah 6:1-13', 'Isaiah 7:3-17', '2 Kings 19:5-7', '2 Kings 20:1-11', '2 Chronicles 26:22'], ['hezekiah', 'ahaz'], {}, {
      sketch: 'Isaiah son of Amoz speaks in the days of Uzziah, Jotham, Ahaz and Hezekiah (Isaiah 1:1). In the year Uzziah dies he sees the LORD on a high throne and is sent (6:1-8). He tells Ahaz not to fear, and gives him a sign (7:4, 7:14). He brings Hezekiah the LORD’s word against Sennacherib, and the sign of the shadow (2 Kings 19:20-34, 20:8-11). His sons’ names are signs (Isaiah 7:3, 8:3, 8:18).',
      did: ['Saw the LORD and answered, “Here I am. Send me!” (Isaiah 6)', 'Spoke to Ahaz and to Hezekiah (Isaiah 7, 37-39)', 'Wrote of Uzziah’s acts (2 Chronicles 26:22)']
    }),
    full('hezekiah', 'Hezekiah', Z, 'A king of Judah who trusts the LORD against Assyria and is given fifteen more years.', ['2 Kings 18:1-8', '2 Kings 19:14-19', '2 Kings 20:1-11', '2 Chronicles 30:18-20', 'Isaiah 38:1-20'], ['isaiah', 'sennacherib'], { parents: ['ahaz'], children: ['king-manasseh'] }, {
      sketch: 'Hezekiah son of Ahaz breaks the bronze serpent and opens the temple doors his father shut (2 Kings 18:4, 2 Chronicles 29:3). He calls north and south to a Passover and prays for those who come unready (30:18-20). He spreads Sennacherib’s letter before the LORD (2 Kings 19:14). Sick to death, he weeps, and is given fifteen years and the sign of the shadow (20:1-11). He shows Babylon’s messengers his treasures (20:13).',
      did: ['Reformed the worship of Judah (2 Kings 18:4)', 'Kept a great Passover (2 Chronicles 30)', 'Prayed when Assyria came (2 Kings 19)']
    }),
    stub('sennacherib', 'Sennacherib', Z, 'The king of Assyria who invades Judah and goes home without Jerusalem.', ['2 Kings 18:13', '2 Kings 19:35-37'], ['hezekiah']),
    stub('rabshakeh', 'Rabshakeh', Z, 'The Assyrian officer who calls to the people on Jerusalem’s wall.', ['2 Kings 18:17-37', 'Isaiah 36:4-20'], ['sennacherib']),
    stub('eliakim', 'Eliakim', Z, 'The steward of Hezekiah’s house.', ['2 Kings 18:18', 'Isaiah 22:20-24'], ['shebna']),
    stub('shebna', 'Shebna', Z, 'An officer of Hezekiah, rebuked by Isaiah.', ['2 Kings 18:18', 'Isaiah 22:15-19'], ['eliakim']),
    stub('tirhakah', 'Tirhakah', Z, 'The king of Ethiopia who marches against Sennacherib.', ['2 Kings 19:9', 'Isaiah 37:9'], ['sennacherib']),
    stub('merodach-baladan', 'Merodach Baladan', Z, 'The king of Babylon who sends messengers to Hezekiah.', ['2 Kings 20:12-13', 'Isaiah 39:1'], ['hezekiah']),
    stub('king-manasseh', 'Manasseh, king of Judah', M, 'The king who reigns fifty-five years, fills Jerusalem with idols and blood, and in Chronicles prays in chains.', ['2 Kings 21:1-18', '2 Chronicles 33:1-20'], ['amon'], { parents: ['hezekiah'], children: ['amon'] }),
    stub('amon', 'Amon', M, 'Manasseh’s son, king two years.', ['2 Kings 21:19-26', '2 Chronicles 33:21-25'], ['josiah'], { parents: ['king-manasseh'], children: ['josiah'] }),
    full('josiah', 'Josiah', M, 'The king who hears the book of the law read and turns to the LORD with all his heart.', ['1 Kings 13:2', '2 Kings 22:1-20', '2 Kings 23:1-30', '2 Chronicles 35:20-25'], ['huldah', 'hilkiah'], { parents: ['amon'], children: ['jehoahaz-of-judah', 'jehoiakim', 'zedekiah'] }, {
      sketch: 'Josiah is made king at eight years old (2 Kings 22:1). In his eighteenth year the book of the law is found in the temple; when it is read to him he tears his clothes (22:8-11). Huldah tells him that the disaster will not come in his days (22:18-20). He makes a covenant, destroys the high places as far as Bethel, and keeps a great Passover (23:1-23). He is killed at Megiddo by Pharaoh Necoh, and Jeremiah laments him (23:29, 2 Chronicles 35:25).',
      did: ['Renewed the covenant (2 Kings 23:1-3)', 'Broke down the altar at Bethel, as foretold (2 Kings 23:15-16)', 'Kept the Passover (2 Kings 23:21-23)']
    }),
    stub('hilkiah', 'Hilkiah', M, 'The high priest who finds the book of the law.', ['2 Kings 22:4-14', '2 Kings 23:4'], ['shaphan']),
    stub('shaphan', 'Shaphan', M, 'The scribe who reads the book to Josiah.', ['2 Kings 22:3-14'], ['hilkiah']),
    stub('huldah', 'Huldah', M, 'The prophetess whom Josiah’s men ask about the book.', ['2 Kings 22:14-20', '2 Chronicles 34:22-28'], ['josiah']),
    stub('necoh', 'Pharaoh Necoh', M, 'The king of Egypt who kills Josiah and sets up Jehoiakim.', ['2 Kings 23:29-35', '2 Chronicles 35:20-24', 'Jeremiah 46:2'], ['josiah']),
    full('jeremiah', 'Jeremiah', M, 'A prophet from Anathoth who speaks through Jerusalem’s last kings and sees the city fall.', ['Jeremiah 1:1-10', 'Jeremiah 20:7-9', 'Jeremiah 26:1-15', 'Jeremiah 31:31-34', 'Jeremiah 38:6-13', '2 Chronicles 35:25'], ['josiah'], {}, {
      sketch: 'Jeremiah son of Hilkiah, of the priests in Anathoth, is told that he was known before he was formed, and says that he is a child (Jeremiah 1:5-6). He speaks from Josiah’s thirteenth year until the city is carried away (1:2-3). He is beaten, put in stocks and let down into a cistern (20:2, 38:6). He writes to the exiles, promises a new covenant, and buys a field while the city is besieged (29:4-14, 31:31, 32:9). He is taken to Egypt against his word (43:6-7).',
      did: ['Preached at the temple gate (Jeremiah 7)', 'Had his words written by Baruch, twice (Jeremiah 36)', 'Promised a new covenant (Jeremiah 31:31-34)']
    })
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
