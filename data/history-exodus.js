(function () {
  // Historical background for Exodus, written once and attached to moments and people by `historyIds`. Same rules as
  // data/history.js: every cited verse was read against its sentence, disputed points are shown as disputed, readings that
  // belong to a tradition are said to be readings, and what the text does not say is said. No item dates the exodus: the
  // date is shown as competing views, and no Exodus moment or era carries a date.
  const history = [
    {
      id: 'exodus-date',
      title: 'When was the exodus?',
      kind: 'political',
      confidence: 'low',
      text: 'Exodus does not give the year of the exodus and does not name the Pharaoh, so the date has to be worked out from other clues, and the scholars who accept the story as history place it in two main periods. The early date, about 1446 BC (the 15th century), starts from 1 Kings 6:1, which says the temple was begun 480 years after Israel left Egypt, in the fourth year of Solomon’s reign (usually put around 966 BC). Its supporters add Jephthah’s remark that Israel had lived in Heshbon and the towns along the Arnon for 300 years (Judges 11:26). The late date (the 13th century BC) starts from Exodus 1:11, where Israel builds store cities including Raamses, a name linked with Pi-Ramesses, the capital built under Ramesses II, who reigned about 1279-1213 BC. Its supporters read the 480 years as a round or schematic number, and note that the Merneptah Stele (about 1210 BC) already names Israel in Canaan. Supporters of the early date answer that the 480 years is meant literally, and that the stele only sets a latest limit. Other numbers are read differently too. Exodus 12:40-41 gives 430 years for Israel’s stay, while Paul counts 430 years from the promise to Abraham to the law (Galatians 3:17), so whether all of those years were spent in Egypt is itself debated. Some scholars doubt that an exodus on the scale the text describes happened at all, and others think a smaller group left Egypt. This site takes none of these views as settled: no Exodus moment carries a date, and neither does any era.',
      refs: ['1 Kings 6:1', 'Judges 11:26', 'Exodus 1:11', 'Exodus 12:40-41', 'Galatians 3:17']
    },
    {
      id: 'passover-and-the-calendar',
      title: 'The month that began Israel’s year',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Before the first Passover the LORD tells Moses and Aaron that this month is to be the first month of the year for Israel (Exodus 12:2), making the month of the exodus the starting point of the year in these instructions. Exodus 13:4 names the month Abib, and in later books it is called Nisan (Nehemiah 2:1). The household lamb was kept until the fourteenth day and killed at evening (Exodus 12:6). Leviticus sets the Passover on the fourteenth day and the Feast of Unleavened Bread on the fifteenth, running for seven days (Leviticus 23:5-8), and Exodus tells parents to explain the feast to their children as a reminder of how the LORD brought Israel out of Egypt (Exodus 13:3-10). Scholars differ on how the two observances fit together. Many think Passover, a household sacrifice, and Unleavened Bread, a spring harvest feast, began as separate customs and were joined over time; others hold that Exodus 12-13 presents them as one from the start. The text does not give a year or a day of the week for that night. How the Gospels date Jesus’ last meal against this Passover, and how Christians read it, are set out under “The Passover meal”.',
      refs: ['Exodus 12:1-14', 'Exodus 13:3-10', 'Leviticus 23:5-8', 'Nehemiah 2:1', 'Deuteronomy 16:1-8']
    },
    {
      id: 'exodus-slave-laws',
      title: 'The slave laws of Exodus 21',
      kind: 'social',
      confidence: 'medium',
      text: 'The covenant laws open with rules governing slavery. A Hebrew who has been bought serves six years and goes free in the seventh (Exodus 21:2). If he came single he leaves single, and if he came married his wife leaves with him, but a wife given by his master stays behind with any children (21:3-4). If he chooses to stay for life, his ear is pierced at the door (21:5-6). A daughter sold by her father does not go out as the men do, but her master may not sell her to foreigners, and if he fails her food, clothing or marital rights she goes free (21:7-11). A master who beats a slave to death is to be punished, but the law exempts the master from punishment if the slave gets up after a day or two (21:20-21), and a slave whose eye or tooth the master destroys goes free (21:26-27). If an ox gores a slave, the slave’s master is paid thirty shekels of silver (21:32), and kidnapping carries the death penalty whether the victim is sold or still held (21:16). Hammurabi’s laws from Babylon in the 1700s BC also free a debt slave after three years (§117) and fix a payment of one-third of a mina, about twenty shekels, when an ox kills a slave (§252); whether Exodus drew on such laws or shares an older common practice is debated. Translations differ over “servant” and “slave” for the Hebrew word, and who “a Hebrew” was is also discussed. Jewish and Christian readers have long asked why the Law regulates slavery instead of ending it. Some Christians read these rules as limits set on an existing practice; others stress that nothing here makes slavery good, and that the Bible’s teaching has to be read as a whole. The text itself does not explain why. See also “Slavery in the patriarchs’ world” and “Is Bible-era slavery the same as later slavery?”.',
      refs: ['Exodus 21:1-11', 'Exodus 21:16', 'Exodus 21:20-21', 'Exodus 21:26-27', 'Exodus 21:32']
    },
    {
      id: 'bricks-and-foreign-labour',
      title: 'Bricks, store cities and foreign labour',
      kind: 'social',
      confidence: 'medium',
      text: 'Exodus says Egypt set taskmasters over Israel and made them build store cities, Pithom and Raamses, and that their lives were made bitter with mortar, bricks and field work (Exodus 1:11, 1:13-14). When Moses and Aaron first ask Pharaoh to let Israel go, he orders the same number of bricks to be made while the people gather their own straw (5:6-19). Egyptian art shows foreigners doing this kind of building work. In the tomb of Rekhmire, a vizier of the 15th century BC under Thutmose III and Amenhotep II, a wall painting shows figures usually identified as Asiatic and Nubian captives mixing mud and making bricks while Egyptian overseers stand over them. The scene shows that Egypt used foreign labour on large building works, but it does not mention Israel. Pi-Ramesses is generally placed at Qantir in the eastern Delta, close to Tell el-Dab‘a, ancient Avaris; Pithom is debated between Tell el-Retaba and Tell el-Maskhuta. The two date views read the name Raamses differently, as set out under “When was the exodus?”. For the Asiatic settlement in the eastern Delta, see “Goshen and the Asiatics of the eastern Delta”.',
      refs: ['Exodus 1:11', 'Exodus 1:13-14', 'Exodus 5:6-19']
    },
    {
      id: 'pharaoh-and-the-gods',
      title: 'Pharaoh, the gods of Egypt and the plagues',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Egyptian belief treated the king as the son of the sun god Ra, the living image of the falcon god Horus, and the keeper of maat, the order the gods had set in the world; scholars differ on how fully each king was thought divine while he lived. Against that background Exodus has Pharaoh ask who the LORD is and say he does not know him (Exodus 5:2), and has God tell Moses, “I have made you as God to Pharaoh” (7:1). The plague stories give their purpose as that the Egyptians would know the LORD (7:5). Exodus 12:12 says the LORD would execute judgments against all the gods of Egypt, and Numbers 33:4 says the same of the night the firstborn died. After the sea, Jethro says the LORD is greater than all gods (18:10-11). The text does not name an Egyptian god, and it does not say which god, if any, each plague answered. Many readers pair the plagues with gods, such as the Nile with Hapi, the frogs with Heqet and the darkness with Ra, and some scholars find these fit well. Others reply that the text does not make the pairings, that no ancient source lists ten matches, and that several plagues, such as lice, flies and boils, have no obvious god.',
      refs: ['Exodus 5:2', 'Exodus 7:1-5', 'Exodus 12:12', 'Numbers 33:4', 'Exodus 18:10-11']
    },
    {
      id: 'treaty-forms-and-sinai',
      title: 'Treaties between kings and the covenant at Sinai',
      kind: 'political',
      confidence: 'low',
      text: 'Hittite kings of the 14th and 13th centuries BC made treaties with the rulers they dominated, and these had a regular shape: the great king names himself, recalls what he has done for the lesser king, sets out the terms, orders the document kept in a temple and read aloud, calls the gods as witnesses, and ends with blessings and curses. Since the 1950s scholars such as George Mendenhall and Kenneth Kitchen have compared this shape with the Sinai covenant. God introduces himself and recalls the rescue from Egypt (Exodus 20:2), the terms follow, and Moses reads them aloud. The people promise to obey, and Moses seals the covenant with blood (24:3-8). The LORD then instructs Moses to put the testimony in the ark (25:16). Deuteronomy 31:24-26 puts the book of the law beside the ark. How closely the pattern fits is debated. Many scholars find the match closer in Deuteronomy, whose long blessings and curses (Deuteronomy 28) have no full counterpart in Exodus 20-24, where the nearest passage is the promise in Exodus 23:20-33. Others point to Assyrian treaties of the 7th century BC, which also resemble Deuteronomy, and argue for a later date. Whether the Hittite pattern dates the Sinai covenant to Moses’ time or only shows a form known across the ancient Near East is disputed. Exodus itself gives no treaty vocabulary beyond the word covenant.',
      refs: ['Exodus 19:3-6', 'Exodus 20:1-3', 'Exodus 24:3-8', 'Exodus 25:16', 'Exodus 23:20-33', 'Deuteronomy 31:24-26']
    },
    {
      id: 'law-codes-and-the-covenant-laws',
      title: 'Other ancient law collections and the laws of Exodus',
      kind: 'social',
      confidence: 'medium',
      text: 'Mesopotamia kept written law collections long before Moses: the laws of Ur-Nammu (about 2100 BC), and later Eshnunna, Lipit-Ishtar and Hammurabi, whose stele from the 1700s BC shows the king standing before the sun god Shamash. Many laws in Exodus 21-22 share their style, which sets a case as “if someone does this, then this follows”, and some cases match closely. In the case of the goring ox, Hammurabi (§§250-252) fines the owner of an ox known to be dangerous when it kills, while Exodus orders the ox stoned and, if the owner was warned, makes the owner liable to death, unless a ransom is set (Exodus 21:28-32). Differences scholars often point to are that the Exodus laws are given as God’s word to a people already bound to him by covenant, and not issued in a king’s name, and that civil rules sit beside rules for worship, such as the ban on sacrificing to other gods and the pilgrim festivals (22:20, 23:14-17), and beside commands to protect strangers, widows and orphans (22:21-24). Whether Exodus borrowed from these collections, or both drew on shared legal custom, is debated, and the text does not say.',
      refs: ['Exodus 21:28-32', 'Exodus 22:20-24', 'Exodus 23:14-17']
    },
    {
      id: 'tabernacle-materials',
      title: 'What the tabernacle was made of',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'The LORD asks Moses to collect gifts from everyone whose heart is willing: gold, silver and bronze, blue, purple and scarlet yarn, fine linen and goats’ hair, rams’ skins dyed red, another kind of skin, acacia wood, oil, spices for the anointing oil and incense, and onyx and other stones (Exodus 25:1-9). The people give so freely that Moses has to tell them to stop (36:5-7), and the women spin the yarn (35:25-26). The Hebrew word tachash refers to one of the coverings. Its meaning is uncertain, so translations vary among “sea cow,” “fine leather” and “badger.” An older reading treats it as a colour. Acacia is a tree of dry country, so the frames and poles could be cut from wood the people could find. Exodus 12:35-36 says Israel left Egypt with silver, gold and clothing asked from the Egyptians. The text does not say that these were the gifts used for the tabernacle, though some readers connect the two. The metals, dyes and fine linen were costly, and the text does not say where each came from.',
      refs: ['Exodus 25:1-9', 'Exodus 35:21-29', 'Exodus 36:5-7', 'Exodus 12:35-36']
    },
    {
      id: 'tent-shrines',
      title: 'Portable shrines and the tent of meeting',
      kind: 'religious-practice',
      confidence: 'low',
      text: 'The tabernacle was a tent, made of curtains and coverings (Exodus 26:1-14), and the tribes were to camp around the Tent of Meeting (Numbers 2:1-2). The story also describes Moses pitching a tent outside the camp and calling it the Tent of Meeting, where the LORD spoke with him (Exodus 33:7-11). A shrine in the form of a tent is not unique to Israel, and two proposed parallels are often cited. Kenneth Kitchen and others have compared the plan of the tabernacle court with the camp of Ramesses II at Kadesh as the Egyptians drew it on temple walls. At Timna in the southern Negev, Beno Rothenberg reported a tent shrine, with cloth hung on poles, built over the ruins of an Egyptian shrine to Hathor in a later phase he called Midianite. Both identifications are debated, and neither shows that Israel borrowed the form or settles when the tabernacle was made. Exodus gives instructions and says nothing about where the pattern came from, other than that God showed it to Moses (25:8-9).',
      refs: ['Exodus 26:1-14', 'Exodus 33:7-11', 'Exodus 25:8-9', 'Numbers 2:1-2']
    },
    {
      id: 'priestly-dress',
      title: 'The priests’ clothing',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'The LORD calls for holy garments for Aaron “for glory and for beauty” (Exodus 28:2). The high priest’s ephod is made of gold, blue, purple and scarlet yarn and fine linen, with two onyx stones on the shoulders engraved with the names of the tribes (28:6-12). On his chest is a breastpiece of twelve stones, one for each tribe, and the Urim and Thummim are placed in it (28:15-30). His blue robe has bells and pomegranates on the hem (28:31-35), and the inscription “HOLY TO YAHWEH” is engraved on a gold plate worn on his forehead (28:36-38). All the priests wear linen undergarments (28:42). Writing around 450 BC, the Greek historian Herodotus describes Egyptian priests wearing freshly washed linen and shaving their bodies. He wrote many centuries after Exodus, and the text does not say that Israel took the custom from Egypt. The text also does not describe the Urim and Thummim or say how they gave an answer, and scholars differ on what they were. Christians read the high priest as a pattern for Jesus’ priesthood (Hebrews 5:1-10), and Jewish readers have their own understandings of the priestly garments.',
      refs: ['Exodus 28:1-5', 'Exodus 28:6-30', 'Exodus 28:31-43', 'Hebrews 5:1-10']
    },
    {
      id: 'name-of-god',
      title: 'The name of God: the LORD, Yahweh and “I AM”',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'In most English Bibles the word LORD in capital letters stands for the four Hebrew letters YHWH, the personal name of God, which God calls “my name forever” in Exodus 3:15. The World English Bible, the translation this site uses for its passages, writes the name out as “Yahweh”, and the site’s own sentences say “the LORD”. Hebrew was written without vowels, and in later centuries the vowel marks the Masoretes added under YHWH were those of the word Adonai, “Lord”, which readers said aloud in its place. This is the source of the form “Jehovah”, a later blend of the name’s consonants with the vowels of Adonai. Most scholars take “Yahweh” to be close to the original sound. They point to names that end in -yah, such as Isaiah and Obadiah, and to Greek spellings of the name. A few, such as Thomas Römer, have proposed a form like Yahô or Yahû. In Jewish practice the name is not spoken aloud; readers say Adonai, or “the Name”, instead. When Moses asks what he should tell the people if they ask God’s name, the answer in 3:14 is “I AM WHO I AM”, built on the Hebrew verb “to be”, and it can also be rendered “I will be what I will be”. What the phrase means is debated, and the text does not explain it. In 6:2-3 God says he appeared to the fathers as God Almighty and was not known to them by the name Yahweh, though Genesis already uses the name in its narration and in speech (for example Genesis 15:7). Readers differ over whether the verse means that the name was new, or that its full meaning had not yet been shown.',
      refs: ['Exodus 3:13-15', 'Exodus 6:2-7:7']
    },
    {
      id: 'chariots-of-the-late-bronze-age',
      title: 'Chariots in the armies of Egypt and its neighbours',
      kind: 'political',
      confidence: 'low',
      text: 'When Pharaoh pursues Israel he takes “six hundred chosen chariots, and all the chariots of Egypt, with captains over all of them” (Exodus 14:7), and the Egyptians overtake the people with their horses, chariots and horsemen (14:9). The chariot was a late arrival in Egypt. It is thought to have come in the sixteenth century BC, in the time of the Hyksos, and Kamose, the king who fought them, is named as the first Egyptian king to use chariots in battle. The fullest record of chariots in action is the battle of Kadesh between Egypt and the Hittites, which is shown on temple walls, where Ramesses II is drawn shooting from his chariot. Egyptian chariots are usually described as carrying two men, a driver and an archer or shield-bearer, while Hittite chariots carried three. Writers disagree over which was better: some popular accounts say the lighter Egyptian chariot was faster, and others say the third man gave the Hittites an advantage in close fighting. The verses show an army of the kind these sources describe, with chariots as its strike force and officers set over them. They do not say how many men rode in each chariot or what the chariots looked like, and the number six hundred does not on its own date the story. The stables found at Pi-Ramesses are discussed on this moment’s Evidence tab. The sources for this item are general histories and reference pages, not studies of Egyptian chariotry.',
      refs: ['Exodus 14:5-9', 'Exodus 14:1-31']
    },
    {
      id: 'women-victory-songs',
      title: 'Women, frame drums and songs of victory',
      kind: 'social',
      confidence: 'medium',
      text: 'After the crossing, “Miriam the prophetess, the sister of Aaron, took a tambourine in her hand; and all the women went out after her with tambourines and with dances” (Exodus 15:20). The same scene comes up again in the Bible. Jephthah’s daughter comes out to meet him with tambourines and with dances (Judges 11:34), and the women of the cities of Israel come out to meet Saul, singing and dancing, with tambourines, with joy and with instruments of music, as they sing of David’s victory (1 Samuel 18:6-7). In each case women greet a returning warrior or army with music, so Exodus 15 fits a pattern of welcome after a battle. The instrument was a hand-held frame drum, and “tambourine” and “timbrel” are loose English words for it. The Jewish Women’s Archive notes that women were the main players of frame drums across the Near East and the Mediterranean for several thousand years, and clay figurines of women holding drums have been found, among other places, in Phoenicia. This does not show what Miriam’s song sounded like. The text gives the song to Moses and Israel (15:1) and gives Miriam a refrain (15:21), and it does not say who sang which lines.',
      refs: ['Exodus 15:20-21', 'Judges 11:34', '1 Samuel 18:6-7']
    },
    {
      id: 'calves-and-bulls',
      title: 'Bulls and calves as signs of the divine',
      kind: 'religious-practice',
      confidence: 'low',
      text: 'The people ask Aaron to “make us gods”, and he fashions a molten calf and proclaims a feast to the LORD (Exodus 32:1-6). The bull was a widespread sign of divine power in the ancient Near East. At Ugarit the bull was linked with the high god El, and small figures of bulls and calves have been found at Canaanite sites and at least one in the hills of Samaria, in the land of Israel. Older writers often traced the calf to the Egyptian bull Apis or to the cow of Hathor, but others have objected that the Egyptians worshipped the living animal and not an image of it, and many modern scholars look to Canaan instead. Many scholars also think the calf served as a pedestal or mount on which the LORD was thought to stand unseen, as the cherubim do over the ark. Aaron’s words, “These are your gods, Israel, which brought you up out of the land of Egypt” (32:4), nearly match what King Jeroboam says when he sets up two golden calves at Bethel and Dan (1 Kings 12:28-30). Some scholars therefore read the story at Sinai as shaped by opposition to Jeroboam’s calves, while others hold that it is older. The text does not say whether the calf was meant as an image of the LORD, of another god, or of his throne. These views come from encyclopaedias and general summaries, and some of the older entries are more than a century old.',
      refs: ['Exodus 32:1-6', '1 Kings 12:28-30']
    },
    {
      id: 'shining-face-and-horns',
      title: 'Moses’ shining face, and why he is sometimes shown with horns',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'When Moses comes down from Sinai “the skin of his face shone”, and Aaron and the people are afraid to come near, so Moses wears a veil when he is not speaking with the LORD (Exodus 34:29-35). The Hebrew verb for “shone” is built from the same three letters as qeren, the word for a horn. The noun is also used for rays of light: Habakkuk 3:4 says of God that “rays shine from his hand”, and the Hebrew word there is qeren. The Latin Vulgate, translated around AD 400 by Jerome, rendered the verb in Exodus 34:29-30 and 34:35 as “horned” (cornuta), and the wording may go back to the Greek translator Aquila. From that came centuries of art showing Moses with horns, among them Michelangelo’s statue of Moses, carved about 1513 to 1515. Scholars have long held that “horned” is a mistranslation of a word for shining or radiating. Why Jerome chose it is debated and unclear: some think he meant a sign of strength or authority, others that he had a harsher motive, and the sources do not settle it. The Hebrew does not say what the shining looked like, only that the skin of his face shone.',
      refs: ['Exodus 34:29-35', 'Habakkuk 3:4']
    }
  ];
  const api = { history };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT.history = (window.BT.history || []).concat(history);
})();
