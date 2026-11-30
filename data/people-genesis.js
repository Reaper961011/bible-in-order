(function () {
  // People of Genesis 3–50: six full records for the major figures, four short stubs. To add a book, add a data/people-<book>.js file and its script tag.
  // Content notes (same rules as people-beginnings.js):
  //  - `lifespan` is only what the text gives; `relations` hold person ids that exist in the data and must be mutual.
  //  - Readings that belong to a tradition (Christian, Jewish) are stated as readings, never as what Genesis itself says.
  const people = [
    {
      id: 'cain',
      name: 'Cain',
      nameMeaning: 'Eve links the name with the Hebrew verb qanah, “to get,” when he is born (Genesis 4:1); scholars debate where the name comes from.',
      era: 'early-world',
      role: 'Adam and Eve’s firstborn, who killed his brother Abel.',
      sketch: 'Cain grows angry when God accepts Abel’s offering but rejects his. God warns him about sin. Cain kills Abel and is sentenced to wander. When Cain fears being killed, God gives him a sign to protect him (Genesis 4:3-15).',
      relations: { parents: ['adam', 'eve'] },
      historyIds: ['farmers-shepherds-cities', 'altars-and-offerings'],
      refs: ['Genesis 4:1', 'Genesis 4:8', 'Genesis 4:15', '1 John 3:12'],
      tier: 'stub'
    },
    {
      id: 'abel',
      name: 'Abel',
      nameMeaning: 'Hebrew hebel means “breath” or “vapor,” the word Ecclesiastes translates “vanity”; the text does not explain his name.',
      era: 'early-world',
      role: 'Adam and Eve’s second son, a shepherd, killed by Cain.',
      sketch: 'A keeper of sheep who brought God the firstborn of his flock and was accepted (Genesis 4:2-4). The New Testament calls him righteous and says that by faith he still speaks (Matthew 23:35, Hebrews 11:4).',
      relations: { parents: ['adam', 'eve'] },
      historyIds: ['farmers-shepherds-cities', 'altars-and-offerings'],
      refs: ['Genesis 4:2', 'Genesis 4:4', 'Matthew 23:35', 'Hebrews 11:4'],
      tier: 'stub'
    },
    {
      id: 'seth',
      name: 'Seth',
      nameMeaning: 'Eve says God has given her another offspring in place of Abel (Genesis 4:25); the Hebrew verb shat means “to set” or “appoint,” and the ESV reads “appointed.”',
      era: 'early-world',
      lifespan: '912 years (Genesis 5:8)',
      role: 'Adam and Eve’s third son, born after Abel’s death; Noah descends from him.',
      sketch: 'Born when Adam was 130 (Genesis 5:3). Genesis 5 follows his line down to Noah, and Luke’s list of Jesus’ ancestors passes through him (Luke 3:38).',
      relations: { parents: ['adam', 'eve'] },
      historyIds: ['long-ages'],
      refs: ['Genesis 4:25', 'Genesis 5:3', 'Genesis 5:8', 'Luke 3:38'],
      seeAlso: ['enoch', 'lamech', 'noah'],
      tier: 'stub'
    },
    {
      id: 'noah',
      name: 'Noah',
      nameMeaning: 'Linked with the Hebrew for “rest” and “relief.” At his birth his father Lamech says this son will bring relief from the toil of the cursed ground (Genesis 5:29); the wordplay is on naham, “comfort,” and scholars treat it as a traditional explanation more than a strict word-origin.',
      era: 'early-world',
      lifespan: '950 years (Genesis 9:29)',
      role: 'The righteous man who built the ark and brought his family and the animals through the flood.',
      sketch: 'When the earth was full of violence, Noah found favor with God and is called a righteous man, blameless in his generation, who walked with God (Genesis 6:8-13). God told him to build an ark, and Noah did all that God commanded (6:14-22). The flood came when he was 600; eight people entered the ark and the animals with them: Noah, his wife, his three sons Shem, Ham and Japheth, and their wives (7:6-7, 7:13, 1 Peter 3:20). When the waters went down the ark rested on the mountains of Ararat, Noah offered sacrifice, and God promised never again to destroy the earth by flood, with the rainbow as the sign (8:4, 8:20-9:17). Genesis also records his lapse afterwards in the vineyard (9:20-23) and the curse he spoke on his grandson Canaan (9:25). The New Testament holds him up as a man of faith and a preacher of righteousness (Hebrews 11:7, 2 Peter 2:5). Genesis says the waters covered “all the high mountains that were under the whole sky” (7:19); Christians differ on whether this means the whole globe or the whole world as the writer knew it.',
      contributions: [
        'Found favor with God and was righteous and blameless among his people (Genesis 6:8-9)',
        'Built the ark exactly as God commanded (Genesis 6:22)',
        'Brought his family and the animals through the flood (Genesis 7:7-16)',
        'Offered sacrifice after the flood and received God’s covenant never to flood the earth again (Genesis 8:20, 9:8-17)'
      ],
      relations: { parents: ['lamech'], children: ['shem', 'ham', 'japheth'] },
      historyIds: ['ark-cubits-and-pitch', 'noahs-neighbours', 'flood-stories', 'long-ages', 'altars-and-offerings', 'curse-of-canaan'],
      refs: ['Genesis 5:29', 'Genesis 6:8-9', 'Genesis 7:7', 'Genesis 9:8-17', 'Genesis 9:29', 'Hebrews 11:7'],
      seeAlso: ['seth', 'lamech', 'shem', 'ham', 'japheth'],
      tier: 'full'
    },
    {
      id: 'abraham',
      name: 'Abraham',
      nameMeaning: 'He is first called Abram, commonly understood as “exalted father.” God renames him Abraham, which the text explains as “father of a multitude” (Genesis 17:5).',
      era: 'patriarchs',
      lifespan: '175 years (Genesis 25:7)',
      role: 'The man God called to leave his home; father of Isaac and, in the New Testament, of all who believe.',
      sketch: 'Abram, a son of Terah from Ur, is called by God to leave his country for a land God will show him, with the promise of a great nation and a blessing for all the families of the earth (Genesis 11:27-12:3). He goes to Canaan with his wife Sarai (12:4-5). When raiding kings capture his nephew Lot, Abram rescues him. Melchizedek, king of Salem, blesses Abram on his return (14:14-20). Later the LORD promises him descendants as numerous as the stars. Abram believes the LORD, who counts it to him as righteousness (15:5-6). He has a son, Ishmael, by Sarah’s servant Hagar (16:15), and God renews the covenant and gives him the name Abraham (17:5). Isaac is born when he is 100 (21:5), and God tests Abraham over him in the land of Moriah and provides a ram in his place (22:1-14). Abraham buys a burial place for Sarah at Machpelah and is buried there at 175 (23:17-20, 25:7-10). Paul holds him up as the father of all who believe, Jew and Gentile, because he was counted righteous by faith (Romans 4:11-16, Galatians 3:6-9), and Hebrews praises his obedience (Hebrews 11:8-19). Jewish readers honor him as the first patriarch of Israel.',
      contributions: [
        'Left his homeland at God’s call and went to Canaan (Genesis 12:1-5)',
        'Believed God’s promise of descendants, and it was counted to him as righteousness (Genesis 15:5-6)',
        'Received God’s covenant and the name Abraham (Genesis 17:1-8)',
        'Obeyed God when tested over Isaac (Genesis 22:1-18)',
        'Bought the cave of Machpelah as a burial place for Sarah (Genesis 23:17-20)'
      ],
      relations: { parents: ['terah'], spouses: ['sarah'], children: ['isaac', 'ishmael'] },
      historyIds: ['ur-haran-and-the-road', 'names-and-renaming', 'covenants-cut', 'altars-and-offerings', 'circumcision', 'wells-and-hospitality', 'camels', 'marriage-and-heirs', 'slavery', 'slavery-and-later-slavery', 'silver-by-weight', 'child-sacrifice', 'sodom-and-the-dead-sea', 'melchizedek-and-tithing', 'hittites-of-hebron'],
      refs: ['Genesis 12:1-3', 'Genesis 15:5-6', 'Genesis 17:5', 'Genesis 22:1-14', 'Genesis 25:7', 'Romans 4:16', 'Hebrews 11:8-10'],
      seeAlso: ['sarah', 'isaac', 'hagar', 'terah', 'lot', 'melchizedek', 'ishmael'],
      tier: 'full'
    },
    {
      id: 'sarah',
      name: 'Sarah',
      nameMeaning: 'She is first called Sarai; God renames her Sarah (Genesis 17:15). Both forms are commonly understood to mean “princess,” though the text does not say so.',
      era: 'patriarchs',
      lifespan: '127 years (Genesis 23:1)',
      role: 'Abraham’s wife, who bore Isaac in old age as God had promised.',
      sketch: 'Sarai is Abram’s wife and is unable to have children (Genesis 11:29-30). Years after God’s first promise she gives her Egyptian servant Hagar to Abram, and then treats Hagar harshly when she conceives (16:1-6). God promises that Sarah herself will bear a son, and she laughs when she overhears it (17:15-19, 18:9-15); when Isaac is born she says, “God has made me laugh” (21:1-7). She later has Hagar and Ishmael sent away (21:9-14). She dies at 127 and is buried at Machpelah (23:1-2, 23:19). Hebrews counts her faith in God’s promise (Hebrews 11:11), and Peter holds her up as a model for holy women (1 Peter 3:5-6). Paul draws an allegory from Sarah and Hagar in Galatians 4:21-31, setting Sarah, the free woman and mother of the child of promise, beside Hagar.',
      contributions: [
        'Left her home with Abraham for Canaan (Genesis 12:5)',
        'Overheard the promise that she would bear a son in old age (Genesis 18:9-15)',
        'Bore Isaac, the heir of the covenant promise (Genesis 21:1-3, 21:12)',
        'Buried in the cave of Machpelah (Genesis 23:19)'
      ],
      relations: { spouses: ['abraham'], children: ['isaac'] },
      historyIds: ['names-and-renaming', 'marriage-and-heirs', 'women-in-households', 'slavery', 'slavery-and-later-slavery'],
      refs: ['Genesis 17:15-19', 'Genesis 18:9-15', 'Genesis 21:1-7', 'Genesis 23:1', 'Hebrews 11:11', 'Galatians 4:22-31'],
      seeAlso: ['abraham', 'isaac', 'hagar'],
      tier: 'full'
    },
    {
      id: 'hagar',
      name: 'Hagar',
      era: 'patriarchs',
      role: 'Sarah’s Egyptian servant, given to Abraham, and the mother of Ishmael.',
      sketch: 'Hagar flees Sarai’s harsh treatment and calls the LORD “a God who sees” (Genesis 16:6-13). Abraham later sends her away with Ishmael. When their water runs out, God shows her a well (21:14-19). Paul reads her story as an allegory (Galatians 4:21-31).',
      relations: { children: ['ishmael'] },
      historyIds: ['women-in-households', 'marriage-and-heirs', 'slavery', 'slavery-and-later-slavery'],
      refs: ['Genesis 16:1', 'Genesis 16:13', 'Genesis 21:17-19', 'Galatians 4:24'],
      tier: 'stub'
    },
    {
      id: 'isaac',
      name: 'Isaac',
      nameMeaning: 'Hebrew Yitzhak means “he laughs.” The text ties the name to the laughter of Abraham and Sarah at the promise (Genesis 17:17, 18:12) and to Sarah’s words at his birth (21:6).',
      era: 'patriarchs',
      lifespan: '180 years (Genesis 35:28)',
      role: 'The son of the promise, born to Abraham and Sarah in old age; father of Jacob and Esau.',
      sketch: 'Isaac is born to Abraham and Sarah as God had promised (Genesis 21:1-3). God tests Abraham on a mountain in the land of Moriah: Abraham binds Isaac on the altar, and at the last moment God provides a ram and renews the promise (22:1-18). Isaac marries Rebekah and prays for her to have children, and she bears the twins Esau and Jacob (25:19-26). God renews to him the promise made to Abraham (26:2-5). When he is old and nearly blind he blesses Jacob, believing him to be Esau (27:1-29). He dies at 180 and is buried by his two sons (35:28-29). Jewish tradition calls Genesis 22 the Akedah, “the binding.” Christian readers see in Isaac’s deliverance a picture pointing to God giving his own Son (Romans 8:32), and Hebrews says Abraham reasoned that God could raise the dead (Hebrews 11:17-19).',
      contributions: [
        'Born to Abraham and Sarah as God had promised (Genesis 21:1-3)',
        'Laid on the altar at Moriah, where God provided a ram instead (Genesis 22:1-14)',
        'Heard God renew the promise made to Abraham (Genesis 26:2-5)',
        'Father of Esau and Jacob (Genesis 25:19-26)'
      ],
      relations: { parents: ['abraham', 'sarah'], spouses: ['rebekah'], children: ['esau', 'jacob'] },
      historyIds: ['circumcision', 'child-sacrifice', 'wells-and-hospitality', 'covenants-cut', 'camels', 'birthright-and-blessing', 'philistines-in-genesis'],
      refs: ['Genesis 21:1-3', 'Genesis 22:1-14', 'Genesis 26:2-5', 'Genesis 35:28', 'Hebrews 11:17-19'],
      seeAlso: ['abraham', 'sarah', 'jacob', 'rebekah', 'esau', 'abimelech'],
      tier: 'full'
    },
    {
      id: 'jacob',
      name: 'Jacob (Israel)',
      nameMeaning: 'Jacob (Hebrew Yaakov) is tied to “heel”: he was born grasping his twin’s heel (Genesis 25:26), and Esau later plays on it, saying Jacob has “supplanted” or cheated him (27:36). At Peniel God renames him Israel, explained as “you have fought with God and with men” (32:28).',
      era: 'patriarchs',
      lifespan: '147 years (Genesis 47:28)',
      role: 'Isaac’s younger son, renamed Israel; father of the twelve sons from whom Israel’s tribes come.',
      sketch: 'The younger of Isaac’s twins, Jacob gets his brother Esau’s birthright by bargaining and his father’s blessing by deceit, and has to flee (Genesis 25:29-34, 27:1-45). At Bethel he dreams of a stairway to heaven, and God renews to him the promise made to Abraham and Isaac (28:10-15). He works for his uncle Laban, marries Leah and Rachel, and fathers twelve sons (29:15-30:24, 35:22-26). On the way home he wrestles with a man who renames him Israel. Jacob calls the place Peniel because he says he has seen God face to face (32:24-30), then is reconciled with Esau (33:1-11). He loves Joseph above his other sons and mourns him as dead (37:3, 37:33-35). Driven by famine he moves his family to Egypt, blesses his sons, and dies there at 147; he is buried at Machpelah (46:1-7, 49:1-33, 50:12-13). Genesis records his deceit and its costs alongside God’s faithfulness to him. The New Testament names him with Abraham and Isaac as heirs of the promise (Hebrews 11:9, 11:21), and many readers hear the stairway at Bethel echoed in Jesus’ words in John 1:51.',
      contributions: [
        'Gained his brother Esau’s birthright and blessing, by bargaining and by deceit (Genesis 25:29-34, 27:18-29)',
        'Met God at Bethel and heard the promise to Abraham renewed (Genesis 28:10-15)',
        'Wrestled with God at Peniel and was renamed Israel (Genesis 32:24-30)',
        'Father of twelve sons, from whom Israel’s tribes come (Genesis 35:22-26)',
        'Moved his family to Egypt, where Joseph provided for them (Genesis 46:1-7)'
      ],
      relations: { parents: ['isaac', 'rebekah'], spouses: ['leah', 'rachel'], children: ['reuben', 'simeon', 'levi', 'judah', 'dinah', 'joseph', 'benjamin'] },
      historyIds: ['birthright-and-blessing', 'altars-and-offerings', 'dreams', 'bride-price-and-household-gods', 'marriage-and-heirs', 'camels', 'names-and-renaming', 'embalming-and-burial', 'shepherds-contracts', 'oath-under-the-thigh', 'stairway-and-pillar-at-bethel'],
      refs: ['Genesis 25:26', 'Genesis 28:10-15', 'Genesis 32:28', 'Genesis 35:22-26', 'Genesis 47:28', 'Hebrews 11:21'],
      seeAlso: ['isaac', 'joseph', 'rebekah', 'esau', 'laban', 'leah', 'rachel', 'judah', 'reuben', 'benjamin'],
      tier: 'full'
    },
    {
      id: 'joseph',
      name: 'Joseph',
      nameMeaning: 'Hebrew Yosef means “may he add.” Rachel gives the name when he is born, saying, “May the LORD add another son to me” (Genesis 30:24); it also sounds like the verb for “take away,” as in “God has taken away my reproach” (30:23).',
      era: 'patriarchs',
      lifespan: '110 years (Genesis 50:26)',
      role: 'Jacob’s favored son, sold into slavery in Egypt and raised up to rule it under Pharaoh and to save his family.',
      sketch: 'Jacob’s favorite son, Joseph, is given a special robe and has dreams that make his brothers hate him, and they throw him into a pit. Judah proposes selling him. When Midianite traders pass by, Joseph is lifted from the pit, sold to Ishmaelites and taken to Egypt (Genesis 37:25-28). Translations differ on who lifts and sells him. Later Joseph tells his brothers that they sold him (45:4-5). There he serves in Potiphar’s house, refuses to sleep with Potiphar’s wife, and goes to prison after she falsely accuses him. The account repeatedly says the LORD is with Joseph (39:2-23). He interprets the dreams of two fellow prisoners and then Pharaoh’s dreams of seven good years and seven years of famine, and Pharaoh sets him over Egypt at 30 (40:1-41:46). He stores grain during the plenty, and when famine brings his brothers to Egypt he tests them, reveals himself and forgives them, telling them, “You meant evil against me, but God meant it for good” (42:6-45:15, 50:20). He dies at 110 and asks that his bones be carried to the promised land (50:24-26). Stephen recounts his story in Acts 7:9-16 and Hebrews 11:22 notes his faith about the exodus. Some Christian readers see in a brother rejected and then raised up to save his family a pattern that Christ fulfills; Genesis itself does not draw that line.',
      contributions: [
        'Sold into slavery and taken to Egypt. He served in Potiphar’s house and in prison, where the text says the LORD was with him (Genesis 37:25-28, 39:2, 39:21)',
        'Interpreted Pharaoh’s dreams and was set over Egypt (Genesis 41:14-43)',
        'Stored grain through seven years of plenty, then sold it to Egyptians and to people who came from other countries during the famine (Genesis 41:46-57)',
        'Forgave his brothers and provided for his family in Egypt (Genesis 45:1-15, 50:15-21)'
      ],
      relations: { parents: ['jacob', 'rachel'], spouses: ['asenath'], children: ['manasseh', 'ephraim'] },
      historyIds: ['slavery', 'slavery-and-later-slavery', 'silver-by-weight', 'dreams', 'pharaohs-court', 'egypt-and-famine', 'when-was-joseph', 'embalming-and-burial'],
      refs: ['Genesis 30:24', 'Genesis 37:28', 'Genesis 41:39-41', 'Genesis 50:20', 'Genesis 50:26', 'Hebrews 11:22'],
      seeAlso: ['jacob', 'rachel', 'judah', 'reuben', 'benjamin', 'potiphar', 'pharaoh-of-joseph', 'asenath', 'manasseh', 'ephraim'],
      tier: 'full'
    }
  ];
  const api = { people };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.people = (window.BT.people || []).concat(people);
})();
