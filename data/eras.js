(function () {
  // Eras group moments on the timeline line. Each moment names one by id (`era`) and its book (`book`).
  // `number` is the part number and `chapters` the chapter range shown on the era opener. No dates here until they are verified.
  // To grow the timeline: add an era here and put the moments of each book in their own data file.
  const eras = [
    {
      id: 'beginnings',
      number: 1,
      chapters: 'Genesis 1–2',
      title: 'Beginnings',
      summary: 'Creation and the first people.'
    },
    {
      id: 'early-world',
      number: 2,
      chapters: 'Genesis 3–11',
      title: 'The Early World',
      summary: 'From the first family to the flood and the tower of Babel.'
    },
    {
      id: 'patriarchs',
      number: 3,
      chapters: 'Genesis 12–50',
      title: 'The Patriarchs',
      summary: 'Abraham and his family: Isaac, Jacob and Joseph.'
    },
    {
      id: 'egypt',
      number: 4,
      chapters: 'Exodus 1–15',
      title: 'Israel in Egypt',
      summary: 'From slavery to the night of the Passover and the crossing of the sea.'
    },
    {
      id: 'sinai',
      number: 5,
      chapters: 'Exodus 15–24',
      title: 'The Wilderness and Sinai',
      summary: 'Bread and water in the desert, then the covenant at the mountain.'
    },
    {
      id: 'tabernacle',
      number: 6,
      chapters: 'Exodus 25–40',
      title: 'The Tabernacle',
      summary: 'A tent for God’s presence, a broken covenant, and a renewed one.'
    },
    {
      id: 'holiness',
      number: 7,
      chapters: 'Leviticus 1–Numbers 10',
      title: 'Holiness at Sinai',
      summary: 'The law of offerings, priests and holy living, then the counting and arranging of the camp.'
    },
    {
      id: 'wilderness-march',
      number: 8,
      chapters: 'Numbers 10–21',
      title: 'The Wilderness',
      summary: 'The march from Sinai: complaints, the spies, rebellions, and the road to the plains of Moab.'
    },
    {
      id: 'moab',
      number: 9,
      chapters: 'Numbers 22–36',
      title: 'The Plains of Moab',
      summary: 'Balaam’s blessings, Peor, a new census, and the last instructions before the Jordan.'
    },
    {
      id: 'moses-first-speech',
      number: 10,
      chapters: 'Deuteronomy 1–4',
      title: 'Moses Looks Back',
      summary: 'On the plains of Moab Moses begins to speak to the generation that will enter the land, and recalls the road from Horeb.'
    },
    {
      id: 'law-at-moab',
      number: 11,
      chapters: 'Deuteronomy 5–26',
      title: 'The Law at Moab',
      summary: 'The ten words again, the call to love the LORD, and the laws for life in the land.'
    },
    {
      id: 'covenant-and-farewell',
      number: 12,
      chapters: 'Deuteronomy 27–34',
      title: 'The Covenant and the Farewell',
      summary: 'Blessings and curses, the choice of life, a song and a blessing, and the death of Moses on Nebo.'
    },
    {
      id: 'into-the-land',
      number: 13,
      chapters: 'Joshua 1–12',
      title: 'Into the Land',
      summary: 'Under Joshua, Israel crosses the Jordan, sees Jericho fall, and fights for the land in the south and the north.'
    },
    {
      id: 'inheritance',
      number: 14,
      chapters: 'Joshua 13–24',
      title: 'The Inheritance',
      summary: 'The land is shared out among the tribes, and at Shechem Joshua calls Israel to choose whom they will serve.'
    },
    // Judges on: [id, number, chapters, title, summary]
    ...[
      ['days-of-judges', 15, 'Judges 1–9', 'The Days of the Judges', 'Israel forgets the LORD, falls to raiders, cries out, and is rescued: by Othniel, Ehud, Deborah and Barak, and Gideon.'],
      ['no-king', 16, 'Judges 10–21', 'No King in Israel', 'Jephthah’s vow, Samson and the Philistines, and two dark stories from days when everyone did what was right in their own eyes.'],
      ['ruth-in-bethlehem', 17, 'Ruth 1–4', 'A Harvest in Bethlehem', 'In the days when the judges judged, a Moabite widow follows her mother-in-law home, and a family is given a future.'],
      ['asked-for-a-king', 18, '1 Samuel 1–15', 'Samuel and the King They Asked For', 'A prayed-for child becomes a prophet, the ark is lost and comes home, and Israel asks for a king like the nations.'],
      ['saul-and-david', 19, '1 Samuel 16–31', 'Saul and David', 'A shepherd is anointed, fights Goliath, and lives as a fugitive until Saul falls on Gilboa.'],
      ['david-the-king', 20, '2 Samuel 1–10', 'David the King', 'David is made king at Hebron and in Jerusalem, brings up the ark, and is promised a house that will stand.'],
      ['davids-house', 21, '2 Samuel 11–24', 'The Sword in David’s House', 'David’s sin, his son’s revolt, and an altar on a threshing floor.'],
      ['david-in-chronicles', 22, '1 Chronicles 1–29', 'David in Chronicles', 'The names from Adam on, the song for the ark, and all that David makes ready for a house he will not build.'],
      ['solomon-the-king', 23, '1 Kings 1–11', 'Solomon', 'An understanding heart, a house for the LORD’s name, and a king whose heart is turned away.'],
      ['two-kingdoms', 24, '1 Kings 12–16 · 2 Chronicles 10–16', 'Two Kingdoms', 'The tribes part from David’s house. From here Israel is the north and Judah the south, and a mark on each flag shows whose story it is.'],
      ['elijah-and-ahab', 25, '1 Kings 17–22', 'Elijah and Ahab', 'Drought and fire, a still small voice, a stolen vineyard, and a king who cannot hide.'],
      ['jehoshaphat-and-judah', 26, '2 Chronicles 17–20', 'Jehoshaphat of Judah', 'Teachers with the book of the law, judges in every town, and singers sent out before the army.'],
      ['elisha-the-prophet', 27, '2 Kings 1–8 · 2 Chronicles 21–22', 'Elisha', 'A cloak falls from the whirlwind, and signs follow in small houses and before great armies.'],
      ['jehu-and-after', 28, '2 Kings 9–14 · 2 Chronicles 22–25', 'Jehu and After', 'The house of Ahab ends, a hidden child is crowned in Judah, and the two kingdoms go on toward Jeroboam the Second.'],
      ['jonah-sent', 29, 'Jonah 1–4', 'Jonah', 'A prophet of Jeroboam’s days runs from the LORD, and finds him in the sea, in Nineveh, and under a withered plant.'],
      ['amos-at-bethel', 30, 'Amos 1–9', 'Amos', 'A shepherd of Judah is sent north in a rich age, to say that the LORD roars, and that justice must roll on like rivers.'],
      ['hosea-and-israel', 31, 'Hosea 1–14', 'Hosea', 'A broken marriage, a court case, and a Father who says, “How can I give you up, Ephraim?”'],
      ['end-of-israel', 32, '2 Kings 15–17 · 2 Chronicles 26–28', 'The End of Israel', 'Six kings in the north, Uzziah and Ahaz in the south, and Samaria carried away to Assyria.'],
      ['isaiah-in-jerusalem', 33, 'Isaiah 1–35', 'Isaiah in Jerusalem', 'From the days of Uzziah to Hezekiah a prophet in Jerusalem sees the LORD enthroned, and speaks of a remnant, a child, and a highway home.'],
      ['micah-of-moresheth', 34, 'Micah 1–7', 'Micah', 'In the days of Jotham, Ahaz and Hezekiah a man of a country town speaks to Samaria and Jerusalem, and of a ruler from Bethlehem.'],
      ['hezekiah-the-king', 35, '2 Kings 18–20 · 2 Chronicles 29–32 · Isaiah 36–39', 'Hezekiah', 'The temple opened, Assyria at the wall, and a shadow that goes back.'],
      ['isaiah-comfort', 36, 'Isaiah 40–66', 'Comfort My People', 'The second half of Isaiah’s book speaks to a people in exile: comfort, a servant who suffers, and new heavens and a new earth.'],
      ['manasseh-to-josiah', 37, '2 Kings 21–23 · 2 Chronicles 33–35', 'Manasseh to Josiah', 'The worst of Judah’s kings and the best, and a book found in the temple.'],
      ['zephaniah-in-josiahs-days', 38, 'Zephaniah 1–3', 'Zephaniah', 'In the days of Josiah a prophet speaks of the great day of the LORD, and of a God who sings over his people.'],
      ['jeremiah-in-jerusalem', 39, 'Jeremiah 1–36 · 2 Kings 23–24', 'Jeremiah in Jerusalem', 'From the days of Josiah a prophet speaks at the temple gate and in the potter’s house, writes to exiles, and promises a new covenant.'],
      ['daniel-in-babylon', 40, 'Daniel 1–4', 'Daniel in Babylon', 'The first captives at the court of Nebuchadnezzar: a dream, a furnace, and a king humbled.'],
      ['last-days-of-judah', 41, '2 Kings 24 · 2 Chronicles 36', 'The Last Kings of Judah', 'Jehoiachin is carried away with ten thousand, and Zedekiah rebels.'],
      ['ezekiel-by-the-chebar', 42, 'Ezekiel 1–32', 'Ezekiel by the Chebar', 'A priest among the exiles sees the glory of the LORD by a canal in Babylon, and sees it leave Jerusalem.'],
      ['jerusalem-falls', 43, 'Jeremiah 37–52 · 2 Kings 25', 'The Fall of Jerusalem', 'A prophet in the mire, a city burned, and the remnant on the road to Egypt.'],
      ['lamentations-over-zion', 44, 'Lamentations 1–5', 'Lamentations', 'Five poems mourn the city, with hope at their center.'],
      ['ezekiels-hope', 45, 'Ezekiel 33–48 · 2 Kings 25', 'Ezekiel’s Hope', 'After the news comes: a shepherd, a new heart, dry bones standing, and a river from the temple.'],
      ['daniels-last-kings', 46, 'Daniel 5–12', 'Daniel and the Last Kings', 'A hand writes on a wall, lions are still, and Daniel is shown what is to come.'],
      ['return-from-exile', 47, 'Ezra 1–4', 'The Return', 'Cyrus sends the exiles home. An altar and a foundation are laid, and the work is stopped.'],
      ['haggai-builds', 48, 'Haggai 1–2', 'Haggai', 'In the second year of Darius a prophet tells the people to consider their ways, and the building begins again.'],
      ['zechariah-sees', 49, 'Zechariah 1–14', 'Zechariah', 'Visions in the night, a lampstand and two olive trees, and a king who comes on a donkey.'],
      ['temple-finished', 50, 'Ezra 5–6', 'The Second Temple', 'A decree is found in the archives, and the house is finished and dedicated with joy.'],
      ['esther-in-susa', 51, 'Esther 1–10', 'Esther', 'In the days of Ahasuerus a queen who has hidden her people goes in to the king to save them.'],
      ['ezra-the-scribe', 52, 'Ezra 7–10', 'Ezra the Scribe', 'In the days of Artaxerxes a scribe comes from Babylon with the law, and mourns over the people’s marriages.'],
      ['nehemiah-builds', 53, 'Nehemiah 1–13', 'Nehemiah', 'The king’s cup bearer rebuilds the wall of Jerusalem, and the law is read to all the people.'],
      ['malachi-not-placed', 54, 'Malachi 1–4 · Not placed in time', 'Malachi', 'A dispute between the LORD and his people, and the promise of a messenger. The book gives no date.'],
      ['job-not-placed', 55, 'Job 1–42 · Not placed in time', 'Job', 'A blameless man who suffers, his friends, and an answer out of the whirlwind. The book gives no date.'],
      ['joel-not-placed', 56, 'Joel 1–3 · Not placed in time', 'Joel', 'Locusts, a call to turn, and the Spirit poured out. The book gives no date.'],
      ['obadiah-not-placed', 57, 'Obadiah 1 · Not placed in time', 'Obadiah', 'A word against Edom, who stood by in the day of his brother’s disaster. The book gives no date.'],
      ['nahum-not-placed', 58, 'Nahum 1–3 · Not placed in time', 'Nahum', 'The fall of Nineveh, seen and sung. The book gives no date.'],
      ['habakkuk-not-placed', 59, 'Habakkuk 1–3 · Not placed in time', 'Habakkuk', 'A prophet asks God how long, waits for the answer, and sings. The book gives no date.'],
      ['psalms-not-placed', 60, 'Psalms 1–150 · Not placed in time', 'Psalms', 'Five books of prayer and praise, gathered from many hands and many days.'],
      ['proverbs-not-placed', 61, 'Proverbs 1–31 · Not placed in time', 'Proverbs', 'Wisdom calls in the streets, and the sayings of Solomon and of others are gathered.'],
      ['ecclesiastes-not-placed', 62, 'Ecclesiastes 1–12 · Not placed in time', 'Ecclesiastes', 'The Preacher looks at all that is done under the sun, and says what remains.'],
      ['song-not-placed', 63, 'Song of Solomon 1–8 · Not placed in time', 'Song of Solomon', 'The greatest of songs: love that many waters cannot quench.']
    ].map((e) => ({ id: e[0], number: e[1], chapters: e[2], title: e[3], summary: e[4] }))
  ];
  const api = { eras };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
