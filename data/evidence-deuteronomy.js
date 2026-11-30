(function () {
  // Evidence for the moments of Deuteronomy (Phase 4). A moment gets an entry only when two or more items were checked against sources and each cited
  // verse was read in the WEB text; a single verified fact went to the moment’s Context instead (data/moments-deuteronomy-*.js). Every source here was a
  // search summary or reference page, not an edition or an excavation report, and each item says so. Nothing here dates the exodus, none of it is
  // offered as proof of the story, and the date of the book itself is left as the competing views on the History item.
  const evidenceD = [
    {
      momentId: 'shema',
      items: [
        {
          id: 'nash-papyrus',
          title: 'The Nash Papyrus: the ten words and the Shema together',
          argument: 'The Nash Papyrus places the Ten Commandments next to the opening of the Shema (Deuteronomy 6:4-5). It shows that at least one ancient copy brought the two passages together.',
          evidence: 'The Nash Papyrus, kept at Cambridge University Library (MS Or. 233), is a small Hebrew fragment with the Ten Commandments followed by Deuteronomy 6:4-5. Its text of the ten words combines the wording of Exodus 20:2-17 with parts of Deuteronomy 5:6-21, and some readings agree with the Septuagint against the Hebrew text used today. It was first dated to the second century AD and has since been moved back to about 150 to 100 BC. It was first read as a prayer text, and Cambridge notes that it has more recently been suggested that it could come from a phylactery (tefillin).',
          caveat: 'It was bought from a dealer in Egypt and its place of origin is unclear; it is said to be from the Fayyum, and sources differ on the year it was acquired (1898 or 1902). The date has already moved once, by several centuries, and the use of the fragment, prayer text or tefillin, is a proposal. It shows that the ten words and the Shema were joined at that time, and it does not show how the text of Deuteronomy was written or when. This entry rests on a catalogue summary and reference pages, not the published edition.',
          matters: 'The fragment is early evidence that a scribe copied the two passages together.',
          confidence: 'medium',
          connectsTo: ['ten-words-again']
        },
        {
          id: 'qumran-tefillin-mezuzot',
          title: 'Tefillin and mezuzot from Qumran',
          argument: 'Deuteronomy 6:8-9 tells Israel to bind the words as a sign on the hand and write them on the doorposts. Among the Dead Sea Scrolls are leather cases and small scrolls that hold exactly these passages, so the practice of taking the verses literally was alive in the last centuries BC.',
          evidence: 'Near Qumran and in the Judean desert, tefillin and mezuzot have been found holding passages from Exodus and Deuteronomy. Many of the tefillin contain the passages later required by rabbinic law, two from Exodus 13:1-16 and two from Deuteronomy 6:4-9 and 11:13-21. Their order and wording can vary. The mezuzot hold the two Shema paragraphs, and some also the Ten Commandments; one is described as holding Deuteronomy 5:1-21 and Exodus 13:11-16. Yigael Yadin published four tefillin in 1969. In 2022 Ariel Feldman published new readings of selected tefillin and mezuzah fragments.',
          caveat: 'Yadin’s tefillin were bought from an antiquities dealer who thought they had been found at Qumran, so their exact origin is not certain. Some scholars suggest that tefillin with only the four required passages reflect Pharisaic practice, but that cannot be proven, and the unidentified fragments mean the totals are still uncertain. The finds show how the verses were used, and they do not show that the original text meant them to be worn, and Jewish tradition and some readers differ on whether 6:8-9 is literal or a figure. This entry rests on reference summaries, not on the editions.',
          matters: 'It puts physical objects beside Deuteronomy 6:8-9 and 11:18-20, and shows how early the practice is attested.',
          confidence: 'medium',
          connectsTo: ['blessing-and-curse-set']
        }
      ]
    },
    {
      momentId: 'ebal-and-gerizim',
      items: [
        {
          id: 'esarhaddon-treaty-curses',
          title: 'Curses in Esarhaddon’s treaty beside Deuteronomy 28',
          argument: 'Deuteronomy 28 lists the curses that would follow if Israel broke the covenant. An Assyrian succession oath includes similar curses. Scholars use the parallels to ask whether the two texts are related.',
          evidence: 'The succession treaty of Esarhaddon, king of Assyria, was issued in 672 BC to secure the succession of his sons Ashurbanipal in Assyria and Shamash-shum-ukin in Babylon. Tablets of it were found at Nimrud, and another copy was found at Tell Tayinat, which carries curses that call on gods of the western lands. Hans Ulrich Steymans compares the sequence of curses in Deuteronomy 28:20-44 with section 56 of the treaty, and finds a separate parallel for the bronze sky and iron ground of Deuteronomy 28:23 in section 63. Weinfeld argued in 1965 that the sequence, and not single curses, points to a borrowing, and Steymans and Otto have gone further for parts of Deuteronomy 13 and 28.',
          caveat: 'This is debated. Other scholars hold that curses of this kind were common over a long time and place, so the likeness is not a direct borrowing; one study argues that these parallels did not descend from this treaty, and another that they could come from any Assyrian oath kept in Jerusalem. Kitchen and others hold that Deuteronomy’s form fits Hittite treaties of the second millennium BC better. If the biblical passages borrowed from this oath, the borrowed material would date from 672 BC or later. An upper limit of 622 BC depends on identifying the law book found under Josiah with material that already contained these curses. This entry rests on search summaries of scholarly articles and not on the texts or on Steymans and Otto themselves.',
          matters: 'It shows that Israel’s covenant curses spoke in a form its neighbours also used, and that the question of who borrowed from whom, and when, is still open.',
          confidence: 'low',
          connectsTo: ['ten-words-again']
        },
        {
          id: 'mount-ebal-site',
          title: 'The Mount Ebal site and “Joshua’s altar”',
          argument: 'Deuteronomy 27:4-7 commands an altar of uncut stones on Mount Ebal, and Joshua 8:30-31 says Joshua built it. The archaeologist Adam Zertal excavated a stone structure on Mount Ebal that he took to be that altar.',
          evidence: 'In the 1980s Zertal excavated a large stone structure with ash and animal bones on a ridge of Mount Ebal, and by 1985 he had concluded that it was Joshua’s altar. Finkelstein accepts that it is an Iron Age I site and that there may be signs of worship, but rejects the biblical identification; Kempinski took it for an ordinary dwelling site; and Coogan, by criteria he has set for finding cult places, concludes that it was a place of worship. Others agree that it was a ritual site and doubt the link to Joshua.',
          caveat: 'The identification is disputed. The structure and the remains described here leave open who used the site. The date of the structure and the date of Deuteronomy are separate questions. The Samaritan Pentateuch places the stones on Mount Gerizim, while the WEB’s Hebrew source and Joshua 8:30-35 name Mount Ebal. This entry rests on reference pages and press summaries, not on the excavation reports.',
          matters: 'The remains show activity on Mount Ebal in Iron Age I. Scholars differ on whether the structure served a religious purpose and whether it can be connected with Joshua.',
          confidence: 'low',
          connectsTo: ['blessing-and-curse-set']
        }
      ]
    }
  ];

  // Loaded after data/evidence.js in the browser, where it appends to BT.evidence; in Node, data/evidence.js reads this file itself.
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceD };
  else window.BT.evidence = window.BT.evidence.concat(evidenceD);
})();
