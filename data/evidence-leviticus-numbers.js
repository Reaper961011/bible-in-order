(function () {
  // Evidence for the moments of Leviticus and Numbers (Phase 4). A moment gets an entry only when two or more items were checked against
  // sources and each cited verse was read in the WEB text; a single verified fact went to the moment’s Context instead (data/moments-numbers-*.js,
  // data/moments-leviticus.js). Every source here was a summary or reference page, not an edition or an excavation report, and each item says so.
  // Nothing here dates the exodus, and none of it is offered as proof of the story.
  const evidenceLN = [
    {
      momentId: 'offerings',
      items: [
        {
          id: 'marseille-tariff',
          title: 'A Punic stone that lists the priests’ share of each offering',
          argument: 'Leviticus 7:30-34 gives the priests set portions of the peace offerings. A Punic inscription from the Carthaginian world lists, offering by offering, what the priests and the worshipper receive, which shows that written schedules of priestly shares existed outside Israel.',
          evidence: 'The Musée d’Archéologie Méditerranéenne dates this Punic inscription from Carthage to the fourth century BC. It was found in Marseille in 1845. For an ox, a calf, a ram, a sheep, a lamb, a goat, a kid, birds, oil and milk it sets the fee and the portions that go to the priests and to the offerer. The Carthage Tariff is a closely related stone. Leviticus 7:28-36 likewise assigns specific portions of the peace offering to the priests.',
          caveat: 'Both texts contain rules for priestly dues. The tariff is an economic document, a schedule of fees. The comparison gives no date for Leviticus and does not show how the texts are related. Leviticus gives the priests’ portions only a small place and spends most of its words on how each offering is performed (Leviticus 6 and 7), which the tariff does not. The comparison was worked out by Van den Branden in 1965. The comparison here draws on summaries of the inscription and scholarship.',
          matters: 'It shows that fixed priestly shares and written schedules for offerings were part of the wider world of temple practice, so Leviticus 7 describes something that would have looked familiar.',
          confidence: 'medium',
          connectsTo: ['priests-ordained']
        },
        {
          id: 'beersheba-horned-altar',
          title: 'A four-horned stone altar found taken apart at Tel Beersheba',
          argument: 'Leviticus 4:25, 30 and 34 describe putting blood on the horns of the altar of burnt offering. A monumental stone altar with four horns, found at Tel Beersheba, illustrates the shape of a later altar in Judah.',
          evidence: 'The Israel Museum describes the altar as a monumental four-horned altar, probably from a Judahite sanctuary. It was found in pieces, built into a storehouse wall at Tel Beersheba. Most sources date the altar to the eighth century BC, though one summary says the ninth. Yohanan Aharoni linked its dismantling with the reform of King Hezekiah, who removed the high places (2 Kings 18:4).',
          caveat: 'The link with Hezekiah is the leading explanation but is debated, and the dates differ between sources. This entry rests on museum and reference summaries and not on the excavation report. The altar comes from an Iron Age site. It does not show when the tabernacle described in Exodus existed, which laws governed worship at Beersheba, or how priests in Jerusalem regarded it.',
          matters: 'The reconstructed altar helps readers picture the horned altars described in Leviticus 4 and Exodus 27:2. Its dismantling has been linked to Hezekiah’s reform.',
          confidence: 'medium',
          connectsTo: ['day-of-atonement']
        }
      ]
    },
    {
      momentId: 'meribah-and-aarons-death',
      items: [
        {
          id: 'tell-el-qudeirat-kadesh',
          title: 'The site usually taken for Kadesh, with its spring and its fortresses',
          argument: 'Numbers 20:1 places the whole congregation at Kadesh, where Miriam dies. The site usually identified with it is Tell el-Qudeirat beside the spring of Ain el-Qudeirat in the north of Sinai.',
          evidence: 'The identification goes back to a proposal made in 1905, and a nearby spring is called En Qadeis in Arabic. Rudolph Cohen excavated the mound from 1976 to 1982 and found a series of Iron Age fortresses; Hannah Bernick-Greenberg published the report after his death. Singer-Avitz ties the Qurayyah painted pottery found there to the earliest settlement phase, which she dates to the twelfth century BC.',
          caveat: 'Scholars disagree on how many fortress phases there were and when they were built: Finkelstein reads the oval fortress as the remains of settlement between the tenth and eighth centuries, and Ussishkin argues for a single phase. The identification is widely accepted but not certain. Nothing found there is tied to the story of Numbers 20, and the finds do not date the exodus. This entry rests on summaries and not on the excavation report.',
          matters: 'The spring helps explain why this site has been proposed for Kadesh. The fortresses inform a separate debate about when the mound was occupied.',
          confidence: 'medium',
          connectsTo: ['twelve-spies']
        },
        {
          id: 'edom-copper-khirbat-en-nahas',
          title: 'Edom’s copper site and the date of its kingdom',
          argument: 'Numbers 20:14-21 has a king of Edom refusing Israel passage on the king’s highway. When Edom became a kingdom is debated, and the copper site at Khirbat en-Nahas is at the centre of the debate.',
          evidence: 'Khirbat en-Nahas in the Faynan region has very large heaps of slag from copper production. Thomas Levy’s team argues from radiocarbon dates that large-scale production and a monumental building belong to the tenth century BC, and that this was the beginning of the Edomite state. Piotr Bienkowski and Eveline van der Steen answer that one fortress does not make a kingdom, that the copper industry there ended just as the highland kingdom of Edom appears in the eighth and seventh centuries, and that the dating methods are open to question.',
          caveat: 'The date is unsettled, and the sources found here are mostly from one camp or the other and not from a neutral review. This entry rests on those summaries. Even the earlier date would not show that a king of Edom stood in the time of the story, and the evidence does not date the exodus.',
          matters: 'The copper works show organised production in the region. Archaeologists disagree on when that production can be associated with a kingdom.',
          confidence: 'low',
          connectsTo: ['sihon-and-og']
        }
      ]
    },
    {
      momentId: 'sihon-and-og',
      items: [
        {
          id: 'mesha-stele-chemosh',
          title: 'A Moabite king’s own inscription names Chemosh and speaks of devoting a city',
          argument: 'Numbers 21:29 calls Moab “the people of Chemosh.” An inscription made by a king of Moab confirms that Chemosh was the god of Moab, and says that its king devoted a conquered city and its people to his god. The practice the Bible calls the ban (herem) was therefore not only Israel’s way of speaking about war.',
          evidence: 'The Mesha Stele, also called the Moabite Stone, is now in the Louvre. Scholars date it to about 840 BC. In it King Mesha of Moab tells of his victories over Israel and gives the credit to Chemosh, and says that at Chemosh’s command he took the city of Nebo and devoted its people to Ashtar-Chemosh. Numbers 21:29 likewise names Chemosh as the god of Moab.',
          caveat: 'The stele is far later than the events of Numbers 21 on any dating of the exodus, so it shows what Moab said about itself in Mesha’s time and not in the time of Sihon. Mesha says he killed the people of Nebo and devoted the town to Ashtar-Chemosh. The terms for some groups named among the dead differ between translators and remain disputed, and this entry rests on reference summaries and a philological article, not on a scholarly edition of the stele. It shows that devoting people to a god in war was known in Moab. It does not show that the accounts in Numbers 21 or 31 happened.',
          matters: 'The inscription names Chemosh outside the Bible and gives a Moabite example of devoting a conquered city to a god.',
          confidence: 'medium',
          connectsTo: ['war-on-midian']
        },
        {
          id: 'tell-hesban-heshbon',
          title: 'The site that keeps the name Heshbon has almost nothing from the period of the story',
          argument: 'Numbers 21:26 names Heshbon as the city of Sihon, king of the Amorites. The site that keeps the name, Tell Hesban in Jordan, was dug for years, and it yielded almost no remains from the Late Bronze Age, when many scholars think the story is set. Scholars differ on how to weigh these finds when identifying the city.',
          evidence: 'As the Biblical Archaeology Society reports the excavations, Tell Hesban produced no Late Bronze walls, floors or houses, only a few small sherds mixed into later fill, and no destruction layer of the kind once expected. Two other mounds nearby, Tell Jalul and Tall al-Umayri, do show Late Bronze remains and have been proposed as the Heshbon of the Amorites, with the name perhaps moving to Hesban later.',
          caveat: 'This entry rests on a summary and not on the excavation reports. Scholars disagree on how much weight the few sherds should bear, on whether Tell Hesban is the right place at all, and on which period the story belongs to, so the result counts against one identification and not against the story as a whole. The excavation publication discusses possible Late Bronze Age sherds from mixed deposits. These do not establish a Late Bronze Age occupation layer at Tell Hesban, and they do not settle where Sihon’s Heshbon should be located. No verdict is offered here.',
          matters: 'It shows the kind of puzzle that sits behind the place names of Numbers 21, and why scholars still argue about where Sihon’s city stood.',
          confidence: 'low',
          connectsTo: ['east-of-the-jordan']
        }
      ]
    },
    {
      momentId: 'bronze-serpent',
      items: [
        {
          id: 'timna-copper-serpent',
          title: 'A small copper snake with a gilded head from a shrine at Timna',
          argument: 'Numbers 21:8-9 describes a serpent of bronze set on a pole, and Numbers 21:4 says Israel went around Edom by the way of the Red Sea. A copper snake with a gilded head was found in a shrine in the Timna valley in the Negev, and its finder, Beno Rothenberg, compared it with the serpent of Numbers 21 and with the Nehushtan.',
          evidence: 'The snake is about five inches long and was found in a shrine at Timna that had been an Egyptian temple of Hathor and was later reworked as a tented shrine, which Rothenberg and others linked with Midianites. It is dated by the excavators to the 13th or 12th century BC. The shrine also held a large number of votive gifts. Numbers 21:6-9 and 2 Kings 18:4 are the passages it is set beside.',
          caveat: 'The link with the serpent of Numbers is an interpretation and is not proven. The Timna snake is a small votive object and nothing links it to a pole, to Moses or to healing from snakebite. Scholars differ on who used the shrine, on the Midianite identification, and on how the finds should be read, and the date range does not decide the date of the exodus. Rothenberg reports that the serpent was the only votive object found inside the inner shrine. He identified that phase as Midianite, an interpretation of the finds.',
          matters: 'The find gives a regional example of a metal serpent figure kept at a shrine.',
          confidence: 'low',
          connectsTo: ['meribah-and-aarons-death']
        },
        {
          id: 'arad-and-the-canaanite-king',
          title: 'Tel Arad has no Late Bronze Age town, and neither has Tel Malhata',
          argument: 'Numbers 21:1-3 says that the Canaanite king of Arad, who lived in the South, fought against Israel. Tel Arad, the site long identified with Arad, has a large Early Bronze Age city and later Iron Age remains, but the excavators reported no Late Bronze Age remains there, and that is a known puzzle.',
          evidence: 'The excavators of Tel Arad report a substantial Early Bronze Age city and Iron Age fortresses, and no Late Bronze Age remains. The archaeologist Yohanan Aharoni suggested that the Arad of the story lay at Tel Malhata, some twelve kilometres to the south-west, but excavations there did not find Late Bronze Age remains either. Scholars have offered several explanations, and the question is open.',
          caveat: 'This entry rests on an interim excavation report as summarised by a fact-checker, and on encyclopedia and site summaries; the final reports of Aharoni and Amiram were not read. Aharoni’s proposal is one view among others, and the identification of Hormah in Numbers 14:45 and 21:3 is not settled here. Some pages that raise the puzzle argue for particular dates of the exodus; those arguments are not used. Nothing in the finds confirms or contradicts the story.',
          matters: 'It shows how the places of Numbers are matched to the ground, and that some of the matches are still open.',
          confidence: 'low',
          connectsTo: ['twelve-spies']
        }
      ]
    }
  ];

  // Loaded after data/evidence.js in the browser, where it appends to BT.evidence; in Node, data/evidence.js reads this file itself.
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceLN };
  else window.BT.evidence = window.BT.evidence.concat(evidenceLN);
})();
