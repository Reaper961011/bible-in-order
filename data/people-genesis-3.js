(function () {
  // Jacob’s wives and sons, and the people of the Egypt chapters (Genesis 29–50). Twelve full records and two stubs.
  // The six sons whose births Genesis tells but whose stories it does not (Dan, Naphtali, Gad, Asher, Issachar, Zebulun)
  // have no record of their own: they are named once, in the sketches of Leah and Rachel.
  // Same rules as people-genesis.js: no age the text does not give, relations only between people who have records and always
  // mutual, readings that belong to a tradition are said to be readings.
  const people = [
    {
      id: 'leah',
      name: 'Leah',
      nameMeaning: 'Genesis does not explain the name. It does explain the names of her first four sons, which show her hope for her husband’s love and her thanks to God (Genesis 29:32-35).',
      era: 'patriarchs',
      role: 'Laban’s elder daughter, Jacob’s first wife, and the mother of six of his sons and of Dinah.',
      sketch: 'Leah is Laban’s elder daughter; Genesis says her eyes were weak while Rachel was beautiful (Genesis 29:16-17). Jacob works seven years for Rachel, but on the wedding night Laban gives him Leah (29:23-25). Jacob loves Rachel more, and the LORD, seeing that Leah is the less loved, opens her womb (29:30-31). She bears Reuben, Simeon, Levi and Judah, naming each in hope of her husband’s love or in praise of God (29:32-35). When Leah stops having children, she gives her servant Zilpah to Jacob as a wife. Zilpah bears Gad and Asher (30:9-13). Leah later bears Issachar, Zebulun and a daughter, Dinah (30:17-21). She and Rachel agree to leave their father’s house with Jacob (31:14-16). Jacob buries her at Machpelah (49:31). Ruth 4:11 speaks of Rachel and Leah together as the two who built the house of Israel, and Matthew 1:2-3 names her son Judah in the line of Jesus.',
      contributions: [
        'Given to Jacob as his first wife by her father’s doing (Genesis 29:23-25)',
        'Mother of Reuben, Simeon, Levi and Judah (Genesis 29:32-35)',
        'Mother of Issachar, Zebulun and Dinah (Genesis 30:17-21)',
        'Buried at Machpelah beside Abraham, Sarah, Isaac and Rebekah (Genesis 49:31)'
      ],
      relations: { parents: ['laban'], spouses: ['jacob'], children: ['reuben', 'simeon', 'levi', 'judah', 'dinah'] },
      historyIds: ['bride-price-and-household-gods', 'marriage-and-heirs', 'women-in-households'],
      refs: ['Genesis 29:16-17', 'Genesis 29:23-25', 'Genesis 29:31-35', 'Genesis 30:17-21', 'Genesis 49:31', 'Ruth 4:11'],
      seeAlso: ['jacob', 'rachel', 'laban', 'judah'],
      tier: 'full'
    },
    {
      id: 'rachel',
      name: 'Rachel',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'Laban’s younger daughter, the wife Jacob loved, and the mother of Joseph and Benjamin.',
      sketch: 'Rachel is Laban’s younger daughter. Jacob meets her at the well as she comes with her father’s sheep, kisses her and weeps aloud (Genesis 29:9-12). He works seven years to marry her, and they seem to him “but a few days” because he loves her (29:18-20); Laban gives him Leah first, and Jacob serves seven years more for Rachel (29:25-30). Rachel is childless and envies her sister (30:1); she gives her servant Bilhah to Jacob as a wife so she can have children through her. Bilhah bears Dan and Naphtali (30:3-8). God remembers Rachel and she bears Joseph (30:22-24). When Jacob leaves Laban she takes her father’s household gods (31:19, 31:34-35). On the road toward Ephrath she dies in giving birth to Benjamin and is buried there, and Jacob sets a pillar over her grave (35:16-20). Matthew applies Jeremiah’s words about Rachel weeping for her children to the killing of the boys of Bethlehem (Matthew 2:16-18, Jeremiah 31:15).',
      contributions: [
        'Loved by Jacob, who served fourteen years for her (Genesis 29:18-30)',
        'Mother of Joseph (Genesis 30:22-24)',
        'Died giving birth to Benjamin on the road to Ephrath (Genesis 35:16-19)'
      ],
      relations: { parents: ['laban'], spouses: ['jacob'], children: ['joseph', 'benjamin'] },
      historyIds: ['bride-price-and-household-gods', 'marriage-and-heirs', 'women-in-households', 'wells-and-hospitality'],
      refs: ['Genesis 29:9-12', 'Genesis 29:18-20', 'Genesis 30:22-24', 'Genesis 31:19', 'Genesis 35:16-20', 'Jeremiah 31:15', 'Matthew 2:17-18'],
      seeAlso: ['jacob', 'leah', 'laban', 'joseph', 'benjamin'],
      tier: 'full'
    },
    {
      id: 'dinah',
      name: 'Dinah',
      nameMeaning: 'Leah names her, but Genesis gives no meaning for the name (Genesis 30:21).',
      era: 'patriarchs',
      role: 'Leah’s daughter, whose treatment at Shechem led to the attack by her brothers Simeon and Levi.',
      sketch: 'Dinah is Leah’s daughter, born after Zebulun (Genesis 30:21). When she goes out to visit the women of the land, Shechem, the son of Hamor the Hivite, the prince of the country, takes her, lies with her and humbles her (34:1-2). The text then says that he was drawn to her, spoke tenderly to her, and asked his father to get her for his wife (34:3-4). Jacob hears that she has been defiled (34:5). Hamor proposes marriage and a shared life (34:8-10); Jacob’s sons answer deceitfully and require the men of the city to be circumcised, and on the third day Simeon and Levi kill the men and take Dinah out of Shechem’s house (34:13-26). Jacob fears the consequences (34:30), and the brothers answer, “Should he deal with our sister as with a prostitute?” (34:31). Dinah is not recorded as speaking. Many readers take what Shechem did to be rape; readers and scholars differ on how to read the chapter’s mix of violence, affection and revenge. She is named once more among Jacob’s family who go down to Egypt (46:15).',
      contributions: [
        'Born to Jacob and Leah after six sons (Genesis 30:21)',
        'Taken by Shechem; her brothers Simeon and Levi brought her out of his house (Genesis 34:2, 34:26)',
        'Named among the family who went to Egypt (Genesis 46:15)'
      ],
      relations: { parents: ['jacob', 'leah'] },
      historyIds: ['dinah-and-shechem', 'circumcision', 'women-in-households', 'bride-price-and-household-gods'],
      refs: ['Genesis 30:21', 'Genesis 34:1-4', 'Genesis 34:25-31', 'Genesis 46:15'],
      seeAlso: ['jacob', 'leah', 'simeon', 'levi'],
      tier: 'full'
    },
    {
      id: 'judah',
      name: 'Judah',
      nameMeaning: 'Leah says that this time she will praise the LORD, and names him Judah (Genesis 29:35); the name is tied to the Hebrew verb for praise.',
      era: 'patriarchs',
      role: 'Jacob and Leah’s fourth son, who spoke up to save Benjamin and received the blessing of the scepter.',
      sketch: 'Judah is Jacob and Leah’s fourth son (Genesis 29:35). When the brothers plot against Joseph, Judah proposes selling him rather than killing him (37:26-27). He then settles apart from his brothers, marries the daughter of a Canaanite named Shua, and has three sons, Er, Onan and Shelah (38:1-5). After Er and Onan die he does not give Tamar to Shelah, and he later becomes, without knowing it, the father of Tamar’s twins Perez and Zerah; when she proves it, he says, “She is more righteous than I” (38:11, 38:26-30). He pledges himself for Benjamin’s safety (43:8-9), and in Egypt, when Joseph holds Benjamin, Judah pleads and offers himself as a slave in the boy’s place so that his father will not die of grief (44:18-34). Jacob’s blessing makes him a lion’s cub and promises him the scepter (49:8-12). Matthew names Judah, Tamar and Perez in the line of Jesus (Matthew 1:2-3), and Christians read the “Lion who is of the tribe of Judah” in Revelation 5:5 as Jesus.',
      contributions: [
        'Proposed selling Joseph instead of killing him (Genesis 37:26-27)',
        'Admitted that Tamar was more righteous than he (Genesis 38:26)',
        'Offered himself as a slave in Benjamin’s place (Genesis 44:18-34)',
        'Blessed by Jacob as a lion’s cub, with the scepter (Genesis 49:8-12)'
      ],
      relations: { parents: ['jacob', 'leah'] },
      historyIds: ['tamar-and-levirate', 'tribal-blessings-genesis-49', 'silver-by-weight'],
      refs: ['Genesis 29:35', 'Genesis 37:26-27', 'Genesis 38:26', 'Genesis 44:18-34', 'Genesis 49:8-12', 'Matthew 1:3', 'Revelation 5:5'],
      seeAlso: ['jacob', 'leah', 'tamar', 'joseph', 'benjamin', 'reuben'],
      tier: 'full'
    },
    {
      id: 'tamar',
      name: 'Tamar',
      nameMeaning: 'Genesis does not explain the name.',
      era: 'patriarchs',
      role: 'Judah’s daughter-in-law, who bore him twins and whom he called more righteous than himself.',
      sketch: 'Judah takes Tamar as a wife for his firstborn Er; The LORD kills Er because Er is wicked. Judah tells his second son Onan to give Tamar a child who will count as Er’s. Onan prevents her from conceiving, and the LORD kills him too (Genesis 38:6-10). Judah sends Tamar home to wait for his youngest son Shelah, and when Shelah is grown does not give him to her (38:11, 38:14). Tamar covers her face and sits by the road; Judah thinks she is a prostitute. He promises a young goat for sleeping with her and leaves his seal, cord and staff to guarantee payment (38:14-18). When Judah hears the accusation that Tamar is pregnant through prostitution, he orders her burned. She sends him the items with the words, “I am with child by the man who owns these” (38:24-25). He says, “She is more righteous than I,” because he did not give her to Shelah (38:26). She bears twins, Perez and Zerah (38:27-30). Genesis does not say where she came from, and it does not condemn her. Matthew names her among the ancestors of Jesus (Matthew 1:3), and Ruth’s neighbours wish that Ruth’s house be like the house of Perez, whom Tamar bore to Judah (Ruth 4:12).',
      contributions: [
        'Acted after Judah failed to give her to Shelah. Judah acknowledged that she was more righteous than he was (Genesis 38:11-14, 38:24-26)',
        'Bore the twins Perez and Zerah (Genesis 38:27-30)',
        'Named among the ancestors of Jesus (Matthew 1:3)'
      ],
      relations: {},
      historyIds: ['tamar-and-levirate', 'marriage-and-heirs', 'women-in-households'],
      refs: ['Genesis 38:6-11', 'Genesis 38:24-26', 'Genesis 38:27-30', 'Ruth 4:12', 'Matthew 1:3'],
      seeAlso: ['judah'],
      tier: 'full'
    },
    {
      id: 'reuben',
      name: 'Reuben',
      nameMeaning: 'Leah explains that the LORD has looked on her affliction and now her husband will love her (Genesis 29:32).',
      era: 'patriarchs',
      role: 'Jacob’s firstborn, who tried to save Joseph and lost the firstborn’s place.',
      sketch: 'Reuben is the first son of Jacob and Leah (Genesis 29:32). He sleeps with Bilhah, his father’s concubine, and Israel hears of it (35:22). When his brothers plan to kill Joseph, he says, “Let’s not take his life,” and means to rescue him; he finds the pit empty and tears his clothes (37:21-22, 37:29-30). In Egypt he reminds his brothers that he had warned them (42:22), and he offers his father the lives of his own two sons as a pledge for Benjamin (42:37). At the end Jacob says that Reuben, his firstborn, will not excel, because he went up to his father’s bed (49:3-4). Chronicles says his birthright was given to the sons of Joseph, though Judah became the strongest (1 Chronicles 5:1-2).',
      contributions: [
        'Tried to rescue Joseph from his brothers (Genesis 37:21-22)',
        'Offered his two sons as a pledge for Benjamin (Genesis 42:37)',
        'Lost the firstborn’s standing by his act with Bilhah (Genesis 35:22, 49:3-4)'
      ],
      relations: { parents: ['jacob', 'leah'] },
      historyIds: ['birthright-and-blessing', 'tribal-blessings-genesis-49'],
      refs: ['Genesis 29:32', 'Genesis 35:22', 'Genesis 37:21-22', 'Genesis 42:37', 'Genesis 49:3-4', '1 Chronicles 5:1-2'],
      seeAlso: ['jacob', 'leah', 'judah', 'joseph'],
      tier: 'full'
    },
    {
      id: 'simeon',
      name: 'Simeon',
      era: 'patriarchs',
      role: 'Leah’s second son; with Levi he attacked Shechem.',
      sketch: 'Leah names him because the LORD heard her (Genesis 29:33). With Levi he killed the men of Shechem for what was done to Dinah (34:25-26), and Jacob cursed their anger (49:5-7). Joseph had him bound and kept in Egypt until the brothers came back with Benjamin (42:24, 43:23).',
      relations: { parents: ['jacob', 'leah'] },
      historyIds: ['dinah-and-shechem', 'tribal-blessings-genesis-49'],
      refs: ['Genesis 29:33', 'Genesis 34:25', 'Genesis 42:24', 'Genesis 49:5-7'],
      seeAlso: ['levi', 'dinah'],
      tier: 'stub'
    },
    {
      id: 'levi',
      name: 'Levi',
      era: 'patriarchs',
      role: 'Leah’s third son; with Simeon he attacked Shechem.',
      sketch: 'Leah hopes that her husband will now be joined to her, and names him Levi (Genesis 29:34). With Simeon he killed the men of Shechem (34:25-26), and Jacob cursed their anger (49:5-7). What the tribe of Levi became is told after Genesis.',
      relations: { parents: ['jacob', 'leah'] },
      historyIds: ['dinah-and-shechem', 'tribal-blessings-genesis-49'],
      refs: ['Genesis 29:34', 'Genesis 34:25', 'Genesis 46:11', 'Genesis 49:5-7'],
      seeAlso: ['simeon', 'dinah'],
      tier: 'stub'
    },
    {
      id: 'benjamin',
      name: 'Benjamin',
      nameMeaning: 'Dying, Rachel called him Ben-oni, generally understood as “son of my sorrow”; his father called him Benjamin, usually understood as “son of the right hand” (Genesis 35:18). The text itself gives neither meaning.',
      era: 'patriarchs',
      role: 'Jacob’s youngest son, the second child of Rachel, at the centre of the brothers’ last meeting with Joseph.',
      sketch: 'Benjamin is born on the road to Ephrath, and Rachel dies giving birth to him (Genesis 35:16-18). After Joseph is lost, Jacob keeps Benjamin at home and will not let him go to Egypt with his brothers (42:4, 42:36-38). Judah pledges himself for the boy (43:8-9). In Egypt Joseph gives Benjamin five times as much as the others (43:34), and has his silver cup put in Benjamin’s sack, so that the brothers are brought back and charged with theft (44:1-12). Judah offers himself in the boy’s place (44:33-34); then Joseph makes himself known to his brothers and weeps on Benjamin’s neck (45:1-14); he gives Benjamin three hundred pieces of silver and five changes of clothing (45:22). Jacob’s last words call him a ravenous wolf (49:27).',
      contributions: [
        'Born on the road to Ephrath as Rachel died (Genesis 35:16-18)',
        'The youngest brother, for whom Judah offered himself, and whom Joseph wept over when he made himself known (Genesis 44:33-34, 45:14)'
      ],
      relations: { parents: ['jacob', 'rachel'] },
      historyIds: ['tribal-blessings-genesis-49', 'egypt-and-famine'],
      refs: ['Genesis 35:16-18', 'Genesis 42:4', 'Genesis 43:34', 'Genesis 44:1-12', 'Genesis 45:14', 'Genesis 49:27'],
      seeAlso: ['jacob', 'rachel', 'joseph', 'judah'],
      tier: 'full'
    },
    {
      id: 'potiphar',
      name: 'Potiphar',
      nameMeaning: 'Potiphar is usually linked to the Egyptian name also reflected in Potiphera, meaning “the one whom Re, the sun god, has given.”',
      era: 'patriarchs',
      role: 'The Egyptian officer who bought Joseph and later put him in prison.',
      sketch: 'Potiphar is an Egyptian, an officer of Pharaoh’s and the captain of the guard, who buys Joseph from the traders who brought him to Egypt (Genesis 37:36, 39:1). He sees that the LORD is with Joseph and makes him overseer of his house, and the household prospers (39:2-6). Potiphar’s wife asks Joseph to sleep with her, and Joseph refuses. She seizes his garment, and Joseph leaves it behind as he runs out. She uses the garment to support her false accusation. Potiphar grows angry and puts Joseph in the prison where the king’s prisoners are held (39:7-20). Genesis never names Potiphar’s wife. A priest of On called Potiphera appears in 41:45; Genesis does not say that he is the same man.',
      contributions: [
        'Bought Joseph in Egypt and put him in charge of his house (Genesis 39:1-6)',
        'Put Joseph in the king’s prison (Genesis 39:20)'
      ],
      relations: {},
      historyIds: ['potiphars-house-and-prison', 'slavery', 'slavery-and-later-slavery'],
      refs: ['Genesis 37:36', 'Genesis 39:1', 'Genesis 39:5-6', 'Genesis 39:19-20'],
      seeAlso: ['joseph', 'pharaoh-of-joseph'],
      tier: 'full'
    },
    {
      id: 'pharaoh-of-joseph',
      name: 'Pharaoh (in Joseph’s time)',
      nameMeaning: '“Pharaoh” is the title of Egypt’s king, not a personal name, and Genesis does not say which king this was.',
      era: 'patriarchs',
      role: 'The king of Egypt who raised Joseph from prison to rule under him and welcomed Jacob’s family.',
      sketch: 'Pharaoh dreams of seven fat cows eaten by seven thin ones and of seven good ears of grain swallowed by seven thin ones, and none of his wise men can explain them (Genesis 41:1-8). His cupbearer remembers Joseph, who says that God has told Pharaoh what he is about to do (41:9-13, 41:25). Pharaoh asks whether anyone could be found like Joseph, a man in whom is the Spirit of God, and puts him over his house and land, giving him his signet ring, fine linen and a gold chain (41:38-43). He renames him and gives him Asenath as a wife (41:45). When Jacob’s family comes, Pharaoh tells Joseph to settle them in the best of the land, and Jacob blesses Pharaoh (47:5-10). Genesis does not name this king, and it does not say whether one king or more is meant by “Pharaoh” in chapters 37-50; when Joseph lived is debated.',
      contributions: [
        'Set Joseph over Egypt after hearing his reading of the dreams (Genesis 41:38-43)',
        'Welcomed Jacob’s family and gave them the best of the land (Genesis 47:5-6)'
      ],
      relations: {},
      historyIds: ['pharaohs-court', 'dreams', 'egypt-and-famine', 'when-was-joseph', 'goshen-and-avaris'],
      refs: ['Genesis 41:1-7', 'Genesis 41:38-43', 'Genesis 41:45', 'Genesis 47:5-6', 'Genesis 47:7-10'],
      seeAlso: ['joseph', 'potiphar', 'asenath'],
      tier: 'full'
    },
    {
      id: 'asenath',
      name: 'Asenath',
      nameMeaning: 'An Egyptian name. Scholars commonly read it as “belonging to Neith,” an Egyptian goddess, though other readings have been proposed.',
      era: 'patriarchs',
      role: 'Joseph’s Egyptian wife, a priest’s daughter, and the mother of Manasseh and Ephraim.',
      sketch: 'Pharaoh gives Joseph as a wife Asenath, the daughter of Potiphera, priest of On (Genesis 41:45). Before the famine begins she bears him two sons, Manasseh and Ephraim (41:50-52), and Genesis names her again when it lists Jacob’s family in Egypt (46:20). Genesis does not comment on the marriage and says nothing of her own beliefs. Later Jewish stories about her, such as the work called Joseph and Aseneth, go beyond what Genesis says.',
      contributions: [
        'Became Joseph’s wife by Pharaoh’s gift (Genesis 41:45)',
        'Mother of Manasseh and Ephraim (Genesis 41:50-52)'
      ],
      relations: { spouses: ['joseph'], children: ['manasseh', 'ephraim'] },
      historyIds: ['asenath-and-on', 'names-and-renaming'],
      refs: ['Genesis 41:45', 'Genesis 41:50-52', 'Genesis 46:20'],
      seeAlso: ['joseph', 'manasseh', 'ephraim', 'pharaoh-of-joseph'],
      tier: 'full'
    },
    {
      id: 'manasseh',
      name: 'Manasseh',
      nameMeaning: 'Joseph explains that God has made him forget all his toil and his father’s house (Genesis 41:51).',
      era: 'patriarchs',
      role: 'Joseph’s firstborn son, born in Egypt, whom Jacob took as his own and placed second to Ephraim.',
      sketch: 'Manasseh is the older of Joseph’s two sons by Asenath, born before the famine (Genesis 41:50-51). When Jacob is dying he says that Ephraim and Manasseh are his, as Reuben and Simeon are (48:5-6). Joseph sets Manasseh at Jacob’s right hand, but Jacob crosses his hands and puts his right hand on Ephraim; he says that Manasseh too will be a people and great, but his younger brother will be greater (48:13-14, 48:17-19). Machir, Manasseh’s son, has children who are born on Joseph’s knees (50:23). Manasseh and Ephraim later stand as two tribes of the house of Joseph (Joshua 17:17).',
      contributions: [
        'Born to Joseph and Asenath in Egypt (Genesis 41:50-51)',
        'Taken by Jacob as his own son and blessed (Genesis 48:5, 48:19)'
      ],
      relations: { parents: ['joseph', 'asenath'] },
      historyIds: ['adopting-ephraim-and-manasseh', 'names-and-renaming', 'birthright-and-blessing'],
      refs: ['Genesis 41:50-51', 'Genesis 48:5-6', 'Genesis 48:13-19', 'Genesis 50:23', 'Joshua 17:17'],
      seeAlso: ['ephraim', 'joseph', 'asenath', 'jacob'],
      tier: 'full'
    },
    {
      id: 'ephraim',
      name: 'Ephraim',
      nameMeaning: 'Joseph explains that God has made him fruitful in the land of his affliction (Genesis 41:52).',
      era: 'patriarchs',
      role: 'Joseph’s younger son, blessed by Jacob ahead of his older brother Manasseh.',
      sketch: 'Ephraim is the younger of Joseph’s two sons by Asenath, born in Egypt before the famine (Genesis 41:50, 41:52). Jacob takes him and Manasseh as his own sons (48:5-6), and when he blesses them he puts his right hand on Ephraim, the younger, over Joseph’s protest, and says that his offspring will become a multitude of nations (48:13-19). Jacob adds that Israel will use their names in blessing, “God make you as Ephraim and as Manasseh” (48:20). Joseph lives to see Ephraim’s children to the third generation (50:23). Jeremiah later speaks for the LORD of Ephraim as “my firstborn” (Jeremiah 31:9).',
      contributions: [
        'Born to Joseph and Asenath in Egypt (Genesis 41:52)',
        'Blessed by Jacob ahead of his older brother (Genesis 48:13-20)'
      ],
      relations: { parents: ['joseph', 'asenath'] },
      historyIds: ['adopting-ephraim-and-manasseh', 'names-and-renaming', 'birthright-and-blessing'],
      refs: ['Genesis 41:52', 'Genesis 48:5-6', 'Genesis 48:13-20', 'Genesis 50:23', 'Jeremiah 31:9'],
      seeAlso: ['manasseh', 'joseph', 'asenath', 'jacob'],
      tier: 'full'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
