(function () {
  // Evidence for the Exodus moments (Phase 4). A moment gets an entry only when two or more items were checked against sources
  // and each cited verse was read in the WEB text; a single verified fact went to the moment's Context instead (data/moments-exodus-*.js).
  // Where a source was a summary and not an edition or full translation, the item says so. Nothing here dates the exodus.
  const evidenceExodus = [
    {
      momentId: 'new-king',
      items: [
        {
          id: 'papyrus-leiden-348',
          title: 'A papyrus that gives rations to foreign men hauling stone for Ramesses II',
          argument: 'An Egyptian papyrus records ‘Apiru, foreigners, hauling stone for a building of King Ramesses II. It shows that Egypt put foreign groups to work on royal buildings, which is the setting Exodus 1:11 describes.',
          evidence: 'Papyrus Leiden 348 is a New Kingdom document from Memphis, usually dated to the reign of Ramesses II. As discussed in Jean Bottéro’s 1954 study, Papyrus Leiden I 348 orders supplies for soldiers and for ‘Apiru hauling stone to a great pylon under an official named Amenemone. The passage names Ramesses II, but the building name is damaged, and the papyrus’s proposed Memphis origin does not show where the work took place. Exodus 1:11 says Israel built the store cities Pithom and Raamses, and Exodus 1:14 speaks of hard service in mortar and brick.',
          caveat: '‘Apiru was a word for landless people found in texts from many places and centuries, and scholars debate whether it has any link with the word “Hebrew”. The papyrus names no Israelites. It does not favour any date of the exodus. The reports do not fully identify the building. This entry rests on a scholar’s report of the text and not on a full translation, so a full translation should be read before relying on the details.',
          matters: 'It shows what foreign labour on royal works looked like in Egyptian records, so that Exodus 1:11 and 1:14 sit in a real setting. It cannot show that the Israelites were among these workers.',
          confidence: 'medium',
          connectsTo: ['moses-born']
        },
        {
          id: 'brooklyn-papyrus',
          title: 'A Middle Kingdom list of household servants, many with Asiatic names',
          argument: 'A papyrus in the Brooklyn Museum lists 95 servants of an Egyptian household, and many have names from the Semitic-speaking lands east of Egypt. It shows that people from Canaan and Syria lived and worked inside Egypt as servants long before the New Kingdom.',
          evidence: 'Papyrus Brooklyn 35.1446 dates to about 1809-1743 BC, in the Middle Kingdom. It lists 95 servants of a Theban woman named Senebtisi. The Brooklyn Museum counts 45 of the names as Asiatic, and William Albright in 1954 counted 37 as Semitic, though he thought some of them were really Egyptian. Genesis 37:28 has Joseph sold to traders who take him to Egypt, and Exodus 1:8-11 has a later king set Israel to work.',
          caveat: 'The papyrus comes from the Middle Kingdom, and it names no Israelites. Counts of Asiatic names differ between scholars, and the origin of a name does not prove where its owner was born. At least 28 of the names are female, which makes them harder to interpret.',
          matters: 'It shows Asiatic people serving in Egyptian households as an ordinary thing, which fits the setting of Genesis 37-47 and of Exodus 1. It does not date Joseph or the exodus.',
          confidence: 'medium',
          connectsTo: ['joseph-in-egypt']
        }
      ]
    },
    {
      momentId: 'moses-born',
      items: [
        {
          id: 'sargon-birth-legend',
          title: 'Sargon of Akkad’s birth story: a basket of reeds on the river',
          argument: 'A Mesopotamian tale says the king Sargon was born in secret, set afloat in a reed basket sealed with bitumen, and found and raised by a water-drawer. The story of Moses in the basket has the same shape, but scholars disagree about what that means.',
          evidence: 'The tale is known from four broken tablets: three Neo-Assyrian (about 934-605 BC) and one Neo-Babylonian, although Sargon ruled about 2334 BC. Exodus 2:3 says Moses’ mother took a papyrus basket, coated it with tar and pitch and laid it in the reeds by the river, and Exodus 2:10 says Pharaoh’s daughter drew him out. The scholar Michael Heiser counts about thirty stories from Mesopotamia, Canaan, Greece, Egypt and elsewhere in which an abandoned child later rises.',
          caveat: 'The copies are far later than Sargon, so the age of the tale is unknown. Many scholars see a common story pattern, not borrowing. A recent unreviewed preprint argues that Exodus adapted the Sargon tale, which most scholars have not accepted. The two differ: Sargon’s mother is a priestess who gives birth in secret, while Moses’ mother is a Levite woman who hides him for three months (Exodus 2:1-2), and Moses’ family and Pharaoh’s daughter take part in the rescue.',
          matters: 'It shows that Exodus 2 uses a story shape its first readers may have known: a hidden child, a river, a rescue. It does not show that Moses was not real, or that the writer knew the Sargon tale. Readers take the likeness as shared storytelling, as a deliberate echo or as borrowing.',
          confidence: 'medium',
          connectsTo: ['new-king']
        },
        {
          id: 'moses-egyptian-name',
          title: 'Moses’ name and Egyptian names ending in -mose',
          argument: 'Many scholars think “Moses” is an Egyptian name from the word for “born”, as in Thutmose (“Thoth is born”) and Ramose (“Ra is born”). Exodus 2:10 gives a Hebrew reason instead: “Because I drew him out of the water.”',
          evidence: 'Egyptian names built on -mose, “born of” a god, were common in the Ramesside age: Thutmose, Ramose and Ptahmose, for example, and some Egyptians were called simply Mose. Since the Egyptologist Karl Lepsius in the 19th century, many scholars have taken the Egyptian verb msy, “to give birth”, as the source. Exodus 2:10 says Pharaoh’s daughter named him.',
          caveat: 'Kenneth Kitchen argues that the Hebrew reason in Exodus 2:10 is more likely right, because the sounds of Hebrew m-sh-h do not match how Egyptian msy was pronounced at the time. Egyptian was written without vowels, so its sound is partly reconstructed. Egyptologist Thomas Schneider also questions the traditional derivation from Egyptian msy on sound grounds. He considers a Semitic origin more likely, while the origin and exact meaning of the name are still debated. The name does not show when Moses lived.',
          matters: 'It shows that a Hebrew child raised in Pharaoh’s house could well have borne an Egyptian name, which fits Exodus 2:10. The text itself gives only the Hebrew explanation.',
          confidence: 'medium',
          connectsTo: ['moses-midian']
        }
      ]
    },
    {
      momentId: 'leaving-egypt',
      items: [
        {
          id: 'anastasi-v-fugitives',
          title: 'An Egyptian officer’s report on two runaway slaves and the Tjeku fort',
          argument: 'Papyrus Anastasi V, a scribe’s collection from the late 13th century BC, contains a report on men who ran away and were followed toward the eastern border. It shows that Egypt watched its eastern frontier, near places such as Migdol that Exodus names on the way out.',
          evidence: 'The report describes an officer pursuing two runaway slaves into the wilderness. A scout has seen them near Migdol, and the officer reaches the enclosure wall of Tjeku. Exodus 12:37 says Israel travelled from Rameses to Succoth, Exodus 13:20 says they camped at Etham, and Exodus 14:2 names Migdol.',
          caveat: 'The report is about two men, not a people, and it does not name Israelites. Egyptian place names such as Tjeku and Migdol are not all fixed on the map, and whether they are the places in Exodus is debated. Sources give the reign as Merneptah or Seti II. This entry rests on the translation on the Center for Online Judaic Studies page and on museum catalogue notes, so a full translation (by Gardiner or Caminos) should be read before relying on the details.',
          matters: 'It shows that Egypt guarded its eastern border and chased runaways across it, which gives a setting for Pharaoh’s pursuit in Exodus 14. It does not show an exodus.',
          confidence: 'medium',
          connectsTo: ['red-sea']
        },
        {
          id: 'anastasi-vi-border-pass',
          title: 'Shasu herdsmen allowed through the eastern border to water their flocks',
          argument: 'Another Egyptian papyrus records that Shasu, nomads from Edom, were given leave to pass a border fortress and water their flocks at pools in the eastern Delta. It shows that groups from the east could enter the Delta for grazing, as Genesis 47:4 has Jacob’s family ask to do.',
          evidence: 'In lines 54-56 of Papyrus Anastasi VI, a frontier official reports allowing Shasu groups from Edom to pass through the Fortress of Merneptah-Hotephirma in Tjeku. They were on their way to the pools of Pithom to water their herds. The report gives ‘year 8’ without naming the ruler for that year. Bietak and Rendsburg date the surviving papyrus to the reign of Seti II. Genesis 47:4 has Joseph’s brothers tell Pharaoh there is no pasture for their flocks in Canaan and ask to live in Goshen, and Exodus 13:20 has Israel leave by way of Succoth and Etham.',
          caveat: 'Sources give the fortress place as Tjeku, Theku or Succoth (Tjeku is often linked with the biblical Succoth), and they differ on the reign. The Shasu were desert nomads, and the text names no Israelites. A group let in for pasture is not the same as a people held in bondage, and the Shasu are not shown leaving.',
          matters: 'It shows a frontier with checkpoints where groups from the east were let in, which is the kind of border Exodus has Israel cross. It does not show how Israel left.',
          confidence: 'low',
          connectsTo: ['red-sea']
        }
      ]
    },
    {
      momentId: 'red-sea',
      items: [
        {
          id: 'papyrus-marsh-twfy',
          title: 'Egypt’s papyrus marshes in the eastern Delta, and the Hebrew name Reed Sea',
          argument: 'The Hebrew phrase yam suph, which the WEB renders “Red Sea”, may be related to an Egyptian word for papyrus, and an Egyptian papyrus names a place of papyrus marshes beside the capital. Some scholars read this as a Reed Sea in the eastern Delta; others do not.',
          evidence: 'In Papyrus Anastasi III, an Egyptian scribal papyrus of the Ramesside age, the word twfy (papyrus) appears in a line about water plants brought to Pi-Ramesses, beside the Lake of Horus. As James Hoffmeier’s article reports it, Manfred Bietak read the pairing as the Ballah Lakes, a chain of lakes south of modern Qantara. The Encyclopedia of the Bible says the Hebrew suph matches the Egyptian t(w)f, “papyrus”, and that yam suph corresponds to Egyptian Pa-tjuf, “papyrus marshes”, in the northeast Delta. In Exodus 13:18 God leads the people “by the way of the wilderness by the Red Sea”, and in Exodus 14:2 they are told to encamp between Migdol and the sea.',
          caveat: 'Bernard Batto argues that p3-twfy was a district, not a body of water: it is written with the sign for a plant, sometimes for a town, and never for water, and the name may fit more than one place in the eastern Delta. Alan Gardiner, who first made the link, later stopped calling it beyond dispute. Proposals for where the crossing happened range widely and none is settled. This entry rests on summaries of these scholars, so the articles themselves should be read before relying on the details.',
          matters: 'The Egyptian text puts papyrus marshes near the capital and may help explain the Hebrew name, often rendered Sea of Reeds. The connection gives no location for the crossing.',
          confidence: 'low',
          connectsTo: ['leaving-egypt']
        },
        {
          id: 'seti-forts-migdol',
          title: 'Seti I’s relief of the forts on the road along the Sinai coast',
          argument: 'A wall at Karnak shows the forts and wells on Egypt’s fortified road to Canaan, and one fort is called a Migdol. It gives an Egyptian setting for Exodus 13:17-18, where God does not lead Israel by the road through the land of the Philistines, and for the place name Migdol in Exodus 14:2.',
          evidence: 'The relief at Karnak shows Seti I returning from a campaign against the Shasu, with the forts along the route drawn and named. The road is known as the Ways of Horus, and the forts are said to lie about a day’s march apart, each with a well. One is labelled “the Migdol of Men-maat-re” (Men-maat-re is Seti I’s throne name). Another, “the Dwelling of the Lion”, is placed by James Hoffmeier at Tel el-Borg, where he dug. Exodus 13:17 says God did not lead the people “by the way of the land of the Philistines, although that was near”, and 14:2 puts their camp “between Migdol and the sea, before Baal Zephon”.',
          caveat: 'Nothing links the Migdol on the relief to the Migdol of Exodus 14:2, which may be another place, and Pihahiroth and Baal Zephon are not located. Identifying the road with “the way of the land of the Philistines”, and individual forts with excavated sites, are the work of scholars such as Hoffmeier and are debated. This entry rests on summaries and photographs of the relief, so an edition of the Karnak texts should be read before relying on the details.',
          matters: 'The relief shows a guarded Egyptian border road with forts and wells. This helps explain the risk of war on the coastal route that Exodus 13:17-18 says Israel avoided. It cannot show that Israel left Egypt this way or where the crossing was.',
          confidence: 'medium',
          connectsTo: ['leaving-egypt']
        },
        {
          id: 'pi-ramesses-stables',
          title: 'Stables for hundreds of horses at Pi-Ramesses',
          argument: 'Excavators at Qantir, the site of the Ramesside capital Pi-Ramesses, found large stables. They show a horse-drawn chariot force based in the eastern Delta in that age, the kind of force Exodus 14 has chasing Israel.',
          evidence: 'Ramesses II built Pi-Ramesses at Qantir, near the older city of Avaris. Mahmoud Hamza Ali identified the site in 1928, and later archaeological work confirmed the identification. A German-led dig in the area called Q IV, from 1988 to 1998, uncovered stables that could have held at least 480 horses; it is read as a royal stud and chariot base. A papyrus, Anastasi III, mentions stables for the king’s chariotry. Exodus 14:7 says Pharaoh “took six hundred chosen chariots, and all the chariots of Egypt”, and 14:9 says “all the horses and chariots of Pharaoh” overtook the people by the sea.',
          caveat: 'The number of horses is an estimate from the size of the buildings. This entry rests on project pages and a news article, so the excavators’ own reports should be read before relying on the details. Exodus does not name the city where the chariots were kept, and whether its Pharaoh reigned at this capital, or in this age at all, is debated; the entry takes no side on that.',
          matters: 'It shows that Egypt kept large chariot forces in the Delta in the Ramesside age, so Pharaoh’s chariots in Exodus 14 fit a known military setting. It does not show that the pursuit happened.',
          confidence: 'medium',
          connectsTo: ['new-king']
        }
      ]
    },
    {
      momentId: 'bitter-water-manna',
      items: [
        {
          id: 'tamarisk-manna',
          title: 'Sinai manna and the tamarisk scale insect',
          argument: 'A sweet, sticky substance collected from tamarisk trees in Sinai has long been compared with manna. The biologists Bodenheimer and Theodor reported in 1929 that it is made by scale insects feeding on the trees. Some readers see a natural match for manna.',
          evidence: 'The insect is Trabutina mannipara, which feeds on tamarisk and gives off a sweet honeydew that people in the region collect. Bodenheimer and Theodor’s 1929 Sinai expedition report is the main source for the identification. Exodus 16:14 describes a small round thing like frost on the ground, and Exodus 16:31 says it looked like coriander seed and tasted like wafers with honey.',
          caveat: 'Later writers call the match plausible but not settled. Exodus describes a supply on the ground each morning, and the text itself has Moses say it is bread the LORD has given (Exodus 16:15). A natural source does not by itself decide whether the story is a miracle, and readers differ on that.',
          matters: 'It shows that the Sinai wilderness has a real sweet food gathered from trees, which gives the word “manna” a place in the landscape. Whether Exodus 16 describes that substance or a different, miraculous provision is a matter of reading, not of the find.',
          confidence: 'medium',
          connectsTo: ['arrival-at-sinai']
        },
        {
          id: 'sinai-quail',
          title: 'Quail crossing the Sinai on migration',
          argument: 'Wild quail cross the Mediterranean and the Sinai in large numbers on their seasonal flights, and tired birds are easily caught. Some readers see this as a natural setting for Exodus 16:13, where quail cover the camp at evening.',
          evidence: 'A Biblical Archaeology Society picture caption says thousands of quail reach the beaches of northern Sinai in October after crossing the sea, where Bedouin set nets for them. A field study by Zuckerbrot, Safriel and Paz of the autumn migration on the north Sinai coast in 1972 and 1973, using the nets of local hunters, found that part of the flock came ashore before dawn and settled spread out across the desert, and that the catch per metre of net in 1972 was more than three times the 1973 catch. A later BirdLife study estimated that about 2.0 million quail are killed each year in North Sinai in the 45 days of peak migration. Older naturalists and commentators say that tired birds can be taken by hand. Exodus 16:13 says quail came up and covered the camp in the evening.',
          caveat: 'The modern counts are for the autumn flight and show large but uneven numbers, with the birds landing spread out; the older claims about tired birds come from commentaries and naturalists, who differ on whether the birds in the story were on the spring or the autumn flight. The migration shows that such a thing can happen. It is an interpretation, not a proof, that Exodus 16 describes it. No ancient Egyptian record was found to support it.',
          matters: 'It shows that quail dropping into a camp is a familiar sight in the region. Whether the LORD’s provision in the story used such a migration, or was something quite different, is left to the reader. The text says only that quail came up (Exodus 16:13).',
          confidence: 'low',
          connectsTo: ['arrival-at-sinai']
        }
      ]
    },
    {
      momentId: 'ten-commandments',
      items: [
        {
          id: 'proto-sinaitic-writing',
          title: 'The earliest alphabet: Proto-Sinaitic writing at Serabit el-Khadim',
          argument: 'Short inscriptions in an early alphabet were found in Sinai, at the turquoise mines of Serabit el-Khadim. They show that alphabet writing was in use in the region where Exodus sets the giving of the law.',
          evidence: 'Flinders Petrie’s 1904–05 excavations at Serabit el-Khadim added to the known inscriptions. More than thirty have been found. Many scholars date the earliest examples to the eighteenth or seventeenth century BC. Others put them later, and the lack of secure archaeological layers makes them difficult to date. Exodus 24:4 says Moses wrote all the LORD’s words, and Exodus 31:18 and 32:15-16 say the tablets were written by God.',
          caveat: 'The inscriptions are short and they say nothing about Israel. Their reading is still debated, and the dating gap is a few centuries. Scholars often call the early alphabetic inscriptions from Sinai Proto-Sinaitic and those from Canaan Proto-Canaanite. The script names alone do not settle where alphabetic writing began. Online claims that one inscription names Moses were not verified and are not repeated here.',
          matters: 'It shows that alphabet writing was in use in Sinai in the second millennium BC, so a written covenant would not be out of place there. It does not date the exodus or show that the tablets existed.',
          confidence: 'medium',
          connectsTo: ['covenant-sealed']
        },
        {
          id: 'egyptian-hittite-treaty',
          title: 'The Egyptian-Hittite treaty of Ramesses II and Hattusili III',
          argument: 'A treaty between Egypt and the Hittites survives in both versions, and it was carved on temple walls in Egypt. It shows how a treaty between great powers was written, copied and displayed, which scholars compare with how the covenant at Sinai is told.',
          evidence: 'The treaty was agreed in the 21st year of Ramesses II (about 1258 BC). The Egyptian inscriptions at Karnak and the Ramesseum translate the Hittite king’s version, sent to Egypt in Akkadian on a silver tablet. Clay tablets at Hattusa preserve an Akkadian copy of the Egyptian king’s version. It promises peace and help against enemies. Exodus 20:2 opens the ten words by recalling what the LORD did, and Exodus 24:7 has the book of the covenant read aloud to the people.',
          caveat: 'This is a treaty between rival great kings, not between a great king and a lesser one, so it is not the usual model scholars use for Sinai. The comparison with Exodus 19-24 is debated, and many find it closer in Deuteronomy. The sections, witnesses and curses of this treaty were not checked here.',
          matters: 'It shows that written, copied and publicly displayed treaties were normal among great powers in the time of Ramesses II. Exodus has its own account of the covenant, with the testimony placed in the ark (Exodus 25:16). It does not show that Israel’s covenant copied this form.',
          confidence: 'medium',
          connectsTo: ['covenant-sealed']
        }
      ]
    },
    {
      momentId: 'covenant-laws',
      items: [
        {
          id: 'goring-ox-laws',
          title: 'The goring ox in Eshnunna, Hammurabi and Exodus',
          argument: 'The law of Exodus 21:28-32 on a bull that kills someone matches cases in two older Mesopotamian law collections. It shows Exodus using the same kind of legal case as its neighbours, with its own differences.',
          evidence: 'The Laws of Eshnunna (dated in sources to the early second millennium BC, the 1700s in some) set a payment when an ox that was not kept in kills someone, 40 shekels (two thirds of a mina) for a free person in ¶54 and 15 shekels for a slave in ¶55. Hammurabi’s laws set a fine for the owner of an ox known to gore: 30 shekels when it kills a member of the awīlum class (§251) and 20 when it kills an enslaved person (§252). Section 250 says there are no grounds for a claim when an ox gores and kills a man while walking along the street. Exodus 21:29 says that if the bull had a habit of goring and the owner did not keep it in, the bull is stoned and the owner is also put to death, 21:30 allows a ransom, and 21:32 sets thirty shekels for a slave.',
          caveat: 'The shekel figures were checked in a comparison table and a law-review article, not in an edition, so an edition such as Goetze’s, Yaron’s or Roth’s should be read; sources also date the collection differently. Exodus differs: it orders the bull stoned even when the victim is a free person, which Eshnunna does not require, and it puts the owner’s life at stake. Whether Exodus borrowed or shared custom is debated.',
          matters: 'The three collections use a similar way of stating laws. They describe a case and specify its consequences. Their different penalties show how each assigns responsibility when an animal kills someone.',
          confidence: 'medium',
          connectsTo: ['covenant-sealed']
        },
        {
          id: 'debt-slavery-terms',
          title: 'Three years or six: debt slaves in Hammurabi and Exodus',
          argument: 'Hammurabi’s laws let a man hand over his wife, son or daughter to work off a debt, but only for a fixed term. Exodus sets a longer term, six years, for a Hebrew servant. The two collections treat a similar problem in similar terms.',
          evidence: 'Hammurabi’s law §117 limits this service to three years. Exodus 21:2 says a Hebrew servant who is bought serves six years and in the seventh goes free without paying anything. A reference summary of Hammurabi §§113-117 says the three-year limit applies to a wife, son or daughter handed over for debt.',
          caveat: 'The cases are not identical: in Exodus 21:2 the servant is a man bought by a master, and wives and daughters are dealt with separately (21:3-11). Hammurabi’s law says the people held for the debt go free in the fourth year. Scholars debate whether Exodus borrowed from such laws or shared an older practice.',
          matters: 'Hammurabi and Exodus both set a fixed term of service, though the laws concern different circumstances and prescribe different terms. It does not make either system mild, since both treat people as property that can be handed over (see “Slavery in the patriarchs’ world”).',
          confidence: 'medium',
          connectsTo: ['covenant-sealed']
        }
      ]
    }
  ];

  // Loaded after data/evidence.js in the browser, where it appends to BT.evidence; in Node, data/evidence.js reads this file itself.
  if (typeof module !== 'undefined') module.exports = { evidence: evidenceExodus };
  else window.BT.evidence = window.BT.evidence.concat(evidenceExodus);
})();
