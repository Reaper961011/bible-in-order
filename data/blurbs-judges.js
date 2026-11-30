(function () {
  // Hover and landmark blurbs for the moments of Judges; data/popouts.js joins each to its scene by moment id.
  const blurbs = [
    ['land-not-taken', 'Tribe after tribe fails to drive out the people of the land. At Bochim the LORD’s angel tells them what they have done, and they weep. A generation arises that does not know the LORD.'],
    ['othniel-and-ehud', 'Israel forgets the LORD, is handed over, cries out and is saved: by Othniel, by left-handed Ehud with his hidden sword, and by Shamgar with an ox goad.'],
    ['deborah-and-barak', 'Deborah the prophetess sends Barak to Mount Tabor, and goes with him. The LORD throws Sisera’s iron chariots into confusion, Jael ends the war in her tent, and Deborah sings.'],
    ['gideon-called', 'The LORD’s angel greets a man hiding his wheat in a winepress as a mighty man of valor. Fire goes up out of the rock, and Gideon tears down the altar of Baal.'],
    ['gideons-fleece', 'Gideon asks for a sign: dew on the fleece and dry ground around it. Then he asks for the opposite. Both nights God does as he asked.'],
    ['gideons-three-hundred', 'The LORD cuts Gideon’s army to three hundred men, with trumpets, pitchers and torches. They break the pitchers, shout, and Midian flees in the dark.'],
    ['abimelech-king', 'Gideon’s son Abimelech kills his brothers and is made king at Shechem. Jotham tells a fable of trees that choose a bramble, and the fire he warns of comes.'],
    ['jephthahs-vow', 'Jephthah, once driven out, is called back to fight Ammon. He vows to offer whatever comes out of his door to meet him, and his only daughter comes out dancing.'],
    ['manoahs-flame', 'The LORD’s angel tells Manoah’s wife that she will bear a son set apart to God. As Manoah’s offering burns on the rock, the angel goes up in the flame.'],
    ['samson-at-lehi', 'Samson, set a riddle by a lion and honey, fights the Philistines alone. After Lehi he is dying of thirst, and God splits open the ground and gives him water.'],
    ['samson-and-the-pillars', 'Betrayed, shorn and blinded, Samson is brought out to entertain the Philistines in the house of their god. He prays once more and leans on the two middle pillars.'],
    ['micahs-idol-and-dan', 'Micah makes an image and hires a Levite to serve it. The tribe of Dan carries off both, burns quiet Laish, and sets the image up there. There was no king in Israel.'],
    ['gibeah-and-benjamin', 'A terrible crime at Gibeah brings all Israel to war on Benjamin, until the tribe is almost gone and Israel weeps. Everyone did what was right in his own eyes.']
  ].map((b) => ({ momentId: b[0], blurb: b[1] }));
  const api = { blurbs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.blurbs = (window.BT.blurbs || []).concat(blurbs);
})();
