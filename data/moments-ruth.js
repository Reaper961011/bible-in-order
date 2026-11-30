(function () {
  // Moments of Ruth (era: ruth-in-bethlehem, Part 17). Ruth 1:1 sets the book in the days when the judges judged and does not say which judge.
  const { book } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const m = book('Ruth', 'ruth-in-bethlehem');
  const moments = [
    m('where-you-go', 138, 'Where You Go, I Will Go', 'Ruth 1:1-22', 'Your people will be my people, and your God my God', 'In the days when the judges judged (1:1)', {
      sky: 'dawn', lm: true,
      bridge: 'The book of Judges ends with no king in Israel and everyone doing as they please (Judges 21:25). Ruth is set in the same days, and does not say under which judge (Ruth 1:1).',
      summary: 'There is a famine, and Elimelech of Bethlehem goes to live in Moab with his wife Naomi and their sons Mahlon and Chilion. He dies. The sons marry women of Moab, Orpah and Ruth, and after about ten years the sons die too (1:1-5). Naomi hears that the LORD has given his people bread, and sets out for home. On the road she tells her daughters-in-law to go back to their mothers’ houses and find new husbands. They weep. Orpah kisses her and goes, but Ruth clings to her (1:6-14). Ruth says, “Don’t urge me to leave you… for where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God” (1:15-18). They come to Bethlehem, and the whole town is stirred. Naomi says not to call her Naomi but Mara, for she went out full and the LORD has brought her home empty. It is the beginning of barley harvest (1:19-22).',
      k: [['Moab', 'Israel’s neighbor across the Salt Sea, often an enemy. Moabites were barred from the LORD’s assembly (Deuteronomy 23:3), which makes Ruth’s welcome more striking.'], ['Naomi and Mara', 'Naomi says her name is no longer fitting. Mara means “bitter”; she says the Almighty has dealt very bitterly with her (1:20).'], ['Bethlehem', 'The name means “house of bread”, and the story begins with a famine there (1:1).']],
      c: [['Deuteronomy 23:3', 'The law about Moabites and the LORD’s assembly.'], ['2 Samuel 15:21', 'Ittai the foreigner makes much the same promise to David.'], ['Matthew 1:5', 'Ruth is named in the family line of Jesus.']],
      fig: ['ruth', 'naomi', 'orpah', 'elimelech', 'mahlon', 'god']
    }),
    m('gleaning-in-the-field', 139, 'Gleaning in the Field of Boaz', 'Ruth 2:1-23', 'under whose wings you have come to take refuge', 'At barley and wheat harvest (1:22, 2:23)', {
      sky: 'field',
      bridge: 'Naomi and Ruth have come to Bethlehem with nothing, as the barley harvest begins (Ruth 1:21-22).',
      summary: 'Ruth asks Naomi’s leave to glean, and happens to come to the field of Boaz, a relative of Elimelech and a man of standing (2:1-3). Boaz greets his reapers with “May Yahweh be with you”, asks about the young woman, and is told that she is the Moabitess who came back with Naomi (2:4-7). He tells her to stay in his field, close to his women, and to drink from his men’s water. She asks why he should notice a foreigner. He has heard all she has done for her mother-in-law, and says, “May Yahweh repay your work, and a full reward be given to you from Yahweh, the God of Israel, under whose wings you have come to take refuge” (2:8-13). At mealtime he shares his bread with her, and tells his men to drop stalks from the bundles for her on purpose (2:14-16). She brings home about an ephah of barley. Naomi blesses the LORD, who has not abandoned his kindness to the living and the dead, and says that Boaz is one of their near kinsmen. Ruth gleans with his women to the end of the harvest (2:17-23).',
      k: [['glean', 'To gather what the reapers leave. The law kept it for the poor, the foreigner, the fatherless and the widow (Leviticus 19:9-10, Deuteronomy 24:19).'], ['kindness', 'The Hebrew word, hesed, is loyal love. Naomi uses it of the LORD (2:20) and Boaz of Ruth (3:10).'], ['near kinsman', 'A relative with a duty to help the family in loss, such as by buying back its land (Leviticus 25:25).']],
      c: [['Leviticus 19:9-10', 'The law that leaves the edges of the field for the poor and the foreigner.'], ['Psalm 91:4', 'Refuge under the LORD’s wings.'], ['Deuteronomy 24:19-21', 'Gleanings left for the foreigner, the fatherless and the widow.']],
      fig: ['ruth', 'boaz', 'naomi', 'god']
    }),
    m('at-the-threshing-floor', 140, 'At the Threshing Floor', 'Ruth 3:1-18', 'you are a worthy woman', 'At the winnowing of the barley (3:2)', {
      sky: 'night',
      bridge: 'Ruth has gleaned beside Boaz’s workers until the harvest is done, and lives with Naomi (Ruth 2:23).',
      summary: 'Naomi wants to find Ruth a home. Boaz will be winnowing barley that night, and she tells Ruth to wash, dress, go down to the threshing floor, and, when he lies down, uncover his feet and lie there; he will tell her what to do (3:1-5). Boaz eats and drinks and lies down by the heap of grain. At midnight he starts, and finds a woman at his feet. She says, “I am Ruth your servant. Therefore spread the corner of your garment over your servant; for you are a near kinsman” (3:6-9). He blesses her for this kindness, greater than her first, and says the whole city knows that she is a worthy woman. But there is a kinsman nearer than he. If that man will not act, Boaz swears that he will (3:10-13). She lies there until morning and leaves before anyone can recognize another. He measures six measures of barley into her cloak. Naomi tells her to sit still, for the man will not rest until he has settled the thing that day (3:14-18).',
      k: [['the corner of your garment', 'The same Hebrew word as the “wings” of 2:12. To spread it over a woman is to take her in marriage, as in Ezekiel 16:8.'], ['worthy woman', 'The same words describe the wife praised in Proverbs 31:10.']],
      c: [['Ezekiel 16:8', 'Spreading the corner of a garment as a picture of marriage.'], ['Proverbs 31:10', 'A worthy woman, who can find?'], ['Leviticus 25:25', 'The duty of the near kinsman.']],
      fig: ['ruth', 'boaz', 'naomi']
    }),
    m('ruth-redeemed', 141, 'A Son Is Born to Naomi', 'Ruth 4:1-22', 'Blessed be Yahweh, who has not left you today without a near kinsman', 'In the days when the judges judged (1:1); the book ends with the line to David (4:22)', {
      sky: 'gold',
      bridge: 'Boaz has promised Ruth that he will settle the matter that day with the nearer kinsman (Ruth 3:13, 3:18).',
      summary: 'Boaz sits at the city gate, stops the nearer kinsman as he passes, and seats ten elders. Naomi is selling the land that belonged to Elimelech. The man will buy it, until Boaz says that the buyer must also take Ruth the Moabitess, to raise up the name of the dead on his inheritance. The man fears to harm his own inheritance and gives up his right, drawing off his sandal, as the custom was (4:1-8). Boaz calls the elders to witness that he has bought it all, and taken Ruth as his wife. The people pray that the LORD make her like Rachel and Leah, who built the house of Israel (4:9-12). The LORD enables Ruth to conceive, and she bears a son. The women tell Naomi, “Blessed be Yahweh, who has not left you today without a near kinsman”, and that her daughter-in-law is better to her than seven sons. Naomi nurses the child, and they name him Obed. He is the father of Jesse, the father of David. The book closes with the line from Perez to David (4:13-22).',
      k: [['drew off his sandal', 'The book explains this as an old custom in Israel to confirm a purchase or exchange (4:7).'], ['raise up the name of the dead', 'The child keeps the dead man’s name on his land (4:5, 4:10). Deuteronomy 25:5-10 gives a related law for a brother’s widow.'], ['Perez', 'The son of Judah and Tamar, named in the blessing (4:12) and at the head of the closing list (4:18).']],
      c: [['Deuteronomy 25:5-10', 'The law for a brother’s widow, with a sandal drawn off.'], ['Genesis 38:29', 'The birth of Perez.'], ['1 Chronicles 2:9-15', 'The same family line to David.'], ['Matthew 1:3-6', 'The line from Perez to David in the Gospel, with Tamar, Rahab and Ruth named.']],
      fig: ['ruth', 'boaz', 'naomi', 'obed', 'god']
    })
  ];
  const api = { moments };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.moments = (window.BT.moments || []).concat(moments);
})();
