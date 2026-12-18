// The English narration, one entry per voice-clip key. Written to be spoken: friendly, with reasons and everyday examples.
// Clips that play back to back: organ.X then fact.X.N; common.correct or bq/rq.ans.N then bq/rq.why.N;
// det.right/det.wrong then det.<group>; give/recv.<group> then golden. So each line must make sense on its own.
const S = {
  // ---------- Part 01: the four organs ----------
  'organ.heart': "Let's start with the heart. Make a fist with your hand and look at it. That's roughly how big your heart is! The heart is a strong muscle that pumps blood to every part of your body, through tubes called blood vessels. Inside, it has four rooms, called chambers. The two on top are the atria, and the two at the bottom are the ventricles. Think of it like a house with two rooms upstairs and two rooms downstairs.",
  'fact.heart.0': "Here's a cool fact. Your heart pumps about five litres of blood every single minute. That's like filling five one-litre water bottles, every minute, all day and all night, without ever taking a break!",
  'fact.heart.1': "Put your ear on a friend's chest, and you'll hear lub-dub, lub-dub. That sound is not the muscle squeezing. It's the heart valves snapping shut, like doors closing behind the blood.",
  'fact.heart.2': "Did you know? The left ventricle has the thickest wall of all. Why? Because it has the hardest job. It pushes blood all the way up to your head and down to your toes. It's like a water pump that has to send water to the top floor of a tall building, so it needs to be extra strong.",
  'organ.liver': "Now meet the liver. It's the biggest organ inside your body, about as heavy as a one and a half litre bottle of water. It sits on the upper right side of your belly, tucked under your ribs. The liver is like the body's busy factory. It cleans the blood, makes a juice called bile to help digest oily food, and stores energy and vitamins for later.",
  'fact.liver.0': "Here's something amazing. The liver can grow back! Even if only a small piece is left, it can grow back to nearly full size. That's why a parent can donate part of their liver to their child, and both livers grow back.",
  'fact.liver.1': "When you eat something oily, like a samosa or a puri, your body needs bile to break down the fat. Bile is stored in a small green bag called the gallbladder, which waits under the liver and squeezes the bile out when food arrives.",
  'fact.liver.2': "The liver is like a savings bank for sugar. When you eat more sugar than you need, the liver stores it as glycogen. Later, when you're running a race or you've skipped a meal, the liver turns it back into sugar to give you energy.",
  'organ.kidney': "These are the kidneys. You have two of them, shaped like beans, at the back of your belly, one on each side of your backbone. Put your hands on your waist with your thumbs pointing back. Your kidneys are just above your thumbs. They work like the water purifier in your kitchen. They clean the blood, take out waste and extra water, and send it out as urine. They also keep just the right amount of salt and water in your body.",
  'fact.kidney.0': "Fun fact. Your right kidney sits a little lower than your left one. That's because the big liver sits right on top of it, and pushes it down a little, like a heavy bag on a shelf.",
  'fact.kidney.1': "Each kidney has about ten lakh tiny filters, called nephrons. Ten lakh! If you counted one every second without stopping, it would take you more than eleven days.",
  'fact.kidney.2': "Did you know that a person can live a completely healthy life with just one kidney? That's why someone can give one of their kidneys to save a family member's life.",
  'organ.lung': "These are your lungs. Take a deep breath in, and feel your chest rise. That's your two lungs filling up with air. Air comes in through your windpipe, called the trachea. Then it splits into smaller and smaller tubes, like the branches of a tree. At the very ends are tiny air bags called alveoli. That's where oxygen goes into your blood, and carbon dioxide comes out, so you can breathe it away.",
  'fact.lung.0': "Your left lung is a little smaller than your right lung. Why? It has to share space with the heart, which leans slightly to the left. It's like two friends sharing a bench, and one moves over to make room.",
  'fact.lung.1': "If you could open up all the tiny alveoli in your lungs and spread them out flat, they would cover a huge area, about as big as a tennis court!",
  'fact.lung.2': "Under your lungs is a dome-shaped muscle called the diaphragm. Every time you breathe in, it pulls down and air rushes in. Have you ever had hiccups? That's your diaphragm suddenly jumping!",

  // ---------- Part 02: body journey and heart story ----------
  'journey.heart': "Stop one, the heart! Every time it beats, it pushes blood out through a big red pipe called the aorta. Hold on tight, we're riding along with the blood. Next stop, the liver!",
  'journey.liver': "Stop two, the liver! After you eat, blood full of food from your intestines comes straight here first. The liver is like the security check at an airport. It cleans the blood, removes harmful things, and keeps the useful nutrients. Next stop, the kidneys!",
  'journey.kidney': "Stop three, the kidneys! They filter all of your blood many times every day, like a water purifier that never switches off. The waste goes down to the bladder. Now the blood travels back up, through the heart, to the lungs!",
  'journey.lung': "Stop four, the lungs! Here the blood drops off carbon dioxide, like dropping off the rubbish, and picks up fresh oxygen. Then it rushes back to the heart, and the whole journey starts again. Your blood makes this full trip about once every minute!",
  'story.0': "Our story begins here. Used blood, which has already given away its oxygen, comes back from the body through two big veins called the vena cava.",
  'story.1': "The blood flows into the right atrium, the top right room of the heart. Think of it as the waiting room.",
  'story.2': "Now a valve opens, like a one-way door, and the blood drops down into the right ventricle.",
  'story.3': "The right ventricle squeezes! It pushes the blood up the pulmonary artery to the lungs, to pick up fresh oxygen.",
  'story.4': "Now the blood is fresh and bright red, full of oxygen. It comes back from the lungs through the pulmonary veins.",
  'story.5': "It fills the left atrium, the top left room of the heart.",
  'story.6': "Then it drops down into the left ventricle, the strongest room of the heart, with the thickest wall.",
  'story.7': "And now, the big squeeze! The left ventricle pushes the blood hard into the aorta, and out to your whole body, from your brain to your toes. And then the story starts all over again!",

  // ---------- Part 03: inside the heart and lungs ----------
  'part.heart.ra': "This is the right atrium. It's the collecting room for used blood, blood that has already given away its oxygen, coming back from the body.",
  'part.heart.rv': "This is the right ventricle. It pumps the used blood to the lungs, so it can pick up fresh oxygen. The lungs are right next door, so its wall doesn't need to be very thick.",
  'part.heart.la': "This is the left atrium. It receives fresh, oxygen-rich blood coming back from the lungs.",
  'part.heart.lv': "This is the left ventricle, the strongest room of the heart. Its thick muscle wall pumps blood all the way around your body. It's the heart's main engine.",
  'part.heart.aorta': "This is the aorta, the biggest artery in your body, about as wide as your thumb. It carries oxygen-rich blood from the heart out to the whole body.",
  'part.heart.vc': "This is the vena cava. These two big veins bring used blood back into the heart. One brings blood from your head and arms, and the other from the lower part of your body.",
  'part.heart.pa': "This is the pulmonary artery. It carries used blood from the heart to the lungs. Here's a fun twist: it's an artery, but the blood inside it is low in oxygen.",
  'part.heart.pv': "These are the pulmonary veins. They bring fresh, oxygen-rich blood from the lungs back to the heart. Unlike most veins, they carry blood that is full of oxygen.",
  'part.heart.valve': "These are the valves. They are one-way doors that stop blood from flowing backwards, like a gate that only swings one way. When they snap shut, they make the lub-dub sound that doctors hear through a stethoscope.",
  'part.heart.septum': "This is the septum. It's a wall down the middle of the heart that keeps fresh blood and used blood apart, like a wall between two rooms, so they never mix.",
  'part.lung.trachea': "This is the trachea, also called the windpipe. It's the air tube from your throat down to your lungs. Gently feel the front of your neck. Those bumpy rings are made of cartilage, and they keep the tube open, like the rings on a vacuum cleaner pipe.",
  'part.lung.bronchi': "These are the bronchi. At the bottom, the windpipe splits into two tubes, one for each lung, like a road splitting in two.",
  'part.lung.bronchioles': "These are the bronchioles. Thousands of tiny tubes that keep branching, like the branches of a tree turned upside down.",
  'part.lung.alveoli': "These are the alveoli. Tiny air sacs that look like bunches of grapes. This is where the magic happens. Oxygen from the air you breathe passes into your blood, right here.",
  'part.lung.diaphragm': "This is the diaphragm, a dome-shaped muscle under your lungs. When it moves down, air is pulled in. When it moves up, air is pushed out. Put your hand on your tummy and breathe deeply. You can feel it working!",
  'part.lung.rlung': "This is the right lung. It's the bigger one, with three parts called lobes.",
  'part.lung.llung': "This is the left lung. It's smaller, with only two lobes, and it has a little dent where the heart fits in.",
  'part.lung.capillary': "These are capillaries, super thin blood vessels wrapped around each air sac. They're so thin that red blood cells pass through them in single file, one at a time. Here, oxygen goes into the blood, and carbon dioxide comes out.",

  // ---------- Part 04: inside the liver and kidney ----------
  'part.liver.rlobe': "This is the right lobe, the bigger part of the liver. It does most of the liver's work.",
  'part.liver.llobe': "This is the left lobe, the smaller part of the liver. It reaches across towards the stomach.",
  'part.liver.gall': "This is the gallbladder, a small green bag under the liver. It stores bile and waits. When you eat something oily, like a vada or fried chips, it squeezes the bile out to help digest the fat.",
  'part.liver.portal': "This is the hepatic portal vein. It brings blood full of digested food from the intestines straight to the liver, so the liver can check it first, before it goes to the rest of the body.",
  'part.liver.artery': "This is the hepatic artery. It brings fresh, oxygen-rich blood to the liver cells, because the hard-working liver needs oxygen too.",
  'part.liver.ivc': "This is the inferior vena cava. It takes the cleaned blood from the liver back up to the heart.",
  'part.liver.duct': "This is the bile duct. It's the tube that carries bile to the small intestine. Bile breaks fat into tiny drops, just like soap breaks up the grease on an oily plate.",
  'part.liver.lobule': "These are the lobules. The liver is made of millions of tiny six-sided units, a bit like the cells of a honeycomb. Each one is a small workshop that cleans the blood.",
  'part.kidney.cortex': "This is the cortex, the outer layer of the kidney. This is where the blood is first filtered.",
  'part.kidney.medulla': "This is the medulla, with its cone-shaped pyramids. They are packed with tiny tubes that carry the filtered fluid inwards.",
  'part.kidney.pelvis': "This is the renal pelvis. It works like a funnel, collecting urine from all the pyramids.",
  'part.kidney.ureter': "This is the ureter, a thin tube that carries urine down from the kidney to the bladder, drop by drop.",
  'part.kidney.rartery': "This is the renal artery. It brings blood that is carrying waste into the kidney, to be cleaned.",
  'part.kidney.rvein': "This is the renal vein. It carries the cleaned blood away from the kidney and back into the body.",
  'part.kidney.bladder': "This is the bladder, a stretchy bag that stores urine, like a balloon that fills up slowly. When it's full, you feel the need to go to the toilet.",
  'part.kidney.nephron': "This is a nephron, the tiny filter unit of the kidney. Each kidney has about ten lakh of them, all working at the same time.",
  'part.kidney.glom': "This is the glomerulus, a tiny ball of capillaries. Here, water and waste are squeezed out of the blood, a bit like tea passing through a strainer.",
  'part.kidney.bowman': "This is Bowman's capsule, a little cup wrapped around the glomerulus. It catches all the fluid that gets filtered out of the blood.",
  'part.kidney.tubule': "These are the tubule and the loop of Henle. These long tubes are smart. They take back the useful things, like water, sugar and salts, into the blood, so nothing good is wasted.",
  'part.kidney.collect': "This is the collecting duct. It collects the leftover waste fluid. And that fluid is urine.",

  // ---------- Part 05: body quiz ----------
  'howto.bodyquiz': "Welcome to the body quiz! You'll get ten questions, and twenty seconds for each one. Tap the answer you think is right. Don't worry if you get one wrong. After every answer, I'll tell you the right answer, and explain why. Ready? Let's go!",
  'common.correct': 'Correct! Well done!',
  'bq.why.0': 'The heart is a muscle that squeezes about seventy-two times every minute, pushing blood through your blood vessels. Put two fingers on your wrist, and you can feel each push as your pulse.',
  'bq.why.1': 'The heart has four chambers. Two atria on top collect the blood, and two ventricles below pump it out. Just remember: two upstairs, two downstairs.',
  'bq.why.2': 'The left ventricle has to push blood to your whole body, from your head to your toes. That big job needs the strongest, thickest muscle wall.',
  'bq.why.3': 'The aorta is the biggest artery in the body. It starts at the left ventricle and branches out to every part of you, like a main road splitting into smaller streets.',
  'bq.why.4': "When the valves snap shut to stop blood flowing backwards, they make the lub and the dub sounds. It's just like hearing a door shut.",
  'bq.why.5': 'Alveoli are tiny air sacs at the ends of the smallest air tubes. They look just like bunches of grapes, and your lungs have crores of them.',
  'bq.why.6': 'We breathe in oxygen. In the alveoli, oxygen passes into the blood, and carbon dioxide passes out, so we can breathe it away. In with the good, out with the waste.',
  'bq.why.7': "The diaphragm moves down to pull air into the lungs, and moves up to push air out. When you get hiccups, that's your diaphragm jumping suddenly.",
  'bq.why.8': "The heart sits slightly to the left of your chest, so the left lung makes room for it. That's why the left lung has a small dent and only two lobes, while the right lung has three.",
  'bq.why.9': "The trachea carries air, so it's called the windpipe. Rings of cartilage keep it open, so it never gets squashed flat like a pinched straw.",
  'bq.why.10': 'The liver is the biggest organ inside your body. It weighs about one and a half kilograms, about as heavy as a big bottle of water.',
  'bq.why.11': 'The liver makes bile. Bile breaks fat into tiny drops so it can be digested, just like dish soap breaks up the oil on a plate.',
  'bq.why.12': "Bile is made in the liver, but it's stored in the gallbladder, a small bag under the liver. It waits there until you eat, especially oily food.",
  'bq.why.13': 'The liver is the organ that can grow back. Its cells can divide and replace lost parts. That is why a parent can donate part of their liver to their child, and both livers grow back.',
  'bq.why.14': "Extra sugar from your food is joined into long chains called glycogen, and stored in the liver. It's like keeping a snack in your bag for later. When you need energy, the liver turns it back into sugar.",
  'bq.why.15': "The kidneys filter waste and extra water out of your blood, and send it out as urine. That's why drinking enough water keeps your kidneys happy.",
  'bq.why.16': 'Each kidney has about ten lakh nephrons, and every nephron is one tiny filter. Together, they clean all your blood many times a day.',
  'bq.why.17': "The ureter is a thin tube that runs from each kidney down to the bladder. Don't mix it up with the urethra, which carries urine out of the body.",
  'bq.why.18': 'The right kidney sits a little lower, because the big liver sits right above it and pushes it down.',
  'bq.why.19': 'Most people have two kidneys, one on each side of the backbone. But even one healthy kidney is enough to live a normal life.',

  // ---------- Part 06: organ puzzle ----------
  'howto.puzzle': "Time for the organ puzzle! Drag each organ to its correct place in the body. Or, tap an organ first, and then tap where it goes. Each time you get one right, I'll tell you where that organ lives.",
  'place.heart': "Yes, that's right! The heart sits in the middle of your chest, tilted a little to the left, between your two lungs. That's why you feel your heartbeat best just left of the middle of your chest.",
  'place.lung': 'Yes! The two lungs fill most of your chest. They sit safe inside your rib cage, which works like a strong helmet for them.',
  'place.liver': 'Correct! The liver is on the upper right side of your belly, just under the diaphragm, and protected by your lower ribs.',
  'place.kidney': 'Correct! The kidneys sit at the back of your belly, one on each side of your backbone, just around your waist.',
  'miss.heart': 'Hmm, not there. The heart lives somewhere else. Think about where you feel your heartbeat. Try again!',
  'miss.lung': 'Not there. The lungs live somewhere else. Take a deep breath, and notice which part of you rises. Try again!',
  'miss.liver': "Not there. The liver lives somewhere else. Here's a hint: it's on the right side, under the ribs. Try again!",
  'miss.kidney': "Not there. The kidneys live somewhere else. Here's a hint: they're at the back, near your waist. Try again!",
  'puzzle.done': "Brilliant! All the organs are in the right place. You'd make a great doctor!",

  // ---------- Part 07: blood intros, transfusion test, typing detective ----------
  'howto.learn': "Welcome to the 3D Cell Lab! Choose a blood group, and watch closely. You'll see little markers called antigens appear on the red blood cell, and antibodies floating in the plasma around it. Think of antigens as name tags on the cell, and antibodies as security guards that attack any name tag they don't recognise. Below the cell, try the transfusion test. Pour donor blood into the patient, and see if the guards attack and clump the cells. Then, become a typing detective, and work out a mystery blood group!",
  'howto.donate': "Who can give blood to whom? Tap any blood group on the wheel, and I'll tell you who that person can give blood to, and who they can receive blood from.",
  'howto.game': "Welcome to Blood Bank Hero! A patient urgently needs blood, and you're in charge. Drag a safe blood bag onto the patient, or just tap the bag. You have three lives, so choose carefully. A safe bag saves the patient. After each patient, I'll explain why that bag was safe or dangerous.",
  'howto.family': "Welcome to Family Genes! Every child gets one blood group gene from their mother, and one from their father. That's why a child can sometimes have a different blood group from both parents. Pick every blood group the baby could have, then press check. I'll explain which genes each parent can pass on.",
  'howto.bloodquiz': "Welcome to the Blood Quiz! You'll get ten questions, with twenty seconds for each one. After every answer, I'll tell you the right answer, and why it's right. Ready? Let's begin!",
  'howto.india': "Blood groups in India. Here, O positive and B positive are the most common blood groups. Together, they make up about six out of every ten people. Rh negative groups are rare, only about five out of every hundred people. That's why blood banks are always looking for Rh negative donors.",
  'mix.safe': "Safe! Look, the donor cells are floating freely. They don't carry any antigen that the patient's own cells don't already have, so the antibodies have nothing to attack. This transfusion is safe.",
  'mix.A': 'Danger! The patient\'s anti-A antibodies grab hold of the donor cells, and the cells clump together. This clumping is called agglutination. In a real hospital, it could block blood vessels and make the patient very sick.',
  'mix.B': 'Danger! The patient\'s anti-B antibodies grab hold of the donor cells, and the cells clump together. This clumping is called agglutination. In a real hospital, it could block blood vessels and make the patient very sick.',
  'mix.D': "Danger! The donor cells carry the D antigen, which means they're Rh positive. An Rh negative patient's body can make antibodies against it. So an Rh negative patient must get Rh negative blood.",
  'det.right': 'Correct! Great detective work!',
  'det.wrong': 'Not quite. Look carefully at which drops clumped, and which stayed smooth.',
  golden: "Remember the golden rule. The donor's red cells must never carry an antigen that the patient's own cells don't have. If they do, the patient's body treats them as strangers, and attacks them.",

  // ---------- Part 09: Blood Bank Hero ----------
  'game.safe': "Safe! Patient saved! The donor cells carry no antigen that the patient lacks, so the patient's body accepts them. Great job, hero!",
  'game.timeout': 'Too slow! The patient needed blood faster. In a real emergency, every minute counts. Try to be quicker next time.',
  'game.dangerA': "Danger! This blood has the A antigen. The patient's plasma has anti-A antibodies, which would attack these cells and clump them together. Choose a bag without the A antigen.",
  'game.dangerB': "Danger! This blood has the B antigen. The patient's plasma has anti-B antibodies, which would attack these cells and clump them together. Choose a bag without the B antigen.",
  'game.dangerD': 'Danger! This blood is Rh positive, which means it has the D antigen. An Rh negative patient should only get Rh negative blood.',

  // ---------- Part 10: family genes ----------
  'fam.right': 'Perfect! You got it!',
  'fam.wrong': "Not quite! Let's work it out together.",

  // ---------- Part 11: blood quiz ----------
  'rq.why.0': 'Karl Landsteiner, an Austrian scientist, discovered the A, B and O blood groups in 1901. His discovery made blood transfusions safe, and he later won the Nobel Prize for it.',
  'rq.why.1': "O negative red cells carry no A, B or D antigens, so nobody's antibodies attack them. That's why hospitals keep O negative blood ready for emergencies, when there's no time to test the patient's blood group.",
  'rq.why.2': "AB positive cells already have the A, B and D antigens. So the patient's body has no antibodies against any of them, and can safely receive red cells from every group.",
  'rq.why.3': 'A person with group A has the A antigen on their cells. The body never makes antibodies against its own antigen, so it makes anti-B instead, to fight off B cells.',
  'rq.why.4': 'Group O cells are plain. They have no A or B antigens at all. Think of O as zero: zero A, and zero B.',
  'rq.why.5': 'Both parents are group O, so each of them has two O genes. Whichever gene the baby gets from each parent, it will be an O. So O and O can only make O.',
  'rq.why.6': 'Yes! If the mother is A O and the father is B O, each of them carries a hidden O gene. If the baby gets the O gene from both parents, the baby will be group O. There is a one in four chance of that happening.',
  'rq.why.7': 'AB parents each have one A gene and one B gene. They have no O gene to pass on, so their child can be A, B or AB, but never O.',
  'rq.why.8': 'Rh positive simply means the D antigen is present on the red cells. Rh negative means it is missing. The name Rh comes from the rhesus monkey, which was used in the early experiments.',
  'rq.why.9': 'A B positive patient can safely receive B positive, B negative, O positive and O negative blood. Of the options given, O negative is the safe one, because its cells carry no antigens at all.',
  'rq.why.10': 'The Bombay blood group was discovered in 1952 in Mumbai, which was then called Bombay, by Doctor Y. M. Bhende. People with this group can only receive blood from another Bombay group donor. It is very rare, but it is found more often in India than anywhere else.',
  'rq.why.11': 'In India, healthy people from 18 to 65 years old can donate blood. It is safe, it takes only about ten minutes, and one donation can help save up to three lives.',
  'rq.why.12': 'A red blood cell lives for about 120 days, roughly four months. After that, old cells are removed mainly by the spleen and the liver, while your bone marrow keeps making new ones, millions every second.',
  'rq.why.13': 'Blood group antigens sit on the surface of red blood cells, like name tags pinned on a shirt. That is where antibodies can see them and grab on.',
  'rq.why.14': 'In India, O positive and B positive are the most common groups. Together, they make up about six out of every ten people. So in a class of thirty students, around eighteen would be O positive or B positive.',
  'rq.why.15': 'National Voluntary Blood Donation Day in India is celebrated every year on the first of October. It reminds us that donating blood is a simple way to save lives.',
};

// Wrong-answer openers rotate so the quiz does not sound robotic.
const OPEN = ['Not quite.', 'Good try!', 'Oops, not this one.'];
const bqAns = ['the heart', 'four', 'the left ventricle', 'the aorta', 'the valves closing', 'alveoli', 'oxygen', 'the diaphragm', 'to make room for the heart', 'the windpipe', 'the liver', 'the liver', 'the gallbladder', 'the liver', 'glycogen', 'the kidney', 'the nephron', 'the ureter', 'the right kidney', 'two'];
bqAns.forEach((a, i) => (S['bq.ans.' + i] = `${OPEN[i % 3]} The right answer is ${a}.`));
const rqAns = ['Karl Landsteiner', 'O negative', 'AB positive', 'anti-B', 'group O', 'only group O', 'yes, if both parents carry a hidden O gene', 'group O', 'the D antigen', 'O negative', 'the Bombay blood group', '18 years', '120 days', 'the surface', 'O positive and B positive', 'the first of October'];
rqAns.forEach((a, i) => (S['rq.ans.' + i] = `${OPEN[i % 3]} The right answer is ${a}.`));

// ---------- Blood group lines built from the antigen rule, so every list is correct ----------
const GROUPS = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];
const say = (g) => g.replace('+', ' positive').replace('−', ' negative');
const ants = (g) => [...(g.includes('A') ? ['A'] : []), ...(g.includes('B') ? ['B'] : []), ...(g.endsWith('+') ? ['D'] : [])];
const safe = (donor, patient) => ants(donor).every((x) => ants(patient).includes(x));
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
const antPhrase = (a) => `the ${list(a)} antigen${a.length > 1 ? 's' : ''}`;

for (const g of GROUPS) {
  const G = say(g);
  const a = ants(g);
  const to = GROUPS.filter((p) => safe(g, p)).map(say);
  const from = GROUPS.filter((d) => safe(d, g)).map(say);
  const verb = (x) => (a.includes(x) ? 'clumped' : 'stayed smooth');
  S['det.' + g] =
    `Here's how we know. Anti-A ${verb('A')}, so the cells ${a.includes('A') ? 'have the' : 'have no'} A antigen. ` +
    `Anti-B ${verb('B')}, so there ${a.includes('B') ? 'is a' : 'is no'} B antigen. ` +
    `Anti-D ${verb('D')}, so the blood is Rh ${a.includes('D') ? 'positive' : 'negative'}. ` +
    `Put it all together, and the blood group is ${G}. This is exactly how a hospital lab tests your blood group.`;
  S['give.' + g] =
    g === 'O−'
      ? `${G} can give red blood cells to everyone: ${list(to)}. That's why O negative is called the universal donor. Its cells carry no A, B or D antigens, so nobody's antibodies attack them.`
      : `${G} can give red blood cells to ${list(to)}. That's because ${G} cells carry ${antPhrase(a)}, so only people whose own cells already have ${a.length > 1 ? 'all of these' : 'it'} can receive them safely.`;
  S['recv.' + g] =
    g === 'AB+'
      ? `${G} can receive red blood cells from every group: ${list(from)}. That's why AB positive is called the universal recipient. Its cells already have the A, B and D antigens, so its body has nothing to attack.`
      : g === 'O−'
        ? `${G} can receive red blood cells only from O negative. Its cells have no A, B or D antigens, so its body would attack any donor cells that carry them.`
        : `${G} can receive red blood cells from ${list(from)}. Its cells already have ${antPhrase(a)}, so its body accepts donor cells that carry ${a.length > 1 ? 'these antigens' : 'this antigen'}, or none at all.`;
  S['safe.' + g] = `All the safe bags for a ${G} patient are: ${list(from)}. Any of these would have saved the patient.`;
}
// self-check: the universal donor gives to all 8, AB positive receives from all 8, O negative receives only from itself
console.assert(GROUPS.filter((p) => safe('O−', p)).length === 8 && GROUPS.filter((d) => safe(d, 'AB+')).length === 8 && GROUPS.filter((d) => safe(d, 'O−')).length === 1);

// ---------- Family genes, worked out from the parents' possible gene pairs ----------
const GENES = { A: ['AA', 'AO'], B: ['BB', 'BO'], AB: ['AB'], O: ['OO'] };
const pheno = (x, y) => {
  const s = new Set([x, y]);
  return s.has('A') && s.has('B') ? 'AB' : s.has('A') ? 'A' : s.has('B') ? 'B' : 'O';
};
const spell = (pair) => pair.split('').join(' ');
const orList = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a.at(-1));
for (const m of Object.keys(GENES))
  for (const f of Object.keys(GENES)) {
    const kids = new Set();
    for (const gm of GENES[m]) for (const gf of GENES[f]) for (const x of gm) for (const y of gf) kids.add(pheno(x, y));
    const out = ['A', 'B', 'AB', 'O'].filter((k) => kids.has(k));
    let note = '';
    if (kids.has('O') && m !== 'O' && f !== 'O') note = ' Yes, even O is possible! If both parents carry a hidden O gene, the baby can get one O from each of them.';
    else if (!kids.has('O') && (m === 'AB' || f === 'AB')) note = ' The baby can never be O here, because the AB parent has no O gene to pass on.';
    else if (out.length === 1) note = ' Both parents only have O genes, so O is the only possibility.';
    S[`fam.${m}.${f}`] =
      `Let's work it out. The mother is group ${m}, so her genes could be ${GENES[m].map(spell).join(', or ')}. ` +
      `The father is group ${f}, so his genes could be ${GENES[f].map(spell).join(', or ')}. ` +
      `The baby gets one gene from each parent, like picking one card from each parent's hand. ` +
      `So the baby's blood group ${out.length === 1 ? 'can only be ' + out[0] : 'could be ' + orList(out)}.${note}`;
  }
console.assert(S['fam.A.B'].includes('A, B, AB or O') && S['fam.AB.O'].includes('A or B'));

module.exports = S;
