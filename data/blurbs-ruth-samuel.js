(function () {
  // Hover and landmark blurbs for Ruth, 1-2 Samuel and 1 Chronicles; data/popouts.js joins each to its scene by moment id.
  const blurbs = [
    ['where-you-go', 'Naomi has lost her husband and sons in Moab and starts for home. Ruth will not leave her: “Where you go, I will go… Your people will be my people, and your God my God.”'],
    ['gleaning-in-the-field', 'Ruth gleans behind the reapers to feed them both, and happens on the field of Boaz, a kinsman. He sees to it that she is safe and that her hands are full.'],
    ['at-the-threshing-floor', 'At midnight on the threshing floor Ruth asks Boaz to spread his garment over her, as a near kinsman. He says she is a worthy woman, and that he will see it done.'],
    ['ruth-redeemed', 'At the city gate Boaz redeems the land and marries Ruth. Naomi, who came home empty, holds a grandson on her lap, and from him comes David.'],
    ['hannahs-prayer', 'Hannah, childless and provoked, pours out her soul in silence at Shiloh. The LORD remembers her, and she brings her son back to serve him, with a song.'],
    ['samuel-called', 'The word of the LORD is rare. In the night a voice calls a boy by name, and at last he answers, “Speak; for your servant hears.”'],
    ['ark-captured', 'Israel carries the ark into battle to save itself, and loses the ark, the battle and the priests. “The glory has departed from Israel.”'],
    ['dagon-falls', 'The Philistines set the ark beside their god. In the morning Dagon is on his face before it; the next day he is broken. Two cows bring the ark home by themselves.'],
    ['ebenezer', 'Israel puts away its idols and fasts at Mizpah. The Philistines attack while Samuel prays, and the LORD thunders. A stone marks the place: stone of help.'],
    ['give-us-a-king', 'The elders ask Samuel for a king like the nations. The LORD says it is he whom they have rejected. Samuel warns them what a king will take; they want one still.'],
    ['saul-anointed', 'Saul goes looking for lost donkeys and is anointed king. When the lot falls on him, he is found hiding among the baggage. “Long live the king!”'],
    ['thunder-at-harvest', 'Saul rescues Jabesh Gilead and is made king at Gilgal. Samuel speaks to Israel for the last time as judge, and calls for thunder and rain on a harvest day.'],
    ['saul-rejected', 'Saul will not wait, and will not wholly obey. Samuel tells him that to obey is better than sacrifice, and that the kingdom has been torn from him.'],
    ['david-anointed', 'Seven sons of Jesse pass before Samuel, and none is chosen. The youngest is called in from the sheep. Man looks at the outward appearance, but the LORD at the heart.'],
    ['david-and-goliath', 'For forty days no one dares to face Goliath. A shepherd with a sling and five smooth stones comes against him in the name of the LORD of Armies.'],
    ['jonathans-covenant', 'Jonathan loves David as his own soul and gives him his robe and bow. Saul is jealous and throws his spear. An arrow shot in a field tells David that he must go.'],
    ['david-in-the-wilderness', 'David flees with holy bread and Goliath’s sword. The distressed gather to him in a cave, the priests of Nob die for helping him, and Saul hunts him through the hills.'],
    ['saul-spared', 'Twice Saul is in David’s power, in a cave and in a sleeping camp, and twice David lets him live. Between the two, Abigail keeps him from shedding blood.'],
    ['endor-and-ziklag', 'Saul, with no answer from God, goes by night to a woman at Endor. David finds Ziklag burned, strengthens himself in the LORD his God, and recovers all.'],
    ['saul-falls', 'Israel is beaten on Mount Gilboa. Saul and his sons die on one day, and men of Jabesh Gilead go all night to bring their bodies home.'],
    ['song-of-the-bow', 'News of Gilboa reaches David. He mourns for the king who hunted him and for his friend, and has the lament taught to the people: “How the mighty have fallen!”'],
    ['king-at-hebron', 'Judah makes David king at Hebron, while Abner sets up Saul’s son. The war is long, and David wins it without the murders that others do for him.'],
    ['city-of-david', 'All Israel makes David king. He takes the stronghold of Zion from the Jebusites, and twice breaks the Philistines in the valley of Rephaim.'],
    ['ark-to-jerusalem', 'Uzzah puts out his hand to the ark and dies, and David is afraid. Three months later he brings it up with shouting, and dances before the LORD with all his might.'],
    ['house-for-david', 'David wants to build the LORD a house. The LORD answers that he will make David a house instead, and that his throne will be established for ever.'],
    ['mephibosheth-and-wars', 'David’s kingdom spreads on every side. He asks whether anyone is left of Saul’s house, and gives Jonathan’s lame son a place at his own table.'],
    ['bathsheba-and-nathan', 'David takes Uriah’s wife and has Uriah killed. Nathan tells him a story of one little ewe lamb, and when the king is angry says, “You are the man!”'],
    ['amnon-and-absalom', 'Amnon wrongs his half-sister Tamar, and Absalom kills him for it and flees. David longs for his son, brings him home, and for two years will not see his face.'],
    ['david-flees-jerusalem', 'Absalom steals Israel’s heart and the throne. David goes up the Mount of Olives barefoot and weeping, sends the ark back, and leaves himself in God’s hands.'],
    ['absalom-my-son', 'The battle is won and Absalom is dead, caught in an oak. Over the gate the king weeps: “My son Absalom! I wish I had died instead of you.”'],
    ['last-words-of-david', 'A broken oath, a mother’s watch over her dead, a song of rescue, David’s last words, and the men who broke through for water from the well at Bethlehem.'],
    ['araunahs-threshing-floor', 'A plague comes to the edge of Jerusalem, and the LORD says, “It is enough.” David buys a threshing floor and builds an altar, and will not offer what cost him nothing.'],
    ['names-from-adam', 'Chronicles begins with Adam and follows the families of Israel down to those who came back from exile, with a prayer in the middle of the names.'],
    ['song-for-the-ark', 'This time the Levites carry the ark on their shoulders, with singers and cymbals, and David gives Asaph a psalm of thanks for the day.'],
    ['ready-for-the-temple', 'David may not build the house himself, because he has shed much blood. He gathers stone, cedar and gold, and sets in order priests, singers and gatekeepers.'],
    ['davids-last-prayer', 'David gives Solomon the plans and his own gold, the people give with a whole heart, and he prays: “All things come from you, and we have given you of your own.”']
  ].map((b) => ({ momentId: b[0], blurb: b[1] }));
  const api = { blurbs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.blurbs = (window.BT.blurbs || []).concat(blurbs);
})();
