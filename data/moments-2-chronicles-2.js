(function () {
  // The last moments of 2 Chronicles before the exile (era: manasseh-to-josiah, Part 37). Same rules as data/moments-2-chronicles.js.
  const { book } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const m = book('2 Chronicles', 'manasseh-to-josiah');
  const J = 'Judah';
  const moments = [
    m('manasseh-prays', 243, 'Manasseh Prays in Chains', '2 Chronicles 33:1-25', 'Then Manasseh knew that Yahweh was God', 'When Manasseh was in distress in Babylon (33:11-12)', {
      sky: 'lamp', realm: J,
      bridge: 'Manasseh has set an image in the temple and filled Jerusalem with innocent blood (2 Kings 21:7, 21:16). Kings tells of no turning in his life; Chronicles does.',
      summary: 'Manasseh does all that Kings tells: altars to the army of the sky in the courts of the LORD’s house, his children passed through fire in the valley of the son of Hinnom, sorcery, and the carved image. The LORD speaks to him and his people, and they do not listen (33:1-10). So the LORD brings on them the captains of the army of Assyria, who take Manasseh in chains, bind him with fetters and carry him to Babylon. “When he was in distress, he begged Yahweh his God, and humbled himself greatly before the God of his fathers.” He prays, and God is moved, hears him, and brings him again to Jerusalem into his kingdom. “Then Manasseh knew that Yahweh was God” (33:11-13). He builds an outer wall for David’s city, takes away the foreign gods and the idol from the LORD’s house, repairs the altar and tells Judah to serve the LORD, though the people still sacrifice at the high places (33:14-17). His prayer, and how God listened, are written among the acts of the kings and in the history of Hozai (33:18-20). Amon his son does evil and does not humble himself as his father did, and his servants kill him (33:21-25).',
      k: [['humbled himself greatly', 'A king who led Judah into more evil than the nations is heard when he turns (33:9, 33:12-13).'], ['his prayer', 'Chronicles says it was written down (33:18-19). A later work called the Prayer of Manasseh is not in the Hebrew Bible.']],
      c: [['2 Kings 21:1-18', 'The reign in Kings, with no repentance told.'], ['2 Chronicles 7:14', 'The promise to those who humble themselves.'], ['Luke 15:18-20', 'A son who comes back.'], ['1 Timothy 1:15-16', 'Mercy shown to the chief of sinners.']],
      fig: ['king-manasseh', 'amon', 'god'], ev: ['ev-228-reign-of-manasseh', 'ev-231-reign-of-amon']
    }),
    m('josiahs-passover', 245, 'Josiah’s Passover and Death', '2 Chronicles 35:1-27', 'all Judah and Jerusalem mourned for Josiah', 'In the eighteenth year of the reign of Josiah (35:19)', {
      sky: 'dusk', realm: J,
      bridge: 'The book of the law has been found and read, and Josiah has cleared the land of idols (2 Kings 23:2-20).',
      summary: 'Josiah keeps a Passover to the LORD in Jerusalem on the fourteenth day of the first month. He sets the priests in their offices and tells the Levites to put the holy ark in the house that Solomon built, for it will no longer be a burden on their shoulders (35:1-6). He gives the people thirty thousand lambs and young goats and three thousand bulls, and his princes give too. The Levites roast the Passover according to the ordinance and carry it quickly to all the people; the singers, the sons of Asaph, are in their place, and the gatekeepers at every gate (35:7-15). “There was no Passover like that kept in Israel from the days of Samuel the prophet” (35:16-19). After all this Necoh king of Egypt goes up to fight at Carchemish by the Euphrates, and Josiah goes out against him. Necoh sends to say that he has not come against him, and that God has told him to hurry; let him not oppose God. Josiah disguises himself and fights in the valley of Megiddo. The archers shoot him, and he is brought to Jerusalem and dies. All Judah and Jerusalem mourn. Jeremiah laments for him, and the singers speak of him in their lamentations to this day (35:20-27).',
      k: [['from the mouth of God', 'So the words of Necoh are called. Chronicles says that Josiah did not listen to them (35:21-22).'], ['Jeremiah lamented', 'The lament is not preserved. It is not said to be the book of Lamentations (35:25).']],
      c: [['2 Kings 23:21-23', 'The Passover in Kings.'], ['2 Kings 23:29-30', 'The death of Josiah in Kings.'], ['Zechariah 12:11', 'The mourning in the valley of Megiddo.'], ['1 Kings 22:30', 'Ahab too went into battle disguised.']],
      fig: ['josiah', 'necoh', 'jeremiah'], ev: ['ev-233-reign-of-josiah', 'ev-236-death-of-josiah']
    })
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
