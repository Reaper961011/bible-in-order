(function () {
  // Hover and landmark blurbs for the moments of Joshua; data/popouts.js joins each to its scene by moment id.
  const blurbs = [
    { momentId: 'joshua-commissioned', blurb: "Moses is gone, and the LORD tells Joshua to lead Israel across the Jordan. Three times he says to be strong and courageous, and to think about the law day and night." },
    { momentId: 'rahab-and-the-spies', blurb: "Rahab hides two spies under flax on her roof, says that the LORD is God in heaven and on earth, and ties a scarlet cord in her window so that her family will be spared." },
    { momentId: 'jordan-crossing', blurb: "The priests carrying the ark step into the flooded Jordan. The water upstream stands in a heap, all Israel crosses on dry ground, and twelve stones are set up to remember it." },
    { momentId: 'gilgal-passover', blurb: "At Gilgal the new generation is circumcised and keeps the Passover. They eat the produce of Canaan, and the manna that fed them through the wilderness stops." },
    { momentId: 'jericho-falls', blurb: "For six days Israel circles Jericho in silence behind the ark. On the seventh, after seven circuits, the horns sound, the people shout, and the wall falls flat." },
    { momentId: 'ai-and-achan', blurb: "Israel is driven back at Ai because Achan has hidden devoted things. After judgment falls, Ai is taken by ambush, and Joshua builds an altar on Mount Ebal and reads the law." },
    { momentId: 'gibeonite-treaty', blurb: "With mouldy bread and worn-out sandals, the people of Gibeon pose as travellers from far away. Israel swears peace without asking the LORD, and keeps its oath." },
    { momentId: 'sun-stands-still', blurb: "Five kings attack Gibeon. The LORD sends great hailstones, Joshua calls on the sun and moon to stand still, and the day is held long as the LORD fights for Israel." },
    { momentId: 'northern-kings', blurb: "Jabin of Hazor gathers a northern army with horses and chariots by the waters of Merom. Israel wins, Hazor is burned, and the land has rest from war." },
    { momentId: 'land-divided', blurb: "Land still remains to be taken, but now it is shared out by lot. Caleb receives Hebron, Achsah asks for springs, and at Shiloh the last seven tribes get their portions." },
    { momentId: 'refuge-and-witness-altar', blurb: "Cities of refuge and Levite towns are set apart. A great altar by the Jordan nearly starts a war, until the eastern tribes explain that it is a witness, not a rival." },
    { momentId: 'choose-today', blurb: "At Shechem the aged Joshua recounts all the LORD has done and calls Israel to choose whom they will serve. A great stone stands as witness, and Joshua dies at 110." }
  ];
  const api = { blurbs };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.blurbs = (window.BT.blurbs || []).concat(blurbs);
})();
