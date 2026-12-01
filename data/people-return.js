(function () {
  // The people of Ezra, Nehemiah, Esther, Haggai, Zechariah, Malachi, Job and the books not placed in time. Same rules as the other people files.
  const { stub, full } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const people = [
    stub('sheshbazzar', 'Sheshbazzar', 'return-from-exile', 'The prince of Judah who brings the temple vessels home.', ['Ezra 1:8-11', 'Ezra 5:14-16'], ['zerubbabel']),
    stub('zerubbabel', 'Zerubbabel', 'return-from-exile', 'The governor of Judah, of David’s line, who leads the return and begins the temple.', ['Ezra 3:8', 'Haggai 1:1', 'Haggai 2:20-23', 'Zechariah 4:6-10', 'Matthew 1:12'], ['jeshua']),
    stub('jeshua', 'Jeshua (Joshua) the high priest', 'return-from-exile', 'The high priest of the return, seen in filthy garments in Zechariah’s vision.', ['Ezra 3:2', 'Haggai 1:1', 'Zechariah 3:1-10'], ['zerubbabel']),
    stub('rehum', 'Rehum', 'return-from-exile', 'The chancellor who writes to Artaxerxes against Jerusalem.', ['Ezra 4:8-23'], ['artaxerxes']),
    stub('darius', 'Darius king of Persia', 'haggai-builds', 'The king in whose second year the work begins again, and in whose sixth the house is finished.', ['Ezra 4:24', 'Ezra 6:1-15', 'Haggai 1:1', 'Zechariah 1:1'], ['tattenai']),
    stub('haggai', 'Haggai', 'haggai-builds', 'The prophet who tells the people to consider their ways and build.', ['Ezra 5:1', 'Haggai 1:1-13', 'Haggai 2:1-23'], ['zechariah-the-prophet', 'zerubbabel']),
    stub('zechariah-the-prophet', 'Zechariah the prophet', 'zechariah-sees', 'Son of Berechiah, son of Iddo; a prophet of the rebuilding, who sees visions in the night.', ['Ezra 5:1', 'Zechariah 1:1', 'Zechariah 1:7-8', 'Zechariah 4:1-6'], ['haggai', 'angel-who-spoke-with-zechariah']),
    stub('angel-who-spoke-with-zechariah', 'The angel who spoke with Zechariah', 'zechariah-sees', 'The angel who answers the prophet’s questions about what he sees.', ['Zechariah 1:9-14', 'Zechariah 2:3', 'Zechariah 4:1-6'], ['zechariah-the-prophet']),
    stub('tattenai', 'Tattenai', 'temple-finished', 'The governor beyond the River who asks who gave leave to build.', ['Ezra 5:3-17', 'Ezra 6:13'], ['darius']),
    stub('ahasuerus', 'Ahasuerus', 'esther-in-susa', 'The king of Persia from India to Ethiopia, who makes Esther queen.', ['Ezra 4:6', 'Esther 1:1-3', 'Esther 2:17', 'Esther 6:1'], ['haman'], { spouses: ['vashti', 'esther'] }),
    stub('vashti', 'Vashti', 'esther-in-susa', 'The queen who refuses to come at the king’s command.', ['Esther 1:9-19'], [], { spouses: ['ahasuerus'] }),
    stub('memucan', 'Memucan', 'esther-in-susa', 'The wise man who advises that Vashti be put away.', ['Esther 1:14-21'], ['vashti']),
    full('esther', 'Esther', 'esther-in-susa', 'A Jewish orphan in Susa who becomes queen of Persia, and goes in to the king to plead for her people.', ['Esther 2:7-20', 'Esther 4:13-16', 'Esther 5:1-8', 'Esther 7:1-6', 'Esther 8:3-6', 'Esther 9:29-32'], ['mordecai', 'haman'], { spouses: ['ahasuerus'] }, {
      name: 'Her Hebrew name is Hadassah (Esther 2:7).',
      sketch: 'Esther, also called Hadassah, has neither father nor mother, and is brought up in Susa by her cousin Mordecai (Esther 2:7). She is taken to the king’s house and made queen, and tells no one that she is a Jew (2:10, 2:17). When Haman has the king decree the death of her people, Mordecai charges her to speak. She calls for a fast, goes in uncalled, and at her second banquet asks for her life and her people’s (4:16, 5:1-2, 7:3-4). She confirms the feast of Purim by a letter (9:29-32).',
      did: ['Went in to the king uncalled (Esther 5:1-2)', 'Pleaded for her people (Esther 7:3-6, 8:3-6)', 'Confirmed the feast of Purim (Esther 9:29-32)']
    }),
    full('mordecai', 'Mordecai', 'esther-in-susa', 'A Jew of Benjamin at the king’s gate, who brings up Esther and will not bow to Haman.', ['Esther 2:5-7', 'Esther 2:21-23', 'Esther 3:2-4', 'Esther 4:13-14', 'Esther 6:10-11', 'Esther 9:20-22', 'Esther 10:3'], ['esther', 'haman'], {}, {
      sketch: 'Mordecai, a Benjamite whose family was carried away with Jeconiah, brings up his uncle’s daughter Esther (Esther 2:5-7). He uncovers a plot against the king, and it is written in the chronicles (2:21-23). He will not bow to Haman, and Haman sets out to destroy all the Jews (3:2-6). He tells Esther that she may have come to the kingdom for such a time as this (4:14). He is led in honor through the city by Haman, receives the king’s ring, and writes to keep the days of Purim (6:11, 8:2, 9:20).',
      did: ['Uncovered a plot against the king (Esther 2:21-23)', 'Charged Esther to speak (Esther 4:13-14)', 'Wrote to keep the days of Purim (Esther 9:20-22)']
    }),
    stub('hegai', 'Hegai', 'esther-in-susa', 'The king’s eunuch, keeper of the women, who is kind to Esther.', ['Esther 2:3', 'Esther 2:8-15'], ['esther']),
    stub('haman', 'Haman the Agagite', 'esther-in-susa', 'The king’s chief prince, who plots to destroy the Jews and dies on his own gallows.', ['Esther 3:1-11', 'Esther 5:9-14', 'Esther 6:6-12', 'Esther 7:6-10'], ['mordecai', 'esther'], { spouses: ['zeresh'] }),
    stub('zeresh', 'Zeresh', 'esther-in-susa', 'Haman’s wife, who proposes the gallows, and then foretells his fall.', ['Esther 5:10-14', 'Esther 6:13'], [], { spouses: ['haman'] }),
    stub('hathach', 'Hathach', 'esther-in-susa', 'The eunuch who carries words between Esther and Mordecai.', ['Esther 4:5-10'], ['esther', 'mordecai']),
    stub('harbonah', 'Harbonah', 'esther-in-susa', 'The eunuch who points out Haman’s gallows.', ['Esther 1:10', 'Esther 7:9'], ['haman']),
    full('ezra', 'Ezra', 'ezra-the-scribe', 'A priest and scribe, who sets his heart to seek, do and teach the law of the LORD.', ['Ezra 7:1-10', 'Ezra 8:21-23', 'Ezra 9:5-6', 'Nehemiah 8:1-6', 'Nehemiah 12:36'], ['nehemiah', 'artaxerxes'], {}, {
      sketch: 'Ezra, a priest of Aaron’s line and a scribe skilled in the law of Moses, comes up from Babylon to Jerusalem with the king’s letter (Ezra 7:1-10). He fasts by the Ahava for a safe way, being ashamed to ask for soldiers (8:21-23). When he hears of the marriages with the peoples of the lands he prays in shame, and the people weep (9:5-6, 10:1). Later he reads the law from morning until midday before all the people, and leads one of the choirs on the wall (Nehemiah 8:1-6, 12:36).',
      did: ['Led exiles home with the king’s gifts (Ezra 7-8)', 'Prayed over the people’s guilt (Ezra 9)', 'Read the law at the water gate (Nehemiah 8)']
    }),
    stub('artaxerxes', 'Artaxerxes', 'ezra-the-scribe', 'The king of Persia who sends Ezra, and then Nehemiah, his cup bearer, to Jerusalem.', ['Ezra 7:11-26', 'Nehemiah 2:1-8', 'Nehemiah 13:6'], ['ezra', 'nehemiah']),
    stub('shecaniah', 'Shecaniah', 'ezra-the-scribe', 'One of the people who says to Ezra that there is hope for Israel, and proposes a covenant.', ['Ezra 10:2-4'], ['ezra']),
    full('nehemiah', 'Nehemiah', 'nehemiah-builds', 'A cup bearer of the king of Persia who rebuilds the wall of Jerusalem in fifty-two days.', ['Nehemiah 1:1-11', 'Nehemiah 2:1-18', 'Nehemiah 4:14', 'Nehemiah 5:14-19', 'Nehemiah 6:3', 'Nehemiah 13:30-31'], ['hanani-brother-of-nehemiah', 'ezra', 'sanballat', 'tobiah'], {}, {
      sketch: 'Nehemiah, cup bearer to Artaxerxes in Susa, weeps when he hears that the wall of Jerusalem is broken down (Nehemiah 1:3-4). He asks the king to send him, views the walls by night, and calls the people to build (2:5, 2:13-18). Through mocking, threats and plots he keeps them at it, and the wall is finished in fifty-two days (4:1-23, 6:15). He makes the nobles give back what they took from the poor, and will not eat the governor’s bread (5:1-18). Returning after a time away, he cleanses the temple rooms and guards the Sabbath (13:6-22).',
      did: ['Rebuilt the wall of Jerusalem (Nehemiah 2-6)', 'Had debts given back to the poor (Nehemiah 5)', 'Dedicated the wall with two choirs (Nehemiah 12)']
    }),
    stub('hanani-brother-of-nehemiah', 'Hanani', 'nehemiah-builds', 'Nehemiah’s brother, who brings the news of Jerusalem, and later has charge of the city.', ['Nehemiah 1:2-3', 'Nehemiah 7:2'], ['nehemiah']),
    stub('sanballat', 'Sanballat the Horonite', 'nehemiah-builds', 'The chief opponent of the building of the wall.', ['Nehemiah 2:10', 'Nehemiah 4:1-8', 'Nehemiah 6:1-9', 'Nehemiah 13:28'], ['nehemiah', 'tobiah']),
    stub('tobiah', 'Tobiah the Ammonite', 'nehemiah-builds', 'An opponent who mocks the wall, and is later given a room in the temple courts.', ['Nehemiah 2:10', 'Nehemiah 4:3', 'Nehemiah 13:4-8'], ['sanballat', 'eliashib']),
    stub('geshem', 'Geshem the Arabian', 'nehemiah-builds', 'An opponent who laughs at the builders and joins the plots.', ['Nehemiah 2:19', 'Nehemiah 6:1-6'], ['sanballat']),
    stub('eliashib', 'Eliashib the high priest', 'nehemiah-builds', 'The high priest who builds the sheep gate.', ['Nehemiah 3:1', 'Nehemiah 12:10', 'Nehemiah 13:28'], ['jeshua', 'tobiah']),
    stub('malachi', 'Malachi', 'malachi-not-placed', 'The prophet of the last book of the Old Testament. His name means “my messenger”.', ['Malachi 1:1', 'Malachi 3:1'], ['elijah']),
    full('job', 'Job', 'job-not-placed', 'A blameless man of Uz who loses everything, argues with God, and hears him out of the whirlwind.', ['Job 1:1-22', 'Job 2:7-10', 'Job 3:1-3', 'Job 19:25-27', 'Job 38:1-4', 'Job 42:1-17', 'Ezekiel 14:14', 'James 5:11'], ['friends-of-job', 'elihu', 'satan'], { spouses: ['wife-of-job'], children: ['daughters-of-job'] }, {
      sketch: 'Job, in the land of Uz, is blameless and upright, with ten children and great flocks (Job 1:1-3). In a test that he knows nothing of, he loses them all, and then his health; he does not renounce God (1:20-22, 2:9-10). When his friends say that he must have sinned, he holds to his integrity, curses the day of his birth, and asks to meet God face to face (3:1, 23:3-7, 27:5). He says that he knows his Redeemer lives (19:25). The LORD answers him out of the whirlwind; Job repents in dust and ashes, prays for his friends, and is restored (38:1, 42:6-10). Ezekiel names him with Noah and Daniel (Ezekiel 14:14).',
      did: ['Blessed the LORD in his loss (Job 1:21)', 'Held to his integrity against his friends (Job 27:5-6)', 'Prayed for his friends (Job 42:8-10)']
    }),
    stub('satan', 'Satan', 'job-not-placed', 'The adversary, who accuses Job and, in Zechariah’s vision, Joshua the high priest.', ['Job 1:6-12', 'Job 2:1-7', 'Zechariah 3:1-2', '1 Chronicles 21:1'], ['job']),
    stub('wife-of-job', 'The wife of Job', 'job-not-placed', 'She tells Job to renounce God and die. The text does not name her.', ['Job 2:9-10'], [], { spouses: ['job'] }),
    stub('friends-of-job', 'Eliphaz, Bildad and Zophar', 'job-not-placed', 'Job’s three friends, who sit with him seven days and then say that his suffering must be deserved.', ['Job 2:11-13', 'Job 4:1-8', 'Job 8:1-6', 'Job 11:1-6', 'Job 42:7-9'], ['job']),
    stub('elihu', 'Elihu', 'job-not-placed', 'A younger man who is angry with Job and with his friends.', ['Job 32:1-10', 'Job 36:1-5'], ['job']),
    stub('daughters-of-job', 'Jemimah, Keziah and Keren Happuch', 'job-not-placed', 'Job’s daughters after his restoration, given an inheritance among their brothers.', ['Job 42:13-15'], [], { parents: ['job'] }),
    stub('joel', 'Joel', 'joel-not-placed', 'Son of Pethuel; the prophet of the locusts and of the Spirit poured out on all flesh.', ['Joel 1:1', 'Joel 2:28-29', 'Acts 2:16-17'], []),
    stub('obadiah', 'Obadiah', 'obadiah-not-placed', 'The prophet who speaks against Edom. The book tells nothing else of him.', ['Obadiah 1:1'], ['obadiah-of-ahabs-house']),
    stub('nahum', 'Nahum the Elkoshite', 'nahum-not-placed', 'The prophet of the fall of Nineveh.', ['Nahum 1:1'], ['jonah']),
    stub('habakkuk', 'Habakkuk', 'habakkuk-not-placed', 'The prophet who asks God how long, stands at his watch, and ends with a song.', ['Habakkuk 1:1-4', 'Habakkuk 2:1', 'Habakkuk 3:17-19'], []),
    stub('sons-of-korah', 'The sons of Korah', 'psalms-not-placed', 'A family of temple singers named in the titles of psalms.', ['Numbers 26:11', '2 Chronicles 20:19', 'Psalm 42:1'], ['asaph']),
    stub('lady-wisdom', 'Wisdom', 'proverbs-not-placed', 'Wisdom spoken of as a woman, who calls in the streets and was with God at the beginning.', ['Proverbs 1:20-23', 'Proverbs 8:1-31', 'Proverbs 9:1-6'], ['worthy-woman']),
    stub('the-wise', 'The wise', 'proverbs-not-placed', 'Unnamed teachers, under whose name two parts of Proverbs stand.', ['Proverbs 22:17', 'Proverbs 24:23'], ['solomon']),
    stub('men-of-hezekiah', 'The men of Hezekiah', 'proverbs-not-placed', 'Those who copied out more proverbs of Solomon.', ['Proverbs 25:1'], ['hezekiah', 'solomon']),
    stub('agur', 'Agur son of Jakeh', 'proverbs-not-placed', 'The speaker of Proverbs 30, not known from anywhere else.', ['Proverbs 30:1-9'], ['lemuel']),
    stub('lemuel', 'King Lemuel', 'proverbs-not-placed', 'A king whose mother’s teaching is given in Proverbs 31.', ['Proverbs 31:1-9'], ['agur']),
    stub('worthy-woman', 'The worthy woman', 'proverbs-not-placed', 'The woman of the poem that closes Proverbs, who fears the LORD.', ['Proverbs 31:10-31'], ['lady-wisdom', 'ruth']),
    stub('preacher', 'The Preacher (Qohelet)', 'ecclesiastes-not-placed', 'The speaker of Ecclesiastes, called the son of David, king in Jerusalem.', ['Ecclesiastes 1:1-2', 'Ecclesiastes 1:12', 'Ecclesiastes 12:9-10'], ['solomon']),
    stub('bride-of-the-song', 'The bride of the Song', 'song-not-placed', 'The woman who speaks in the Song, called the Shulammite.', ['Song of Solomon 1:5-6', 'Song of Solomon 4:8-12', 'Song of Solomon 6:13'], ['beloved-of-the-song']),
    stub('beloved-of-the-song', 'The beloved of the Song', 'song-not-placed', 'The man whom the bride loves.', ['Song of Solomon 2:8-10', 'Song of Solomon 5:10-16'], ['bride-of-the-song', 'solomon'])
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
