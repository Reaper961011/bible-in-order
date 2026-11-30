(function () {
  // Evidence for the moments of 1 Samuel. Same rule as data/evidence-judges.js: two or more checked claims for a moment; a single claim sits in Context.
  const evidenceS = [
    {
      momentId: 'saul-rejected',
      items: [
        {
          id: 'pim-weights-and-the-smiths',
          title: 'The pim, a weight that explains a verse',
          argument: '1 Samuel 13:19-21 says there was no smith in Israel and gives the price of sharpening tools. Its word for the price was long obscure until small stone weights with the word on them were found.',
          evidence: 'The Encyclopaedia Judaica says the pim is named once in the Bible, at 1 Samuel 13:21, and that twelve weights marked pim average 7.8 grams, usually taken as about two-thirds of a shekel. Its entry on the Philistines says furnaces were found at Ashdod, Tell Qasile, Tel Gamma and Tell Mor, but that iron was still precious in this period and bronze remained the main metal.',
          caveat: 'The weights show that the word was a real weight. They do not show that the Philistines kept the trade in metal to themselves, which is the text’s own claim and which the finds do not settle. Both parts come from entries in one encyclopedia, the meaning of the name pim is unknown, and no excavation report was read.',
          matters: 'A single word in the text, once guessed at, is now understood from objects in the ground.',
          confidence: 'medium',
          connectsTo: ['david-and-goliath']
        },
        {
          id: 'tel-masos-and-amalek',
          title: 'A city of Amalek?',
          argument: '1 Samuel 15:5 says Saul came to “the city of Amalek”. Kochavi proposed that this was Tel Masos, a large early site about eight miles east of Beersheba.',
          evidence: 'A 1981 article in Biblical Archaeology Review reports Kochavi’s proposal, and Tebes, in a 2003 article, sets out the rival readings: a non-Israelite site of settled herders, an Israelite site or Hormah, a central place with a mixed population, or a town tied to the Philistines or to Geshur.',
          caveat: 'The identification is debated, and no find naming Amalek is reported in the sources opened. Scholars who have studied the site read it in at least four different ways. The excavation reports were not read, and the Amalekites have not been identified by any object of their own. The site would not by itself show that Saul’s campaign took place.',
          matters: 'It shows how little can be said from the ground about Amalek, and why this story rests on the text.',
          confidence: 'low',
          connectsTo: ['rock-and-amalek']
        }
      ]
    },
    {
      momentId: 'david-and-goliath',
      items: [
        {
          id: 'goliaths-town-gath',
          title: 'Gath, Goliath’s town',
          argument: '1 Samuel 17:4 calls Goliath a man of Gath. The town is now usually placed at Tell es-Safi.',
          evidence: 'The Encyclopaedia Judaica calls the identification much debated: two other mounds were excavated and lack the Iron Age remains expected, and the proposal it reports is Tell es-Safi, a large mound with much Philistine pottery. The excavators’ own project page says the question is now settled for most scholars.',
          caveat: 'This is a probable identification of a place, and nothing more. The two sources differ about how long the first dig lasted and how settled the matter is, and the second speaks for the team that digs there. Neither the pottery nor the size of the town says anything about Goliath or David.',
          matters: 'It gives the name in the story a place on the map, within sight of the valley where the story is set.',
          confidence: 'medium',
          connectsTo: ['endor-and-ziklag']
        },
        {
          id: 'alwt-and-wlt',
          title: 'Two names like Goliath’s, on a sherd from Gath',
          argument: '1 Samuel 17:4 and 17:23 name the champion of Gath. A piece of pottery from Tell es-Safi carries two names that experts compared with “Goliath”.',
          evidence: 'A 2005 report of the Bar-Ilan University excavation says a sherd, which the team dated to the tenth or ninth century BC, bears two non-Semitic names, Alwt and Wlt, found similar to the likely forms behind “Goliath”. The project’s own page gives a date of about 950 BC.',
          caveat: 'The sherd does not mention Goliath. At most it shows that names of that kind were in use at Gath. The report was a press report, the project page comes from the same team, the two dates differ, and the scholarly publication was not opened. The comparison of the names is a proposal.',
          matters: 'It was widely reported as Goliath’s name; what it shows is more modest, and worth stating exactly.',
          confidence: 'low',
          connectsTo: ['last-words-of-david']
        },
        {
          id: 'qeiyafa-ostracon-item',
          title: 'Five lines of ink from the edge of the valley of Elah',
          argument: '1 Samuel 17:2 sets the battle in the valley of Elah. At Khirbet Qeiyafa, in that region, an inscribed sherd was found.',
          evidence: 'A Biblical Archaeology Society caption says the Qeiyafa Ostracon has five lines in a late Early Canaanite script, dates to about 1000 BC, and has “king”, “servant” and “judge” among its words. The excavators describe it in their own record.',
          caveat: 'Its language, its meaning and what it has to do with Israel’s kings are all debated. Some take it as a sign of writing and administration in Judah at that time; others say its content is too uncertain. The excavators’ reading is one side of that debate. It mentions neither David nor Saul.',
          matters: 'It bears on how much writing there was in the region near the time the story is set, not on the battle.',
          confidence: 'medium',
          connectsTo: ['city-of-david']
        }
      ]
    }
  ];
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceS };
  else window.BT.evidence = window.BT.evidence.concat(evidenceS);
})();
