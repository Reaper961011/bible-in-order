(function () {
  // The people of Joshua who are not already in an earlier file (Joshua, Caleb, Eleazar and Phinehas are). Same rules as the other people files:
  // no age the text does not give, relations only between people who have records and always mutual, traditions said to be traditions.
  const people = [
    {
      id: 'rahab',
      name: 'Rahab',
      nameMeaning: 'The text does not explain the name.',
      era: 'into-the-land',
      role: 'A woman of Jericho who hides Israel’s two spies and is spared with her family.',
      sketch: 'Joshua calls Rahab a prostitute who lives in a house on the wall of Jericho (Joshua 2:1, 2:15). She hides the two spies under stalks of flax on her roof and sends the king’s men another way (2:4-7). She tells the spies that the LORD is God in heaven above and on earth beneath, and asks them to spare her father’s family (2:8-13). When Jericho falls she and all her relatives are brought out, and the book says she lives among Israel “to this day” (6:22-25). Matthew names Rahab as the mother of Boaz in the family line of Jesus (Matthew 1:5), and the New Testament also praises her faith and her deeds (Hebrews 11:31, James 2:25).',
      contributions: [
        'Hid the two spies and helped them escape (Joshua 2:4-16)',
        'Confessed that the LORD is God in heaven and on earth (Joshua 2:11)',
        'Brought her family safely out of Jericho (Joshua 6:23-25)'
      ],
      relations: { parents: [], spouses: [], children: [] },
      historyIds: [],
      refs: ['Joshua 2:1-21', 'Joshua 6:22-25', 'Matthew 1:5', 'Hebrews 11:31', 'James 2:25'],
      seeAlso: ['joshua'],
      tier: 'full'
    },
    {
      id: 'achan',
      name: 'Achan',
      era: 'into-the-land',
      role: 'A man of Judah who takes some of the devoted things from Jericho and hides them under his tent.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Joshua 7:1', 'Joshua 7:19-26', 'Joshua 22:20'],
      seeAlso: ['joshua'],
      tier: 'stub'
    },
    {
      id: 'adoni-zedek',
      name: 'Adoni-Zedek',
      era: 'into-the-land',
      role: 'The king of Jerusalem who leads four other kings against Gibeon.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Joshua 10:1-5'],
      seeAlso: ['joshua'],
      tier: 'stub'
    },
    {
      id: 'jabin-of-hazor',
      name: 'Jabin of Hazor',
      era: 'into-the-land',
      role: 'The king of Hazor in Joshua’s days, who gathers the northern kings against Israel. Judges names a later or related Jabin.',
      relations: { parents: [], spouses: [], children: [] },
      refs: ['Joshua 11:1-11'],
      seeAlso: ['joshua'],
      tier: 'stub'
    },
    {
      id: 'othniel',
      name: 'Othniel',
      era: 'inheritance',
      role: 'Son of Kenaz, who takes Debir and marries Caleb’s daughter Achsah. In Judges he is the first judge.',
      relations: { parents: [], spouses: ['achsah'], children: [] },
      refs: ['Joshua 15:16-17', 'Judges 1:12-13', 'Judges 3:9-11'],
      seeAlso: ['caleb', 'achsah'],
      tier: 'stub'
    },
    {
      id: 'achsah',
      name: 'Achsah',
      era: 'inheritance',
      role: 'Caleb’s daughter, Othniel’s wife, who asks her father for springs of water along with her land.',
      relations: { parents: ['caleb'], spouses: ['othniel'], children: [] },
      refs: ['Joshua 15:16-19', 'Judges 1:12-15'],
      seeAlso: ['caleb', 'othniel'],
      tier: 'stub'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
