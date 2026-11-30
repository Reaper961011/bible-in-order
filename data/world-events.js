(function () {
  // Events elsewhere in the world, from the archaeological record. They sit outside the Bible's
  // own timeline: how they line up with Genesis depends on the chronology one holds.
  const worldEvents = [
    {
      id: 'uruk-city',
      dateLabel: 'c. 3500–3100 BC',
      text: 'Uruk, in southern Mesopotamia (Sumer, between the Tigris and Euphrates), grows into one of the world’s first true cities, with monumental temples and administration.',
      confidence: 'medium',
      anchorMomentId: 'day7'
    },
    {
      id: 'earliest-writing',
      dateLabel: 'c. 3300 BC',
      text: 'The earliest known writing, accounting tablets in proto-cuneiform, appears at Uruk.',
      confidence: 'medium',
      anchorMomentId: 'day7'
    },
    {
      id: 'egypt-united',
      dateLabel: 'c. 3100 BC',
      text: 'Upper and Lower Egypt are united under the first pharaohs. Tradition credits Narmer (Menes); the dating and details are debated.',
      confidence: 'medium',
      anchorMomentId: 'day7'
    },
    {
      id: 'dead-sea-cities-destroyed',
      dateLabel: 'c. 2350–2300 BC',
      text: 'Bab edh-Dhra and Numeira, near the southeast end of the Dead Sea, were burned and abandoned at the end of the Early Bronze Age, most often dated to about 2300 BC, some two centuries before the traditional date for Abraham (a later end for Numeira, about 2100–2050 BC, has also been proposed). Some scholars link them to Sodom and Gomorrah (Genesis 19:24-25); others reject the link, noting the dating gap and that Numeira was a village. Genesis gives no date for the event.',
      confidence: 'medium',
      anchorMomentId: 'sodom-destroyed'
    },
    {
      id: 'shechem-middle-bronze',
      dateLabel: 'c. 1900–1750 BC',
      text: 'Excavations at Tell Balata, identified with biblical Shechem, show a walled Middle Bronze Age city with very massive fortifications. The dates of its building phases are debated, and nothing found there names Jacob or Dinah.',
      confidence: 'medium',
      anchorMomentId: 'dinah-shechem'
    },
    {
      id: 'gezer-standing-stones',
      dateLabel: 'c. 1600 BC',
      text: 'At Gezer, ten large standing stones, some over 10 feet (3 m) tall, stand in a north-south line beside a stone basin. They date to about 1600 BC. The first excavator, Macalister, called it a place of child sacrifice, but that reading is now largely set aside. William Dever thinks the stones mark a covenant among ten tribes or towns. What the site was for is still debated, and it is not Bethel. In Genesis 28:18 Jacob sets up one stone as a pillar and pours oil on it.',
      confidence: 'medium',
      anchorMomentId: 'bethel'
    },
    {
      id: 'hebron-herodian-enclosure',
      dateLabel: 'c. 37–4 BC',
      text: 'Over the traditional site of the Cave of the Patriarchs at Hebron stands a large rectangular enclosure. Most sources date it to Herod the Great, who ruled from 37 to 4 BC. Some think an earlier building, possibly from the Hasmonean period, lies under it. Josephus does not clearly describe it, and some scholars doubt that Herod built it. The cave has not been excavated in full. Four pottery vessels collected during a visit have been dated to the Iron Age by comparison with other finds. Genesis 23:19 says Abraham buried Sarah in the cave of Machpelah, before Mamre (that is, Hebron). The wall shows how long the place has been honoured; it is not evidence from Abraham’s time.',
      confidence: 'medium',
      anchorMomentId: 'sarah-rebekah'
    },
    {
      id: 'avaris-asiatics',
      dateLabel: 'c. 1800 BC onward',
      text: 'At Tell el-Dab‘a, ancient Avaris in the eastern Nile Delta, excavations show a community with material and cultural ties to the Levant living there from the late Twelfth Dynasty onward. The evidence shows that people from the east settled in the Delta; it does not show whether any of it relates to Joseph, whose date is debated.',
      confidence: 'medium',
      anchorMomentId: 'joseph-in-egypt'
    }
  ];
  const api = { worldEvents };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
