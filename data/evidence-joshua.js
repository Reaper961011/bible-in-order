(function () {
  // Evidence for the moments of Joshua. Same rule as data/evidence-deuteronomy.js: a moment gets an entry only when two or more checked research claims
  // bear on it (research/data/claims-resolved.json); a single claim sits in that moment’s Context. Each item says only what its claim supports, keeps the
  // claim’s confidence and competing views, and says what was not read. Nothing here dates the exodus or the conquest, and none of it is offered as proof.
  const evidenceJ = [
    {
      momentId: 'ai-and-achan',
      items: [
        {
          id: 'ai-at-et-tell',
          title: 'Ai and the mound of et-Tell',
          argument: 'Joshua 7:2-5 and 8:28 place Ai beside Beth Aven, east of Bethel, and say it was burned and left a heap. Excavation at the site usually identified with Ai is one of the clearest difficulties for this account, and it should be stated plainly.',
          evidence: 'Ziony Zevit reports that excavations at et-Tell, the usual site, produced no evidence that people lived there during the period in which the Israelites are thought to have settled, so there was no city there to conquer. His notes cite Callaway’s excavation of twenty Iron Age houses on part of the mound, reject the argument from the Arabic name et-Tell, and report soundings and surveys at other proposed sites nearby that found no occupation of the right periods.',
          caveat: 'Both copies of the source are the same article, so there is no independent second source. What the result means is disputed: either et-Tell is not Ai, or the account does not match the excavated site. Zevit offers his own explanation of how the story arose, and others look for Ai elsewhere. A site that has not been found cannot be excavated, and no date for the events of Joshua is drawn from this. The excavation reports themselves were not read.',
          matters: 'Readers should know that at the usual site the excavations do not match Joshua 8, and that the question is still argued.',
          confidence: 'medium',
          connectsTo: ['jericho-falls']
        },
        {
          id: 'ebal-altar-and-zertal',
          title: 'A structure on Mount Ebal',
          argument: 'Joshua 8:30-31 says Joshua built an altar of uncut stones on Mount Ebal. The archaeologist Adam Zertal excavated a structure on that mountain and proposed that it was this altar.',
          evidence: 'The opening of Zertal’s 1985 article, “Has Joshua’s Altar Been Found on Mt. Ebal?”, says he was excavating an altar and cult centre found in an archaeological survey. Aren Maeir, reviewing Ralph Hawkins’s study of the site, says most scholars have not accepted the link with Joshua’s altar, although most accept that Zertal found an early Israelite place of worship. Aharon Kempinski read the same remains as three phases from the early Iron Age: pits and silos, then a farmhouse, then a watchtower.',
          caveat: 'The identification is disputed. There are three readings: that the structure is an altar and may be Joshua’s; that it is an early Israelite cult site not shown to be his; and that it was a series of ordinary buildings ending in a watchtower. All three pieces consulted were published by the Biblical Archaeology Society, and the paywalled part of Zertal’s article was not read, nor was an excavation report. A cult site on Ebal would not by itself show who built it or why.',
          matters: 'It shows what has been found on the mountain the passage names, and how far scholars are from agreeing about it.',
          confidence: 'medium',
          connectsTo: ['ebal-and-gerizim']
        }
      ]
    },
    {
      momentId: 'sun-stands-still',
      items: [
        {
          id: 'lachish-late-bronze-end',
          title: 'The end of Late Bronze Age Lachish',
          argument: 'Joshua 10:31-32 says Israel took Lachish on the second day. Excavation shows that a city of the Late Bronze Age at Lachish ended in fire, but not who set it.',
          evidence: 'The Encyclopaedia Judaica says the last Late Bronze Age city at Lachish, where a cartouche of Rameses III was among the finds, was destroyed by fire about 1130 BC, a date the entry itself marks with a question. The site was then left empty until the tenth century. The excavator David Ussishkin’s 1978 article supports the long gap that followed.',
          caveat: 'The entry offers two possible destroyers, the Sea Peoples settling in the region or the Israelites, and shows neither. The date is queried in the source, and the part of Ussishkin’s article that was opened does not give a date for the destruction. The fire layer says nothing about how long a siege lasted or who commanded it. This entry rests on the encyclopedia and the article, not on the final excavation reports.',
          matters: 'It shows that a destruction of Lachish is real, and that connecting it with Joshua 10 is an inference.',
          confidence: 'medium',
          connectsTo: ['northern-kings']
        },
        {
          id: 'which-site-is-debir',
          title: 'Which site is Debir?',
          argument: 'Joshua 10:38-39 says Joshua took Debir, and 15:49 lists it among the towns of the hill country of Judah. Which mound is Debir affects which excavation can be compared with the text.',
          evidence: 'William Albright identified Debir with Tell Beit Mirsim, which he excavated in 1926-32. The Encyclopaedia Judaica says some scholars reject this because the mound lies in the low foothills while the Bible puts Debir in the hill country. Galling proposed Khirbet Rabud, about 13 km south-west of Hebron, which the entry calls probable after Kochavi’s survey. A summary of Kochavi’s case gives the distance as about 19 km.',
          caveat: 'The site is not certain. The two sources agree on the two candidates and on the objection to Tell Beit Mirsim, and differ on the distance from Hebron. The map data used on this site marks one location as verified, which these sources do not support. Nothing found at either mound names Joshua. This entry rests on the encyclopedia and a magazine summary, not on the survey or excavation reports.',
          matters: 'Results from the wrong mound can seem to confirm or contradict the text, so the identification has to be settled first.',
          confidence: 'medium',
          connectsTo: ['land-divided']
        }
      ]
    },
    {
      momentId: 'northern-kings',
      items: [
        {
          id: 'hazor-destruction',
          title: 'The burning of Hazor',
          argument: 'Joshua 11:10-13 says Hazor had led the northern kingdoms and that Joshua burned it, though he burned no other city standing on a mound. Excavation found a violent destruction of the great Late Bronze Age city.',
          evidence: 'The Encyclopaedia Judaica reports Yigael Yadin’s excavations of 1955-58 and 1968. The lower city was settled from the mid-eighteenth century BC, and its last Late Bronze Age city was destroyed before the end of the thirteenth century BC, as was the city on the mound. The mound was later resettled with silos, hearths and hut floors. Pottery of the thirteenth century disproved John Garstang’s earlier date for the fall. Sharon Zuckerman of the renewed excavations agrees that there was a violent destruction in the thirteenth century.',
          caveat: 'The destruction is verified; who caused it is an inference. The encyclopedia ascribes it to the Israelite tribes. Zuckerman explains the city’s last phase and its end by long social strain inside the Canaanite city itself, and other agents have been proposed. Both rest on the Hebrew University excavations, and their reports were not read. This gives no date for the conquest.',
          matters: 'The city that Joshua 11 singles out was great, and it did burn. The remains do not name the people who burned it.',
          confidence: 'medium',
          connectsTo: ['sun-stands-still']
        },
        {
          id: 'gath-at-tell-es-safi',
          title: 'Gath and Tell es-Safi',
          argument: 'Joshua 11:22 says some of the Anakim remained in Gath, Gaza and Ashdod. Finding Gath has taken a long search.',
          evidence: 'The Encyclopaedia Judaica calls the identification of Gath much debated: Tell el-Areini and Tell en-Najila were excavated and lack the Iron Age remains one would expect. The current proposal is Tell es-Safi, a large mound first excavated in 1899-1900, with large amounts of Philistine pottery. The present excavators say the earlier dispute is now settled for most scholars.',
          caveat: 'This is a probable identification and not a certain one. The two sources differ a little on the first dig, one calling it two weeks of work. Philistine pottery at the site fits a Philistine city, but it says nothing about the Anakim or about Joshua. This entry rests on the encyclopedia and the excavators’ project page, not on excavation reports.',
          matters: 'It helps readers place a city that appears again and again, including as the home of Goliath (1 Samuel 17:4).',
          confidence: 'medium',
          connectsTo: ['land-divided']
        }
      ]
    },
    {
      momentId: 'land-divided',
      items: [
        {
          id: 'shiloh-iron-one',
          title: 'Shiloh in the early Iron Age',
          argument: 'Joshua 18:1 says the whole congregation gathered at Shiloh and set up the Tent of Meeting there. Shiloh was an important place in the hill country in the early Iron Age.',
          evidence: 'Israel Finkelstein, who excavated the site, wrote in 1986 that in the first half of the eleventh century BC Shiloh was one of the most important places on the central mountain ridge and held the ark in the tabernacle for nearly a century, though the spot where the tabernacle stood is still uncertain. The Encyclopaedia Judaica agrees that Shiloh was at its height then and that little is known about the temple there.',
          caveat: 'This is evidence for Shiloh’s importance, and it does not reach back to the day described in Joshua 18. On the date and the sacred enclosure the encyclopedia reports Finkelstein’s own work, so on those points it is not independent. The claim that the ark stayed for nearly a century rests on Finkelstein alone, and he takes the biblical account as a guide to the site’s role. The body of the 1986 article was not read. Some scholars see Shiloh as one of several central shrines.',
          matters: 'The place the text makes Israel’s meeting point was a significant site in that region in early Iron Age times.',
          confidence: 'medium',
          connectsTo: ['refuge-and-witness-altar']
        },
        {
          id: 'laish-and-dan',
          title: 'Laish becomes Dan',
          argument: 'Joshua 19:47 says the people of Dan took Leshem and renamed it Dan. Texts and an inscription attest both names for one place.',
          evidence: 'The Encyclopaedia Judaica says Laish is named in the Egyptian Execration Texts of the early eighteenth century BC and in a list of Thutmose III. It also says that the mound of Tell el-Qadi is confirmed as Dan by a Greek and Aramaic dedication “To the God who is in Dan”, found in Avraham Biran’s excavations, which began in 1966.',
          caveat: 'The inscriptions show that the names Laish and Dan belong to this place. The change of name through conquest by the tribe of Dan is the Bible’s account, and nothing cited here records it. The excavators’ own school says only that the Execration Texts “may” name Laish, and does not quote the wording of the dedication. The dedication is much later than the events described.',
          matters: 'The old name and the new name in the verse are both attested for the same site.',
          confidence: 'medium',
          connectsTo: ['refuge-and-witness-altar']
        },
        {
          id: 'ekron-royal-inscription',
          title: 'An inscription that names Ekron',
          argument: 'Joshua 13:3 lists Ekron among the five Philistine cities in the land still to be possessed. A royal inscription fixes where Ekron was.',
          evidence: 'A limestone inscription, found where it had stood in a temple at Tel Miqne, names the city, Ekron, and five of its rulers. Two of them, Padi and his son (Achish, called Ikausu in Assyrian texts), are known from Assyrian royal records. In the translation credited to Aaron Demsky, it records the temple that Achish son of Padi, ruler of Ekron, built for his lady, the goddess Pt[n]yh. It dates to the second quarter of the seventh century BC.',
          caveat: 'The inscription settles the location of Ekron. It was written many centuries after the time of Joshua in the story, and it says nothing about the events of this book or the list in Joshua 13. Its date belongs to the object and not to anything Joshua did. This entry rests on the excavators’ report and a reference entry; the translation comes from a separate page.',
          matters: 'It is a rare case where an ancient city gives its own name on a stone found in place.',
          confidence: 'high',
          connectsTo: ['northern-kings']
        }
      ]
    }
  ];
  // Loaded after data/evidence.js in the browser, where it appends to BT.evidence; in Node, data/evidence.js reads this file itself.
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceJ };
  else window.BT.evidence = window.BT.evidence.concat(evidenceJ);
})();
