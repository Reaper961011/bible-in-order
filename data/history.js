(function () {
  // Historical background for the text: the world the first readers lived in. Each item is written once and can serve
  // many moments (a moment lists the ones it needs in `historyIds`). Outside Scripture, so each carries kind + confidence.
  //  - kind: 'political' | 'religious-practice' | 'social' | 'geographic'
  //  - confidence: 'high' | 'medium' | 'low' (same scale as moments.js)
  // Context (moments.js) stays for ancient Near East parallels; dated archaeology stays in world-events.js.
  const history = [
    {
      id: 'first-readers',
      title: 'Who first read Genesis',
      kind: 'social',
      confidence: 'medium',
      dateLabel: 'composition debated',
      text: 'Jewish and Christian tradition credits Moses with writing Genesis for Israel in the wilderness, after the exodus from Egypt, and the New Testament speaks of the Law as Moses’ writing (Luke 24:44, John 5:46-47). Some scholars think the book was edited or took its final form later, and the date is debated. Either way, its first readers were God’s people, called to worship the LORD alone (Exodus 20:3, Deuteronomy 6:4), and the opening chapters speak to that.',
      refs: ['Luke 24:44', 'John 5:46-47', 'Exodus 20:3', 'Deuteronomy 6:4']
    },
    {
      id: 'sabbath-week',
      title: 'A week that ends in rest',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Genesis 1 builds creation around seven days, and Israel’s week followed that pattern, with the seventh day set apart as a Sabbath (Exodus 20:8-11). Neighbouring peoples reckoned time mostly by the moon, in months with festival days. No neighbouring culture is known to have run a continuous seven-day week with a weekly rest day before the Hellenistic period. Some first-millennium Mesopotamian calendars treated the 7th, 14th, 19th, 21st and 28th of each lunar month as unlucky and restricted activities on those dates. The pattern followed the month, unlike a continuous weekly Sabbath. A link between the Babylonian name for the full-moon day and the Hebrew word Sabbath has been proposed and is disputed. Some scholars see these as distant parallels. A few scholars have also argued that Israel’s Sabbath was once tied to the new moon (Amos 8:5, 2 Kings 4:23); others hold that it was always a weekly day independent of the moon.',
      refs: ['Exodus 20:8-11']
    },
    {
      id: 'two-rivers',
      title: 'The land of the two rivers',
      kind: 'geographic',
      confidence: 'medium',
      text: 'The Tigris and Euphrates, named in Genesis 2:14, ran through Mesopotamia, where river water and irrigation supported some of the earliest farming towns and cities known to archaeology. Readers who knew that land would picture a garden fed by great rivers as a place of abundance. The text ties Eden to rivers they could name, the Tigris running east of Asshur (Assyria), even though where the Pishon (around Havilah) and the Gihon (around Cush) lay is uncertain and readers have proposed many places.',
      refs: ['Genesis 2:10-14']
    },
    {
      id: 'roman-rule',
      title: 'Rome rules Judea',
      kind: 'political',
      confidence: 'high',
      dateLabel: 'AD 6 onward',
      text: 'In the days of the Gospels the land of Israel was under Roman rule. Herod the Great had ruled as Rome’s king, and when his son Archelaus was removed in AD 6, Judea became a Roman province governed by a prefect; Pontius Pilate held that post from about AD 26 to 36. Luke dates the start of John the Baptist’s ministry by these rulers: Tiberius as emperor, Pilate over Judea, and Herod Antipas over Galilee (Luke 3:1). Rome collected taxes, and a question about paying them to Caesar was used to trap Jesus (Mark 12:13-17). When Pilate told the Jewish leaders to judge Jesus by their own law, they answered, “It is illegal for us to put anyone to death” (John 18:31); historians debate how far Jewish courts could act on their own.',
      refs: ['Luke 3:1', 'Mark 12:13-17', 'John 18:31']
    },
    {
      id: 'passover-meal',
      title: 'The Passover meal',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Passover remembered the night God freed Israel from Egypt. Each household ate a roasted lamb with unleavened bread and bitter herbs (Exodus 12:1-14), and Jesus’ parents went up to Jerusalem for the feast every year (Luke 2:41-42). Matthew, Mark and Luke say that Jesus ate the Passover meal with his disciples on the night before he died, and spoke over the bread and the cup (Luke 22:7-20). John’s Gospel seems to place that Passover meal later, after Jesus’ trial had begun (John 18:28, 19:14). Christians explain the difference in several ways: some think the Gospels used different calendars, and some think “Passover” in John can mean the whole festival week. Christians also understand Jesus’ words over the bread and the cup in different ways.',
      refs: ['Exodus 12:1-14', 'Luke 2:41-42', 'Luke 22:7-20', 'John 18:28', 'John 19:14']
    },
    {
      id: 'foot-washing',
      title: 'Why Jesus washed the disciples’ feet',
      kind: 'social',
      confidence: 'medium',
      text: 'Roads were dusty and most people wore open sandals, so a host was expected to give guests water for their feet (Luke 7:44). Washing feet was a servant’s task, so lowly that Jewish tradition did not require it even of a Hebrew slave. At the supper before his death no servant is mentioned, and Jesus himself took a towel, poured water and washed his disciples’ feet (John 13:3-5). Peter objected, and Jesus answered that unless he washed him Peter had no share with him (John 13:6-8). Then Jesus explained: if their Lord and Teacher had washed their feet, they should wash one another’s, “for I have given you an example” (John 13:12-15). Christians read the act as a lesson in humble service, and many also hear in it a picture of the cleansing Jesus gives (John 13:10); some churches still practise foot washing as a rite.',
      refs: ['John 13:1-17', 'Luke 7:44']
    },
    {
      id: 'farmers-shepherds-cities',
      title: 'Farmers, shepherds and the first cities',
      kind: 'social',
      confidence: 'medium',
      text: 'Genesis 4 shows the first family already living by two trades: Cain works the ground and Abel keeps sheep (Genesis 4:2). Cain builds a city and names it for his son Enoch (4:17). Later in Cain’s family, Genesis links Jabal with herders who live in tents (4:20), Jubal with music (4:21), and Tubal-cain with metalwork (4:22). Genesis gives no dates for any of this. Archaeologists find farming and herding long before large cities such as Uruk. Early copper objects, including an awl from a village at Tel Tsaf in the Jordan Valley, also predate the rise of large cities. Genesis links these ways of life to Cain’s family without giving dates for their beginnings. Many readers see the chapter as a brief account of how human work and city life began; others treat the genealogy as selective and literary rather than a record of who invented what.',
      refs: ['Genesis 4:2', 'Genesis 4:17', 'Genesis 4:20-22']
    },
    {
      id: 'altars-and-offerings',
      title: 'Altars and offerings before the Law',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Genesis shows worship at altars long before the law given at Sinai. Abel brings the firstborn of his flock (Genesis 4:4), Noah offers burnt offerings when he leaves the ark (8:20), Abraham builds altars at Shechem and near Bethel (12:7-8), and Jacob sets up a stone pillar at Bethel and pours oil on it (28:18-22). There is no priest or tabernacle in these scenes: the head of the family offers. The peoples around them also gave food and animals to their gods at altars and shrines, so the practice itself was familiar; what Genesis stresses is who is worshipped. Later the Law set out how offerings were to be made (Leviticus 1-7), and Christians read the sacrifices as fulfilled in Christ’s single offering of himself (Hebrews 10:1-14).',
      refs: ['Genesis 4:4', 'Genesis 8:20', 'Genesis 12:7-8', 'Genesis 28:18-22', 'Hebrews 10:1-14']
    },
    {
      id: 'long-ages',
      title: 'How to read the long ages of Genesis 5',
      kind: 'social',
      confidence: 'low',
      text: 'Most of the ages in Genesis 5 run from 777 to 969 years (Methuselah is 969, 5:27); Enoch’s 365 is the exception. Genesis 11 then shows ages shrinking until Abraham’s 175. Christians read the numbers in several ways. Some take them as plain years. Some think ancient writers used numbers to carry meaning and that they should not simply be added up; Mesopotamian lists of kings before their flood give reigns of tens of thousands of years, which shows how differently big numbers were used, though most scholars no longer think Genesis borrowed from them. Some think the lists skip generations or name family lines, as Matthew’s list of Jesus’ ancestors skips kings (Matthew 1:8). Genesis 5 generally records each man’s age, children and death. Enoch’s entry is different because it says God took him (Genesis 5:24). The chapter leaves the meaning of the unusual ages open.',
      refs: ['Genesis 5:5', 'Genesis 5:27', 'Matthew 1:8']
    },
    {
      id: 'ark-cubits-and-pitch',
      title: 'The ark: cubits, pitch and an unusual word',
      kind: 'social',
      confidence: 'medium',
      text: 'God tells Noah to make the ark 300 cubits long, 50 wide and 30 high (Genesis 6:15). A cubit was the length from the elbow to the fingertip, and there was no single standard: the common cubit was about 45 cm (17.5 inches) and the Egyptian royal cubit about 52.5 cm (20.6 inches). Ezekiel mentions a longer measure, “a cubit and a handbreadth” (Ezekiel 40:5). No one knows which cubit Genesis means, so the ark was roughly 135 by 22 by 13 metres on the shorter cubit, or 157 by 26 by 16 metres on the royal one. The Hebrew word for the vessel, tevah, is used only for Noah’s ark and for the small basket Moses was placed in (Exodus 2:3); it is not the usual word for a ship. Noah was to cover the ark inside and out with pitch (Genesis 6:14), and Moses’ basket was likewise sealed with tar and pitch. The “gopher wood” of Genesis 6:14 appears nowhere else in the Bible, and what it was is not known.',
      refs: ['Genesis 6:14-16', 'Exodus 2:3', 'Ezekiel 40:5']
    },
    {
      id: 'noahs-neighbours',
      title: 'What Noah’s neighbours may have thought',
      kind: 'social',
      confidence: 'low',
      text: 'Genesis does not say what Noah’s neighbours thought. It describes a world full of violence (Genesis 6:11-13) and says only that Noah did all that God commanded (6:22). Jesus says that in Noah’s day people went on eating, drinking and marrying and “did not know” until the flood came (Matthew 24:38-39, Luke 17:26-27), which points to indifference. The New Testament calls Noah “a preacher of righteousness” (2 Peter 2:5), a word better translated “herald,” without saying what he proclaimed, and says that by faith he “condemned the world” (Hebrews 11:7). The picture of crowds mocking him is not in Scripture. It comes from later writings: Josephus has Noah urging people to change their ways (Antiquities 1.74, written about AD 93), and a rabbinic passage (Sanhedrin 108a) has him warning them. Many Christians think it likely that so strange a project drew questions and ridicule, but that is an inference, not something the text records.',
      refs: ['Genesis 6:11-13', 'Matthew 24:37-39', 'Luke 17:26-27', '2 Peter 2:5', 'Hebrews 11:7']
    },
    {
      id: 'flood-stories',
      title: 'Flood stories of the ancient Near East',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Other peoples of the ancient Near East told of a great flood. The best known are the Babylonian Atrahasis epic (about 1700 BC) and Tablet XI of the Epic of Gilgamesh, in which the flood hero Utnapishtim builds a boat, sends out birds and offers a sacrifice afterwards. Genesis shares some of these steps, but the stories differ. In Genesis the flood is God’s judgment on human violence and he makes a covenant afterwards (Genesis 6:11-13, 9:8-17); in Atrahasis the gods send it because humans are too noisy, in Gilgamesh no reason is given, and the hero is given eternal life. Scholars explain the likenesses in different ways: many think Genesis is related to the Mesopotamian accounts, and many Christians think the stories all remember one real event, with Genesis giving the true account. The Bible does not say, and the question is disputed.',
      refs: ['Genesis 6:11-13', 'Genesis 9:8-17']
    },
    {
      id: 'names-and-renaming',
      title: 'Names that carry meaning, and new names',
      kind: 'social',
      confidence: 'medium',
      text: 'In the Bible a name often says something about the person or the moment, and Genesis likes to explain a name with a play on words at the child’s birth (Isaac, 21:6; Joseph, 30:24). A new name marks a new role. God renames Abram “Abraham,” Sarai “Sarah” and Jacob “Israel” (Genesis 17:5, 17:15, 32:28). Across the ancient Near East a new name could also show who held authority: Pharaoh Necho renamed Eliakim “Jehoiakim” when he made him king of Judah (2 Kings 23:34), and Babylon gave Daniel and his friends Babylonian names (Daniel 1:7). In Genesis it is God who gives the new name, and each time a promise comes with it.',
      refs: ['Genesis 17:5', 'Genesis 17:15', 'Genesis 32:28', '2 Kings 23:34', 'Daniel 1:7']
    },
    {
      id: 'ur-haran-and-the-road',
      title: 'Ur, Haran and the road to Canaan',
      kind: 'geographic',
      confidence: 'medium',
      text: 'Genesis says Terah’s family set out from “Ur of the Chaldeans” for Canaan but settled at Haran (Genesis 11:31). Where Ur lay is debated. Most scholars identify it with Tell el-Muqayyar in southern Iraq, a great Sumerian city; others argue for a northern place near Haran, such as Urfa in Turkey, partly because Abraham’s relatives are later found in the north (24:10, 29:4). The name “Chaldeans” belongs to a people who settled in southern Mesopotamia only centuries after Abraham’s time, so it may be a later name given to an older place. Joshua says Terah’s family served other gods beyond the river (Joshua 24:2). From Haran Abraham went down through Canaan and, when famine came, on to Egypt (Genesis 12:4-10), following routes that joined Mesopotamia, Syria and Egypt.',
      refs: ['Genesis 11:28-31', 'Joshua 24:2', 'Genesis 12:4-10']
    },
    {
      id: 'covenants-cut',
      title: 'Covenants “cut” like treaties',
      kind: 'political',
      confidence: 'medium',
      text: 'In Hebrew one “cuts” a covenant. In Genesis 15 Abraham, at God’s command, cuts animals in half and lays the halves opposite each other, and a smoking fire pot and a flaming torch pass between them (Genesis 15:9-10, 15:17). Other ancient documents link treaties with oaths and cut animals: Jeremiah describes people passing between the pieces of a calf to seal a covenant (Jeremiah 34:18-19), and an eighth-century BC treaty from Sefire says, “as this calf is cut up, so shall Matti’el be cut up.” The ceremony pictured what would happen to someone who broke the oath. In Genesis 15 only the fire passes between the pieces and not Abraham, which many readers take to mean that God alone binds himself to keep the promise. Isaac later makes a covenant with Abimelech after a meal and an oath (Genesis 26:28-31).',
      refs: ['Genesis 15:9-17', 'Jeremiah 34:18-19', 'Genesis 26:28-31']
    },
    {
      id: 'slavery',
      title: 'Slavery in the patriarchs’ world',
      kind: 'social',
      confidence: 'medium',
      text: 'Slavery was part of life in Abraham’s world, as it was across the ancient Near East. Abraham’s household included people “born in his house” and others “bought with money” (Genesis 17:12-13), Sarah owned an Egyptian servant, Hagar (16:1), and Joseph was sold for twenty pieces of silver (37:28). People in these accounts are owned, bought, sold and given away, and Genesis records this without softening it. The Law that came later did not abolish slavery but regulated it. A fellow Israelite who sold himself for debt was to go free in the seventh year (Exodus 21:2; Deuteronomy 15:12-15), and a slave who ran away was not to be handed back (Deuteronomy 23:15-16). The same laws were harsher to others: foreigners could be held for life and passed on to one’s children (Leviticus 25:44-46), and one rule treats a slave’s injury more lightly than a free person’s (Exodus 21:20-21).',
      refs: ['Genesis 17:12-13', 'Genesis 16:1', 'Genesis 37:28', 'Exodus 21:2-6', 'Exodus 21:20-21', 'Deuteronomy 23:15-16', 'Leviticus 25:44-46']
    },
    {
      id: 'slavery-and-later-slavery',
      title: 'Is Bible-era slavery the same as later slavery?',
      kind: 'social',
      confidence: 'medium',
      text: 'The Bible’s slavery and the Atlantic slave trade share likenesses and differences, and both matter. Historians note these differences: ancient slavery was not based on race; many slaves were debt-slaves who could be freed; Israel’s Law made kidnapping someone to sell them a capital crime (Exodus 21:16) and forbade returning a runaway (Deuteronomy 23:15-16), which was unusual when other ancient law codes demanded runaways be returned. The Atlantic trade was built on seizing people, made slavery lifelong and passed it to children, and used skin colour as the mark of a slave. The likenesses are real too: in both, people were owned, could be bought and sold, and could be beaten, and the Law allowed foreigners to be held for life (Leviticus 25:44-46). Christians read this in different ways: some say the Law restrained a practice it could not at once end and pointed beyond it; others stress that God’s moral standard is seen across the whole story, not in each law taken alone. The New Testament says that in Christ there is “neither slave nor free” (Galatians 3:28), lists slave traders among the lawless (1 Timothy 1:10), and asks Philemon to receive Onesimus “no longer as a slave, but more than a slave, a beloved brother” (Philemon 1:15-16). In the 1700s and 1800s Christians stood on both sides of the Atlantic slave trade: some used verses to defend it, and others, the abolitionists, used the Bible to condemn it.',
      refs: ['Exodus 21:16', 'Leviticus 25:44-46', 'Deuteronomy 23:15-16', 'Galatians 3:28', '1 Timothy 1:10', 'Philemon 1:15-16']
    },
    {
      id: 'marriage-and-heirs',
      title: 'Marriage, concubines and heirs',
      kind: 'social',
      confidence: 'medium',
      text: 'When Sarah gives Hagar to Abraham so that she may “obtain children by her” (Genesis 16:2), she follows a custom known from other ancient marriage contracts, in which a childless wife provides a servant to bear an heir. A contract from Kültepe in Turkey (about 1900 BC) even provides for this, and tablets from Nuzi have been compared with Genesis 16. Scholars once treated the Nuzi parallels as proof that the stories are very early; most now think such customs lasted for centuries, so they show the culture of the world around the stories and do not fix a date. Having more than one wife and concubines is accepted in the patriarchal stories, as in Jacob’s household (Genesis 29:21-30, 30:1-4), and Genesis records the rivalry it brought (16:4-6, 30:1-2). Jesus pointed back to Genesis 2:24 for God’s pattern for marriage (Matthew 19:4-6), and Christians generally read these accounts as a record and not an approval.',
      refs: ['Genesis 16:1-6', 'Genesis 29:21-30', 'Genesis 30:1-4', 'Matthew 19:4-6']
    },
    {
      id: 'women-in-households',
      title: 'Women in the patriarchs’ households',
      kind: 'social',
      confidence: 'medium',
      text: 'In the ancient Near East the head of the household, usually the father or husband, held legal authority and property passed through the sons. A woman’s own property was mostly her dowry, and inheritance rules tended to keep land within her father’s family. Genesis shows women with real weight inside that system: Sarah’s word settles who will be Abraham’s heir, and God tells Abraham to listen to her (Genesis 21:10-12); Rebekah is asked whether she is willing to go (24:57-58); and Hagar is the only person in Genesis who gives God a name, “the God who sees” (16:13). Genesis also records the weakness of a woman’s position, as in how Hagar is treated, and Christians read that record as a description and not as approval, seeing in Galatians 3:28 the direction of the whole story.',
      refs: ['Genesis 21:10-12', 'Genesis 24:57-58', 'Genesis 16:13', 'Galatians 3:28']
    },
    {
      id: 'silver-by-weight',
      title: 'Silver by weight: money before coins',
      kind: 'social',
      confidence: 'high',
      text: 'Abraham pays Ephron 400 shekels of silver, “current money with the merchant” in older translations, for the field and cave of Machpelah (Genesis 23:16). Nothing here is a coin. A shekel was a weight, roughly 11 grams, so the price was about 4.4 kilograms of silver, weighed out on scales for each deal. Land sales recorded on tablets from Ebla, Nuzi and Alalakh are written “in shekels of silver, weighed,” and coins were not invented until about 600 BC. Joseph is likewise sold for twenty shekels of silver (37:28); the word “pieces” in some translations is not in the Hebrew. The purchase is also formal: it is agreed in public at the city gate before witnesses (23:10, 23:18).',
      refs: ['Genesis 23:10-20', 'Genesis 37:28']
    },
    {
      id: 'child-sacrifice',
      title: 'Child sacrifice in the surrounding world',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'God’s command to offer Isaac (Genesis 22:2) shocks modern readers, and the surrounding laws show how Israel was taught to regard child sacrifice. Leviticus forbids Israelites to give their children to Molech (Leviticus 18:21) and Deuteronomy calls child sacrifice something God hates (Deuteronomy 12:31). Archaeologists disagree about how widespread it was among Israel’s neighbours: at Carthage thousands of urns holding children’s remains were buried in the “tophet,” and some scholars think the children were sacrificed while others think it was a burial ground for children who died young; much of the written evidence comes from Carthage’s enemies. Genesis 22 ends with God stopping Abraham (22:11-12) and providing a ram (22:13). Jewish tradition calls the story the Akedah, “the binding,” and Christians have read it as showing both Abraham’s faith (Hebrews 11:17-19) and God’s provision.',
      refs: ['Genesis 22:9-14', 'Leviticus 18:21', 'Deuteronomy 12:31', 'Hebrews 11:17-19']
    },
    {
      id: 'circumcision',
      title: 'Circumcision as the sign of the covenant',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'God makes circumcision the sign of his covenant with Abraham: every male in the household, including slaves, and later every boy on the eighth day (Genesis 17:9-14). Circumcision was not unique to Israel. Egypt practised it, at least among its priests, and so did Edom, Ammon and Moab, which is why Jeremiah lists them together (Jeremiah 9:25-26); the peoples of Mesopotamia and the Philistines did not. In Israel it was done in infancy, while elsewhere it was often done at puberty. The prophets say the outward sign must go with a changed heart (Jeremiah 9:25-26), and in the New Testament the church decided that non-Jewish believers need not be circumcised (Acts 15:1-11), Paul saying that what counts is faith working through love (Galatians 5:6).',
      refs: ['Genesis 17:9-14', 'Jeremiah 9:25-26', 'Acts 15:1-11', 'Galatians 5:6']
    },
    {
      id: 'camels',
      title: 'Camels in Genesis',
      kind: 'social',
      confidence: 'low',
      text: 'Genesis counts camels among Abraham’s wealth (Genesis 12:16) and uses them in the journey of Abraham’s servant to find a wife for Isaac (24:10-11). Lidar Sapir-Hen and Erez Ben-Yosef found that domestic camels first appear in substantial numbers in the Aravah Valley in the late tenth century BC. That finding raises a question about how the camels in Genesis fit the setting of the patriarchal stories. The excavations give a date for camel use at those sites, and they do not date the verses. Others reply that the studies cover one region, that domesticated camels are known elsewhere in the Near East much earlier, and that in Genesis camels are not mainly used to carry goods. How to weigh this is disputed. The text does not say, and no discovery has settled it.',
      refs: ['Genesis 12:16', 'Genesis 24:10-11']
    },
    {
      id: 'wells-and-hospitality',
      title: 'Wells, flocks and hospitality',
      kind: 'social',
      confidence: 'medium',
      text: 'Abraham, Isaac and Jacob lived as herders who moved with their flocks and lived in tents (Hebrews 11:9), so water was life: a well meant pasture and survival. Abraham complains to Abimelech that his servants seized a well; the two swear an oath and the place is named Beersheba (Genesis 21:25-31). Isaac reopens wells that the Philistines filled in after Abraham’s death (26:15-18). When local herders claim water Isaac’s people have just found, the quarrels show how valuable a reliable source of water could be (26:19-22). Travellers depended on hospitality: Abraham runs to meet three strangers, offers them water to wash their feet and feeds them (18:1-8), and the New Testament recalls that some have “entertained angels without knowing it” (Hebrews 13:2).',
      refs: ['Genesis 18:1-8', 'Genesis 21:25-31', 'Genesis 26:15-22', 'Hebrews 13:2']
    },
    {
      id: 'birthright-and-blessing',
      title: 'Birthright and spoken blessings',
      kind: 'social',
      confidence: 'medium',
      text: 'A firstborn son was to receive a double share of his father’s property, “the right of the firstborn” (Deuteronomy 21:17). Esau, the elder twin, sells this right to Jacob for a meal of stew, and Genesis says he “despised his birthright” (Genesis 25:29-34). A tablet from Nuzi in which a man gives up his inheritance rights in a grove for three sheep is often compared with this, though scholars disagree about how far Nuzi explains Genesis. A father’s spoken blessing was treated as binding once given: when Isaac realizes he has blessed Jacob, he declares that the blessing will stand (27:33), and Esau’s cry shows how much was at stake (27:34-38). The New Testament uses Esau as a warning (Hebrews 12:16-17) and reads Jacob’s story as God’s choice and not human merit (Romans 9:10-13), a reading Christians hold with different emphases.',
      refs: ['Deuteronomy 21:17', 'Genesis 25:29-34', 'Genesis 27:33-38', 'Hebrews 12:16-17', 'Romans 9:10-13']
    },
    {
      id: 'bride-price-and-household-gods',
      title: 'Bride-price, service and household gods',
      kind: 'social',
      confidence: 'medium',
      text: 'Jacob offers Laban seven years’ work for Rachel and, after Laban gives him Leah instead, works seven more (Genesis 29:15-30), so his labour takes the place of a bride-price. In the ancient Near East a marriage usually involved payments between the families: a bride-price paid to the bride’s family (Genesis 34:12, where some translations say “dowry”) and goods or servants the bride brought with her, as when Laban gives each daughter a maid (29:24, 29:29). When Jacob slips away, Laban chases him for his “gods,” which Rachel had taken and hid in a camel saddle (31:19, 31:30-35). These household gods, teraphim, were small figures kept at home. Older scholarship, reading tablets from Nuzi, said that holding them gave a claim to the family inheritance; later studies found that the tablets do not say that, and some suggest Rachel took them as protection for the journey or as a sign of family headship. Genesis does not explain her reason. Later God has Jacob’s household put away its foreign gods (35:2-4).',
      refs: ['Genesis 29:15-30', 'Genesis 34:12', 'Genesis 31:19', 'Genesis 31:30-35', 'Genesis 35:2-4']
    },
    {
      id: 'dreams',
      title: 'Dreams in the ancient world',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Dreams were taken seriously across the ancient Near East as messages about the present and the future. In Mesopotamia, trained scribes kept collections of dream omens that paired a dream with what it foretold, and in Egypt priests interpreted dreams, and dream books on papyrus survive from the second millennium BC. Genesis fits this world. Pharaoh’s dreams trouble him and he calls “all the magicians of Egypt and all its wise men” (Genesis 41:8), who cannot explain them, while Joseph says that interpretations belong to God (40:8, 41:16). Jacob’s dream at Bethel and Joseph’s own dreams come in the same setting (28:12, 37:5-11). Scripture says God sometimes spoke through dreams (Numbers 12:6) and also warns against turning to diviners (Deuteronomy 18:10-12).',
      refs: ['Genesis 40:8', 'Genesis 41:8', 'Genesis 41:16', 'Numbers 12:6', 'Deuteronomy 18:10-12']
    },
    {
      id: 'egypt-and-famine',
      title: 'Egypt, the Nile and famine',
      kind: 'geographic',
      confidence: 'medium',
      text: 'Egypt lived by the Nile. The river flooded each summer and left fertile mud, and when the flood failed, food ran short. Egyptians wrote about such famines: an inscription on the island of Sehel near Aswan, the Famine Stela, tells of seven years of famine under King Djoser, but it was carved in the Ptolemaic period, about two thousand years after the king it names, and it is not the story of Joseph. A seven-year famine was told of elsewhere in the ancient Near East too, and some scholars think “seven” means a full span of time. Genesis says Joseph stored grain from the seven good years in the cities (Genesis 41:34-36, 41:48-49), that the famine reached the lands around Egypt, including Canaan (41:57, 42:5), and that Jacob’s sons came to Egypt to buy grain (42:1-3). Jacob’s family later settled in Goshen (47:6), and Genesis notes that Egyptians looked down on shepherds (46:34).',
      refs: ['Genesis 41:34-36', 'Genesis 41:53-57', 'Genesis 42:1-5', 'Genesis 46:31-34', 'Genesis 47:6']
    },
    {
      id: 'when-was-joseph',
      title: 'When was Joseph in Egypt?',
      kind: 'political',
      confidence: 'low',
      text: 'Genesis names no pharaoh, so Joseph’s date cannot be read from the text, and those who accept the story as history place him in different periods. Egypt’s records show Semitic-speaking Asiatics settling in the eastern Delta in growing numbers during the Middle Kingdom (about 2000-1700 BC), especially at Tell el-Dab‘a, ancient Avaris, and some conservative scholars see Joseph’s story fitting that setting. Others link Joseph with the Hyksos, Asiatic rulers of Egypt about 1650-1550 BC, because a foreign vizier is easier to explain under foreign kings; critics reply that the Hyksos were never in bondage and that the story’s Pharaoh is not clearly foreign. Others place him after the Hyksos were expelled. The dating of the Hyksos and of Tell el-Dab‘a is itself debated, and where the exodus is placed (the 15th or the 13th century BC) changes where Joseph fits. After Joseph’s time, Exodus says, “there arose a new king over Egypt, who did not know Joseph” (Exodus 1:8).',
      refs: ['Genesis 41:46', 'Exodus 1:8']
    },
    {
      id: 'pharaohs-court',
      title: 'Pharaoh’s court: cupbearer, baker, ring and chain',
      kind: 'political',
      confidence: 'medium',
      text: 'Genesis 40 and 41 give a view of Pharaoh’s court. The chief cupbearer and chief baker served Pharaoh’s own table and could be thrown into prison at his anger (Genesis 40:1-3), and the cupbearer’s memory is what brings Joseph before Pharaoh (41:9-13). Joseph shaves and changes his clothes before he is brought in (41:14). When Pharaoh raises him, he gives him his signet ring, fine linen clothes and a gold chain, and has him ride in the second chariot while the people are told to bow (41:42-43). Signet rings that carried a king’s authority and gold collars given as marks of royal favour are well known from Egyptian finds, so the scene fits what is known of how Egypt honoured high officials, though no inscription names Joseph.',
      refs: ['Genesis 40:1-3', 'Genesis 41:9-14', 'Genesis 41:42-43']
    },
    {
      id: 'embalming-and-burial',
      title: 'Embalming and burial in Egypt and Canaan',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'When Jacob dies in Egypt, Joseph has the physicians embalm him; the text says it took forty days and Egypt mourned him seventy (Genesis 50:2-3). Egyptians preserved their dead as mummies because the body had a place in the life to come. The Greek historian Herodotus (about 450 BC) describes a process of seventy days, and scholars explain the difference in numbers in different ways, for example that the forty days were only the drying in natron. Jacob had asked to be buried not in Egypt but in the cave of Machpelah with Abraham and Sarah (49:29-32), and Joseph, who is also embalmed and put in a coffin in Egypt, asks that his bones be carried to the promised land (50:24-26; Hebrews 11:22).',
      refs: ['Genesis 49:29-32', 'Genesis 50:2-3', 'Genesis 50:24-26']
    },
    {
      id: 'tower-of-babel',
      title: 'The Tower of Babel: brick, tar and ziggurats',
      kind: 'geographic',
      confidence: 'medium',
      text: 'Genesis 11 sets the tower in “the land of Shinar,” where people said, “Come, let’s make bricks, and burn them thoroughly,” and the writer adds that they “had brick for stone, and they used tar for mortar” (Genesis 11:3). Genesis uses Shinar for the plain of Babylonia (10:10), and many scholars think the name comes from Sumer. The city is Babel, and the writer links the name to the verb for confusing speech (11:9). Southern Mesopotamia is a river plain with little stone, so builders there used mud brick, and excavators at Babylon have found sun-dried brick and kiln-fired brick with bitumen (natural tar) on it. The great temples of the region stood on ziggurats, stepped towers of brick. The ziggurat of Babylon was called Etemenanki; it was built up in stages over centuries, Sennacherib claimed to have destroyed it in 689 BC, and a stele attributed to Nebuchadnezzar II (its authenticity is disputed) speaks of raising its top to the heavens. Many scholars think Etemenanki is the likeliest model for the tower, but that is a proposal: Genesis does not name the tower, and no remains of an upper structure have been found. Some Christian readers see Pentecost, when everyone heard them speaking in his own language (Acts 2:5-11), as an answer to Babel; the New Testament does not say so.',
      refs: ['Genesis 11:1-9', 'Genesis 10:10', 'Acts 2:5-11']
    },
    {
      id: 'table-of-nations',
      title: 'The Table of Nations',
      kind: 'geographic',
      confidence: 'medium',
      text: 'Genesis 10 traces the peoples of the world to Noah’s sons Shem, Ham and Japheth (Genesis 10:1). It says they spread out by their lands, each with its own language, by their families and nations (10:5, 10:20, 10:31). Many of the names are known peoples or places: Mizraim is the Hebrew name for Egypt, Asshur is Assyria (10:11), and Elam, Aram, Cush and Canaan are lands and peoples known from other sources. The list is not a tidy classification by language or race. Elam is placed among Shem’s sons (10:22), yet the Elamite language is usually considered a language isolate with no known relatives, and Sheba appears among both Ham’s and Shem’s descendants (10:7, 10:28). The text gives no total, but the names are traditionally counted as seventy, though counts differ, and some scholars read the number as standing for completeness. Many Jewish and Christian readers take the chapter to teach that all peoples share one ancestor (compare Acts 17:26). The labels “Semitic” and “Hamitic” were coined by scholars in the 1700s from these names; the table itself is not a modern map of races.',
      refs: ['Genesis 10:1-5', 'Genesis 10:6-20', 'Genesis 10:21-31', 'Acts 17:26']
    },
    {
      id: 'curse-of-canaan',
      title: 'Whom did Noah curse? The “curse of Ham”',
      kind: 'social',
      confidence: 'high',
      text: 'After the flood Noah plants a vineyard and becomes drunk, and Ham, “the father of Canaan,” sees his father uncovered (Genesis 9:20-22). When Noah wakes he says, “Canaan is cursed” (9:25). The curse falls on Canaan, Ham’s son, and not on Ham. Noah speaks it, and the text does not say that God did. Nothing in the passage mentions skin colour or Africa, and Canaan is only one of Ham’s four sons, the others being Cush, Mizraim and Put (10:6). Some scholars read the passage as an Israelite explanation of why Canaan’s people came to be ruled by Israel. The idea that the curse fell on Ham and on dark-skinned peoples is a later reading that is not in Genesis; historians trace its growth over many centuries. In the 1700s and 1800s some readers, among them Christians, used it to defend the enslavement of Africans. The New Testament says that God made every nation from one (Acts 17:26) and that in Christ there is no slave or free (Galatians 3:28).',
      refs: ['Genesis 9:20-27', 'Genesis 10:6', 'Acts 17:26', 'Galatians 3:28']
    },
    {
      id: 'nimrod-and-the-first-kingdoms',
      title: 'Nimrod and the first kingdoms',
      kind: 'political',
      confidence: 'low',
      text: 'Genesis 10:8-12 says Nimrod’s kingdom began at Babel, Erech, Accad and Calneh in Shinar, and that from there he, or Asshur (translations differ), went into Assyria and built Nineveh, Rehoboth-Ir, Calah and Resen. Micah speaks of “the land of Assyria” and “the land of Nimrod” side by side (Micah 5:6). Erech is Uruk, an ancient Sumerian city; Nineveh and Calah (modern Nimrud) were Assyrian cities, so the list runs from southern Mesopotamia to the north. The text does not say who Nimrod was in the records of those lands, and no identification is certain. Scholars have proposed Sargon of Akkad or his grandson Naram-Sin (about 2300 BC), the Assyrian king Tukulti-Ninurta I, and the Sumerian hero Gilgamesh, and each has difficulties. Genesis does not say that Nimrod built the tower of Babel, although Babel is the first city of his kingdom and the tower story follows soon after (Genesis 11:1-9).',
      refs: ['Genesis 10:8-12', 'Micah 5:6', 'Genesis 11:1-9']
    },
    {
      id: 'enoch-and-first-enoch',
      title: 'Enoch, Jude and the book of 1 Enoch',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Genesis 5:21-24 says Enoch walked with God and “was not found, for God took him,” and Hebrews says he was taken so that he would not see death (Hebrews 11:5). Jude says “Enoch, the seventh from Adam, prophesied” and quotes a saying close to 1 Enoch 1:9 (Jude 1:14-15). 1 Enoch is a collection of Jewish writings from the last centuries before Christ; its earliest part, the Book of the Watchers, is generally dated to the third century BC or earlier, and Aramaic fragments of it were found among the Dead Sea Scrolls at Qumran. Most Christian churches do not count it as Scripture, but the Ethiopian and Eritrean Orthodox Tewahedo Churches do. Christians differ on what Jude’s quotation shows. Some think Jude treated the book, or at least that saying, as inspired. Others point out that the New Testament also quotes writers outside Scripture, as Paul quotes Greek poets in Acts 17:28, without approving all they wrote. Scholars also debate whether Jude thought of the book as Scripture.',
      refs: ['Genesis 5:21-24', 'Hebrews 11:5', 'Jude 1:14-15', 'Acts 17:28']
    },
    {
      id: 'sodom-and-the-dead-sea',
      title: 'Sodom, Gomorrah and the Dead Sea',
      kind: 'geographic',
      confidence: 'low',
      text: 'Genesis places Sodom and Gomorrah on the plain of the Jordan, which Lot saw as well watered, like the garden of the LORD and the land of Egypt (Genesis 13:10). It says the Valley of Siddim was full of tar pits and ties it to the Salt Sea (14:3, 14:10), the Dead Sea. The Dead Sea basin is hot, dry and salty, and natural bitumen has been mined around the sea. The text says the LORD rained sulfur and fire on the cities (19:24), that smoke went up “as the smoke of a furnace” (19:28), and that Lot’s wife became a pillar of salt (19:26). Where the cities stood is disputed. Bab edh-Dhra and Numeira, two Early Bronze Age towns southeast of the Dead Sea, have been proposed as Sodom and Gomorrah. Archaeologists debate the calendar dates of their destruction layers. Genesis gives no calendar date for the fall of the cities, and the layers do not name them. Others argue that the southern sites are too small and point to Tall el-Hammam, a much larger site north of the Dead Sea. Neither identification has been proved. As for why the cities fell, Genesis describes their wickedness (Genesis 13:13, 18:20) and a crowd’s demand to abuse Lot’s guests (19:4-5). Ezekiel says Sodom’s guilt was pride, plenty of food, easy living and refusing to help the poor and needy (Ezekiel 16:49-50), and Jude and 2 Peter treat the cities as a warning of judgment (Jude 1:7, 2 Peter 2:6). Christians weigh these passages differently.',
      refs: ['Genesis 13:10-13', 'Genesis 14:3', 'Genesis 14:10', 'Genesis 18:20', 'Genesis 19:4-5', 'Genesis 19:24-28', 'Ezekiel 16:49-50', 'Jude 1:7', '2 Peter 2:6']
    },
    {
      id: 'melchizedek-and-tithing',
      title: 'Melchizedek and the tenth',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'After Abram defeats the kings who had taken Lot, Melchizedek, king of Salem and priest of God Most High, brings out bread and wine and blesses Abram, and Abram gives him a tenth of everything (Genesis 14:18-20). Salem is generally taken to be Jerusalem (Psalm 76:2). Genesis does not say why Abram gave the tenth, whether in thanks, in worship or as tribute. Abram then swears by the LORD, God Most High (14:22), treating the two names as one God. Giving a tenth to a king or his temple was known elsewhere in the ancient Near East: at Ugarit, for example, the tithe went to the king, who could pass it to officials. Psalm 110:4 speaks of a priest “forever in the order of Melchizedek,” and Hebrews reads him as a picture of Christ: it gives his name as “king of righteousness,” points out that Genesis names no parents and records no end of his days, and argues that Abraham’s tithe shows him greater than the Levites (Hebrews 7:1-10). Christians read the passage this way; Genesis itself says none of that. A Dead Sea Scroll from Qumran (11QMelchizedek, first century BC) pictures Melchizedek as a heavenly deliverer, and scholars disagree about how far it is related to Hebrews.',
      refs: ['Genesis 14:18-22', 'Psalm 76:2', 'Psalm 110:4', 'Hebrews 7:1-10']
    },
    {
      id: 'hittites-of-hebron',
      title: 'The Hittites of Hebron',
      kind: 'political',
      confidence: 'medium',
      text: 'Sarah dies at Kiriath-arba, which is Hebron (Genesis 23:2). Abraham tells the people there that he is “a stranger and a foreigner” living among them (older translations: “a stranger and a sojourner”), and asks the “children of Heth” for a burial place (23:3-4). Heth was a son of Canaan (10:15), and Genesis calls Ephron, the owner of the field, a Hittite (23:10). These people are not clearly the Hittite kingdom of Anatolia (modern Turkey), whose capital was Hattusa, and whether the two are connected is debated. Speiser argued that a link is unlikely, and Genesis gives these men Semitic names such as Ephron and Zohar (23:8); others take them to be the same people. Genesis shows the men of Hebron as a body whose agreement matters: They first offer Abraham the use of their tombs. At the city gate Ephron offers Abraham the field and cave, and the townspeople hear their agreement (23:6, 23:10-18). Scholars read this in different ways. Westbrook thought the sons of Heth were a party to the sale beside Ephron; others see them as witnesses or go-betweens. Some think Abraham’s standing as a resident alien made it hard for him to own land, while others doubt that. Scholars also compare the courteous back-and-forth with later Babylonian dialogue contracts, in which the speeches themselves record the deal. The cave became the family’s burial place (23:19-20, 49:29-32).',
      refs: ['Genesis 23:1-20', 'Genesis 10:15', 'Genesis 49:29-32']
    },
    {
      id: 'philistines-in-genesis',
      title: 'Philistines before the Philistines?',
      kind: 'political',
      confidence: 'low',
      text: 'Genesis speaks of Philistines in the days of Abraham and Isaac. Abraham stays “in the land of the Philistines many days” (Genesis 21:32-34), and Isaac goes to Abimelech, “king of the Philistines,” at Gerar (26:1). Gerar is usually identified with Tel Haror in the western Negev. Outside the Bible, the Philistines (the Egyptian Peleset) first appear in Egyptian records among the Sea Peoples who attacked Egypt in the reign of Ramesses III, in the early twelfth century BC, centuries after the time usually given for Abraham and Isaac. The Bible itself traces them to Caphtor (Amos 9:7, Jeremiah 47:4), generally taken to be Crete. Scholars explain the difference in several ways. Some think “Philistines” in Genesis is a later name written in for the people who held that coast later. Others think smaller groups from the Aegean world settled there earlier than the Sea Peoples’ arrival. The matter is disputed. Genesis 20, the first story of Abimelech, does not use the word Philistines.',
      refs: ['Genesis 20:1-2', 'Genesis 21:32-34', 'Genesis 26:1', 'Amos 9:7', 'Jeremiah 47:4']
    },
    {
      id: 'esau-and-edom',
      title: 'Esau, “red,” and the land of Edom',
      kind: 'geographic',
      confidence: 'medium',
      text: 'Esau was born red and hairy (Genesis 25:25), and when he asked for “that red stew” he was called Edom, which means “red” (25:30). Genesis does not explain the name Esau. Genesis 36:1 says “Esau (that is, Edom)” and that he settled in the hill country of Seir (36:8). Edom was a kingdom south of the Dead Sea, in what is now southern Jordan and the Negev, and records from Egypt and Assyria mention it. The Bible tells how Israel and Edom, as kin, dealt with each other: God gave Mount Seir to Esau’s descendants (Deuteronomy 2:4-5), Edom refused to let Israel pass through its land (Numbers 20:14-21), yet Israel was told, “You shall not abhor an Edomite, for he is your brother” (Deuteronomy 23:7), and later prophets denounce Edom’s conduct toward Judah (Obadiah 1:10-14).',
      refs: ['Genesis 25:25', 'Genesis 25:30', 'Genesis 36:1', 'Genesis 36:8', 'Deuteronomy 2:4-5', 'Numbers 20:14-21', 'Deuteronomy 23:7', 'Obadiah 1:10-14']
    },
    {
      id: 'shepherds-contracts',
      title: 'Laban’s flock: a shepherd’s wages and risks',
      kind: 'social',
      confidence: 'medium',
      text: 'Jacob worked twenty years for Laban: fourteen for his two daughters and six for the flock (Genesis 31:41). When Jacob asked for wages, he proposed to take as his hire only the speckled and spotted goats and the black sheep, and Laban agreed (30:31-34). That same day Laban removed every such animal and gave them to his sons, who took them a three days’ journey away (30:35-36). Jacob later says Laban changed his wages ten times (31:7, 31:41). An older commentary notes that in the East sheep were mostly white and goats mostly dark, so the marked animals would have been few. Jacob describes a hired shepherd’s burden: “That which was torn of animals, I didn’t bring to you. I bore its loss. Of my hand you required it, whether stolen by day or stolen by night” (31:39). Other ancient law differs. The Code of Hammurabi (eighteenth century BC) fixed a herdsman’s wage and made him answer for losses from his neglect, but put losses to disease or wild beasts on the owner, and the Law of Moses says a keeper need not repay an animal that was torn, though he must repay one that was stolen (Exodus 22:12-13). By Jacob’s account, Laban held him to a stricter standard than either. Genesis describes the peeled rods (30:37-43), but Jacob himself credits God, who took away Laban’s livestock and gave it to him, as a dream showed (31:9-12).',
      refs: ['Genesis 30:31-36', 'Genesis 30:37-43', 'Genesis 31:7-12', 'Genesis 31:38-41', 'Exodus 22:12-13']
    },
    {
      id: 'oath-under-the-thigh',
      title: 'Swearing with a hand under the thigh',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Genesis shows an oath sworn with a hand under the other man’s thigh twice. Abraham has his servant do it before sending him to find a wife for Isaac, and the servant swears by the LORD, the God of heaven and the God of the earth, that he will not take a wife from the Canaanites (Genesis 24:2-4, 24:9). Jacob, near death, has Joseph do it before he promises not to bury him in Egypt (47:29-31). Scholars such as Driver, Speiser and Sarna read “thigh” as a polite word for the genitals, the source of descendants, and a translation handbook notes that in Genesis 46:26 and Exodus 1:5 the Hebrew speaks of sons coming out of a man’s “thigh,” which the World English Bible renders “direct offspring” and “body.” Why the gesture was used is not certain: scholars suggest that the oath bound the swearer’s descendants as well, or that it called down childlessness on a man who broke it.',
      refs: ['Genesis 24:2-9', 'Genesis 47:29-31', 'Genesis 46:26', 'Exodus 1:5']
    },
    {
      id: 'serpent-in-the-ancient-world',
      title: 'The serpent and ancient symbols',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Genesis presents the serpent as a creature the LORD God made, “more subtle than any animal of the field” (Genesis 3:1), who speaks to the woman and questions what God said (3:1-5). Serpents carried meaning across the ancient Near East. In Egypt the rearing cobra, the uraeus, was worn on the pharaoh’s crown as a sign of royal power and protection, while the giant serpent Apophis was the enemy of the sun god, driven back each night. Israel’s own story has a serpent image: the bronze serpent Moses made in the wilderness (Numbers 21:6-9) was later broken in pieces by King Hezekiah because the people had burned incense to it (2 Kings 18:4). Some scholars read Genesis 3 as a reply to such serpent symbolism, an idea offered as a proposal and not a settled finding. Genesis does not name Satan. Christian readers identify the serpent with the devil, drawing on Revelation 12:9, which calls the devil “the old serpent.”',
      refs: ['Genesis 3:1-5', 'Numbers 21:6-9', '2 Kings 18:4', 'Revelation 12:9']
    },
    {
      id: 'potiphars-house-and-prison',
      title: 'Potiphar’s house and the king’s prison',
      kind: 'political',
      confidence: 'medium',
      text: 'Genesis calls Potiphar “an officer of Pharaoh’s, the captain of the guard” (Genesis 39:1). The Hebrew behind “captain of the guard” is literally “chief of the slaughterers,” and some scholars read it as “chief of the cooks”; commentators generally take the post to be command of Pharaoh’s bodyguard, with charge of state prisoners, and one dictionary suggests something like chief of the state police. The word for “officer” can also mean “eunuch” in other texts, but since Potiphar is married (39:7), the Encyclopedia of the Bible argues that the older sense, a court official, fits better. Potiphar is an Egyptian name, commonly explained as “the one whom Re has given”; the exact form has not been found in Egyptian inscriptions. After Joseph is accused, Potiphar puts him in “the place where the king’s prisoners were bound” (39:20), and Genesis 40:3 puts the prison “in the house of the captain of the guard.” Genesis does not say that the captain of the guard in chapter 40 is Potiphar.',
      refs: ['Genesis 37:36', 'Genesis 39:1', 'Genesis 39:19-20', 'Genesis 40:3']
    },
    {
      id: 'asenath-and-on',
      title: 'Asenath, the priest of On and the sun god',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'Pharaoh gives Joseph “Asenath, the daughter of Potiphera priest of On” as his wife (Genesis 41:45). On is identified with the Egyptian city the Greeks called Heliopolis, “city of the sun,” the main centre of the worship of the sun god Re. In the New Kingdom its great temple of Re was second in size only to that of Amun at Thebes, and Re’s worship had been the state cult since the Fifth Dynasty. Joseph, who in Genesis serves the LORD, thus marries into a priestly family of one of Egypt’s most important cults. Asenath’s name is Egyptian; scholars commonly read it as “belonging to Neith,” a goddess, but other readings have been proposed and the reconstruction rests on comparable names. Genesis does not comment on the marriage or on her beliefs, and names her two sons, Manasseh and Ephraim, in the next verses (41:50-52).',
      refs: ['Genesis 41:45', 'Genesis 41:50-52', 'Genesis 46:20']
    },
    {
      id: 'tamar-and-levirate',
      title: 'Tamar and the duty to a dead brother’s name',
      kind: 'social',
      confidence: 'medium',
      text: 'When Er dies without a child, Judah tells his second son Onan to go to Tamar and “raise up offspring for your brother” (Genesis 38:8). Onan goes to her but will not give his brother a child, and Judah then sends Tamar home as a widow, promising her Shelah when he is grown and not keeping the promise (38:9, 38:11, 38:14). Israel’s law later turned the practice into a rule: if brothers live together and one dies without a son, his widow is not to marry outside the family, her husband’s brother is to take her, and the first son she bears carries the dead man’s name; a brother who refuses is shamed before the elders (Deuteronomy 25:5-10). Scholars call this levirate marriage, from the Latin for “husband’s brother.” Rules with some likeness are known from the Hittite and Middle Assyrian laws, though the sections cited and how close the likeness is are debated. A widow with no son had no one to provide for her or to keep her husband’s name, which is the weight behind Tamar’s actions. Ruth 4 has the same aim, to “raise up the name of the dead” (4:5, 4:10), though Boaz is not the dead man’s brother and scholars differ over how far Ruth follows Deuteronomy 25. In Jesus’ day the Sadducees could still pose a question built on this law (Matthew 22:24-28).',
      refs: ['Genesis 38:6-11', 'Genesis 38:14', 'Deuteronomy 25:5-10', 'Ruth 4:5', 'Ruth 4:10', 'Matthew 22:24-28']
    },
    {
      id: 'dinah-and-shechem',
      title: 'Shechem, Hamor’s people and Dinah',
      kind: 'social',
      confidence: 'medium',
      text: 'Before the story of Dinah, Jacob camps outside Shechem and buys the plot where he pitched his tent from the sons of Hamor, Shechem’s father, for a hundred pieces of money (Genesis 33:18-19). In Genesis 34 Shechem is both a man and a city. Hamor offers Jacob’s family a lasting arrangement, to give and take daughters in marriage, live together and trade in the land (34:8-10), and Shechem offers any price for Dinah (34:11-12). Jacob’s sons answer that they will agree if every male in the city is circumcised (34:13-17), and when the men are sore, Simeon and Levi attack the city (34:25-26). Jacob rebukes them for making him “odious” to the people of the land (34:30), and on his deathbed curses their anger (49:5-7). Archaeologists identify Shechem with Tell Balata, east of modern Nablus, where a walled Middle Bronze Age city stood in the early second millennium BC; the excavator G. E. Wright described its fortification as perhaps the most massive found in the country, and the dates of its phases are debated. Nothing found there names Jacob or Dinah. Joshua 24:32 records that Joseph’s bones were later buried at Shechem, in the plot Jacob bought.',
      refs: ['Genesis 33:18-19', 'Genesis 34:8-12', 'Genesis 34:25-26', 'Genesis 34:30', 'Genesis 49:5-7', 'Joshua 24:32']
    },
    {
      id: 'tribal-blessings-genesis-49',
      title: 'Jacob’s blessings on the twelve',
      kind: 'religious-practice',
      confidence: 'medium',
      text: 'In Genesis 49 the dying Jacob calls his sons to hear “that which will happen to you in the days to come” (49:1) and speaks over each in poetry. A father’s last words were taken as weighty: Isaac could not undo his blessing (Genesis 27:33), and Moses later blesses the tribes before his death (Deuteronomy 33:1). Reuben, the firstborn, loses his standing for what he did with Bilhah (49:3-4), and Chronicles says the birthright went to Joseph’s sons, though Judah became strongest (1 Chronicles 5:1-2). Simeon and Levi’s anger is cursed (49:5-7). Judah is a lion’s cub, and “the scepter will not depart from Judah” (49:10). Verse 10 is translated several ways: the King James Version has “until Shiloh come,” the New International Version “until he to whom it belongs shall come,” and the English Standard Version “until tribute comes to him.” Shiloh can be a place name (Joshua 18:1), a word for tribute, or a title of the one “to whom it belongs.” Jews and Christians have both, from early times, taken the verse to point to a coming ruler. Many Christians see it fulfilled in Jesus, reading it with Revelation 5:5, which calls him “the Lion who is of the tribe of Judah”; others take it to be about David’s dynasty and the kings of Judah, and scholars debate the Hebrew.',
      refs: ['Genesis 49:1', 'Genesis 49:3-4', 'Genesis 49:5-7', 'Genesis 49:8-12', 'Deuteronomy 33:1', '1 Chronicles 5:1-2', 'Joshua 18:1', 'Revelation 5:5']
    },
    {
      id: 'adopting-ephraim-and-manasseh',
      title: 'Jacob takes Joseph’s sons as his own',
      kind: 'social',
      confidence: 'low',
      text: 'When Joseph brings his sons to Jacob, Jacob says that Joseph’s two sons born in Egypt are his: “Ephraim and Manasseh, even as Reuben and Simeon, will be mine” (Genesis 48:5). Joseph’s line thereby becomes two tribes, each with a share like a son’s, which fits Jacob’s words that Joseph gets “one portion above your brothers” (48:22); the two later appear side by side as the house of Joseph (Joshua 17:17). One study Bible reads the scene as a formal adoption and compares an adoption text from Ugarit, about 1500 BC, in which a man adopts his grandson, a parallel first noted in an article by I. Mendelsohn (1959); scholars differ on how closely Genesis 48 follows such customs. The blessing puts the younger, Ephraim, ahead of the elder, Manasseh: Jacob crosses his hands so his right hand rests on Ephraim. Joseph protests, and Jacob explains that Ephraim will become greater than Manasseh (48:13-14, 48:17-19). Genesis often sets the younger ahead of the elder (25:23).',
      refs: ['Genesis 48:5-6', 'Genesis 48:13-19', 'Genesis 48:22', 'Joshua 17:17', 'Genesis 25:23']
    },
    {
      id: 'goshen-and-avaris',
      title: 'Goshen and the Asiatics of the eastern Delta',
      kind: 'geographic',
      confidence: 'medium',
      dateLabel: 'c. 1800 BC onward',
      text: 'Joseph settles his father and brothers “in the best of the land, in the land of Rameses” (Genesis 47:11), and elsewhere the place is called Goshen (45:10, 46:28-29, 47:6). Genesis gives no map location. Goshen is usually placed in the eastern Nile Delta, in or near the Wadi Tumilat (the Encyclopaedia Judaica), though some put it nearer Avaris, and its exact limits are uncertain. Avaris is the ancient name of Tell el-Dab‘a, where excavations show a community with material and cultural ties to the Levant living in the eastern Delta from the late Twelfth Dynasty onward. So Egypt’s own remains show families from the east settling in the Delta in these centuries, which fits the setting of Genesis 46-47, but no inscription names Jacob’s family and the dates are debated. How this settlement relates to Joseph’s date is discussed under “When was Joseph in Egypt?”.',
      refs: ['Genesis 45:10', 'Genesis 46:28-29', 'Genesis 47:6', 'Genesis 47:11']
    },
    {
      id: 'stairway-and-pillar-at-bethel',
      title: 'The stairway and the pillar at Bethel',
      kind: 'religious-practice',
      confidence: 'low',
      text: 'At Bethel Jacob dreams of a stairway set on the earth with its top reaching to heaven, and angels of God going up and down on it (Genesis 28:12). Some scholars hold that the Hebrew word often translated “ladder” means a stairway or ramp, and compare an Akkadian word for the stairway by which a god’s messenger goes between heaven and the netherworld in a Mesopotamian myth; one proposal links the image to the staged temple towers (ziggurats) of Mesopotamia, which were thought to join earth and heaven. Genesis itself says only that Jacob calls the place God’s house and “the gate of heaven” (28:17). In the morning he sets up the stone he had slept on as a pillar and pours oil on it, names the place Bethel (Hebrew for house of God), and vows to give God a tenth of all he is given (28:18-22); later he sets up another pillar there and pours a drink offering and oil on it (35:14). Israel’s law later forbids setting up a sacred stone that the LORD hates (Deuteronomy 16:22; some translations say “pillar”), and Genesis does not comment on Jacob’s. Jesus’ words to Nathanael about angels ascending and descending (John 1:51) echo the scene; how they are meant is read in different ways.',
      refs: ['Genesis 28:10-22', 'Genesis 35:14', 'Deuteronomy 16:22', 'John 1:51']
    }
  ];
  const api = { history };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
