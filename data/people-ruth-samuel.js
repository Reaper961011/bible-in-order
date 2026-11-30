(function () {
  // The people of Ruth, 1-2 Samuel and 1 Chronicles who are not already in an earlier file. Same rules as the other people files.
  const { stub, full } = (typeof module !== 'undefined' ? require('./moment-kit.js') : window.BT).momentKit;
  const R = 'ruth-in-bethlehem';
  const A = 'asked-for-a-king';
  const S = 'saul-and-david';
  const D = 'david-the-king';
  const H = 'davids-house';
  const C = 'david-in-chronicles';
  const people = [
    full('ruth', 'Ruth', R, 'A Moabite widow who follows Naomi to Bethlehem and becomes David’s great-grandmother.', ['Ruth 1:4', 'Ruth 1:16-18', 'Ruth 2:10-12', 'Ruth 4:13-17', 'Matthew 1:5'], ['naomi', 'boaz'], { spouses: ['mahlon', 'boaz'], children: ['obed'] }, {
      sketch: 'Ruth of Moab marries Mahlon and is widowed (Ruth 1:4-5, 4:10). She will not leave her mother-in-law: “Your people will be my people, and your God my God” (1:16). She gleans in Boaz’s field, asks him to act as kinsman, and marries him (2:3, 3:9, 4:13). Her son Obed is the father of Jesse, the father of David (4:17). Matthew names her in the family line of Jesus (Matthew 1:5).',
      did: ['Went with Naomi to Bethlehem (Ruth 1:16-19)', 'Gleaned to feed them both (Ruth 2)', 'Bore Obed, David’s grandfather (Ruth 4:13-17)']
    }),
    stub('naomi', 'Naomi', R, 'Elimelech’s widow, who comes home to Bethlehem empty and is given a grandson.', ['Ruth 1:1-22', 'Ruth 4:14-17'], ['ruth'], { spouses: ['elimelech'], children: ['mahlon'] }),
    stub('elimelech', 'Elimelech', R, 'A man of Bethlehem who takes his family to Moab in a famine and dies there.', ['Ruth 1:1-3', 'Ruth 4:3'], ['naomi'], { spouses: ['naomi'], children: ['mahlon'] }),
    stub('mahlon', 'Mahlon', R, 'Elimelech’s son, Ruth’s first husband, who dies in Moab.', ['Ruth 1:2-5', 'Ruth 4:10'], ['ruth'], { parents: ['elimelech', 'naomi'], spouses: ['ruth'] }),
    stub('orpah', 'Orpah', R, 'Naomi’s other daughter-in-law, who goes back to Moab.', ['Ruth 1:4-14'], ['ruth', 'naomi']),
    stub('boaz', 'Boaz', R, 'A man of Bethlehem, kinsman of Elimelech, who marries Ruth.', ['Ruth 2:1-20', 'Ruth 4:1-13', 'Matthew 1:5'], ['ruth'], { spouses: ['ruth'], children: ['obed'] }),
    stub('obed', 'Obed', R, 'The son of Boaz and Ruth, father of Jesse.', ['Ruth 4:17-22'], ['ruth'], { parents: ['boaz', 'ruth'], children: ['jesse'] }),
    full('hannah', 'Hannah', A, 'A childless woman who prays at Shiloh and gives her son Samuel to the LORD.', ['1 Samuel 1:1-28', '1 Samuel 2:1-11', '1 Samuel 2:18-21'], ['samuel', 'eli'], { spouses: ['elkanah'], children: ['samuel'] }, {
      sketch: 'Hannah has no child, and is provoked year after year by her husband’s other wife (1 Samuel 1:2-7). She prays in silence at Shiloh and vows her son to the LORD (1:10-11). When he is weaned she brings him there, and sings that the LORD lifts the poor from the dust (1:24-28, 2:1-10). She makes Samuel a little robe each year, and the LORD gives her three more sons and two daughters (2:19-21).',
      did: ['Prayed for a child and vowed him to God (1 Samuel 1:9-18)', 'Brought Samuel to Shiloh (1 Samuel 1:24-28)', 'Sang a song of thanks (1 Samuel 2:1-10)']
    }),
    stub('elkanah', 'Elkanah', A, 'Hannah’s husband, Samuel’s father, who goes up each year to Shiloh.', ['1 Samuel 1:1-8', '1 Samuel 2:11'], ['hannah'], { spouses: ['hannah'], children: ['samuel'] }),
    stub('eli', 'Eli', A, 'The priest at Shiloh who judges Israel forty years and dies when the ark is taken.', ['1 Samuel 1:9-17', '1 Samuel 2:22-29', '1 Samuel 4:12-18'], ['samuel'], { children: ['hophni', 'phinehas-son-of-eli'] }),
    stub('hophni', 'Hophni', A, 'Eli’s son, a priest who despises the offerings and dies with the ark.', ['1 Samuel 2:12-17', '1 Samuel 4:11'], ['eli'], { parents: ['eli'] }),
    stub('phinehas-son-of-eli', 'Phinehas son of Eli', A, 'Eli’s other son, who dies on the same day.', ['1 Samuel 2:34', '1 Samuel 4:11'], ['eli'], { parents: ['eli'], children: ['ichabod'] }),
    stub('ichabod', 'Ichabod', A, 'The child born on the day the ark was lost, named for the departed glory.', ['1 Samuel 4:19-22'], ['eli'], { parents: ['phinehas-son-of-eli'] }),
    full('samuel', 'Samuel', A, 'A prophet and judge, given to God before birth, who anoints both Saul and David.', ['1 Samuel 1:20', '1 Samuel 3:1-21', '1 Samuel 7:3-17', '1 Samuel 10:1', '1 Samuel 12:1-25', '1 Samuel 16:1-13', '1 Samuel 25:1'], ['eli', 'saul', 'david'], { parents: ['elkanah', 'hannah'] }, {
      name: 'Hannah explains it: “Because I have asked him of Yahweh” (1 Samuel 1:20).',
      sketch: 'The LORD calls Samuel by night as a boy at Shiloh, and all Israel comes to know that he is a prophet (1 Samuel 3:1-21). He turns Israel from its idols at Mizpah and judges it all his life (7:3-17). He warns the people about a king, then at the LORD’s word anoints Saul and later David (8:10-18, 10:1, 16:13). He tells Saul that to obey is better than sacrifice (15:22), and at his death all Israel mourns (25:1).',
      did: ['Heard the LORD’s call as a boy (1 Samuel 3)', 'Judged Israel (1 Samuel 7:15-17)', 'Anointed Saul and David (1 Samuel 10:1, 16:13)']
    }),
    full('saul', 'Saul', A, 'The first king of Israel, chosen and then rejected, who dies on Mount Gilboa.', ['1 Samuel 9:1-2', '1 Samuel 10:1-27', '1 Samuel 11:1-15', '1 Samuel 15:10-35', '1 Samuel 31:1-13', 'Acts 13:21'], ['samuel', 'david'], { parents: ['kish'], children: ['jonathan', 'michal', 'merab', 'ishbosheth'] }, {
      sketch: 'Saul son of Kish, of Benjamin, stands taller than any of the people (1 Samuel 9:1-2). He rescues Jabesh Gilead in the Spirit’s power (11:1-11). He twice fails to keep Samuel’s word and is told that the LORD has rejected him (13:13-14, 15:26). He is troubled, grows jealous of David, and hunts him (16:14, 18:8-9, 23:14). The WEB gives his reign as forty-two years (13:1). He dies on his own sword after the battle on Gilboa (31:4).',
      did: ['Rescued Jabesh Gilead (1 Samuel 11)', 'Fought Israel’s enemies on every side (1 Samuel 14:47-48)', 'Died with his sons on Gilboa (1 Samuel 31:1-6)']
    }),
    stub('kish', 'Kish', A, 'Saul’s father, a man of Benjamin whose donkeys were lost.', ['1 Samuel 9:1-3'], ['saul'], { children: ['saul'] }),
    stub('nahash', 'Nahash', A, 'The king of Ammon who besieges Jabesh Gilead.', ['1 Samuel 11:1-11'], ['saul']),
    stub('agag', 'Agag', A, 'The king of Amalek whom Saul spares.', ['1 Samuel 15:8-33'], ['saul']),
    stub('jonathan', 'Jonathan', A, 'Saul’s son, who loves David as his own soul and falls on Gilboa.', ['1 Samuel 14:1-15', '1 Samuel 18:1-4', '1 Samuel 20:12-42', '1 Samuel 31:2'], ['david'], { parents: ['saul'], children: ['mephibosheth'] }),
    full('david', 'David', S, 'The shepherd of Bethlehem who becomes king, and to whom a lasting house is promised.', ['1 Samuel 16:1-13', '1 Samuel 17:32-51', '2 Samuel 5:1-10', '2 Samuel 7:1-29', '2 Samuel 12:1-14', '1 Kings 2:10-11', 'Acts 13:22'], ['jonathan', 'nathan', 'samuel'], { parents: ['jesse'], spouses: ['michal', 'abigail', 'bathsheba'], children: ['amnon', 'absalom', 'tamar-daughter-of-david', 'solomon', 'adonijah'] }, {
      sketch: 'David, the youngest son of Jesse, is anointed at Bethlehem (1 Samuel 16:11-13). He kills Goliath, is hunted by Saul, and twice spares him (17:50, 24:10, 26:9). He is king seven years and six months at Hebron and thirty-three years in Jerusalem (2 Samuel 5:5). He brings up the ark, and the LORD promises that his throne will be established for ever (6:17, 7:16). He takes Uriah’s wife and has Uriah killed, and confesses when Nathan confronts him (11:1-27, 12:13). His house is torn by his sons. Many psalms carry his name.',
      did: ['Killed Goliath (1 Samuel 17)', 'Made Jerusalem his city and brought up the ark (2 Samuel 5-6)', 'Received the promise of a lasting house (2 Samuel 7)', 'Prepared for the temple (1 Chronicles 22-29)']
    }),
    stub('jesse', 'Jesse', S, 'David’s father, of Bethlehem, grandson of Ruth and Boaz.', ['Ruth 4:17', '1 Samuel 16:1-13', 'Isaiah 11:1'], ['david'], { parents: ['obed'], children: ['david', 'eliab'] }),
    stub('eliab', 'Eliab', S, 'Jesse’s eldest son, passed over, who is angry with David at the battle.', ['1 Samuel 16:6-7', '1 Samuel 17:28'], ['david'], { parents: ['jesse'] }),
    stub('goliath', 'Goliath', S, 'The champion of Gath who defies Israel and falls to David’s stone.', ['1 Samuel 17:4-51'], ['david']),
    stub('michal', 'Michal', S, 'Saul’s daughter, who loves David and saves him, and later despises him.', ['1 Samuel 18:20-28', '1 Samuel 19:11-17', '2 Samuel 6:16-23'], ['david'], { parents: ['saul'], spouses: ['david'] }),
    stub('merab', 'Merab', S, 'Saul’s elder daughter, promised to David and given to another.', ['1 Samuel 18:17-19'], ['saul'], { parents: ['saul'] }),
    stub('ahimelech', 'Ahimelech', S, 'The priest at Nob who gives David the holy bread and is killed for it.', ['1 Samuel 21:1-9', '1 Samuel 22:11-19'], ['doeg'], { children: ['abiathar'] }),
    stub('abiathar', 'Abiathar', S, 'The priest who escapes from Nob to David; later sent away by Solomon.', ['1 Samuel 22:20-23', '2 Samuel 15:24-29', '1 Kings 2:26-27'], ['zadok'], { parents: ['ahimelech'] }),
    stub('doeg', 'Doeg', S, 'The Edomite, Saul’s servant, who reports David and kills the priests.', ['1 Samuel 21:7', '1 Samuel 22:9-19'], ['ahimelech']),
    stub('gad-the-prophet', 'Gad the prophet', S, 'The seer who speaks the LORD’s word to David in flight and after the census.', ['1 Samuel 22:5', '2 Samuel 24:11-19'], ['david']),
    stub('abigail', 'Abigail', S, 'Nabal’s wise wife, who turns David from bloodshed and later marries him.', ['1 Samuel 25:3-42'], ['nabal'], { spouses: ['nabal', 'david'] }),
    stub('nabal', 'Nabal', S, 'A rich and churlish man of Maon who refuses David’s men.', ['1 Samuel 25:2-38'], ['abigail'], { spouses: ['abigail'] }),
    stub('abishai', 'Abishai', S, 'Joab’s brother, one of David’s captains.', ['1 Samuel 26:6-9', '2 Samuel 10:9-14'], ['joab']),
    stub('achish', 'Achish', S, 'The king of Gath who takes David in and gives him Ziklag.', ['1 Samuel 21:10-15', '1 Samuel 27:2-12', '1 Samuel 29:1-11'], ['david']),
    stub('woman-of-endor', 'The woman of Endor', S, 'A woman who consults the dead, to whom Saul goes in disguise. The text does not name her.', ['1 Samuel 28:7-25'], ['saul']),
    stub('abner', 'Abner', D, 'Saul’s captain, who makes Ishbosheth king, turns to David and is killed by Joab.', ['2 Samuel 2:8-32', '2 Samuel 3:6-39'], ['joab']),
    stub('joab', 'Joab', D, 'David’s captain, loyal and ruthless.', ['2 Samuel 3:22-39', '2 Samuel 11:14-25', '2 Samuel 18:9-15', '1 Kings 2:28-34'], ['abishai', 'asahel']),
    stub('asahel', 'Asahel', D, 'Joab’s brother, swift of foot, killed by Abner.', ['2 Samuel 2:18-23'], ['joab']),
    stub('ishbosheth', 'Ishbosheth', D, 'Saul’s son, king over Israel for two years while David is at Hebron.', ['2 Samuel 2:8-10', '2 Samuel 4:1-12'], ['abner'], { parents: ['saul'] }),
    stub('hiram', 'Hiram', D, 'The king of Tyre who sends cedar and craftsmen to David and Solomon.', ['2 Samuel 5:11', '1 Kings 5:1-12'], ['david', 'solomon']),
    stub('uzzah', 'Uzzah', D, 'The man who puts out his hand to the ark and dies.', ['2 Samuel 6:3-8'], []),
    stub('obed-edom', 'Obed-Edom', D, 'The Gittite whose house is blessed while the ark is there.', ['2 Samuel 6:10-12', '1 Chronicles 13:13-14'], []),
    stub('nathan', 'Nathan', D, 'The prophet who brings David the promise, and later says, “You are the man!”', ['2 Samuel 7:1-17', '2 Samuel 12:1-15', '1 Kings 1:11-27'], ['david']),
    stub('mephibosheth', 'Mephibosheth', D, 'Jonathan’s son, lame in both feet, who eats at David’s table.', ['2 Samuel 4:4', '2 Samuel 9:1-13', '2 Samuel 19:24-30'], ['ziba'], { parents: ['jonathan'] }),
    stub('ziba', 'Ziba', D, 'The servant of Saul’s house who serves and then accuses Mephibosheth.', ['2 Samuel 9:2-11', '2 Samuel 16:1-4'], ['mephibosheth']),
    stub('hanun', 'Hanun', D, 'The king of Ammon who shames David’s messengers.', ['2 Samuel 10:1-6'], []),
    stub('bathsheba', 'Bathsheba', H, 'Uriah’s wife, whom David takes; the mother of Solomon.', ['2 Samuel 11:2-27', '2 Samuel 12:24', '1 Kings 1:11-31', 'Matthew 1:6'], ['uriah'], { spouses: ['uriah', 'david'], children: ['solomon'] }),
    stub('uriah', 'Uriah the Hittite', H, 'One of David’s mighty men, sent to his death by David’s letter.', ['2 Samuel 11:3-24', '2 Samuel 23:39'], ['bathsheba'], { spouses: ['bathsheba'] }),
    stub('amnon', 'Amnon', H, 'David’s eldest son, who wrongs Tamar and is killed by Absalom.', ['2 Samuel 13:1-29'], ['tamar-daughter-of-david'], { parents: ['david'] }),
    stub('tamar-daughter-of-david', 'Tamar, daughter of David', H, 'Absalom’s sister, wronged by Amnon, who lives desolate in Absalom’s house.', ['2 Samuel 13:1-22'], ['absalom'], { parents: ['david'] }),
    stub('absalom', 'Absalom', H, 'David’s son, who avenges Tamar, wins Israel’s heart and dies in revolt.', ['2 Samuel 13:20-39', '2 Samuel 15:1-12', '2 Samuel 18:9-33'], ['tamar-daughter-of-david'], { parents: ['david'] }),
    stub('ahithophel', 'Ahithophel', H, 'David’s counselor who goes over to Absalom.', ['2 Samuel 15:12', '2 Samuel 16:20-23', '2 Samuel 17:1-23'], ['hushai']),
    stub('hushai', 'Hushai', H, 'David’s friend, sent back to defeat Ahithophel’s counsel.', ['2 Samuel 15:32-37', '2 Samuel 17:5-16'], ['ahithophel']),
    stub('ittai', 'Ittai', H, 'A man of Gath who will not leave David.', ['2 Samuel 15:19-22', '2 Samuel 18:2'], ['david']),
    stub('zadok', 'Zadok', H, 'The priest who stays loyal to David and Solomon.', ['2 Samuel 15:24-29', '1 Kings 1:38-39', '1 Chronicles 16:39'], ['abiathar']),
    stub('shimei', 'Shimei', H, 'A man of Saul’s family who curses David and throws stones.', ['2 Samuel 16:5-13', '2 Samuel 19:16-23', '1 Kings 2:36-46'], ['david']),
    stub('amasa', 'Amasa', H, 'Absalom’s captain, then David’s, killed by Joab.', ['2 Samuel 17:25', '2 Samuel 20:4-12'], ['joab']),
    stub('sheba-son-of-bichri', 'Sheba son of Bichri', H, 'A man of Benjamin who leads a revolt and dies at Abel.', ['2 Samuel 20:1-22'], ['joab']),
    stub('barzillai', 'Barzillai', H, 'An old man of Gilead who feeds David at Mahanaim.', ['2 Samuel 17:27-29', '2 Samuel 19:31-39'], ['david']),
    stub('rizpah', 'Rizpah', H, 'Saul’s concubine, who guards the bodies of her sons.', ['2 Samuel 3:7', '2 Samuel 21:8-11'], ['saul']),
    stub('elhanan', 'Elhanan', H, 'One of David’s men, who fights a giant of Gath.', ['2 Samuel 21:19', '1 Chronicles 20:5'], ['goliath']),
    stub('araunah', 'Araunah', H, 'The Jebusite (Ornan in Chronicles) whose threshing floor David buys.', ['2 Samuel 24:16-24', '1 Chronicles 21:15-28'], ['david']),
    stub('jabez', 'Jabez', C, 'A man of Judah whose prayer stands in the middle of the lists.', ['1 Chronicles 4:9-10'], []),
    stub('asaph', 'Asaph', C, 'The chief of David’s singers before the ark.', ['1 Chronicles 16:4-7', '1 Chronicles 25:1-2'], ['heman', 'jeduthun']),
    stub('heman', 'Heman', C, 'A singer of David, with fourteen sons and three daughters.', ['1 Chronicles 25:1-6'], ['asaph']),
    stub('jeduthun', 'Jeduthun', C, 'A singer of David who prophesies with the harp.', ['1 Chronicles 25:1-3'], ['asaph']),
    full('solomon', 'Solomon', C, 'David’s son, who builds the temple, is given wisdom, and turns aside when he is old.', ['2 Samuel 12:24-25', '1 Kings 3:5-14', '1 Kings 6:1', '1 Kings 11:1-13', '1 Chronicles 22:9'], ['david', 'bathsheba', 'hiram'], { parents: ['david', 'bathsheba'], children: ['rehoboam'] }, {
      name: 'Chronicles ties the name to the Hebrew word for peace (1 Chronicles 22:9).',
      sketch: 'Solomon, son of David and Bathsheba, is made king while David lives (1 Kings 1:38-40). He asks for an understanding heart, and is given wisdom, riches and honor (3:9-14). He builds the temple in seven years, and prays at its dedication (6:38, 8:22-53). In his old age his many wives turn his heart after other gods, and the LORD says that the kingdom will be torn from his son (11:4-13). He reigns forty years (11:42).',
      did: ['Asked God for an understanding heart (1 Kings 3:9)', 'Built the temple (1 Kings 6-8)', 'Is named at the head of Proverbs (Proverbs 1:1)']
    })
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
