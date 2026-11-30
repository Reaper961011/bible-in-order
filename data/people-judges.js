(function () {
  // The people of Judges who are not already in an earlier file (Othniel, Achsah, Caleb and Phinehas are). Same rules as the other people files.
  const { stub, full } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const A = 'days-of-judges';
  const B = 'no-king';
  const people = [
    stub('ehud', 'Ehud', A, 'A left-handed man of Benjamin who kills Eglon of Moab and delivers Israel.', ['Judges 3:15-30'], ['eglon']),
    stub('eglon', 'Eglon', A, 'The king of Moab who rules Israel for eighteen years.', ['Judges 3:12-25'], ['ehud']),
    stub('shamgar', 'Shamgar', A, 'A deliverer who strikes six hundred Philistines with an ox goad.', ['Judges 3:31', 'Judges 5:6'], []),
    full('deborah', 'Deborah', A, 'A prophetess who judges Israel and calls Barak to fight Sisera.', ['Judges 4:4-14', 'Judges 5:1-31'], ['barak', 'jael'], {}, {
      sketch: 'Deborah is a prophetess and the wife of Lappidoth, and the people come to her for judgment under a palm tree between Ramah and Bethel (Judges 4:4-5). She gives Barak the LORD’s command to go to Mount Tabor, and goes with him when he will not go alone (4:6-10). Her song with Barak tells the battle over again in poetry, and calls her “a mother in Israel” (5:7).',
      did: ['Judged Israel (Judges 4:4-5)', 'Called Barak to battle and went with him (Judges 4:6-10)', 'Sang the song of victory (Judges 5)']
    }),
    stub('barak', 'Barak', A, 'The man of Naphtali who leads Israel against Sisera at Deborah’s word.', ['Judges 4:6-22', 'Hebrews 11:32'], ['deborah']),
    stub('jael', 'Jael', A, 'The wife of Heber the Kenite, who kills Sisera in her tent.', ['Judges 4:17-22', 'Judges 5:24-27'], ['sisera', 'deborah']),
    stub('sisera', 'Sisera', A, 'The captain of Jabin’s army, with nine hundred chariots of iron.', ['Judges 4:2-22', 'Judges 5:26-30'], ['jael']),
    full('gideon', 'Gideon', A, 'The man of Manasseh whom the LORD sends against Midian with three hundred men.', ['Judges 6:11-40', 'Judges 7:1-25', 'Judges 8:22-35', 'Hebrews 11:32'], ['abimelech-of-shechem'], { parents: ['joash-father-of-gideon'], children: ['abimelech-of-shechem', 'jotham-son-of-gideon'] }, {
      sketch: 'Gideon calls himself the least in his father’s house (Judges 6:15). Fire from the rock and the fleece are given him as signs, and he tears down his father’s altar of Baal, for which he is named Jerubbaal (6:21, 6:32, 6:36-40). With three hundred men he routs Midian (7:19-22). He refuses to be king, saying that the LORD shall rule, yet makes an ephod that becomes a snare (8:22-27).',
      name: 'The text does not explain Gideon; it explains his other name, Jerubbaal, as “Let Baal contend against him” (Judges 6:32).',
      did: ['Tore down the altar of Baal (Judges 6:25-32)', 'Defeated Midian with three hundred men (Judges 7)', 'Refused to rule over Israel (Judges 8:23)']
    }),
    stub('joash-father-of-gideon', 'Joash of Abiezer', A, 'Gideon’s father, who answers the men of his town for his son.', ['Judges 6:11', 'Judges 6:29-32'], ['gideon'], { children: ['gideon'] }),
    stub('abimelech-of-shechem', 'Abimelech of Shechem', A, 'Gideon’s son by a concubine, who kills his brothers and is made king at Shechem.', ['Judges 8:31', 'Judges 9:1-57'], ['jotham-son-of-gideon'], { parents: ['gideon'] }),
    stub('jotham-son-of-gideon', 'Jotham son of Gideon', A, 'Gideon’s youngest son, who escapes and tells the fable of the trees.', ['Judges 9:5-21', 'Judges 9:57'], ['abimelech-of-shechem'], { parents: ['gideon'] }),
    stub('tola', 'Tola', B, 'A judge from Issachar who judges Israel twenty-three years.', ['Judges 10:1-2'], []),
    stub('jair-the-judge', 'Jair', B, 'A judge from Gilead, who judges Israel twenty-two years.', ['Judges 10:3-5'], []),
    full('jephthah', 'Jephthah', B, 'The outcast of Gilead who is called back to fight Ammon, and makes a vow.', ['Judges 11:1-40', 'Judges 12:1-7', 'Hebrews 11:32'], [], { children: ['jephthahs-daughter'] }, {
      sketch: 'Jephthah is the son of a prostitute, driven out by his half-brothers (Judges 11:1-3). The elders of Gilead ask him to lead them against Ammon, and he first argues the case by messengers (11:4-28). The LORD’s Spirit comes on him; he vows a burnt offering of whatever meets him on his return, and his daughter meets him (11:29-40). He judges Israel six years (12:7).',
      did: ['Answered Ammon’s claim to the land (Judges 11:12-28)', 'Defeated Ammon (Judges 11:32-33)', 'Made a vow and kept it (Judges 11:30-39)']
    }),
    stub('jephthahs-daughter', 'Jephthah’s daughter', B, 'Jephthah’s only child, who comes out to meet him with tambourines. The text does not name her.', ['Judges 11:34-40'], ['jephthah'], { parents: ['jephthah'] }),
    stub('ibzan', 'Ibzan', B, 'A judge from Bethlehem, with thirty sons and thirty daughters.', ['Judges 12:8-10'], []),
    stub('elon', 'Elon', B, 'A judge from Zebulun, who judges Israel ten years.', ['Judges 12:11-12'], []),
    stub('abdon', 'Abdon', B, 'A judge from Pirathon in Ephraim, who judges Israel eight years.', ['Judges 12:13-15'], []),
    stub('manoah', 'Manoah', B, 'Samson’s father, a man of Dan, who asks the angel’s name.', ['Judges 13:2-23', 'Judges 16:31'], ['samson'], { spouses: ['manoahs-wife'], children: ['samson'] }),
    stub('manoahs-wife', 'Manoah’s wife', B, 'Samson’s mother, to whom the angel first appears. The text does not name her.', ['Judges 13:2-24'], ['samson'], { spouses: ['manoah'], children: ['samson'] }),
    full('samson', 'Samson', B, 'A Nazirite from the womb, who fights the Philistines alone and dies with them.', ['Judges 13:24-25', 'Judges 14:5-9', 'Judges 15:14-20', 'Judges 16:1-31', 'Hebrews 11:32'], ['delilah'], { parents: ['manoah', 'manoahs-wife'] }, {
      sketch: 'Samson’s birth is announced by the LORD’s angel (Judges 13:3-5). The LORD’s Spirit comes on him with great strength, against a lion, at Ashkelon and at Lehi (14:6, 14:19, 15:14). He tells Delilah of his uncut hair, is shaved and blinded, and grinds grain at Gaza (16:15-21). In the house of Dagon he prays to be remembered and brings it down on the Philistines and himself (16:28-30). He judges Israel twenty years (16:31).',
      did: ['Tore a lion with his hands (Judges 14:5-6)', 'Was given water at Lehi when he called (Judges 15:18-19)', 'Brought down the house of Dagon (Judges 16:28-30)']
    }),
    stub('delilah', 'Delilah', B, 'A woman of the valley of Sorek, paid by the Philistine lords to learn Samson’s secret.', ['Judges 16:4-20'], ['samson']),
    stub('micah-of-ephraim', 'Micah of Ephraim', B, 'A man who makes a shrine with an image and hires a Levite as its priest.', ['Judges 17:1-13', 'Judges 18:14-26'], ['jonathan-son-of-gershom']),
    stub('jonathan-son-of-gershom', 'Jonathan son of Gershom', B, 'The priest of the image at Dan. The text calls him a descendant of Moses.', ['Judges 18:30'], ['micah-of-ephraim'])
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
