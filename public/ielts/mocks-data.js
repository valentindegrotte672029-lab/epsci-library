/* Mock Test 1 — original practice material. Evidence markers: [[n]] … [[/n]] */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: 1,
  title: "Mock Test 1",
  topics: "Course enrolment · city farm · food waste · bioluminescence · the pencil · sleep & memory · boredom",
  listening: {
    parts: [
      {
        intro: "Part 1. You will hear a man phoning a community centre to enrol on a course. First, you have some time to look at questions 1 to 10.",
        speakers: { "Receptionist": "f", "Daniel": "m" },
        script: [
          ["Receptionist", "Good morning, Hillside Community Centre. How can I help?"],
          ["Daniel", "Hi. I'm calling about your evening courses. I'd like to sign up for the beginners' photography course, if there are still places."],
          ["Receptionist", "Let me check. We run that course twice a week. The Tuesday group is completely full, I'm afraid, but there are still a few places on [[1]]Wednesday[[/1]] evenings. It runs from seven till nine."],
          ["Daniel", "Wednesday's fine, actually. That suits me better anyway."],
          ["Receptionist", "Great. So can I take your name?"],
          ["Daniel", "Yes, it's Daniel [[2]]Marchetti[[/2]]. That's M, A, R, C, H, E, double T, I."],
          ["Receptionist", "Thank you. And your address?"],
          ["Daniel", "It's Flat 4, 27 [[3]]Ashby[[/3]] Road. That's A, S, H, B, Y."],
          ["Receptionist", "Ashby Road. That's in Kingsford, isn't it?"],
          ["Daniel", "That's right. And the postcode is [[4]]K, F, seven, two, L, D[[/4]]."],
          ["Receptionist", "K F 7, 2 L D. And a contact number?"],
          ["Daniel", "My mobile is oh seven nine three one, four four eight, two oh five."],
          ["Receptionist", "Lovely. Can I ask how you heard about the course? We're trying to find out which of our adverts work best."],
          ["Daniel", "I think I first saw something on your website. No, actually, it was a [[5]]leaflet[[/5]] I picked up in the library. That's what made me phone."],
          ["Receptionist", "That's useful to know. Now, the fee. The standard price for the ten weeks is ninety-five pounds, but as you live in Kingsford you qualify for the residents' rate, which is [[6]]eighty pounds[[/6]]."],
          ["Daniel", "Oh, that's good. Do I need to buy any equipment?"],
          ["Receptionist", "You'll need a camera, of course, but a basic one is fine. Most people ask about tripods, but we've got plenty of those you can borrow. The one thing everyone forgets is a [[7]]memory card[[/7]], so please bring your own. We can't lend those out."],
          ["Daniel", "Right, I'll make a note of that."],
          ["Receptionist", "The course is normally held in the main hall, but it's being repainted at the moment, so for the first session you'll be in Room [[8]]G4[[/8]]. That's on the ground floor, next to the café."],
          ["Daniel", "G4. OK. Is there parking at the centre?"],
          ["Receptionist", "There is. It's pay and display during the day, but it's free after [[9]]half past six[[/9]] in the evening, so you shouldn't have to pay."],
          ["Daniel", "Perfect. And how do I pay the fee? Can I pay by card when I arrive?"],
          ["Receptionist", "Normally, yes, but our card machine isn't working this month, and we don't accept cash any more, so we're asking everyone to pay by [[10]]bank transfer[[/10]]. I'll email you the details."],
          ["Daniel", "That's fine. Thanks very much for your help."],
          ["Receptionist", "You're welcome. See you on Wednesday."]
        ],
        groups: [
          { type: "gap", qs: [1, 10], instr: "Complete the form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
            title: "Hillside Community Centre: course enrolment",
            lines: ["Course: Digital photography for beginners", "Day: {1} evenings, 7–9 pm", "Name: Daniel {2}", "Address: Flat 4, 27 {3} Road, Kingsford", "Postcode: {4}", "Phone: 07931 448 205", "Heard about the course from: a {5}", "Fee (residents' rate): £{6}", "Must bring own: {7}", "First session in: Room {8}", "Parking is free after: {9} pm", "Payment by: {10}"],
            ans: { 1: ["wednesday", "wednesdays"], 2: ["marchetti"], 3: ["ashby"], 4: ["kf7 2ld"], 5: ["leaflet"], 6: ["80", "80.00"], 7: ["memory card", "memory cards"], 8: ["g4"], 9: ["6.30", "6:30", "18.30", "18:30", "half past six"], 10: ["bank transfer", "transfer"] } }
        ]
      },
      {
        intro: "Part 2. You will hear the volunteer coordinator at a city farm talking to a group of new volunteers. First, you have some time to look at questions 11 to 20.",
        speakers: { "Helen": "f" },
        script: [
          ["Helen", "Good morning, everyone, and welcome to Greenfield City Farm. My name's Helen Carter, and I coordinate the volunteer programme here. Before we head outside, I'd like to give you some background and explain how the next few weeks will work."],
          ["Helen", "The farm opened in 1987 on land that had once been a railway goods yard. Many people assume it was set up by the city council, but in fact [[11]]it was started by a group of local parents who wanted their children to see where food comes from[[/11]]. The council only became involved ten years later, when it began funding our school visits."],
          ["Helen", "These days we get about forty thousand visitors a year. Our farm shop is popular, and our weekend courses in things like cheese-making sell out quickly, but [[12]]the main reason people come is still the animals, especially the goats and the pigs[[/12]]."],
          ["Helen", "Now, a few practical points. We don't ask for any previous experience, because we'll train you. And we're flexible about hours: some people come for a whole day, others just for a morning. [[13]]What we do ask is that you stay with us for at least three months[[/13]], because the training takes time and we want to get something back for it."],
          ["Helen", "Clothing. Please don't come in trainers, even old ones. [[14]]In any area with animals, you must wear proper boots[[/14]]. We have a few spare pairs, but it's best to bring your own. Wear something you don't mind getting dirty. We'll give you a fleece with the farm logo on it, but you'll need your own waterproof jacket."],
          ["Helen", "Your first day will be mostly about health and safety. [[15]]Before you do anything else, you'll complete a two-hour safety course in our classroom[[/15]]. Then, from your second visit, you'll work alongside one of our experienced volunteers. Our vet comes in on Thursdays, so you may meet her later on."],
          ["Helen", "Right, let me tell you about the different areas where you'll be working. Starting with the goat barn: the goats are fed by our staff, because their diet is quite specialised, so [[16]]in the barn your job will be to keep the milking equipment clean[[/16]]."],
          ["Helen", "Next to the barn is the market garden. Some of you may be hoping to do the harvesting, but that's done by our gardener. [[17]]What we really need help with is getting seeds and young plants into the ground[[/17]], especially in spring."],
          ["Helen", "Then there's the farm shop. You won't be working on the till, because that's done by paid staff. But [[18]]visitors often have questions about the farm, and that's where you come in: answering their questions and showing people around[[/18]]."],
          ["Helen", "The poultry house is very popular with volunteers. You might expect to be feeding the chickens, but they have automatic feeders now. [[19]]Instead, you'll go round twice a day gathering the eggs[[/19]]."],
          ["Helen", "And finally, the picnic meadow. That's mostly looked after by the council. But we've had problems with the goats escaping into it, so [[20]]we need people to help fix the fencing around it[[/20]]. OK, any questions before we go outside?"]
        ],
        groups: [
          { type: "mcq", qs: [11, 15], instr: "Choose the correct letter, A, B or C.", items: [
            { n: 11, q: "Who originally set up the farm?", o: ["the city council", "a group of parents", "a railway company"], a: "B" },
            { n: 12, q: "What do most visitors come to the farm for?", o: ["to buy produce", "to see the animals", "to attend courses"], a: "B" },
            { n: 13, q: "Volunteers are required to", o: ["work at least one full day a week.", "commit to a minimum of three months.", "have previous experience with animals."], a: "B" },
            { n: 14, q: "What does Helen say about clothing?", o: ["The farm provides waterproof jackets.", "Volunteers may wear old trainers.", "Boots must be worn in animal areas."], a: "C" },
            { n: 15, q: "On their first day, volunteers will", o: ["work with an experienced volunteer.", "complete a safety course.", "meet the farm's vet."], a: "B" }
          ] },
          { type: "match", qs: [16, 20], instr: "What will volunteers do in each area of the farm? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.",
            optsTitle: "Jobs",
            opts: [["A", "feeding animals"], ["B", "cleaning equipment"], ["C", "helping visitors"], ["D", "selling produce"], ["E", "planting"], ["F", "repairing fences"], ["G", "collecting eggs"]],
            items: [ { n: 16, q: "Goat barn", a: "B" }, { n: 17, q: "Market garden", a: "E" }, { n: 18, q: "Farm shop", a: "C" }, { n: 19, q: "Poultry house", a: "G" }, { n: 20, q: "Picnic meadow", a: "F" } ] }
        ]
      },
      {
        intro: "Part 3. You will hear two students, Maya and Tom, discussing a presentation they are preparing on food waste. First, you have some time to look at questions 21 to 30.",
        speakers: { "Maya": "f", "Tom": "m" },
        script: [
          ["Maya", "So, Tom, we should probably talk about the survey before we write up the method section. I was a bit disappointed with it, to be honest."],
          ["Tom", "Me too. We actually got more responses than I expected, over a hundred and twenty, so numbers weren't the problem."],
          ["Maya", "No. And it only took about five minutes to fill in, so I don't think people gave up halfway. [[21]]The real issue was that several of the questions could be read in two different ways[[/21]]. Question four especially. People didn't know whether we meant food they threw away or food that had gone off."],
          ["Tom", "True. [[22]]And because we only sent it round the university, everyone who answered was a student[[/22]], so we can't really say anything about families."],
          ["Maya", "Exactly. We'll have to mention that as a limitation."],
          ["Tom", "Anyway, I know some people thought we should have looked at restaurants instead of supermarkets."],
          ["Maya", "Remind me why you were so keen on supermarkets?"],
          ["Tom", "Well, partly it was because there's more published data on them. But mostly it's that [[23]]I worked in one for two years, so I'd seen how much was thrown out with my own eyes[[/23]]."],
          ["Maya", "And the interview with the store manager was really useful. I expected him to be defensive about the waste, but he was surprisingly open."],
          ["Tom", "He was. What did you find most surprising, though?"],
          ["Maya", "Honestly, [[24]]that they're not allowed to give away food that's past its use-by date, even to charities[[/24]]. I'd assumed they could donate all of it."],
          ["Tom", "Right. So what do we say is the main cause? Customers?"],
          ["Maya", "I'd thought it was customers being fussy about appearance, not buying bent carrots and so on. But after the interview, I'm not so sure."],
          ["Tom", "No. He said the biggest single factor was [[25]]ordering too much stock, because managers are afraid of running out and empty shelves look bad[[/25]]."],
          ["Maya", "I agree that's the main one."],
          ["Tom", "How shall we present the figures? I was going to do a pie chart."],
          ["Maya", "There are too many categories for a pie chart. A table would show the exact numbers."],
          ["Tom", "But tables are hard to read on a slide. [[26]]What about a bar chart comparing the different types of food? That would make the differences really clear.[[/26]]"],
          ["Maya", "Fine, let's go with that."],
          ["Tom", "OK, now let's go through the sections of the presentation. The introduction is nearly three minutes at the moment."],
          ["Maya", "[[27]]That's too long. We should cut it down to one minute: just the key statistic and our research question.[[/27]]"],
          ["Tom", "Then there's the section on the history of food labelling."],
          ["Maya", "It's interesting, but I'm not sure it's relevant."],
          ["Tom", "I think we need something about labels, because best-before and use-by dates confuse people."],
          ["Maya", "True, but the history doesn't help with that. [[28]]Let's take it out altogether[[/28]] and explain the two labels when we discuss the survey."],
          ["Tom", "Agreed. What about the interview findings?"],
          ["Maya", "[[29]]That's our strongest part. I wouldn't change anything there.[[/29]]"],
          ["Tom", "And the recommendations. At the moment they're quite general, like reduce over-ordering."],
          ["Maya", "[[30]]We need some real examples of stores that have done it successfully.[[/30]] There was that French chain we read about."],
          ["Tom", "Good idea. I'll look that up tonight."]
        ],
        groups: [
          { type: "multi", qs: [21, 22], instr: "Choose TWO letters, A–E.", q: "Which TWO problems did the students have with their survey?",
            o: ["Too few people responded.", "Some questions were unclear.", "All the respondents were students.", "It took too long to complete.", "Some answers were invented."], a: ["B", "C"] },
          { type: "mcq", qs: [23, 26], instr: "Choose the correct letter, A, B or C.", items: [
            { n: 23, q: "What was Tom's main reason for focusing on supermarkets?", o: ["There was more published data on them.", "He had personal experience of the problem.", "Restaurants refused to take part."], a: "B" },
            { n: 24, q: "What surprised Maya about the interview with the store manager?", o: ["He was unwilling to discuss waste.", "Some food cannot legally be donated.", "The store gives all its waste to charity."], a: "B" },
            { n: 25, q: "The students agree that the main cause of supermarket waste is", o: ["customers rejecting imperfect products.", "stores ordering too much.", "poor storage conditions."], a: "B" },
            { n: 26, q: "How will the students present their data?", o: ["in a pie chart", "in a table", "in a bar chart"], a: "C" }
          ] },
          { type: "match", qs: [27, 30], instr: "What do the students decide to do with each section of their presentation? Choose FOUR answers from the box and write the correct letter, A–E.",
            optsTitle: "Decisions",
            opts: [["A", "shorten it"], ["B", "add more examples"], ["C", "move it to the end"], ["D", "remove it completely"], ["E", "keep it as it is"]],
            items: [ { n: 27, q: "Introduction", a: "A" }, { n: 28, q: "History of food labelling", a: "D" }, { n: 29, q: "Interview findings", a: "E" }, { n: 30, q: "Recommendations", a: "B" } ] }
        ]
      },
      {
        intro: "Part 4. You will hear a lecture about bioluminescence. First, you have some time to look at questions 31 to 40.",
        speakers: { "Lecturer": "f" },
        script: [
          ["Lecturer", "Good morning. Today I'm going to talk about bioluminescence: the ability of living things to produce their own light. It's something that has fascinated people for centuries. Aristotle wrote about glowing fish, and sailors have long described seas that seemed to shine at night."],
          ["Lecturer", "So what exactly is it? Bioluminescence is light produced by a [[31]]chemical[[/31]] reaction that takes place inside an organism. In most cases, a compound called luciferin reacts with oxygen, helped by an enzyme. What's remarkable is how efficient this process is. When an old-fashioned light bulb is switched on, much of the energy is wasted, but in bioluminescence almost none of it is lost as [[32]]heat[[/32]]. That's why it's often called cold light."],
          ["Lecturer", "Where do we find it? Overwhelmingly, in the sea. A study off the coast of California found that around three quarters of the animals living in the deep ocean were able to produce light. And if you could see them, you'd notice that most of that light is [[33]]blue[[/33]]. That isn't an accident: blue light travels further through water than any other colour, so it's the most useful."],
          ["Lecturer", "Animals use light in a variety of ways. One of the cleverest is camouflage. You might think a light would make an animal easier to see, but consider the hatchetfish. A predator swimming below it looks up and sees the fish's shadow against the faint light from the surface. So the hatchetfish produces light along its [[34]]underside[[/34]], which matches the light from above and makes its shadow disappear."],
          ["Lecturer", "Light can also be used for hunting. The anglerfish has a long spine on its head with a glowing tip, which works as a lure to attract [[35]]prey[[/35]]. Small fish swim towards it, thinking it's food, and are swallowed."],
          ["Lecturer", "And it can be used for defence. Some species of squid, when attacked, release a glowing [[36]]cloud[[/36]] instead of black ink, which confuses the predator for long enough for the squid to escape."],
          ["Lecturer", "On land, bioluminescence is much rarer. The best-known example is the firefly. Fireflies flash in patterns that are specific to their species, and the main purpose of these signals is to find a [[37]]mate[[/37]]. In some species, though, females copy the signals of other species in order to attract males, and then eat them."],
          ["Lecturer", "In New Zealand, there are caves whose ceilings are covered with thousands of tiny lights. These are glow-worms, which are actually the larvae of a type of fly. Each larva hangs down long, sticky [[38]]threads[[/38]], and the light attracts small flying insects, which become trapped."],
          ["Lecturer", "Certain fungi also glow, which puzzled scientists for a long time. One theory, supported by recent experiments, is that the light attracts insects, which then carry the fungus's [[39]]spores[[/39]] to new places."],
          ["Lecturer", "Finally, bioluminescence has become extremely important in science. A protein taken from a jellyfish that glows green can be attached to other molecules, and this has allowed researchers to track [[40]]cells[[/40]] inside the body, for example to watch how cancer spreads. The scientists who developed this technique were awarded the Nobel Prize in Chemistry in 2008."]
        ],
        groups: [
          { type: "gap", qs: [31, 40], instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", title: "Bioluminescence",
            lines: ["## What it is", "- light produced by a {31} reaction inside a living thing", "- called ‘cold light’ because very little energy is lost as {32}", "## In the ocean", "- about three quarters of deep-sea animals produce light", "- most marine light is {33} because it travels furthest in water", "- hatchetfish: light on its {34} hides its shadow from predators below", "- anglerfish: a glowing lure attracts {35}", "- some squid: release a glowing {36} to confuse attackers", "## On land", "- fireflies: flash patterns used to find a {37}", "- glow-worms in New Zealand: light draws insects onto sticky {38}", "- fungi: light may attract insects that spread their {39}", "## In science", "- a green jellyfish protein lets researchers track {40} inside the body"],
            ans: { 31: ["chemical"], 32: ["heat"], 33: ["blue"], 34: ["underside", "undersides"], 35: ["prey"], 36: ["cloud"], 37: ["mate", "partner"], 38: ["threads", "thread"], 39: ["spores"], 40: ["cells"] } }
        ]
      }
    ]
  },
  reading: {
    passages: [
      {
        title: "The humble pencil",
        sub: "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
        paras: [
          "Few objects are as ordinary, or as overlooked, as the pencil. Billions are made every year, and most of us own several without ever thinking about where they came from. Yet the pencil has a surprisingly eventful history, involving shepherds, smugglers, a war and a long-running legal dispute.",
          "The story begins in the sixteenth century in Borrowdale, a valley in the north-west of England, where an unusually large and pure deposit of graphite was discovered. According to local accounts, the material was first found after a storm uprooted a tree, although there is no reliable record of this. [[1]]What is certain is that local shepherds soon began using lumps of the soft black substance to mark their sheep.[[/1]] At the time, nobody understood what graphite was. [[2]]Because it left a grey trace similar to that of lead, people assumed it was a form of that metal[[/2]], and called it ‘plumbago’, meaning ‘lead ore’. The name stuck: even today, the core of a pencil is commonly called its ‘lead’, though it contains none.",
          "The Borrowdale graphite proved valuable for more than writing. It was used to line the [[8]]moulds[[/8]] in which cannonballs were made, which gave it military importance. [[3]]The English Crown took control of the mine, which was opened for only a few weeks each year to keep prices high[[/3]], and armed guards searched the miners as they left work. Despite these precautions, a lively trade in stolen graphite developed, and an Act of Parliament in 1752 made its theft a serious [[9]]crime[[/9]].",
          "Early pencils were simply sticks of graphite wrapped in string or sheepskin to keep fingers clean. Craftsmen in Italy are generally credited with the idea of placing the graphite inside a wooden holder, and [[5]]the method of gluing two grooved halves of wood around a strip of graphite was being used by the 1660s in Nuremberg, Germany[[/5]], which became a major centre of pencil manufacturing.",
          "The next breakthrough came from France. In the 1790s, France was at war with Britain and could no longer obtain English graphite. The French government asked Nicolas-Jacques Conté, an engineer and inventor, to find an alternative. In 1795 Conté patented a process in which powdered graphite was mixed with [[10]]clay[[/10]], formed into rods and fired in a kiln. This had a far-reaching consequence. [[6]]By changing the proportion of clay, manufacturers could make pencils that were harder or softer, producing lighter or darker lines.[[/6]] The system of grading pencils by hardness, including the familiar ‘HB’, developed from this discovery. Crucially, it also meant that lower-quality graphite could now be used, ending England's monopoly.",
          "In the United States, pencil-making developed during the nineteenth century. One of the early manufacturers was the father of the writer Henry David Thoreau, and Thoreau himself worked in the family business, designing improved [[11]]machinery[[/11]].",
          "Today most pencils in North America are painted yellow, a tradition with an unexpected origin. In the 1890s, the Austro-Hungarian company Koh-i-Noor launched a premium pencil painted bright yellow. The colour was chosen because it was associated both with China, which was believed to produce the finest graphite, and with luxury. Competitors quickly copied the colour so that their own products would also appear to be of high [[12]]quality[[/12]].",
          "The final element of the modern pencil, the eraser on the end, arrived in 1858, when an American named Hymen Lipman received a patent for attaching a rubber to a pencil. He later sold the patent for a large sum. However, in 1875 the US Supreme Court declared it invalid, ruling that Lipman had simply combined two existing [[13]]objects[[/13]] without creating anything new. Perhaps for this reason, pencils sold in Europe are still often made without erasers."
        ],
        groups: [
          { type: "tfng", variant: "tfng", qs: [1, 7], instr: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE or NOT GIVEN.", items: [
            { n: 1, s: "Shepherds in Borrowdale used graphite to identify their sheep.", a: "T" },
            { n: 2, s: "People in the sixteenth century correctly identified graphite as a type of lead.", a: "F" },
            { n: 3, s: "The Borrowdale mine was kept open all year round to meet demand.", a: "F" },
            { n: 4, s: "Miners caught stealing graphite were usually sent to prison.", a: "NG", why: "The passage says theft became a serious crime, but it never mentions what happened to miners who were caught." },
            { n: 5, s: "Enclosing graphite between two glued pieces of wood was already practised in Germany by the 1660s.", a: "T" },
            { n: 6, s: "Conté's method made it possible to produce pencils of different hardness.", a: "T" },
            { n: 7, s: "Conté received a large reward from the French government for his invention.", a: "NG", why: "We are told the government asked Conté to find an alternative, but nothing about any reward." }
          ] },
          { type: "gap", qs: [8, 13], instr: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.", title: "The development of the pencil",
            lines: ["- 1500s: Borrowdale graphite also used to line {8} for making cannonballs", "- 1752: stealing graphite became a serious {9}", "- 1795: Conté combined powdered graphite with {10}", "- 1800s: Thoreau designed better {11} for his family's company", "- 1890s: yellow paint suggested high {12}", "- 1875: eraser patent cancelled because Lipman had only combined existing {13}"],
            ans: { 8: ["moulds", "molds"], 9: ["crime"], 10: ["clay"], 11: ["machinery"], 12: ["quality"], 13: ["objects"] } }
        ]
      },
      {
        title: "Sleep on it: how the brain processes memories at night",
        sub: "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.",
        lettered: true,
        paras: [
          ["A", "We spend roughly a third of our lives asleep, and for most of history this time was regarded as a kind of pause, a period in which the body rested and the mind simply switched off. Over the past century, however, researchers have built up a very different picture. Sleep, it now seems, is an active state in which the brain performs essential work, and one of its most important tasks is the processing of memories."],
          ["B", "Some of the earliest evidence came from a modest experiment published in 1924 by two American psychologists, John Jenkins and Karl Dallenbach. They asked two participants to memorise lists of nonsense syllables and then tested them after intervals of up to eight hours, during which the participants either slept or carried on with their normal daily activities. Recall was consistently better after sleep. [[20]]Jenkins and Dallenbach concluded that forgetting is not simply a matter of memories fading over time; rather, it results largely from interference by the new information we encounter while awake.[[/20]] Sleep, in this view, protected memories by temporarily shutting out the world."],
          ["C", "Later research showed that sleep is not a single state. Each night we pass several times through a cycle that includes deep, slow-wave sleep and rapid eye movement (REM) sleep, the stage most associated with vivid dreams. These stages appear to make different contributions. [[24]]During slow-wave sleep, information seems to be transferred from the hippocampus, a region that acts as a temporary store, to the cortex, where it can be kept for the long term.[[/24]] [[25]]REM sleep, by contrast, may help the brain to combine pieces of information that at first appear to be unrelated.[[/25]]"],
          ["D", "The most striking support for the idea that the brain actively works on memories during sleep came from studies of rats. In 1994, Matthew Wilson and Bruce McNaughton recorded the activity of individual neurons in the hippocampus while rats explored a maze. Particular cells fired when an animal was in particular places, producing a distinctive sequence as it ran along a route. [[22]]When the rats later slept, the same cells fired again in a similar order, as though the animals were replaying their journey.[[/22]] Similar replay has since been detected in humans using brain imaging."],
          ["E", "If sleep merely preserved memories, it would be useful enough. But there is evidence that it can also transform them. In a study published in 2004, Ullrich Wagner and colleagues at the University of Lübeck in Germany gave volunteers a mathematical task that could be solved much faster by using a hidden rule. [[23]]After a night's sleep, 59 per cent of participants discovered the rule, compared with around 23 per cent of those who had spent the same amount of time awake.[[/23]] Sleep, the researchers suggested, had restructured the information in a way that made new insights possible."],
          ["F", "Sleep matters before learning, too. In a 2007 experiment led by Matthew Walker, then at Harvard Medical School, one group of participants was kept awake all night while another slept normally. The next day, both groups were asked to learn a series of pictures. [[21]]The sleep-deprived group was around 40 per cent worse at forming new memories[[/21]], and brain scans showed reduced activity in the hippocampus. Walker compared the effect to an email inbox that is full: without sleep, there is simply no room for new information."],
          ["G", "These findings have obvious implications for students. Staying up all night to revise, a common practice before examinations, may be counterproductive, since it deprives the brain of the very process that secures what has been learned. Short daytime naps have also been shown to improve memory in some studies. Researchers are careful, however, not to overstate their case. People differ considerably in how much sleep they need, and [[26]]sleep strengthens what has already been studied: it is not a substitute for practice.[[/26]]"]
        ],
        groups: [
          { type: "match", qs: [14, 19], instr: "Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings below.", optsTitle: "List of headings", roman: true,
            opts: [["i", "Advice for learners, with a warning"], ["ii", "An early experiment suggests sleep protects memories"], ["iii", "How memories are lost with age"], ["iv", "Evidence of the brain rehearsing during sleep"], ["v", "The role of diet in memory"], ["vi", "Not all sleep is the same"], ["vii", "Sleep and creative problem-solving"], ["viii", "The cost of missing sleep before learning"], ["ix", "Why scientists disagree about dreaming"]],
            items: [ { n: 14, q: "Paragraph B", a: "ii", p: "B" }, { n: 15, q: "Paragraph C", a: "vi", p: "C" }, { n: 16, q: "Paragraph D", a: "iv", p: "D" }, { n: 17, q: "Paragraph E", a: "vii", p: "E" }, { n: 18, q: "Paragraph F", a: "viii", p: "F" }, { n: 19, q: "Paragraph G", a: "i", p: "G" } ] },
          { type: "match", qs: [20, 23], instr: "Match each finding with the correct researcher or researchers, A–D. You may use any letter more than once.", optsTitle: "Researchers",
            opts: [["A", "Jenkins and Dallenbach"], ["B", "Wilson and McNaughton"], ["C", "Wagner and colleagues"], ["D", "Walker and colleagues"]],
            items: [ { n: 20, q: "Forgetting may be caused by new experiences rather than by the passing of time.", a: "A" }, { n: 21, q: "A lack of sleep reduces the ability to store new information.", a: "D" }, { n: 22, q: "Patterns of brain activity recorded during learning are repeated during sleep.", a: "B" }, { n: 23, q: "Sleep can make people more likely to notice a hidden pattern.", a: "C" } ] },
          { type: "gap", qs: [24, 26], instr: "Complete the summary using the list of words, A–H, below. Write the correct letter, A–H.", box: [["A", "hippocampus"], ["B", "emotions"], ["C", "unrelated"], ["D", "practice"], ["E", "dreams"], ["F", "muscles"], ["G", "similar"], ["H", "caffeine"]],
            lines: ["Deep sleep appears to move information from the {24} to the cortex for long-term storage, while REM sleep may help people connect apparently {25} ideas. However, sleep cannot take the place of {26}."],
            ans: { 24: ["a"], 25: ["c"], 26: ["d"] } }
        ]
      },
      {
        title: "In praise of boredom",
        sub: "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
        paras: [
          "Boredom has a bad reputation. It is usually described as an unpleasant state to be escaped as quickly as possible, and modern technology has made escape easier than ever. A smartphone offers an endless supply of distraction, so that the empty minutes spent waiting for a bus or standing in a queue need never be experienced at all. Yet a growing body of research suggests that in eliminating boredom we may be losing something of value.",
          "Psychologists define boredom as the uncomfortable feeling of wanting, but being unable, to engage in satisfying activity. It is not the same as having nothing to do; a person can be busy and bored at the same time, as anyone who has sat through a long meeting will know. Nor is it the same as apathy. [[27]]Apathetic people do not care whether they are engaged or not, whereas bored people care very much[[/27]], and that is precisely what makes boredom unpleasant.",
          "It is this discomfort, some researchers argue, that gives boredom its purpose. [[36]]In the same way that pain warns us of physical harm, boredom may signal that our current activity is not meeting our needs[[/36]] and push us to look for something better. [[28]]On this view, the problem is not boredom itself but the way we now respond to it: instead of changing what we are doing, we reach for a screen, which removes the feeling without addressing its cause.[[/28]]",
          "There is also evidence that boredom can stimulate creativity. In a frequently cited study, researchers at the University of Central Lancashire asked one group of participants to copy numbers from a telephone directory for fifteen minutes, a deliberately tedious task, before asking them to think of as many uses as possible for a pair of plastic cups. [[29]]A second group was given the creative task without first being bored. The bored participants came up with more ideas,[[/29]] [[37]]and the effect was even stronger when participants were asked to read the numbers rather than write them.[[/37]] The researchers suggested that boredom encourages the mind to wander, and that [[38]]daydreaming allows connections to form that would not occur during focused thought[[/38]].",
          "I would be cautious, however, about overstating these findings. [[32]]Laboratory experiments of this kind measure a narrow type of creativity over a short period, and it is a long way from inventing uses for a cup to writing a novel or solving a scientific problem.[[/32]] Moreover, boredom is not always harmless. [[39]]Chronic boredom has been linked to a range of problems, from overeating to risk-taking[[/39]], [[33]]and it would be foolish to suggest that people who are bored much of the time should simply learn to enjoy it[[/33]].",
          "What, then, should we conclude? [[34]]I would argue that the occasional experience of boredom is necessary, and that children in particular need opportunities to be bored.[[/34]] [[40]]When every gap in a child's day is filled with organised activities or entertainment, the child never has to discover what he or she actually wants to do.[[/40]] [[35]]Parents who see it as their job to keep children constantly occupied may be doing them a disservice[[/35]], however good their intentions.",
          "For adults, the lesson is less about seeking boredom than about tolerating it. [[30]]The next time you find yourself with nothing to do for a few minutes, it may be worth leaving your phone in your pocket and seeing where your thoughts go.[[/30]] The result may not be a brilliant idea. But it might be the first step towards understanding what you really want to be doing, and that, in the end, is what boredom is for."
        ],
        groups: [
          { type: "mcq", qs: [27, 30], instr: "Choose the correct letter, A, B, C or D.", items: [
            { n: 27, q: "According to the writer, boredom differs from apathy because bored people", o: ["have nothing to do.", "want to be engaged in something.", "are usually busy.", "do not care about their activities."], a: "B" },
            { n: 28, q: "What is the writer's main point in the third paragraph?", o: ["Boredom is as harmful as physical pain.", "People rarely notice when they are bored.", "Reaching for a screen stops boredom doing its job.", "Boredom should be treated as a medical problem."], a: "C" },
            { n: 29, q: "The Central Lancashire study found that participants", o: ["who did a dull task first produced more ideas.", "who read the directory were the least creative.", "worked faster with plastic cups than with paper.", "preferred copying numbers to reading them."], a: "A" },
            { n: 30, q: "What does the writer recommend adults do?", o: ["deliberately seek out boring situations", "accept short periods of boredom", "plan their free time more carefully", "use their phones less at work"], a: "B" }
          ] },
          { type: "tfng", variant: "ynng", qs: [31, 35], instr: "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO or NOT GIVEN.", items: [
            { n: 31, s: "Smartphones were designed specifically to prevent boredom.", a: "NG", why: "The writer says smartphones make escape from boredom easy, but says nothing about why they were designed." },
            { n: 32, s: "The results of laboratory studies on boredom and creativity should be treated with caution.", a: "Y" },
            { n: 33, s: "People who are frequently bored should learn to enjoy the feeling.", a: "N" },
            { n: 34, s: "Children should sometimes be allowed to experience boredom.", a: "Y" },
            { n: 35, s: "Parents who keep their children constantly busy are acting in their best interests.", a: "N" }
          ] },
          { type: "match", qs: [36, 40], instr: "Complete each sentence with the correct ending, A–H.", optsTitle: "Endings",
            opts: [["A", "allows the mind to form new connections."], ["B", "may stop children discovering what they want to do."], ["C", "produced an even stronger effect."], ["D", "is most common in people with demanding jobs."], ["E", "can signal that our situation is not satisfying us."], ["F", "helps people concentrate on difficult tasks."], ["G", "has been linked to unhealthy behaviour."], ["H", "was less effective than copying."]],
            items: [ { n: 36, q: "Like pain, boredom", a: "E" }, { n: 37, q: "In the Central Lancashire study, reading the numbers instead of writing them", a: "C" }, { n: 38, q: "According to the researchers, daydreaming", a: "A" }, { n: 39, q: "Chronic boredom", a: "G" }, { n: 40, q: "Filling every moment of a child's day", a: "B" } ] }
        ]
      }
    ]
  },
  writing: {
    t1: {
      text: "The chart below shows the percentage of journeys made by different forms of transport in Brightwater city in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      chart: { type: "bar", title: "Share of journeys by mode of transport, Brightwater (%)", cats: ["Car", "Bus", "Bicycle", "Walking", "Train"], series: [{ name: "2000", v: [62, 18, 5, 12, 3] }, { name: "2020", v: [48, 15, 17, 14, 6] }], max: 70, unit: "%" },
      keys: ["Overview: the car stayed the most common mode in both years, but its share fell sharply.", "Cycling showed the biggest change, more than tripling from 5% to 17%.", "By 2020 cycling had overtaken the bus (15%), which fell slightly from 18%.", "Walking (12% to 14%) and train (3% to 6%) rose modestly; the train remained the least used.", "Group: big changes (car, bicycle) in one paragraph, smaller changes (bus, walking, train) in the other."]
    },
    t2: {
      text: "Some people believe that unpaid community service, such as helping at a charity or improving local parks, should be a compulsory part of high school programmes. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
      type: "Opinion",
      plan: ["State your position clearly in the introduction (for example: largely agree, provided the hours are limited).", "Body 1: develops responsibility and empathy; real-world skills such as teamwork and organisation; example of a student helping at a food bank.", "Body 2 (or concession): compulsion may reduce motivation and add pressure; reply that flexible choice of activity solves much of this.", "Conclusion: restate the position and the condition."]
    }
  },
  speaking: {
    p1: [["Your studies", ["What are you studying at the moment?", "Why did you choose that subject?", "What do you enjoy most about your studies?", "Do you prefer studying alone or with other people?"]],
         ["Photography", ["Do you like taking photos?", "What do you usually take photos of?", "Do you prefer taking photos with a phone or a camera?", "Do you ever print your photos?"]]],
    p2: { title: "Describe a time when you learned something new outside school or work.", pts: ["what you learned", "when and where you learned it", "who helped you learn it"], exp: "and explain how you felt about learning it." },
    p3: ["What kinds of things do adults like to learn in their free time?", "Is it easier for children or for adults to learn new skills? Why?", "Should employers pay for their staff to learn new skills?", "How might technology change the way people learn in the future?", "Do you think people learn more from success or from failure?"]
  }
});

/* Mock Test 2 — original practice material. Evidence markers: [[n]] … [[/n]] */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: 2,
  title: "Mock Test 2",
  topics: "Holiday letting · summer festival · urban bird survey · desert cooling · the bicycle · rewilding · machine creativity",
  listening: {
    parts: [
      {
        intro: "Part 1. You will hear a woman phoning a holiday letting agency. First, you have some time to look at questions 1 to 10.",
        speakers: { "Agent": "m", "Rachel": "f" },
        script: [
          ["Agent", "Good afternoon, Seaview Holiday Lets, Mark speaking."],
          ["Rachel", "Hello. I'm interested in renting one of your apartments in August, and I wanted to check what's available."],
          ["Agent", "Of course. Can I start with your name?"],
          ["Rachel", "Yes, it's Rachel [[1]]Thornbury[[/1]]. T, H, O, R, N, B, U, R, Y."],
          ["Agent", "Thank you, Ms Thornbury. And how many people would be staying?"],
          ["Rachel", "There'll be two adults and two children. Actually, my mother has just decided to join us, so make that [[2]]three adults[[/2]]."],
          ["Agent", "Three adults and two children. And which dates were you thinking of?"],
          ["Rachel", "We'd like to arrive on the twelfth of August. We'd originally planned to stay for a fortnight, but my husband can only get one week off work, so we'd leave on the [[3]]nineteenth[[/3]]."],
          ["Agent", "The twelfth to the nineteenth. Let me see. We have two apartments free that week. There's the Harbour apartment, which is on the ground floor, and the Lighthouse apartment, which is on the top floor with wonderful sea views."],
          ["Rachel", "The views sound lovely, but we'd better take the ground-floor one. That's the [[4]]Harbour[[/4]], you said?"],
          ["Agent", "That's right."],
          ["Rachel", "My mother has a lot of difficulty with [[5]]stairs[[/5]] these days, and I assume the Lighthouse building doesn't have a lift."],
          ["Agent", "No, I'm afraid it doesn't. It's quite an old building. Now, the price. In August it's normally seven hundred and twenty pounds a week, but if you book before the end of this month, there's an early booking discount, so it would come to [[6]]six hundred and forty pounds[[/6]]."],
          ["Rachel", "That's great. What's included in the price?"],
          ["Agent", "Towels are provided, and so is [[7]]bed linen[[/7]]. Wi-fi is included too."],
          ["Rachel", "And parking? We'll be bringing the car."],
          ["Agent", "[[8]]Parking isn't included[[/8]], I'm afraid. There's a public car park nearby, which costs about five pounds a day."],
          ["Rachel", "OK. How much is the deposit?"],
          ["Agent", "We ask for [[9]]twenty-five per cent[[/9]] of the total when you book, and the rest four weeks before you arrive."],
          ["Rachel", "Fine. And how do we get the keys? We probably won't arrive until about seven in the evening."],
          ["Agent", "Our office closes at five on Saturdays, so we leave the keys at the [[10]]café[[/10]] next door. It's open until ten."],
          ["Rachel", "Perfect. Thank you."]
        ],
        groups: [
          { type: "gap", qs: [1, 10], instr: "Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.", title: "Seaview Holiday Lets: booking enquiry",
            lines: ["Name: Rachel {1}", "Group: {2} adults and 2 children", "Dates: 12 August to {3} August", "Apartment: the {4} apartment (ground floor)", "Reason: grandmother has difficulty with {5}", "Price with early booking discount: £{6} per week", "Included: towels, {7} and wi-fi", "Not included: {8}", "Deposit: {9}% of the total", "Collect keys from the {10} next door"],
            ans: { 1: ["thornbury"], 2: ["3", "three"], 3: ["19", "19th", "nineteenth"], 4: ["harbour", "harbor"], 5: ["stairs"], 6: ["640"], 7: ["bed linen", "linen"], 8: ["parking", "car parking"], 9: ["25"], 10: ["café", "cafe"] } }
        ]
      },
      {
        intro: "Part 2. You will hear a radio interview with the director of a summer festival. First, you have some time to look at questions 11 to 20.",
        speakers: { "Presenter": "m", "Anna": "f" },
        script: [
          ["Presenter", "And now it's time for our weekly look at what's on. With me in the studio is Anna Lewis, director of the Westbridge Summer Festival. Welcome, Anna."],
          ["Anna", "Thanks for having me."],
          ["Presenter", "So, the festival's back next month. Is it the same as last year?"],
          ["Anna", "Mostly, but there are a couple of important changes. [[11]]This year it runs for six days instead of four[[/11]], so we've been able to add lots of new events. The location hasn't changed, it's still in Riverside Park, and I'm afraid ticket prices have gone up slightly, because our costs have risen."],
          ["Presenter", "Parking was a problem last year, wasn't it?"],
          ["Anna", "It was, so [[12]]we've arranged a free shuttle bus from the railway station to the park[[/12]], running every fifteen minutes. We'd really encourage people to use it."],
          ["Presenter", "Any advice for people coming along?"],
          ["Anna", "Well, we're trying to cut down on plastic, so the food stalls won't be giving out disposable cups. [[13]]Please bring your own cup for drinks[[/13]], and you'll get a discount too. All the stalls take cards, so you don't need to bring cash. And for the evening concerts, there's no seating in the main field, so [[14]]you might want to bring a folding chair[[/14]]. There are plenty of covered areas, so umbrellas aren't usually necessary."],
          ["Presenter", "Let's talk about the programme. What's happening on each day?"],
          ["Anna", "We open on the Monday with something new: [[15]]an evening of poetry readings in the old boathouse[[/15]], with some well-known local writers."],
          ["Presenter", "And Tuesday?"],
          ["Anna", "Tuesday is family day. [[16]]We have a children's theatre company performing a version of Alice in Wonderland[[/16]], and that's free."],
          ["Presenter", "Lovely."],
          ["Anna", "On Wednesday, people can try their hand at pottery, weaving and jewellery-making. [[17]]The craft workshops are always popular[[/17]], so book early."],
          ["Presenter", "I hear the boat race has moved?"],
          ["Anna", "Yes. It used to be on the Saturday, but the river gets far too crowded at the weekend, so [[18]]this year the boat race will be on the Thursday[[/18]]."],
          ["Presenter", "And Friday?"],
          ["Anna", "We were planning to show a film on a big outdoor screen on Friday, but unfortunately the screen isn't available, so instead [[19]]we've got a jazz concert by the lake[[/19]]."],
          ["Presenter", "And the final day?"],
          ["Anna", "On Saturday [[20]]the whole park becomes a street food market[[/20]], with cooks from all over the region. People always ask about fireworks, but we stopped those a few years ago because of the wildlife in the park."],
          ["Presenter", "Anna Lewis, thank you very much."]
        ],
        groups: [
          { type: "multi", qs: [11, 12], instr: "Choose TWO letters, A–E.", q: "Which TWO changes have been made to this year's festival?",
            o: ["It lasts longer.", "Tickets are cheaper.", "It has moved to a new location.", "There is a free bus service.", "It starts earlier in the year."], a: ["A", "D"] },
          { type: "multi", qs: [13, 14], instr: "Choose TWO letters, A–E.", q: "Which TWO things are visitors advised to bring?",
            o: ["cash", "an umbrella", "a cup", "identification", "a chair"], a: ["C", "E"] },
          { type: "match", qs: [15, 20], instr: "Which event takes place on each day? Choose SIX answers from the box and write the correct letter, A–H.", optsTitle: "Events",
            opts: [["A", "street food market"], ["B", "children's theatre"], ["C", "boat race"], ["D", "jazz concert"], ["E", "poetry readings"], ["F", "craft workshops"], ["G", "film screening"], ["H", "fireworks display"]],
            items: [ { n: 15, q: "Monday", a: "E" }, { n: 16, q: "Tuesday", a: "B" }, { n: 17, q: "Wednesday", a: "F" }, { n: 18, q: "Thursday", a: "C" }, { n: 19, q: "Friday", a: "D" }, { n: 20, q: "Saturday", a: "A" } ] }
        ]
      },
      {
        intro: "Part 3. You will hear a student called Lena talking to her tutor about a research project on birds. First, you have some time to look at questions 21 to 30.",
        speakers: { "Tutor": "m", "Lena": "f" },
        script: [
          ["Tutor", "Come in, Lena. So, you wanted to talk about your project on birds in the city."],
          ["Lena", "Yes. I've changed my plan a bit since we last met."],
          ["Tutor", "Remind me what your original question was."],
          ["Lena", "I was going to compare bird numbers in city parks and in the countryside. But [[21]]I realised I couldn't get out to rural sites often enough without a car[[/21]]. So now I'm comparing different types of green space within the city: large parks, small gardens and cemeteries."],
          ["Tutor", "Cemeteries. That's an interesting choice."],
          ["Lena", "They're easy to get to, and I don't think many studies have looked at them. But really, [[22]]I'd read an article saying they're often richer in wildlife than parks, because they're quieter and the grass isn't cut so often[[/22]]. That's what made me include them."],
          ["Tutor", "How are you going to count the birds?"],
          ["Lena", "I thought about using recordings of birdsong, but analysing them takes ages. Some researchers walk a set route through each site, but in small gardens there isn't room for that. So I'll use the point-count method: [[23]]standing in one place and recording every bird I see or hear[[/23]]."],
          ["Tutor", "Good. What's your biggest worry?"],
          ["Lena", "I was worried about identifying the birds correctly, but I've been practising and I'm much more confident now. And the weather is what it is. [[24]]The real problem is getting permission to go into private gardens.[[/24]]"],
          ["Tutor", "[[25]]You could try the local residents' association. They've helped students before[[/25]], and they could put you in touch with people who'd be happy to let you in."],
          ["Lena", "That's a great idea. I'll email them today."],
          ["Tutor", "So talk me through the stages."],
          ["Lena", "First I'll choose the sites. I was going to do ten of each type, but that's too many, so it'll be [[26]]five[[/26]] of each. Then I'll visit each one in the early [[27]]morning[[/27]], because that's when birds are most active."],
          ["Tutor", "How long will you spend at each point?"],
          ["Lena", "The guidance says anything between five and twenty minutes. I've gone for [[28]]ten[[/28]], which seems a reasonable compromise."],
          ["Tutor", "And then?"],
          ["Lena", "I'll put everything into a [[29]]spreadsheet[[/29]] so I can calculate the totals. I did think about using a special database program, but it seemed too complicated."],
          ["Tutor", "And finally?"],
          ["Lena", "I'll compare my results with the figures from the national bird [[30]]survey[[/30]], which is carried out by volunteers every year."],
          ["Tutor", "Sounds like a solid plan."]
        ],
        groups: [
          { type: "mcq", qs: [21, 25], instr: "Choose the correct letter, A, B or C.", items: [
            { n: 21, q: "Why did Lena change the focus of her research?", o: ["She found rural birds hard to identify.", "Travelling to rural sites was difficult.", "Her tutor suggested a narrower topic."], a: "B" },
            { n: 22, q: "Lena decided to include cemeteries mainly because", o: ["they are easy to get to.", "few studies have looked at them.", "she read that they support more wildlife."], a: "C" },
            { n: 23, q: "Which counting method will Lena use?", o: ["analysing recordings of birdsong", "staying in one position and noting all birds", "walking a set route through each site"], a: "B" },
            { n: 24, q: "What is Lena's main concern now?", o: ["identifying species correctly", "getting access to private gardens", "bad weather affecting her results"], a: "B" },
            { n: 25, q: "What does the tutor suggest?", o: ["contacting a residents' association", "using only public spaces", "reducing the number of sites"], a: "A" }
          ] },
          { type: "gap", qs: [26, 30], instr: "Complete the flow chart below. Write ONE WORD AND/OR A NUMBER for each answer.", title: "Stages of Lena's project",
            lines: ["Choose {26} sites of each type", "↓", "Visit each site in the early {27}", "↓", "Count birds for {28} minutes at each point", "↓", "Enter the records into a {29}", "↓", "Compare results with the national bird {30}"],
            ans: { 26: ["5", "five"], 27: ["morning"], 28: ["10", "ten"], 29: ["spreadsheet"], 30: ["survey"] } }
        ]
      },
      {
        intro: "Part 4. You will hear a lecture about traditional ways of keeping buildings cool in hot desert climates. First, you have some time to look at questions 31 to 40.",
        speakers: { "Lecturer": "m" },
        script: [
          ["Lecturer", "Good afternoon. In today's lecture I want to look at how people living in hot desert climates kept their homes cool for thousands of years, long before air conditioning was invented. These traditional techniques are attracting a lot of interest from modern architects, and I'll come back to that at the end."],
          ["Lecturer", "Let's start with materials. Traditional houses in places like Iran and North Africa were built with very thick walls of mud brick. These walls absorb heat slowly during the day, so the inside of the house stays cool, and then they release that heat at [[31]]night[[/31]], when temperatures in the desert can fall dramatically."],
          ["Lecturer", "The layout of towns mattered too. Houses were built very close together, with narrow streets between them. This meant that most streets were in [[32]]shade[[/32]] for much of the day, which made walking around far more bearable. And instead of looking outwards, homes were built around a central [[33]]courtyard[[/33]], often with a small pool and a few trees. Water evaporating from the pool cooled the air, which then flowed into the surrounding rooms."],
          ["Lecturer", "Perhaps the most famous feature, though, is the windcatcher. These are tall towers rising above the roof, with openings at the top that catch the [[34]]wind[[/34]] and direct it down into the building. The city of [[35]]Yazd[[/35]] in central Iran, that's Y, A, Z, D, is famous for them. Its skyline is full of these towers."],
          ["Lecturer", "Windcatchers work even when there's no breeze. Warm air inside the house rises and escapes through the top of the tower, which draws cooler air in at the bottom. This is known as the [[36]]stack[[/36]] effect, and it's the same principle that makes a chimney work. In some buildings, the incoming air was cooled even further by passing it over [[37]]water[[/37]] flowing through underground channels called qanats."],
          ["Lecturer", "Finally, I want to mention ice houses. In the desert, people managed to store ice right through the [[38]]summer[[/38]] in large, dome-shaped buildings. The ice was made on winter nights in shallow pools and then stored deep underground. The thick walls were built from a special mortar made of sand, clay, egg whites, lime, goat hair and [[39]]ash[[/39]], which was highly resistant to heat."],
          ["Lecturer", "So why does any of this matter today? Buildings account for a huge share of global energy use, much of it for cooling. Architects are now combining these traditional ideas with modern materials to design buildings that stay cool naturally, reducing their [[40]]energy[[/40]] consumption."]
        ],
        groups: [
          { type: "gap", qs: [31, 40], instr: "Complete the notes below. Write ONE WORD ONLY for each answer.", title: "Traditional cooling in desert climates",
            lines: ["## Buildings and towns", "- thick mud-brick walls absorb heat by day and release it at {31}", "- houses built close together so that streets are in {32}", "- homes built around a central {33} with a pool and trees", "## Windcatchers", "- tall towers that catch the {34}", "- especially common in the Iranian city of {35}", "- rising warm air pulls cooler air in: the {36} effect", "- air sometimes cooled further by passing over {37} in underground channels", "## Ice houses", "- kept ice through the {38}", "- walls made with a mortar including goat hair and {39}", "## Today", "- traditional ideas used to reduce {40} consumption"],
            ans: { 31: ["night"], 32: ["shade"], 33: ["courtyard"], 34: ["wind", "breeze"], 35: ["yazd"], 36: ["stack"], 37: ["water"], 38: ["summer"], 39: ["ash"], 40: ["energy"] } }
        ]
      }
    ]
  },
  reading: {
    passages: [
      {
        title: "The bicycle: a short history",
        sub: "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
        paras: [
          "The bicycle is so familiar that it is easy to forget it was once a startling novelty. Its development took most of the nineteenth century, and the machine we know today is the result of a long series of experiments, many of which ended in failure, and some in injury.",
          "The first recognisable ancestor of the bicycle was built in 1817 by Karl Drais, a forestry official from Mannheim in Germany. His ‘running machine’ had two wheels in line, a wooden frame and a simple steering mechanism, but no [[7]]pedals[[/7]]: the rider sat on the frame and pushed himself along with his feet. [[1]]Some historians have suggested that Drais was motivated by a shortage of horses, many of which had died after crop failures in 1816, although Drais himself never mentioned this.[[/1]] His invention enjoyed a brief period of popularity among wealthy young men, but [[2]]it was soon banned from pavements in several cities because it was considered a danger to pedestrians[[/2]].",
          "For the next forty years, little progress was made. Then, in the 1860s, French mechanics began attaching cranks and pedals directly to the [[8]]front wheel[[/8]]. The resulting machines, known as velocipedes, became a fashion in Paris, and riding schools opened to teach people how to use them. [[3]]In Britain, however, they were nicknamed ‘boneshakers’, because their iron tyres and wooden wheels made every journey on cobbled streets extremely uncomfortable.[[/3]]",
          "Because the pedals were fixed to the front wheel, each turn of the pedals moved the machine forward by exactly one turn of the wheel. The only way to go faster was to make the wheel bigger. By the 1870s, this logic had produced the high-wheeler, later known in Britain as the penny-farthing, whose front wheel could be up to one and a half metres in diameter. The large wheel greatly increased [[9]]speed[[/9]], and racing became a popular sport. But the rider sat high above the ground, and if the front wheel hit a stone, he could easily be thrown forward over the [[10]]handlebars[[/10]]. Riding a high-wheeler was mainly the preserve of athletic young men; few women attempted it.",
          "The solution was the ‘safety bicycle’. In 1885, the English inventor John Kemp Starley produced the Rover, which had two wheels of similar size and a [[11]]chain[[/11]] connecting the pedals to the rear wheel. Gearing allowed a smaller wheel to travel as fast as a large one, and the rider's feet could now reach the ground. [[5]]The Rover was initially mocked by racing cyclists, but it soon outsold every other design.[[/5]] Three years later, [[6]]John Boyd Dunlop, a Scottish vet living in Belfast[[/6]], developed an air-filled tyre for his son's tricycle. Pneumatic tyres made riding far more [[12]]comfortable[[/12]], and within a few years they were standard.",
          "The combination of the safety bicycle and the pneumatic tyre produced a boom in the 1890s. Bicycles became cheaper as factories adopted mass-production methods, and for the first time ordinary working people had a fast, affordable means of personal transport. The effect on women's lives was particularly striking. Cycling gave women a new degree of [[13]]freedom[[/13]], allowing them to travel without a chaperone, and it encouraged a move towards more practical clothing. In 1896 the American campaigner Susan B. Anthony declared that the bicycle had done more to emancipate women than anything else in the world."
        ],
        groups: [
          { type: "tfng", variant: "tfng", qs: [1, 6], instr: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE or NOT GIVEN.", items: [
            { n: 1, s: "Drais stated that he built his machine because of a lack of horses.", a: "F" },
            { n: 2, s: "Some cities restricted where the running machine could be used.", a: "T" },
            { n: 3, s: "The British name for the velocipede referred to how uncomfortable it was.", a: "T" },
            { n: 4, s: "Women were not permitted to ride high-wheelers.", a: "NG", why: "The passage says few women attempted it, which is not the same as saying they were not allowed." },
            { n: 5, s: "The Rover was immediately popular with racing cyclists.", a: "F" },
            { n: 6, s: "Dunlop was a professional engineer.", a: "F" }
          ] },
          { type: "gap", qs: [7, 13], instr: "Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            table: [["Date", "Machine", "Key feature"], ["1817", "running machine", "had no {7}; the rider pushed with his feet"], ["1860s", "velocipede", "pedals attached to the {8}"], ["1870s", "high-wheeler", "large wheel gave more {9}; riders could fall over the {10}"], ["1885", "Rover", "a {11} connected the pedals to the rear wheel"], ["1888", "pneumatic tyre", "made riding more {12}"], ["1890s", "cycling boom", "gave women more {13}"]],
            ans: { 7: ["pedals"], 8: ["front wheel"], 9: ["speed"], 10: ["handlebars"], 11: ["chain"], 12: ["comfortable"], 13: ["freedom"] } }
        ]
      },
      {
        title: "The return of the wild",
        sub: "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.",
        lettered: true,
        paras: [
          ["A", "For much of the twentieth century, nature conservation in Europe and North America followed a careful, hands-on approach. [[16]]Reserves were managed intensively to protect particular species or habitats: meadows were mown at set times, invasive plants were removed, and water levels were controlled. Rewilding takes a different view.[[/16]] Its supporters argue that ecosystems are best restored by reintroducing missing species, especially large animals, and then stepping back to let natural processes take over. Because it requires less [[23]]management[[/23]], they say, it can also be cheaper."],
          ["B", "The most famous example of rewilding is the return of grey wolves to Yellowstone National Park in the United States in 1995, seventy years after the last wolves there had been killed. [[22]]With predators back, elk began to avoid open valleys where they could easily be caught[[/22]], and young willow and aspen trees, which the elk had been eating, started to recover along riverbanks. This story of a ‘trophic cascade’ has been retold in countless documentaries. [[17]]However, some ecologists now argue that its effects have been exaggerated: other factors, including drought and an increase in bears, may also have reduced elk numbers, and the recovery of trees has been patchy.[[/17]]"],
          ["C", "In Europe, one of the best-known projects is at Knepp, a 1,400-hectare estate in the south of England. [[21]]By the late 1990s, its owners had concluded that farming the heavy clay soil was no longer profitable, and in 2001 they began to let the land return to nature.[[/21]] Hedges were allowed to spread, and free-roaming cattle, pigs, ponies and deer were introduced to imitate the grazing animals that once lived there. The results have been remarkable: rare species such as nightingales, turtle doves and purple emperor butterflies have returned. [[15]]The estate now earns much of its income from safaris, camping and other forms of nature tourism.[[/15]]"],
          ["D", "Not every project has gone smoothly. At Oostvaardersplassen in the Netherlands, large numbers of deer, cattle and horses were released onto reclaimed land in the 1980s and 1990s, but no large predators were present to control their numbers. [[14]]Populations grew far beyond what the land could support[[/14]], and [[19]]during harsh winters thousands of animals starved[[/19]]. Images of thin, dying horses caused public outrage, and the authorities began culling animals. Critics say the project showed that, without predators, ‘letting nature take its course’ can mean allowing animals to suffer."],
          ["E", "Some of the most effective rewilders are not large mammals but beavers. By building dams, beavers create ponds and wetlands that support many other species. [[18]]Their dams also slow the flow of water after heavy rain, holding it back in the landscape and reducing the risk of flooding further downstream.[[/18]] In Scotland, beavers were first reintroduced in an official trial in 2009, but a separate population also became established on the River Tay after animals escaped or were released without permission. [[20]]After years of debate, the Scottish government gave beavers legal protection in 2019.[[/20]] Not everyone welcomes them, however: some [[24]]farmers[[/24]] complain that beaver dams flood valuable fields."],
          ["F", "Rewilding is sometimes criticised as a romantic idea that ignores the needs of people who live and work in the countryside. Its more thoughtful supporters accept this point. They argue that rewilding does not have to mean excluding people, and that projects work best when they create new jobs, for example in tourism. The main obstacle, many agree, is the high [[25]]price[[/25]] of land, which makes it difficult to create areas large enough for natural processes to operate. Above all, projects are unlikely to succeed without the support of local [[26]]communities[[/26]]."]
        ],
        groups: [
          { type: "match", qs: [14, 18], instr: "Reading Passage 2 has six paragraphs, A–F. Which paragraph contains the following information? You may use any letter more than once.", optsTitle: "Paragraphs",
            opts: [["A", "Paragraph A"], ["B", "Paragraph B"], ["C", "Paragraph C"], ["D", "Paragraph D"], ["E", "Paragraph E"], ["F", "Paragraph F"]], hideOpts: true,
            items: [ { n: 14, q: "an example of an animal population growing beyond what the land could support", a: "D" }, { n: 15, q: "a reference to a project that earns money from visitors", a: "C" }, { n: 16, q: "a contrast between rewilding and older approaches to conservation", a: "A" }, { n: 17, q: "mention of a disagreement among scientists", a: "B" }, { n: 18, q: "an explanation of how one species can reduce flooding", a: "E" } ] },
          { type: "match", qs: [19, 22], instr: "Match each statement with the correct place, A–D.", optsTitle: "Places",
            opts: [["A", "Yellowstone"], ["B", "Knepp"], ["C", "Oostvaardersplassen"], ["D", "Scotland"]],
            items: [ { n: 19, q: "Large numbers of animals died in severe winters.", a: "C" }, { n: 20, q: "A species was legally protected after some had been released without permission.", a: "D" }, { n: 21, q: "Land that was no longer profitable to farm was allowed to return to nature.", a: "B" }, { n: 22, q: "The return of a predator changed the behaviour of other animals.", a: "A" } ] },
          { type: "gap", qs: [23, 26], instr: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.", title: "Rewilding: for and against",
            lines: ["Supporters say rewilding can be cheaper than traditional conservation because it needs less {23}. Critics worry that it may harm {24}, for example when beaver dams flood fields. Many agree that the high {25} of land is the main obstacle, and that projects need the support of local {26} to succeed."],
            ans: { 23: ["management"], 24: ["farmers"], 25: ["price"], 26: ["communities"] } }
        ]
      },
      {
        title: "Can machines be creative?",
        sub: "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
        paras: [
          "In 2018 a portrait of a fictional man in a dark coat, his face blurred as if half-finished, was sold at the auction house Christie's in New York for $432,500. The picture, titled Edmond de Belamy, had been produced by a computer program trained on thousands of historical portraits. [[27]]The sale prompted excited headlines about the arrival of the machine artist.[[/27]] It also revived an old question: can a machine be genuinely creative, or is it simply imitating the creativity of the people who built it?",
          "The question is older than it might seem. As early as the 1970s, the British artist Harold Cohen began developing AARON, a program that produced original drawings and, later, paintings. Cohen spent decades refining it, and AARON's works were exhibited in major galleries. [[28]]Yet Cohen himself was cautious about calling it creative.[[/28]] [[32]]In his view, AARON was an extension of his own artistic practice, a tool that could make choices only within rules that he had written.[[/32]]",
          "To make progress, we need a clearer idea of what creativity is. The most influential account comes from the cognitive scientist Margaret Boden, who distinguishes three types. [[36]]Combinational creativity produces new ideas by putting together familiar ones in unfamiliar ways[[/36]], as in a poetic metaphor or a newspaper cartoon. [[37]]Exploratory creativity works within an established style or set of rules[[/37]], discovering possibilities that had not been noticed before; much of the work of scientists and composers is of this kind. [[38]]Transformational creativity is rarer: it changes the rules themselves[[/38]], so that ideas which were previously impossible become possible, as when painters abandoned the convention of a single viewpoint.",
          "By this standard, machines are already capable of some kinds of creativity. Programs that generate text and images are, in effect, extraordinarily powerful combiners. And there are striking examples of exploratory creativity. In 2016, during a match against the world champion Lee Sedol, the program AlphaGo played a move in the ancient board game Go that expert commentators initially dismissed as a mistake. Known simply as ‘move 37’, it turned out to be brilliant, and it has since changed the way professional players think about the game. [[33]]The program had discovered something within the rules of Go that thousands of years of human play had missed.[[/33]]",
          "Transformational creativity is a different matter. [[29]]I am not aware of any convincing case in which a machine has changed the rules of a field in the way that Cubism changed painting or relativity changed physics.[[/29]] This is partly because such changes depend on knowing which rules are worth breaking, and why, a judgement rooted in an understanding of the field's history and purpose. [[39]]Current systems learn statistical patterns from vast amounts of data, but they have no sense of what the patterns are for.[[/39]]",
          "There is also the question of value. Creativity, as Boden and most other researchers define it, involves producing something that is not only new but also valuable. Machines can generate novelty in enormous quantities, but it is still people who decide which of their outputs are worth keeping. [[34]]The team behind Edmond de Belamy, for instance, selected that portrait from many images the program produced[[/34]], and it was their decision, and Christie's marketing, that turned it into an event. [[40]]In this sense, much of the creativity attributed to machines is really a collaboration, in which the judgement still comes from humans.[[/40]]",
          "None of this means that machine creativity is an illusion. [[31]]It would be a mistake, I think, to dismiss these systems as mere copying machines[[/31]]; the move 37 example alone shows that they can find genuinely new ideas. [[35]]But we should be wary of the language we use. To say that a program ‘is creative’ suggests an independent artist with intentions of its own, and that is not what these systems are, at least not yet.[[/35]] A more accurate description might be that they are tools which greatly extend human creativity, as the camera and the synthesiser did before them."
        ],
        groups: [
          { type: "tfng", variant: "ynng", qs: [27, 31], instr: "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO or NOT GIVEN.", items: [
            { n: 27, s: "The sale of Edmond de Belamy attracted a great deal of media attention.", a: "Y" },
            { n: 28, s: "Harold Cohen believed that AARON was creative in its own right.", a: "N" },
            { n: 29, s: "No machine has yet convincingly shown transformational creativity.", a: "Y" },
            { n: 30, s: "The team behind Edmond de Belamy expected it to sell for a high price.", a: "NG", why: "The writer says the team selected the portrait and that their decision and the marketing made it an event, but nothing about what price they expected." },
            { n: 31, s: "AI systems should be regarded as nothing more than copying machines.", a: "N" }
          ] },
          { type: "mcq", qs: [32, 35], instr: "Choose the correct letter, A, B, C or D.", items: [
            { n: 32, q: "Why does the writer mention Harold Cohen's view of AARON?", o: ["to show that early programs were more creative than modern ones", "to show that its creator saw it as a tool following his rules", "to criticise galleries for exhibiting computer art", "to explain how AARON was programmed"], a: "B" },
            { n: 33, q: "What does the writer say about AlphaGo's ‘move 37’?", o: ["It was a mistake that happened to succeed.", "It revealed a new possibility within existing rules.", "It was copied from a human player.", "It changed the rules of Go."], a: "B" },
            { n: 34, q: "The writer refers to the selection of Edmond de Belamy in order to show that", o: ["the portrait was not original.", "humans still decide what has value.", "the auction price was too high.", "the program produced only one image."], a: "B" },
            { n: 35, q: "What is the writer's conclusion?", o: ["Machine creativity is an illusion.", "Machines will soon replace human artists.", "Calling programs creative can be misleading.", "The camera was more important than AI."], a: "C" }
          ] },
          { type: "gap", qs: [36, 40], instr: "Complete the summary using the list of words, A–I, below. Write the correct letter, A–I.", box: [["A", "familiar"], ["B", "style"], ["C", "rarest"], ["D", "purpose"], ["E", "competition"], ["F", "collaboration"], ["G", "simplest"], ["H", "random"], ["I", "history"]],
            lines: ["Margaret Boden describes three kinds of creativity. The first combines {36} ideas in unexpected ways. The second explores the possibilities of an existing {37}. The third, which is the {38} of the three, changes the rules themselves. In the writer's view, current machines cannot achieve this third kind because they do not understand the {39} of the patterns they learn. Much so-called machine creativity is in fact a form of {40} between people and programs."],
            ans: { 36: ["a"], 37: ["b"], 38: ["c"], 39: ["d"], 40: ["f"] } }
        ]
      }
    ]
  },
  writing: {
    t1: {
      text: "The pie charts below show how energy was used in an average household in one country in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      chart: { type: "pie", title: "Household energy use (%)", cats: ["Space heating", "Water heating", "Cooking", "Lighting", "Appliances & electronics"], series: [{ name: "1990", v: [52, 20, 10, 8, 10] }, { name: "2020", v: [38, 18, 8, 6, 30] }], unit: "%" },
      keys: ["Overview: heating remained the largest use in both years, but the most striking change was the rise of appliances and electronics.", "Space heating fell from over half (52%) to 38%.", "Appliances and electronics tripled, from 10% to 30%, becoming the second-largest category.", "Water heating, cooking and lighting all fell slightly (by 2 percentage points each).", "Group: the two big movers in one paragraph, the three small decreases in the other."]
    },
    t2: {
      text: "Some people think that young people should be free to choose any career they like. Others believe they should choose a career that offers good job prospects. Discuss both these views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
      type: "Discussion",
      plan: ["Introduction: paraphrase both views and state your opinion (for example: passion first, but with realistic research).", "Body 1: free choice leads to motivation, better performance and long-term satisfaction; example of someone who excels in a field they love.", "Body 2: job prospects bring security, especially with student debt and changing industries; example of graduates struggling in crowded fields.", "Your view (in Body 2 or the conclusion): choose what you enjoy, but check demand and build transferable skills."]
    }
  },
  speaking: {
    p1: [["Your hometown", ["Where is your hometown?", "What do you like most about it?", "Has your hometown changed much since you were a child?", "Would you like to live there in the future?"]],
         ["Bicycles", ["Did you learn to ride a bicycle as a child?", "Do many people cycle where you live?", "Would you like to cycle to work or school?", "Is your city a good place for cyclists?"]]],
    p2: { title: "Describe a natural place that you enjoy visiting.", pts: ["where it is", "how often you go there", "what you do there"], exp: "and explain why you enjoy going there." },
    p3: ["Why do people who live in cities need access to nature?", "Should governments spend more money on protecting wildlife?", "Do people today care more about the environment than in the past?", "Is it better to protect wild areas or to use the land for farming and housing?", "How can children be encouraged to spend more time outdoors?"]
  }
});

/* Mock Test 3 — original practice material. Evidence markers: [[n]] … [[/n]] */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: 3,
  title: "Mock Test 3",
  topics: "Lost property · library tour (plan) · business case study · Roman concrete · bee dances · vertical farming · decision fatigue",
  listening: {
    parts: [
      {
        intro: "Part 1. You will hear a man phoning a railway company's lost property office. First, you have some time to look at questions 1 to 10.",
        speakers: { "Officer": "f", "Oliver": "m" },
        script: [
          ["Officer", "Northline Railways lost property. How can I help?"],
          ["Oliver", "Hello. I left a bag on one of your trains yesterday, and I'm hoping someone handed it in."],
          ["Officer", "I'll take some details and check for you. What's your name, please?"],
          ["Oliver", "Oliver [[1]]Pendleton[[/1]]. P, E, N, D, L, E, T, O, N."],
          ["Officer", "Thank you. And which train were you on?"],
          ["Oliver", "The one from Leeds to York. I usually catch the eight fifteen, but I was running late, so it was the [[2]]eight forty-five[[/2]]."],
          ["Officer", "And can you describe the bag?"],
          ["Oliver", "It's a small brown [[3]]leather[[/3]] bag with a shoulder strap. People sometimes think it's canvas because it's quite worn, but it is leather."],
          ["Officer", "What was inside it?"],
          ["Oliver", "My reading [[4]]glasses[[/4]], which is the main reason I'm desperate to get it back, and a library book."],
          ["Officer", "Do you remember the title of the book?"],
          ["Oliver", "Not exactly, but it's a book about [[5]]gardening[[/5]], something about growing vegetables in small spaces. My wife borrowed a cookery book at the same time, but she's still got hers."],
          ["Officer", "Is there anything that would help us identify the bag?"],
          ["Oliver", "Yes, there's a yellow [[6]]ribbon[[/6]] tied to the handle. I put it there so I could spot the bag quickly at airports."],
          ["Officer", "That's very helpful. Do you remember where you were sitting?"],
          ["Oliver", "I was in Coach [[7]]D[[/7]]. D for David."],
          ["Officer", "Let me look. Yes, good news. A brown leather bag with a yellow ribbon was handed in at York yesterday afternoon. I'll give you a reference number. It's [[8]]L, P, three, three, oh, seven[[/8]]."],
          ["Oliver", "L P 3 3 0 7. Brilliant. Where can I collect it?"],
          ["Officer", "It's at York station. The lost property office there is closed for refurbishment at the moment, so you'll need to go to the [[9]]information[[/9]] desk in the main hall."],
          ["Oliver", "Is there a charge?"],
          ["Officer", "There's no charge if you collect it within seven days. After that, there's a storage fee of [[10]]two pounds fifty[[/10]] a day. We can also post it to you, but that costs eight pounds fifty."],
          ["Oliver", "I'll pick it up tomorrow. Thank you so much."]
        ],
        groups: [
          { type: "gap", qs: [1, 10], instr: "Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.", title: "Northline Railways: lost property report",
            lines: ["Name: Oliver {1}", "Train: the {2} from Leeds to York", "Item: small brown {3} bag", "Contents: reading {4} and a library book about {5}", "Identifying feature: a yellow {6} on the handle", "Seat: Coach {7}", "Reference number: {8}", "Collect from: the {9} desk, York station", "Storage fee after seven days: £{10} per day"],
            ans: { 1: ["pendleton"], 2: ["8.45", "8:45", "0845", "08.45", "08:45"], 3: ["leather"], 4: ["glasses"], 5: ["gardening"], 6: ["ribbon"], 7: ["d"], 8: ["lp3307"], 9: ["information"], 10: ["2.50"] } }
        ]
      },
      {
        intro: "Part 2. You will hear a librarian talking to a group of visitors about a newly reopened library. First, you have some time to look at questions 11 to 20.",
        speakers: { "James": "m" },
        script: [
          ["James", "Hello, everyone, and welcome to the newly reopened Castleford Library. I'm James, the senior librarian. I'll tell you a bit about what's changed, and then we'll look at the plan of the ground floor."],
          ["James", "As many of you know, the building was closed for eighteen months. The work was originally meant to take a year. We were lucky that funding was never a problem, because the money was in place from the start. But [[11]]when the builders started on the roof, they found it was in much worse condition than anyone had realised[[/11]], and that added six months."],
          ["James", "Now, membership. [[12]]Membership is still free for everyone who lives in the borough[[/12]], but we've introduced a small annual fee for people from outside the area. And once you've joined, your card lasts for three years."],
          ["James", "We're also open on Sundays for the first time. Many people asked us to open on Sunday afternoons, from twelve until six, but our surveys showed that mornings would be busier, so we're open [[13]]from ten until four[[/13]]."],
          ["James", "And there's a new way to return books. [[14]]You can now return them at any time of day or night, using the machine outside the main entrance.[[/14]] You can still hand them in at the desk during opening hours, of course."],
          ["James", "Right, if you look at the plan, you can see the main entrance at the bottom, and you come straight into the reception area. [[15]]As you come in, immediately on your right is the café[[/15]], which also has its own door onto the street."],
          ["James", "The children's library is on the other side of reception, [[16]]in the corner on your left as you come in[[/16]]. We've put it near the entrance so families with buggies don't have far to go."],
          ["James", "Straight ahead of you, behind reception, you'll see the stairs and the lift. [[17]]If you go past them to the back of the building, right in the middle, you'll find the computer suite[[/17]], with forty brand-new machines."],
          ["James", "[[18]]The quiet study room is as far from the café and the children as we could put it: it's in the back corner on the right.[[/18]]"],
          ["James", "[[19]]Between the café and the quiet study room, on the right-hand side, is our new exhibition space.[[/19]] The first exhibition is about the history of the town."],
          ["James", "And [[20]]on the left, next to the stairs, between the children's library and the back of the building, is the newspaper and magazine section[[/20]]. The room in the back left-hand corner is for staff only. OK, let's start the tour."]
        ],
        groups: [
          { type: "mcq", qs: [11, 14], instr: "Choose the correct letter, A, B or C.", items: [
            { n: 11, q: "Why did the renovation take longer than planned?", o: ["The builders went out of business.", "The roof needed more work than expected.", "There were problems with funding."], a: "B" },
            { n: 12, q: "What is true about membership now?", o: ["It is free for local residents.", "Everyone must pay a small fee.", "Cards must be renewed every year."], a: "A" },
            { n: 13, q: "On Sundays the library is open", o: ["from 9 am to 5 pm.", "from 10 am to 4 pm.", "from 12 pm to 6 pm."], a: "B" },
            { n: 14, q: "What is new about returning books?", o: ["Books can be returned at any hour.", "Books must be returned at the desk.", "Books can be returned by post."], a: "A" }
          ] },
          { type: "match", qs: [15, 20], instr: "Label the plan below. Write the correct letter, A–G, next to Questions 15–20.", optsTitle: "Ground floor plan", plan: true, hideOpts: true,
            opts: [["A", "A"], ["B", "B"], ["C", "C"], ["D", "D"], ["E", "E"], ["F", "F"], ["G", "G"]],
            items: [ { n: 15, q: "Café", a: "B" }, { n: 16, q: "Children's library", a: "A" }, { n: 17, q: "Computer suite", a: "F" }, { n: 18, q: "Quiet study room", a: "G" }, { n: 19, q: "Exhibition space", a: "D" }, { n: 20, q: "Newspapers and magazines", a: "C" } ] }
        ]
      },
      {
        intro: "Part 3. You will hear two business students, Sophie and Jack, planning a case study. First, you have some time to look at questions 21 to 30.",
        speakers: { "Sophie": "f", "Jack": "m" },
        script: [
          ["Sophie", "OK, Jack, shall we make a start on the case study? We need to decide which business to write about."],
          ["Jack", "I was thinking about Bramble Bakery. My cousin works there, so we could get inside information."],
          ["Sophie", "That's useful, but I'd worry that it might look biased. [[21]]What really interests me about Bramble is that they grew from one shop to twelve in five years without borrowing any money from banks.[[/21]] That's unusual."],
          ["Jack", "True. They used the profits from each shop to open the next one."],
          ["Sophie", "So what do you think was the main reason they were so successful?"],
          ["Jack", "Their bread's very good, but lots of bakeries make good bread. I think [[22]]the key thing was where they opened their shops: always near railway stations, where commuters pass every morning[[/22]]."],
          ["Sophie", "I agree. And it certainly wasn't price. Their prices are actually quite high."],
          ["Jack", "The problem came when they opened the café in the shopping centre."],
          ["Sophie", "Right, that closed after a year. The article said the rent wasn't the issue, and there were plenty of customers. [[23]]It was that the staff had no experience of running a café, as opposed to a bakery.[[/23]]"],
          ["Jack", "And now they're facing competition from supermarkets that bake bread in store."],
          ["Sophie", "They can't compete on price, so [[24]]I think their best response is to focus on what supermarkets can't offer, things like personal service and baking classes[[/24]]."],
          ["Jack", "Makes sense. What sources should we use? I'd love to interview customers."],
          ["Sophie", "That would take ages, and we'd need permission. [[25]]The company publishes an annual report, which has lots of figures. We should definitely use that.[[/25]]"],
          ["Jack", "Fine. And what about the owner? My cousin says she might talk to us."],
          ["Sophie", "[[26]]If she agrees to an interview, that would be ideal.[[/26]] I'm less keen on online reviews. They're not very reliable."],
          ["Jack", "And the newspaper articles are mostly just copies of the company's press releases."],
          ["Sophie", "Exactly. Let's stick to those two. Now let's divide up the work. Jack, [[27]]you'd better contact the owner, since you've got the connection through your cousin[[/27]]."],
          ["Jack", "Sure. [[28]]Would you mind doing the financial analysis? You're much better with numbers than I am.[[/28]]"],
          ["Sophie", "Happy to. What about the introduction?"],
          ["Jack", "[[29]]I think we should write that together, once everything else is done, so it reflects the whole project.[[/29]]"],
          ["Sophie", "Good idea. And the presentation slides?"],
          ["Jack", "[[30]]Leave those to me. I enjoy designing slides.[[/30]]"],
          ["Sophie", "Great. Thanks, Jack."]
        ],
        groups: [
          { type: "mcq", qs: [21, 24], instr: "Choose the correct letter, A, B or C.", items: [
            { n: 21, q: "Why does Sophie want to study Bramble Bakery?", o: ["Jack has a family connection there.", "It grew without bank loans.", "It is the largest bakery in the region."], a: "B" },
            { n: 22, q: "According to Jack, the main reason for Bramble's success was", o: ["the location of its shops.", "the quality of its bread.", "its low prices."], a: "A" },
            { n: 23, q: "Why did the café in the shopping centre close?", o: ["The rent was too high.", "There were too few customers.", "The staff lacked the right experience."], a: "C" },
            { n: 24, q: "What does Sophie think Bramble should do about supermarket competition?", o: ["reduce its prices", "offer services that supermarkets don't", "open branches inside supermarkets"], a: "B" }
          ] },
          { type: "multi", qs: [25, 26], instr: "Choose TWO letters, A–E.", q: "Which TWO sources of information will the students use?",
            o: ["interviews with customers", "the company's annual report", "newspaper articles", "an interview with the owner", "online reviews"], a: ["B", "D"] },
          { type: "match", qs: [27, 30], instr: "Who will do each task? Write the correct letter, A, B or C.", optsTitle: "People",
            opts: [["A", "Sophie"], ["B", "Jack"], ["C", "both Sophie and Jack"]],
            items: [ { n: 27, q: "contact the owner", a: "B" }, { n: 28, q: "analyse the financial data", a: "A" }, { n: 29, q: "write the introduction", a: "C" }, { n: 30, q: "make the slides", a: "B" } ] }
        ]
      },
      {
        intro: "Part 4. You will hear a lecture about concrete in ancient Rome. First, you have some time to look at questions 31 to 40.",
        speakers: { "Lecturer": "m" },
        script: [
          ["Lecturer", "Today I want to talk about one of the great puzzles of ancient engineering: Roman concrete. Many Roman structures, from harbours to temples, are still standing after two thousand years, while some modern concrete structures begin to crumble within decades. Why?"],
          ["Lecturer", "The Romans made concrete by mixing lime with water and with fragments of rock. But the key ingredient was a volcanic [[31]]ash[[/31]], found in large quantities around the town of Pozzuoli, near [[32]]Naples[[/32]] in southern Italy. When this ash reacted with the lime and water, it produced an exceptionally durable material."],
          ["Lecturer", "The most famous example is the Pantheon in Rome, completed nearly nineteen hundred years ago. Its [[33]]dome[[/33]] is still the largest ever built from unreinforced concrete, that is, concrete without any steel inside it."],
          ["Lecturer", "Even more remarkable are the Romans' harbour structures. Modern concrete is gradually damaged by seawater, but Roman marine concrete actually became [[34]]stronger[[/34]] over time. Researchers discovered that, as seawater seeped through the material, it dissolved some of the volcanic ash and allowed new [[35]]crystals[[/35]] to grow in the gaps, binding the concrete more tightly together."],
          ["Lecturer", "In 2023, a team at the Massachusetts Institute of Technology identified another secret. Roman concrete contains small white lumps of [[36]]lime[[/36]]. For a long time these were assumed to be a sign of careless mixing. But the team found that they were the result of mixing the concrete at very high temperatures, a technique called hot mixing. When cracks form, rainwater gets in and reacts with the lumps, producing a mineral that fills the crack. In other words, the concrete is self-[[37]]healing[[/37]]."],
          ["Lecturer", "Why does this matter? Modern cement production is responsible for around [[38]]eight[[/38]] per cent of the world's carbon dioxide emissions, so materials that last longer, and need replacing less often, could make a real difference."],
          ["Lecturer", "That said, we shouldn't get carried away. Roman concrete is not as [[39]]strong[[/39]] as modern concrete, so it couldn't be used on its own for skyscrapers or long bridges. But for some purposes it may be ideal. Engineers are now investigating Roman-style concrete for structures exposed to the sea, such as [[40]]breakwaters[[/40]] built to protect coastlines from erosion."]
        ],
        groups: [
          { type: "gap", qs: [31, 40], instr: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.", title: "Roman concrete",
            lines: ["## Ingredients and examples", "- key ingredient: volcanic {31}", "- found near Pozzuoli, close to {32}", "- the Pantheon: largest {33} made of unreinforced concrete", "## Marine structures", "- became {34} over time in seawater", "- seawater allowed new {35} to grow in the gaps", "## The 2023 discovery", "- small white lumps of {36} were not caused by poor mixing", "- cracks are filled naturally, so the concrete is self-{37}", "## Relevance today", "- cement production causes about {38} per cent of global CO₂ emissions", "- limitation: not as {39} as modern concrete", "- possible use: {40} that protect coastlines"],
            ans: { 31: ["ash"], 32: ["naples"], 33: ["dome"], 34: ["stronger"], 35: ["crystals"], 36: ["lime"], 37: ["healing"], 38: ["8", "eight"], 39: ["strong"], 40: ["breakwaters", "breakwater"] } }
        ]
      }
    ]
  },
  reading: {
    passages: [
      {
        title: "The dance language of honeybees",
        sub: "You should spend about 20 minutes on Questions 1–13, which are based on Reading Passage 1.",
        paras: [
          "Honeybees face a problem that any large organisation would recognise: how to direct thousands of workers to the best sources of food. A single colony may contain 30,000 to 50,000 bees, and its foragers must find flowers that are often several kilometres from the hive. Their solution, one of the most sophisticated forms of communication in the animal world, is a dance.",
          "The meaning of this dance was decoded by the Austrian scientist Karl von Frisch, who spent decades observing bees in glass-walled hives. [[1]]His work, published mainly in the 1940s and 1950s, was initially met with scepticism[[/1]]: many scientists found it hard to believe that an insect could communicate abstract information such as direction and distance. [[2]]In 1973, however, von Frisch shared the Nobel Prize in Physiology or Medicine with two other researchers who studied animal behaviour.[[/2]]",
          "When a forager returns from a rich source of nectar, she performs what von Frisch called the waggle dance on the vertical surface of the [[8]]honeycomb[[/8]]. She runs forward in a straight line while shaking her body from side to side, the ‘waggle run’, then circles back to her starting point and repeats the run, alternating between a loop to the left and a loop to the right.",
          "The direction of the waggle run indicates the direction of the food. Because the hive is dark, the bees cannot see the sun, so the dancer uses gravity instead. [[9]]A run straight up the comb means ‘fly towards the sun’[[/9]]; a run straight down means ‘fly away from the sun’; and a run at 40 degrees to the right of vertical means ‘fly at 40 degrees to the right of the sun’. [[10]]The length of the waggle run indicates distance: the longer the run, the further away the food[[/10]], with roughly one second of waggling for every kilometre. [[3]]Remarkably, dancers adjust their angle as the day goes on, to take account of the movement of the sun across the sky.[[/3]]",
          "How do the other bees receive the message in the dark? [[11]]Followers stay close behind the dancer, touching her with their antennae[[/11]], and they also detect the vibrations she produces. [[12]]They learn which flowers to look for from the scent carried on the dancer's body[[/12]], and from samples of nectar she shares with them. Even so, a single dance is rarely enough: most recruits follow several dances before leaving the hive.",
          "For food sources very close to the hive, bees perform a simpler ‘round dance’, circling first one way and then the other, which conveys little information about direction. [[5]]Von Frisch believed this was a separate type of dance, but most researchers now regard it as a waggle dance with a very short run.[[/5]]",
          "The dance is not only used for food. When a colony becomes too large, the old queen leaves with around half of the workers to form a swarm, which gathers temporarily on a tree branch. Scout bees then search for a suitable new home, such as a hollow tree, and [[13]]report back by dancing on the surface of the swarm[[/13]]. The American biologist Thomas Seeley showed that scouts dance more energetically for better sites, attracting more scouts to inspect them, until enough bees agree on one location. [[6]]Seeley has suggested that this process could be a useful model for decision-making in human groups.[[/6]]"
        ],
        groups: [
          { type: "tfng", variant: "tfng", qs: [1, 7], instr: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE or NOT GIVEN.", items: [
            { n: 1, s: "Von Frisch's findings were immediately accepted by other scientists.", a: "F" },
            { n: 2, s: "Von Frisch was the only person awarded the Nobel Prize in his field in 1973.", a: "F" },
            { n: 3, s: "Bees change the angle of their dance during the course of the day.", a: "T" },
            { n: 4, s: "Recruits who follow a dance always fly straight to the food source.", a: "NG", why: "The passage says recruits usually follow several dances, but says nothing about how directly they fly to the food." },
            { n: 5, s: "Von Frisch's view of the round dance is still widely held.", a: "F" },
            { n: 6, s: "Seeley believes humans could learn from the way bees choose a new home.", a: "T" },
            { n: 7, s: "Swarms usually choose a site less than one kilometre from the original hive.", a: "NG", why: "The distance of new nest sites from the old hive is never mentioned." }
          ] },
          { type: "gap", qs: [8, 13], instr: "Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.", title: "The waggle dance",
            lines: ["- performed on the vertical surface of the {8}", "- an upward run means ‘fly towards the {9}’", "- a longer run indicates a greater {10}", "- followers touch the dancer with their {11}", "- followers recognise the right flowers by their {12}", "- scouts dance on the {13} to report on possible nest sites"],
            ans: { 8: ["honeycomb", "comb"], 9: ["sun"], 10: ["distance"], 11: ["antennae"], 12: ["scent"], 13: ["swarm"] } }
        ]
      },
      {
        title: "Farming upwards",
        sub: "You should spend about 20 minutes on Questions 14–26, which are based on Reading Passage 2.",
        lettered: true,
        paras: [
          ["A", "In 1999, Dickson Despommier, a professor of public health at Columbia University in New York, set his students a challenge: could the population of Manhattan be fed using crops grown on the city's rooftops? The answer was no. The rooftops could feed only about two per cent of the population. Despommier's response was to look upwards rather than outwards. Why not grow crops indoors, he asked, in tall buildings stacked with layer upon layer of plants? The idea of the ‘vertical farm’ was born."],
          ["B", "Today's vertical farms are usually not skyscrapers but warehouses, filled with racks of plants stacked many levels high. The plants grow without soil, their roots either suspended in nutrient-rich water, a method known as hydroponics, or sprayed with a fine mist. Sunlight is replaced by [[20]]LED lamps[[/20]], which can be tuned to the precise colours of light that plants use most efficiently, and temperature and humidity are controlled by computer."],
          ["C", "Supporters point to a long list of benefits. Because water is recycled, vertical farms can use up to 95 per cent less [[21]]water[[/21]] than conventional fields. Pests can be kept out without chemical sprays. Crops can be grown all year round, unaffected by drought, floods or frost, and because farms can be built inside cities, produce reaches consumers within hours of being harvested, rather than travelling hundreds or thousands of kilometres."],
          ["D", "Yet the economics have proved difficult. The biggest problem is [[22]]energy[[/22]]: replacing the sun with electric light is extremely expensive, and in many places the electricity still comes from fossil fuels, which can cancel out some of the environmental advantages. When energy prices rose sharply in 2022, several of the industry's best-known companies cut back their operations or went out of business altogether."],
          ["E", "The range of crops is also limited. Most vertical farms grow leafy greens such as lettuce, along with herbs like basil, because these grow quickly, are almost entirely edible, and [[23]]sell for a high price relative to their weight[[/23]]. Staple crops such as wheat and rice are a different matter. One study estimated that growing wheat indoors would cost hundreds of times more than growing it in a field, largely because of the energy required."],
          ["F", "None of this means that vertical farming has no future. Its advocates argue that as renewable energy becomes cheaper and LED lights become more efficient, costs will fall. Vertical farms may prove especially valuable in places where conventional agriculture is difficult, [[24]]such as desert countries[[/24]] or [[25]]remote northern communities that currently rely on expensive imported vegetables[[/25]]. [[26]]Rather than replacing traditional farms, vertical farming is likely to become one part of a more varied food system.[[/26]]"]
        ],
        groups: [
          { type: "match", qs: [14, 19], instr: "Reading Passage 2 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.", optsTitle: "List of headings", roman: true,
            opts: [["i", "An expensive way to replace the sun"], ["ii", "A thought experiment that inspired a new idea"], ["iii", "Why salad, not wheat"], ["iv", "The decline of rooftop gardens"], ["v", "How indoor farms work"], ["vi", "Government support for urban agriculture"], ["vii", "A niche with potential"], ["viii", "The case in favour"], ["ix", "Consumers reject indoor vegetables"]],
            items: [ { n: 14, q: "Paragraph A", a: "ii", p: "A" }, { n: 15, q: "Paragraph B", a: "v", p: "B" }, { n: 16, q: "Paragraph C", a: "viii", p: "C" }, { n: 17, q: "Paragraph D", a: "i", p: "D" }, { n: 18, q: "Paragraph E", a: "iii", p: "E" }, { n: 19, q: "Paragraph F", a: "vii", p: "F" } ] },
          { type: "gap", qs: [20, 23], instr: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            lines: ["In vertical farms, natural light is replaced by {20}.", "Recycling means vertical farms use far less {21} than fields.", "The greatest cost for vertical farms is {22}.", "Leafy greens are profitable partly because they sell for a high {23} relative to their weight."],
            ans: { 20: ["led lamps", "leds", "led lights"], 21: ["water"], 22: ["energy"], 23: ["price"] } },
          { type: "multi", qs: [24, 25], instr: "Choose TWO letters, A–E.", q: "Which TWO places does the writer suggest vertical farms may be especially useful?",
            o: ["large cities with many rooftops", "desert countries", "regions with cheap farmland", "remote northern communities", "areas with heavy rainfall"], a: ["B", "D"] },
          { type: "mcq", qs: [26, 26], instr: "Choose the correct letter, A, B, C or D.", items: [
            { n: 26, q: "What is the writer's overall conclusion about vertical farming?", o: ["It will soon replace traditional agriculture.", "It has failed as a business model.", "It is likely to play a limited but useful role.", "It is only suitable for wealthy countries."], a: "C" }
          ] }
        ]
      },
      {
        title: "Running on empty? The debate over decision fatigue",
        sub: "You should spend about 20 minutes on Questions 27–40, which are based on Reading Passage 3.",
        paras: [
          "Barack Obama once explained why, as President of the United States, he wore only grey or blue suits. ‘I'm trying to pare down decisions,’ he told an interviewer. ‘I don't want to make decisions about what I'm eating or wearing, because I have too many other decisions to make.’ [[27]]The idea behind his wardrobe has a name: decision fatigue.[[/27]] According to this theory, our capacity to make good decisions is limited, and it is gradually used up over the course of a day.",
          "The theory grew out of research on what psychologists call ego depletion. In a well-known experiment published in 1998, Roy Baumeister and his colleagues asked hungry participants to sit in a room with freshly baked chocolate cookies and a bowl of radishes. Some were allowed to eat the cookies; others were told to eat only the radishes. Afterwards, all were given an impossible puzzle. [[28]]Those who had resisted the cookies gave up much sooner[[/28]], which the researchers interpreted as evidence that self-control draws on a limited supply of mental energy.",
          "Perhaps the most famous evidence for decision fatigue in real life came from a study of parole hearings in Israel, published in 2011. [[29]]The researchers found that judges granted around 65 per cent of requests at the start of each session, but that the rate fell steadily, sometimes to almost zero, before rising sharply again after a meal break.[[/29]] The finding was widely reported as proof that tired judges fall back on the easiest option, which is to say no.",
          "In recent years, however, both pieces of evidence have been questioned. [[30]]Other researchers pointed out that the order of cases in the Israeli courts was not random: prisoners without lawyers tended to be heard at the end of a session, and such prisoners were less likely to be released in any case.[[/30]] Meanwhile, a large replication of the ego depletion effect, involving more than 2,000 participants in 23 laboratories, found an effect so small that it was close to zero. Some researchers now doubt that ego depletion exists at all.",
          "Does this mean that decision fatigue is a myth? [[31]]I think that conclusion would be premature.[[/31]] Most of us have experienced the feeling of being unable to face one more choice at the end of a long day, and there is evidence from other fields, such as medicine, that the quality of decisions can decline over a shift: [[36]]one study found that doctors were more likely to prescribe unnecessary antibiotics as the day went on[[/36]]. The problem may lie less in the existence of the effect than in the explanation offered for it. [[32]]The idea of a fixed ‘tank’ of willpower that empties with use is probably too simple.[[/32]] [[37]]Fatigue may have more to do with motivation, and with what we believe about our own limits[[/37]]: in one series of studies, people who were told that willpower is unlimited showed little sign of depletion.",
          "What, then, should we take from all this? [[34]]Obama's strategy of reducing trivial choices seems to me sensible, but not because it saves a limited resource.[[/34]] [[38]]Routines free up attention and time[[/38]], and they reduce the small irritations that make a day feel exhausting. [[35]]Where the theory becomes risky is when it is used as an excuse: it is all too easy to blame poor decisions on ‘fatigue’ when the real cause is a lack of information or care.[[/35]] [[39]]Important decisions deserve to be made when we are rested and well informed[[/39]], but that is good advice whether or not decision fatigue turns out to be real. [[40]]The science of the mind is still young, and a little humility about what we know would be no bad thing.[[/40]]"
        ],
        groups: [
          { type: "mcq", qs: [27, 30], instr: "Choose the correct letter, A, B, C or D.", items: [
            { n: 27, q: "Why does the writer mention Barack Obama?", o: ["to show that politicians make poor decisions", "to illustrate a popular idea about decision-making", "to criticise his choice of clothes", "to show that the theory has been proved"], a: "B" },
            { n: 28, q: "In the 1998 experiment, participants who ate only radishes", o: ["solved the puzzle more quickly.", "stopped trying the puzzle earlier.", "ate more cookies later on.", "refused to take part in the puzzle."], a: "B" },
            { n: 29, q: "The study of parole hearings suggested that judges", o: ["were more lenient at the start of a session.", "granted most requests just before lunch.", "were influenced by prisoners' backgrounds.", "made faster decisions after a break."], a: "A" },
            { n: 30, q: "What criticism was made of the parole study?", o: ["It involved too few judges.", "Cases were not heard in random order.", "The judges knew they were being studied.", "The meal breaks were too short."], a: "B" }
          ] },
          { type: "tfng", variant: "ynng", qs: [31, 35], instr: "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO or NOT GIVEN.", items: [
            { n: 31, s: "Recent research has shown that decision fatigue does not exist.", a: "N" },
            { n: 32, s: "Explaining decision fatigue as a limited store of willpower is probably correct.", a: "N" },
            { n: 33, s: "Doctors should not be allowed to work long shifts.", a: "NG", why: "The writer mentions that doctors' decisions may decline over a day, but makes no recommendation about shift length." },
            { n: 34, s: "Reducing unimportant choices is a reasonable strategy.", a: "Y" },
            { n: 35, s: "People sometimes use decision fatigue as an excuse for poor decisions.", a: "Y" }
          ] },
          { type: "gap", qs: [36, 40], instr: "Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.", title: "The writer's view",
            lines: ["Evidence from medicine suggests that doctors prescribe more unnecessary {36} later in the day. However, fatigue may depend on {37} and on what people believe about their limits. Routines are useful because they save {38} and time. The writer advises making important decisions when we are {39} and well informed, and calls for more {40} about how much we really know about the mind."],
            ans: { 36: ["antibiotics"], 37: ["motivation"], 38: ["attention"], 39: ["rested"], 40: ["humility"] } }
        ]
      }
    ]
  },
  writing: {
    t1: {
      text: "The graph below shows the average price of a two-bedroom flat in three cities between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      chart: { type: "line", title: "Average price of a two-bedroom flat (£ thousands)", cats: ["2000", "2005", "2010", "2015", "2020"], series: [{ name: "Northam", v: [120, 150, 190, 240, 260] }, { name: "Easton", v: [90, 110, 105, 130, 170] }, { name: "Westbury", v: [60, 80, 95, 100, 110] }], max: 300, step: 50, unit: "k" },
      keys: ["Overview: prices rose in all three cities, Northam was the most expensive throughout, and the gap between Northam and the others widened.", "Northam more than doubled, from £120k to £260k, with the steepest rise between 2005 and 2015.", "Easton was the only city with a fall (from £110k in 2005 to £105k in 2010) before recovering strongly to £170k.", "Westbury rose steadily but slowly, from £60k to £110k, and remained the cheapest.", "Use approximations (about, just under) and comparisons (more than twice as expensive)."]
    },
    t2: {
      text: "In many countries, more and more people are choosing to live alone. Why is this happening? Is it a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.",
      type: "Two-part question",
      plan: ["Introduction: paraphrase and give a short answer to both questions.", "Body 1 (why): people marry later, higher incomes allow independence, longer life expectancy leaves more older people alone, and city jobs draw young people away from family.", "Body 2 (positive or negative): independence and personal freedom are positives; loneliness and pressure on housing are negatives. Say clearly which outweighs the other.", "Conclusion: restate both answers."]
    }
  },
  speaking: {
    p1: [["Daily routine", ["What does a typical day look like for you?", "Are you a morning person or an evening person?", "Has your routine changed recently?", "Which part of the day do you enjoy most?"]],
         ["Libraries", ["How often do you go to a library?", "Did you use libraries when you were a child?", "Do you prefer paper books or e-books?", "Should libraries be free for everyone?"]]],
    p2: { title: "Describe an important decision you made.", pts: ["what the decision was", "when you made it", "how you made it"], exp: "and explain whether you think it was the right decision." },
    p3: ["What kinds of important decisions do young people have to make today?", "Is it better to make decisions quickly or to take your time?", "Should parents make important decisions for their teenage children?", "Do people have too many choices when they go shopping nowadays?", "Are decisions made by groups usually better than decisions made by individuals?"]
  }
});

/* Floor plan for Mock Test 3, Listening Part 2 (drawn to the layout described in the talk) */
window.MOCK_PLANS = window.MOCK_PLANS || {};
window.MOCK_PLANS["3-15"] = {
  w: 600, h: 430,
  rooms: [
    { x: 20, y: 20, w: 170, h: 105, t: "E" }, { x: 215, y: 20, w: 170, h: 105, t: "F" }, { x: 410, y: 20, w: 170, h: 105, t: "G" },
    { x: 20, y: 140, w: 170, h: 105, t: "C" }, { x: 215, y: 140, w: 170, h: 105, t: "Stairs & lift", land: true }, { x: 410, y: 140, w: 170, h: 105, t: "D" },
    { x: 20, y: 260, w: 170, h: 105, t: "A" }, { x: 215, y: 260, w: 170, h: 105, t: "Reception", land: true }, { x: 410, y: 260, w: 170, h: 105, t: "B" }
  ],
  entrance: { x: 300, y: 375, label: "Main entrance" }
};

