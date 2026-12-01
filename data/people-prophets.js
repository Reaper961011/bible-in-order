(function () {
  // The people of the prophets’ books and the exile who are not already in an earlier file. Same rules as the other people files.
  const { stub, full } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const people = [
    stub('sailors-of-jonahs-ship', 'The sailors of Jonah’s ship', 'jonah-sent', 'Men of many gods who try to save Jonah, and end by fearing the LORD.', ['Jonah 1:5-16'], ['jonah']),
    stub('king-of-nineveh', 'The king of Nineveh', 'jonah-sent', 'He sits in ashes and calls his city to fast. The text does not name him.', ['Jonah 3:6-9'], ['jonah']),
    stub('amos', 'Amos', 'amos-at-bethel', 'A herdsman of Tekoa in Judah, sent to prophesy to Israel.', ['Amos 1:1', 'Amos 7:10-17'], ['amaziah-priest-of-bethel']),
    stub('amaziah-priest-of-bethel', 'Amaziah, priest of Bethel', 'amos-at-bethel', 'The priest who tells Amos to go home.', ['Amos 7:10-17'], ['amos']),
    stub('hosea', 'Hosea', 'hosea-and-israel', 'A prophet whose marriage is a sign of the LORD’s love for Israel.', ['Hosea 1:1-11', 'Hosea 3:1-5'], ['gomer'], { spouses: ['gomer'] }),
    stub('gomer', 'Gomer', 'hosea-and-israel', 'Hosea’s wife, the mother of three children with message names.', ['Hosea 1:2-9'], ['hosea'], { spouses: ['hosea'] }),
    stub('seraphim', 'The seraphim', 'isaiah-in-jerusalem', 'Six-winged beings who call “Holy, holy, holy” above the throne in Isaiah’s vision.', ['Isaiah 6:2-7'], ['isaiah']),
    stub('sons-of-isaiah', 'The sons of Isaiah', 'isaiah-in-jerusalem', 'Shearjashub and Maher Shalal Hash Baz, whose names are signs.', ['Isaiah 7:3', 'Isaiah 8:3', 'Isaiah 8:18'], ['isaiah']),
    stub('cyrus', 'Cyrus', 'isaiah-comfort', 'The king of Persia who lets the exiles go home; Isaiah’s book calls him the LORD’s shepherd.', ['Isaiah 44:28', 'Isaiah 45:1', 'Ezra 1:1-8'], []),
    stub('micah', 'Micah', 'micah-of-moresheth', 'A prophet from Moresheth, in the days of Jotham, Ahaz and Hezekiah.', ['Micah 1:1', 'Jeremiah 26:18'], ['isaiah']),
    stub('zephaniah', 'Zephaniah', 'zephaniah-in-josiahs-days', 'A prophet in the days of Josiah, whose family line is traced to a Hezekiah.', ['Zephaniah 1:1'], ['josiah']),
    stub('pashhur', 'Pashhur', 'jeremiah-in-jerusalem', 'The chief officer in the LORD’s house who puts Jeremiah in the stocks.', ['Jeremiah 20:1-6'], ['jeremiah']),
    stub('jehoahaz-of-judah', 'Jehoahaz (Shallum) of Judah', 'jeremiah-in-jerusalem', 'Josiah’s son, king three months, taken to Egypt.', ['2 Kings 23:30-34', 'Jeremiah 22:10-12'], ['necoh'], { parents: ['josiah'] }),
    stub('jehoiakim', 'Jehoiakim', 'jeremiah-in-jerusalem', 'A king of Judah set up by Egypt, who burns Jeremiah’s scroll.', ['2 Kings 23:34-37', '2 Kings 24:1-6', 'Jeremiah 36:20-26'], ['jeremiah'], { parents: ['josiah'], children: ['jehoiachin'] }),
    stub('jehoiachin', 'Jehoiachin (Jeconiah)', 'jeremiah-in-jerusalem', 'King three months, carried to Babylon, and freed from prison after thirty-seven years.', ['2 Kings 24:8-16', '2 Kings 25:27-30', 'Jeremiah 24:1'], ['evilmerodach'], { parents: ['jehoiakim'] }),
    stub('zedekiah', 'Zedekiah', 'jeremiah-in-jerusalem', 'The last king of Judah, who asks Jeremiah in secret and will not listen.', ['2 Kings 24:17-20', '2 Kings 25:1-7', 'Jeremiah 38:14-28'], ['jeremiah'], { parents: ['josiah'] }),
    stub('nebuchadnezzar', 'Nebuchadnezzar', 'jeremiah-in-jerusalem', 'The king of Babylon who takes Jerusalem, and whose dreams Daniel reads.', ['2 Kings 24:1', '2 Kings 25:1', 'Daniel 2:1', 'Daniel 4:28-37', 'Jeremiah 25:9'], ['daniel'], { children: [] }),
    stub('hananiah', 'Hananiah', 'jeremiah-in-jerusalem', 'The prophet who breaks Jeremiah’s yoke and promises a quick return.', ['Jeremiah 28:1-17'], ['jeremiah']),
    stub('hanamel', 'Hanamel', 'jeremiah-in-jerusalem', 'Jeremiah’s cousin, who sells him a field in Anathoth.', ['Jeremiah 32:6-12'], ['jeremiah']),
    stub('baruch', 'Baruch', 'jeremiah-in-jerusalem', 'Jeremiah’s scribe, who writes the scroll twice.', ['Jeremiah 32:12-16', 'Jeremiah 36:4-32', 'Jeremiah 45:1-5'], ['jeremiah', 'seraiah']),
    stub('gemariah', 'Gemariah', 'jeremiah-in-jerusalem', 'Shaphan’s son, in whose chamber Jeremiah’s scroll is read.', ['Jeremiah 36:10-25'], ['baruch']),
    full('daniel', 'Daniel', 'daniel-in-babylon', 'An exile at the court of Babylon who reads dreams, prays toward Jerusalem, and is kept among lions.', ['Daniel 1:1-21', 'Daniel 2:19-45', 'Daniel 5:13-29', 'Daniel 6:1-28', 'Daniel 9:1-23'], ['daniels-three-friends', 'nebuchadnezzar'], {}, {
      sketch: 'Daniel is taken to Babylon as a youth and will not defile himself with the king’s food (Daniel 1:8). God shows him Nebuchadnezzar’s dream and its meaning (2:19-45). He reads the writing on Belshazzar’s wall (5:25-28). Under Darius he prays as before, three times a day, and is thrown to the lions, whose mouths are shut (6:10, 6:22). He prays over Jeremiah’s seventy years (9:2-19), sees one like a son of man come with the clouds (7:13), and is told that he will rest and stand at the end of the days (12:13).',
      did: ['Told and explained the king’s dream (Daniel 2)', 'Read the writing on the wall (Daniel 5)', 'Was kept in the lions’ den (Daniel 6)']
    }),
    stub('daniels-three-friends', 'Shadrach, Meshach and Abednego', 'daniel-in-babylon', 'Hananiah, Mishael and Azariah, who will not bow to the image and walk in the fire.', ['Daniel 1:6-7', 'Daniel 3:12-30'], ['daniel']),
    full('ezekiel', 'Ezekiel', 'ezekiel-by-the-chebar', 'A priest among the exiles who sees the glory leave Jerusalem, and come back.', ['Ezekiel 1:1-3', 'Ezekiel 3:1-17', 'Ezekiel 11:22-25', 'Ezekiel 24:15-18', 'Ezekiel 37:1-14', 'Ezekiel 43:1-5'], ['wife-of-ezekiel'], { spouses: ['wife-of-ezekiel'] }, {
      sketch: 'Ezekiel son of Buzi, a priest, is among the captives by the river Chebar when he sees the glory of the LORD over four living creatures and their wheels (Ezekiel 1:1-28). He eats a scroll and is made a watchman (3:1-3, 3:17). He acts out the siege of Jerusalem and sees the glory leave the temple (4:1-3, 11:23). His wife dies on the day the siege begins, or near it, and he may not mourn aloud (24:15-18). He sees dry bones stand up and a river flow from a new temple (37:10, 47:1).',
      did: ['Spoke for the LORD to the exiles (Ezekiel 2-3)', 'Saw the glory leave and return (Ezekiel 10-11, 43)', 'Prophesied to the dry bones (Ezekiel 37)']
    }),
    stub('living-creatures', 'The four living creatures', 'ezekiel-by-the-chebar', 'Beings with four faces and four wings beneath the throne in Ezekiel’s vision; he later calls them cherubim.', ['Ezekiel 1:5-14', 'Ezekiel 10:20'], ['ezekiel']),
    stub('man-in-linen', 'The man in linen', 'ezekiel-by-the-chebar', 'A figure in linen: one marks foreheads in Ezekiel’s vision, and one speaks with Daniel. The texts do not say that they are the same.', ['Ezekiel 9:2-11', 'Daniel 10:5-6', 'Daniel 12:6-7'], ['ezekiel', 'daniel']),
    stub('wife-of-ezekiel', 'Ezekiel’s wife', 'ezekiel-by-the-chebar', 'The desire of Ezekiel’s eyes, whose death is a sign. The text does not name her.', ['Ezekiel 24:15-18'], ['ezekiel'], { spouses: ['ezekiel'] }),
    stub('ebedmelech', 'Ebedmelech', 'jerusalem-falls', 'An Ethiopian of the king’s house who draws Jeremiah out of the cistern.', ['Jeremiah 38:7-13', 'Jeremiah 39:15-18'], ['jeremiah']),
    stub('jehucal', 'Jehucal', 'jerusalem-falls', 'One of Zedekiah’s officers, among those who have Jeremiah put in the cistern.', ['Jeremiah 37:3', 'Jeremiah 38:1-6'], ['jeremiah']),
    stub('nebuzaradan', 'Nebuzaradan', 'jerusalem-falls', 'Nebuchadnezzar’s captain of the guard, who burns Jerusalem and frees Jeremiah.', ['2 Kings 25:8-12', 'Jeremiah 40:1-5'], ['nebuchadnezzar']),
    stub('gedaliah', 'Gedaliah', 'jerusalem-falls', 'The governor at Mizpah, killed by Ishmael.', ['2 Kings 25:22-25', 'Jeremiah 40:5-16', 'Jeremiah 41:1-3'], ['ishmael-son-of-nethaniah']),
    stub('ishmael-son-of-nethaniah', 'Ishmael son of Nethaniah', 'jerusalem-falls', 'A man of the royal family who kills Gedaliah.', ['Jeremiah 40:14', 'Jeremiah 41:1-10'], ['gedaliah']),
    stub('johanan', 'Johanan son of Kareah', 'jerusalem-falls', 'The captain who leads the remnant to Egypt against Jeremiah’s word.', ['Jeremiah 40:13-16', 'Jeremiah 41:11-18', 'Jeremiah 43:2-7'], ['jeremiah']),
    stub('seraiah', 'Seraiah', 'jerusalem-falls', 'Baruch’s brother, who carries Jeremiah’s scroll to Babylon.', ['Jeremiah 51:59-64'], ['baruch']),
    stub('daughter-of-zion', 'The daughter of Zion', 'lamentations-over-zion', 'Jerusalem spoken of as a woman, who answers in her own voice.', ['Lamentations 1:6', 'Lamentations 1:12-22', 'Zechariah 9:9'], []),
    stub('man-of-lamentations', 'The man who has seen affliction', 'lamentations-over-zion', 'The speaker of the third poem. The text does not name him.', ['Lamentations 3:1-24'], []),
    stub('gog', 'Gog', 'ezekiels-hope', 'A ruler of the far north who comes against Israel in Ezekiel’s vision.', ['Ezekiel 38:2-16', 'Ezekiel 39:1-11', 'Revelation 20:8'], ['ezekiel']),
    stub('man-like-bronze', 'The man like bronze', 'ezekiels-hope', 'The guide with a measuring reed in Ezekiel’s vision of the temple.', ['Ezekiel 40:3-4', 'Ezekiel 47:3-6'], ['ezekiel']),
    stub('evilmerodach', 'Evilmerodach', 'ezekiels-hope', 'The king of Babylon who frees Jehoiachin.', ['2 Kings 25:27-30', 'Jeremiah 52:31-34'], ['jehoiachin']),
    stub('belshazzar', 'Belshazzar', 'daniels-last-kings', 'The king whose feast is stopped by a hand writing on the wall.', ['Daniel 5:1-30', 'Daniel 7:1'], ['daniel']),
    stub('darius-the-mede', 'Darius the Mede', 'daniels-last-kings', 'The ruler who receives Babylon and is trapped by his own decree.', ['Daniel 5:31', 'Daniel 6:1-28', 'Daniel 9:1'], ['daniel']),
    stub('gabriel', 'Gabriel', 'daniels-last-kings', 'The angel who explains Daniel’s visions, and later speaks to Zacharias and Mary.', ['Daniel 8:16', 'Daniel 9:21-23', 'Luke 1:19', 'Luke 1:26'], ['michael']),
    stub('michael', 'Michael', 'daniels-last-kings', 'The prince who stands for Daniel’s people.', ['Daniel 10:13', 'Daniel 12:1', 'Revelation 12:7'], ['gabriel'])
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
