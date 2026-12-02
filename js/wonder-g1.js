/* Science Quest by Curious Nest: Wonder Journeys for Grade 1 (National Curriculum Year 2).
   Each journey: a real-life story from a different country, a wonder question, small finding-out steps, the answer, key words and a quick quiz.
   Pictures: img/wonder/<journey id>/<page>.jpg (cover, s1-s3 story, q wonder, f1-f4 steps, a answer).
   "b" is the picture brief for the designer; it is not shown on the website. Answer index is always 0 (options are shuffled on the page). */
window.SQ_WONDER = window.SQ_WONDER || {};
window.SQ_WONDER.g1 = { name: 'Grade 1', year: 'Year 2', journeys: [

/* ================= LIVING THINGS AND THEIR HABITATS ================= */
{ id: 'w-g1-living-1', keepText: ['s1'], topic: 'living', topicName: 'Living things and their habitats', icon: '🦀', child: 'Kenji', place: 'Okinawa, Japan', badge: 'Life Detective',
  q: 'How can I tell if something is alive, was alive, or was never alive?',
  nc: 'Explore and compare the differences between things that are living, dead, and things that have never been alive',
  story: [
    { t: 'Kenji lives in Okinawa, a sunny island in the south of Japan. On Saturday, his class joins a beach clean-up. Everyone gets a bag and a pair of gloves.', b: 'Kenji (about 7, Japanese boy, sun hat) on a white sandy beach with turquoise sea, classmates with clean-up bags and gloves, a teacher holding a sign "Beach Clean-up".' },
    { t: 'Kenji finds lots of things in the sand: a little crab running sideways, an empty shell, a piece of dry seaweed, a stone and a plastic bottle.', b: 'Close-up of the sand with a small crab scuttling, an empty spiral shell, dry brown seaweed, a smooth grey stone and a plastic bottle. Kenji kneeling and pointing.' },
    { t: 'His teacher says, "Put the rubbish in the bag, but leave the living things on the beach." Kenji stops. "Which ones are living?" he wonders. "The crab moves... but what about the shell and the seaweed?"', b: 'Kenji holding the bag, looking puzzled at the five objects, thought bubble with a question mark. Teacher smiling in the background.' } ],
  guess: ['Living things move, grow, eat and have babies', 'Anything that is on the beach is alive', 'Only things that are big are alive'],
  steps: [
    { h: 'Signs of life', t: 'Living things move, breathe, eat or drink, grow, and have young. A crab does all of these, so the crab is alive.', b: 'A crab in the middle with small icons around it: moving legs, breathing bubbles, eating, a tiny baby crab growing bigger.',
      check: { q: 'Which of these is a sign that something is alive?', o: ['It grows', 'It is shiny', 'It is hard'], a: 0 } },
    { h: 'Once alive (dead)', t: 'The empty shell was once part of a living sea snail. The dry seaweed was once a living plant in the sea. They were alive before, but they are dead now.', b: 'Split picture: left side a living sea snail with its shell and green seaweed waving in the sea; right side the empty shell and dry seaweed on the sand.',
      check: { q: 'The dry seaweed is...', o: ['dead, because it was once alive', 'never alive', 'alive and growing'], a: 0 } },
    { h: 'Never alive', t: 'The stone and the plastic bottle were never alive. They never ate, grew or breathed. Plastic is made by people in factories.', b: 'The stone and the plastic bottle with a big "never alive" label. Small picture of a factory making bottles.',
      try: 'Go on a hunt around your home or garden. Find one thing that is alive, one that was once alive (like a dry leaf or a wooden spoon), and one that was never alive.' },
    { h: 'Sort them out', t: 'Scientists sort things into three groups: alive, dead (once alive), and never alive. Plants are living things too, even though they cannot walk.', b: 'Three sorting hoops on the sand labelled Alive, Dead, Never alive: crab and a green beach plant in the first, shell and dry seaweed in the second, stone and bottle in the third.',
      check: { q: 'Is a green plant alive?', o: ['Yes, it grows and needs water', 'No, it cannot walk', 'No, it is never alive'], a: 0 } } ],
  answer: { t: 'Living things move, breathe, eat, grow and have young. Some things were alive once, like the shell and the dry seaweed, so they are dead now. Some things were never alive, like the stone and the bottle.', b: 'Kenji smiling, putting the bottle into the rubbish bag and gently letting the crab go back to the sea. The three sorting hoops beside him.' },
  words: [['living', 'Something that is alive now. It grows, breathes and needs food or water.'], ['dead', 'Something that was alive before but is not alive now.'], ['never alive', 'Something that has never been alive, like a stone or plastic.']],
  quiz: [
    { q: 'Which one was never alive?', o: ['A stone', 'A crab', 'A tree'], a: 0 },
    { q: 'An empty shell is...', o: ['dead, because it was once part of a living animal', 'alive', 'never alive'], a: 0 },
    { q: 'What do all living things do?', o: ['Grow', 'Shine', 'Float'], a: 0 } ] },

{ id: 'w-g1-living-2', topic: 'living', topicName: 'Living things and their habitats', icon: '🦓', child: 'Amara', place: 'Maasai Mara, Kenya', badge: 'Habitat Hero',
  q: 'Why do zebras live on the grassland, and who eats who?',
  nc: 'Identify that most living things live in habitats to which they are suited; describe how animals obtain their food using a simple food chain',
  story: [
    { t: 'Amara lives in Nairobi, in Kenya. In the holidays, she goes with her grandmother to the Maasai Mara. It is a huge grassland full of wild animals.', b: 'Amara (about 7, Kenyan girl, braided hair) and her grandmother in a safari jeep with the roof open, wide golden grassland and an acacia tree.' },
    { t: 'Amara sees hundreds of zebras munching the long grass. Then, under a tree, she spots a lion resting in the shade. The zebras keep watching it.', b: 'A herd of zebras eating grass, a lion lying under an acacia tree, Amara pointing with binoculars around her neck.' },
    { t: 'At home, Amara watches a film about polar bears in the snow. "Could a zebra live in the snow?" she asks. "And why does the lion stay near the zebras?"', b: 'Amara on a sofa watching a TV showing a polar bear on ice, a thought bubble with a zebra shivering in snow and a lion next to zebras.' } ],
  guess: ['Each animal lives where it can find its food and shelter', 'Animals live anywhere they like', 'Zebras live on the grassland to play with lions'],
  steps: [
    { h: 'A habitat is a home', t: 'A habitat is the place where a plant or animal lives. It gives the animal food, water and shelter. The grassland is a habitat.', b: 'The grassland with labels: grass (food), river (water), trees and bushes (shelter). Zebras and giraffes in it.',
      check: { q: 'What is a habitat?', o: ['The place where a living thing lives', 'A kind of food', 'A type of car'], a: 0 } },
    { h: 'Just right for zebras', t: 'Zebras eat grass, and the grassland has lots of it. A zebra has no thick fur, so it would be too cold in the snow. The grassland suits the zebra.', b: 'Zebra happily eating grass on the left; on the right a zebra shivering in snow with a big red cross.',
      check: { q: 'Why does a zebra live on the grassland?', o: ['There is lots of grass for it to eat', 'It likes the snow', 'It eats fish'], a: 0 } },
    { h: 'Just right for polar bears', t: 'A polar bear has thick white fur and a layer of fat to keep warm. It catches seals in the icy sea. The Arctic suits the polar bear.', b: 'Polar bear on Arctic ice near the sea, labels: thick fur, fat layer, seal in the water.',
      try: 'Pick an animal you love. Draw it in its habitat. Label its food, water and shelter.' },
    { h: 'Who eats who?', t: 'A food chain shows who eats who. Grass grows using sunlight. The zebra eats the grass. The lion eats the zebra. Every food chain starts with a plant.', b: 'A simple food chain with arrows: sun → grass → zebra → lion, drawn in a friendly way (no blood).',
      check: { q: 'What does every food chain start with?', o: ['A plant', 'A lion', 'A rock'], a: 0 } } ],
  answer: { t: 'Zebras live on the grassland because it has the grass they eat and the warm weather they need. That is their habitat. The lion lives near the zebras because it eats them: grass → zebra → lion is a food chain.', b: 'Amara with her grandmother at sunset, drawing a food chain in her notebook: grass, zebra, lion. Zebras in the background.' },
  words: [['habitat', 'The natural home of a plant or animal.'], ['food chain', 'A line that shows who eats who.'], ['suited', 'Just right for a place.']],
  quiz: [
    { q: 'Which animal is suited to the snowy Arctic?', o: ['Polar bear', 'Zebra', 'Camel'], a: 0 },
    { q: 'In the food chain grass → zebra → lion, what does the zebra eat?', o: ['Grass', 'Lions', 'Fish'], a: 0 },
    { q: 'A habitat gives an animal...', o: ['food, water and shelter', 'toys and games', 'nothing at all'], a: 0 } ] },

{ id: 'w-g1-living-3', topic: 'living', topicName: 'Living things and their habitats', icon: '🪵', child: 'Freya', place: 'Yorkshire, England', badge: 'Log Lifter',
  q: 'Why do tiny creatures hide under logs and stones?',
  nc: 'Identify and name a variety of plants and animals in their habitats, including microhabitats',
  story: [
    { t: 'Freya lives in a village in Yorkshire, in the north of England. It has rained all week. On Sunday the sun comes out, and she runs into the garden in her wellies.', b: 'Freya (about 7, English girl, red wellies, raincoat) in a green garden with puddles, a stone wall and an old log near the hedge.' },
    { t: 'Freya and her dad roll over the old log. Underneath, it is dark and damp. Woodlice scurry away, a worm wriggles, and a beetle hurries into the soil.', b: 'Freya and her dad lifting a mossy log. Underneath: dark damp soil, woodlice, an earthworm, a black beetle, a small slug. Freya amazed.' },
    { t: 'Freya looks at the sunny lawn. There are no woodlice there at all. "Why do they all hide under the log?" she asks.', b: 'Freya looking from the dry sunny lawn to the dark spot under the log, a thought bubble with a woodlouse and a question mark.' } ],
  guess: ['It is damp, dark and safe under the log', 'They are scared of Freya', 'They are sleeping because it is night'],
  steps: [
    { h: 'A tiny habitat', t: 'A microhabitat is a very small habitat, like the space under a log, a stone or a pile of leaves. Lots of minibeasts live there.', b: 'Magnifying glass over the space under a log showing woodlice, a worm and a beetle, label "microhabitat".',
      check: { q: 'What is a microhabitat?', o: ['A very small habitat', 'A huge forest', 'A kind of animal'], a: 0 } },
    { h: 'Damp and dark', t: 'Woodlice dry out quickly in the sun. Under the log it is damp and dark, so their bodies stay moist. That is just right for them.', b: 'Two woodlice: one under the log (happy, moist), one on a sunny path (drying out, sad). A sun shining on the path.',
      check: { q: 'Why do woodlice like it under logs?', o: ['It is damp and dark', 'It is hot and dry', 'It is noisy'], a: 0 } },
    { h: 'Food and safety', t: 'The old log is rotting. Woodlice and worms eat the rotting wood and dead leaves. Under the log, birds cannot see them easily.', b: 'A blackbird on the lawn looking around, minibeasts safely hidden under the log eating rotten wood and dead leaves.',
      try: 'With an adult, gently lift a stone or log. Count the minibeasts. Then put it back carefully so their home stays safe.' },
    { h: 'Different spots, different creatures', t: 'Scientists compare microhabitats. Under a log you find woodlice and worms. On a sunny wall you might find ants or spiders. Each creature lives where it is suited.', b: 'A simple garden map with three spots: under a log (woodlice, worm), on a sunny wall (ant, spider), in a pile of leaves (beetle, snail).',
      check: { q: 'What should you do after looking under a log?', o: ['Put it back carefully', 'Take the log away', 'Leave it upside down'], a: 0 } } ],
  answer: { t: 'Woodlice and other minibeasts hide under logs because it is a damp, dark microhabitat. Their bodies stay moist, they can eat rotting wood and leaves, and birds cannot find them easily.', b: 'Freya gently putting the log back, a tally chart in her hand showing woodlice, worms and beetles she counted.' },
  words: [['microhabitat', 'A very small habitat, like under a log or stone.'], ['minibeast', 'A small animal such as a woodlouse, worm or beetle.'], ['damp', 'A little bit wet.']],
  quiz: [
    { q: 'Where would you most likely find woodlice?', o: ['Under a damp log', 'On a hot sunny path', 'In the sky'], a: 0 },
    { q: 'What do woodlice eat?', o: ['Rotting wood and dead leaves', 'Sweets', 'Stones'], a: 0 },
    { q: 'Why is it safe under the log?', o: ['Birds cannot see them easily', 'It is very noisy', 'It is very bright'], a: 0 } ] },

/* ================= PLANTS ================= */
{ id: 'w-g1-plants-1', topic: 'plants', topicName: 'Plants', icon: '🌷', child: 'Noor', place: 'Keukenhof, Netherlands', badge: 'Bulb Botanist',
  q: 'How can a bright tulip come out of a brown bulb?',
  nc: 'Observe and describe how seeds and bulbs grow into mature plants',
  story: [
    { t: 'Noor lives in the Netherlands. In spring, she visits Keukenhof with her grandpa. It is one of the biggest flower gardens in the world, with millions of tulips.', b: 'Noor (about 7, Dutch girl, curly brown hair) holding her grandpa\'s hand, walking past huge stripes of red, yellow and purple tulips, a windmill in the distance.' },
    { t: 'In the autumn, Grandpa gives Noor a brown, papery thing. It looks like a small onion. "Plant this in the garden," he says. "In spring, you will see a tulip."', b: 'Grandpa placing a brown tulip bulb in Noor\'s hand in an autumn garden with falling leaves. Noor looking doubtful.' },
    { t: 'Noor turns it over. It is dry and brown. "How can a bright red flower come out of this?" she wonders.', b: 'Noor holding up the bulb, a thought bubble showing a red tulip and a big question mark.' } ],
  guess: ['The bulb has food and a tiny plant inside that grows', 'Grandpa will swap it for a flower', 'The bulb turns red by itself'],
  steps: [
    { h: 'Seeds and bulbs', t: 'Many plants grow from seeds. Some plants, like tulips, onions and garlic, grow from bulbs. A bulb is a store of food for a new plant.', b: 'A row of things: sunflower seeds, a bean, a tulip bulb, an onion and a garlic bulb. Labels "seeds" and "bulbs".',
      check: { q: 'Which of these grows from a bulb?', o: ['Tulip', 'Sunflower', 'Apple tree'], a: 0 } },
    { h: 'Look inside', t: 'If you cut a bulb in half, you can see layers of stored food. In the middle there is a tiny shoot. It is waiting to grow.', b: 'A tulip bulb cut in half showing white layers and a small green shoot in the centre, labelled "stored food" and "tiny shoot".',
      check: { q: 'What is inside a bulb?', o: ['Stored food and a tiny shoot', 'Sand', 'Water only'], a: 0 } },
    { h: 'Roots and shoots', t: 'In the cold soil, roots grow down from the bottom of the bulb. In spring, the shoot grows up and pushes out of the soil. It uses the food stored in the bulb.', b: 'Cut-away of soil: bulb with roots going down and a green shoot pushing up through the surface, a little spring sun.',
      try: 'Put an onion or a garlic bulb on top of a glass of water so just the bottom touches. Watch roots grow in a few days!' },
    { h: 'From bulb to flower', t: 'The shoot grows leaves and a stem. A bud forms at the top. Then the bud opens into a flower. Now the tulip is a mature (grown-up) plant.', b: 'Four stages in a row: bulb in soil, shoot with leaves, stem with closed bud, open red tulip.',
      check: { q: 'What comes just before the flower opens?', o: ['A bud', 'A seed', 'A fruit'], a: 0 } } ],
  answer: { t: 'The brown bulb has food stored inside and a tiny shoot in the middle. In the soil, roots grow down and the shoot grows up. It grows leaves, a stem and a bud, and in spring the bud opens into a bright tulip.', b: 'Noor in spring, kneeling by a bright red tulip in her garden, grandpa clapping. A small drawing of the four stages in her hand.' },
  words: [['bulb', 'An underground store of food that a new plant grows from.'], ['shoot', 'A new plant growing up out of the soil.'], ['mature', 'Fully grown.']],
  quiz: [
    { q: 'What grows down from a bulb?', o: ['Roots', 'Flowers', 'Fruit'], a: 0 },
    { q: 'What does the new shoot use to grow before it has leaves?', o: ['The food stored in the bulb', 'Sweets', 'Nothing'], a: 0 },
    { q: 'What is the right order?', o: ['Bulb, shoot, bud, flower', 'Flower, bud, bulb, shoot', 'Bud, bulb, flower, shoot'], a: 0 } ] },

{ id: 'w-g1-plants-2', keepText: ['s1'], topic: 'plants', topicName: 'Plants', icon: '🫘', child: 'Mateo', place: 'Cusco, Peru', badge: 'Fair Test Farmer',
  q: 'Why did my bean plant in the cupboard go yellow?',
  nc: 'Find out and describe how plants need water, light and a suitable temperature to grow and stay healthy',
  story: [
    { t: 'Mateo lives near Cusco, high in the Andes mountains of Peru. His family grows beans and potatoes on their farm. Mateo helps to plant the beans.', b: 'Mateo (about 7, Peruvian boy, colourful knitted chullo hat) on a terraced mountain farm with his mother, planting beans. Mountains and blue sky behind.' },
    { t: 'At school, Mateo plants two bean seeds in two pots. He puts one on the sunny window. He puts the other one in a dark cupboard, to keep it safe.', b: 'Classroom: Mateo holding two pots, one going on a sunny windowsill, one going into a dark cupboard.' },
    { t: 'After two weeks, Mateo opens the cupboard. The bean plant is tall, thin, floppy and yellow! The window plant is short, strong and green. "What happened?" he asks.', b: 'Two plants side by side: a green strong bean plant from the window, a pale yellow floppy tall one from the cupboard. Mateo looking shocked.' } ],
  guess: ['The plant in the cupboard had no light', 'The cupboard plant was too cold', 'Yellow beans grow in cupboards'],
  steps: [
    { h: 'What plants need', t: 'To grow and stay healthy, plants need water, light and the right temperature (not too hot and not too cold).', b: 'A healthy bean plant in the middle with three labelled icons: a water drop, the sun, a thermometer.',
      check: { q: 'Which three things do plants need?', o: ['Water, light and the right temperature', 'Toys, music and sweets', 'Sand, wind and noise'], a: 0 } },
    { h: 'A fair test', t: 'Mateo makes a fair test. He uses the same kind of seed, pot, soil and water for each plant. He changes only one thing: light or no light.', b: 'Two identical pots with labels: same seed, same soil, same water. One under a sun icon, one under a dark cupboard icon.',
      check: { q: 'In a fair test, how many things do you change?', o: ['Only one', 'Everything', 'Nothing'], a: 0 } },
    { h: 'Light makes leaves green', t: 'Plants use light to make their food in their green leaves. With no light, the plant cannot make food. It turns pale and yellow, and grows tall and thin looking for light.', b: 'Close-up: a green leaf in sunlight with a smiley "making food" sign; a yellow leaf in the dark looking weak.',
      try: 'With an adult, grow two cress pots: one in the light, one in a dark cupboard. Water both the same. Compare them after a week.' },
    { h: 'Water and warmth too', t: 'Mateo tries again. A plant with no water goes droopy and dries out. A plant left outside on a freezing mountain night can be damaged by the cold.', b: 'Three small pictures: droopy plant with dry soil, frosty plant on a cold mountain night, healthy plant with water, light and warmth.',
      check: { q: 'What happens to a plant with no water?', o: ['It goes droopy and dries out', 'It turns purple', 'It grows faster'], a: 0 } } ],
  answer: { t: 'The bean in the cupboard went yellow because it had no light. Plants need light to make food in their green leaves. They also need water and the right temperature to grow and stay healthy.', b: 'Mateo putting the yellow plant back on the sunny window, a chart on the wall: water ✓, light ✓, right temperature ✓.' },
  words: [['light', 'What we get from the Sun or a lamp. Plants need it to make food.'], ['temperature', 'How hot or cold something is.'], ['fair test', 'A test where you change only one thing.']],
  quiz: [
    { q: 'Why did the cupboard plant turn yellow?', o: ['It had no light', 'It had too much water', 'It was too happy'], a: 0 },
    { q: 'In Mateo\'s test, what did he change?', o: ['Light or no light', 'The kind of seed', 'The pot size'], a: 0 },
    { q: 'Where do plants make their food?', o: ['In their green leaves', 'In their roots only', 'In the pot'], a: 0 } ] },

{ id: 'w-g1-plants-3', topic: 'plants', topicName: 'Plants', icon: '🍅', child: 'Elsa', place: 'Stockholm, Sweden', badge: 'Greenhouse Guardian',
  q: 'Why can\'t we plant tomatoes outside in winter?',
  nc: 'Find out and describe how plants need water, light and a suitable temperature to grow and stay healthy',
  story: [
    { t: 'Elsa lives in Stockholm, in Sweden. In winter it is very cold. The ground is frozen and covered in snow for months.', b: 'Elsa (about 7, Swedish girl, woolly hat and mittens) walking in a snowy Stockholm street with colourful old houses and a frozen lake.' },
    { t: 'Elsa\'s neighbour, Mrs Lind, has a glass greenhouse in her garden. Inside, it is warm, and there are green tomato plants with red tomatoes!', b: 'Inside a glass greenhouse: Mrs Lind (older lady) and Elsa among green tomato plants with red tomatoes, snow on the glass roof outside.' },
    { t: 'Elsa asks her mum to plant tomato seeds in their garden. Mum laughs, "Not now, Elsa! Wait for summer." Elsa frowns. "Why can\'t we plant tomatoes outside in winter?"', b: 'Elsa at the window holding a packet of tomato seeds, looking at the snowy garden, her mum shaking her head kindly.' } ],
  guess: ['It is too cold outside for tomato plants', 'Tomatoes do not like snowmen', 'Tomatoes only grow in shops'],
  steps: [
    { h: 'Too cold to grow', t: 'Every plant needs the right temperature. Tomato plants need warm weather. In freezing weather, their leaves get damaged and the plant dies.', b: 'A tomato plant in the snow with drooping black frosted leaves next to a happy tomato plant in warm sun. A thermometer for each.',
      check: { q: 'What do tomato plants need?', o: ['Warm weather', 'Freezing snow', 'No water'], a: 0 } },
    { h: 'A warm glass house', t: 'A greenhouse is made of glass. Sunlight comes in through the glass and warms the air inside. The glass keeps the warm air in, so plants can grow even when it is cold outside.', b: 'Cut-away of a greenhouse with yellow sun arrows going in, red warm air swirling inside, snow and blue cold air outside.',
      check: { q: 'Why is it warm inside a greenhouse?', o: ['The glass lets sunlight in and keeps the warm air in', 'It has a fire inside', 'The plants make it warm'], a: 0 } },
    { h: 'Light in the dark winter', t: 'In Swedish winter the days are very short and dark. Mrs Lind also uses special plant lamps, because plants need light as well as warmth.', b: 'Greenhouse at 3 pm, sky already dark outside, warm pink-white grow lamps shining on the tomato plants.',
      try: 'Put two ice cubes on two saucers: one inside a clear plastic box on a sunny window, one outside the box. Which melts first? The box is like a mini greenhouse.' },
    { h: 'Plant at the right time', t: 'Farmers and gardeners plant seeds at the right time of year. In Sweden, people plant tomatoes outside in late spring, when the frost is over and the days are long.', b: 'A simple year circle: winter (snow, no planting), spring (planting seeds), summer (tomatoes growing in the garden), autumn (picking).',
      check: { q: 'When does Elsa\'s family plant tomatoes outside?', o: ['In late spring, when the frost is over', 'In the middle of winter', 'Never'], a: 0 } } ],
  answer: { t: 'We cannot plant tomatoes outside in winter because it is too cold for them, and the frost would damage them. Plants need a suitable temperature. A greenhouse keeps the warmth in, so tomatoes can grow inside it.', b: 'Elsa in summer, picking red tomatoes in her own garden with her mum, Mrs Lind waving from her greenhouse.' },
  words: [['greenhouse', 'A glass building that keeps plants warm.'], ['frost', 'Ice that forms when it is below freezing.'], ['suitable', 'Right for something.']],
  quiz: [
    { q: 'What would happen to a tomato plant outside in a Swedish winter?', o: ['The frost would damage it', 'It would grow faster', 'It would turn into a potato'], a: 0 },
    { q: 'What is a greenhouse made of?', o: ['Glass', 'Snow', 'Paper'], a: 0 },
    { q: 'Plants need water, light and...', o: ['a suitable temperature', 'a television', 'loud music'], a: 0 } ] },

/* ================= ANIMALS, INCLUDING HUMANS ================= */
{ id: 'w-g1-animals-1', topic: 'animals', topicName: 'Animals, including humans', icon: '🦘', child: 'Mia', place: 'Queensland, Australia', badge: 'Life Cycle Spotter',
  q: 'Will the baby kangaroo grow up to look like its mum?',
  nc: 'Notice that animals, including humans, have offspring which grow into adults',
  story: [
    { t: 'Mia lives in Brisbane, in Queensland, Australia. For her birthday, her family visits a wildlife sanctuary where kangaroos hop around freely.', b: 'Mia (about 7, Aboriginal Australian girl) with her parents at a sunny wildlife sanctuary with eucalyptus trees and grey kangaroos hopping.' },
    { t: 'A mother kangaroo stops near Mia. Suddenly, a tiny head peeps out of her pouch! "That is a joey," says the ranger. "A baby kangaroo."', b: 'A mother kangaroo with a joey\'s head peeking out of the pouch, Mia delighted, a friendly ranger in a hat kneeling beside her.' },
    { t: 'The joey is small, with big ears and thin legs. It looks so different from its big strong mum. "Will it really grow up to be like her?" Mia wonders.', b: 'Mia comparing the tiny joey and the tall mother kangaroo, a thought bubble with a small joey turning into a big kangaroo with a question mark.' } ],
  guess: ['Yes, the joey will grow into an adult kangaroo', 'No, it will grow into a different animal', 'The joey will stay small forever'],
  steps: [
    { h: 'Offspring', t: 'When animals have babies, the babies are called offspring. A kangaroo\'s offspring is a joey. Your parents\' offspring is you!', b: 'Pairs of parent and baby: kangaroo and joey, cat and kitten, sheep and lamb, human mum and baby.',
      check: { q: 'What is the baby of a kangaroo called?', o: ['A joey', 'A kitten', 'A chick'], a: 0 } },
    { h: 'Growing in the pouch', t: 'A newborn joey is as small as a jelly bean! It lives in its mum\'s pouch and drinks her milk. After about six months it starts to peep out and hop.', b: 'Three stages: a tiny pink joey in the pouch, a furry joey peeking out, a young joey hopping next to mum.',
      check: { q: 'Where does a young joey live?', o: ['In its mum\'s pouch', 'In a nest in a tree', 'Under the sea'], a: 0 } },
    { h: 'Some babies look different', t: 'Some offspring look like their parents, like a joey or a puppy. Others look very different! A tadpole grows into a frog, and a caterpillar becomes a butterfly.', b: 'Two life cycles: frogspawn → tadpole → froglet → frog, and egg → caterpillar → chrysalis → butterfly, drawn as circles.',
      try: 'Find a baby photo of yourself. How have you changed? What is the same?' },
    { h: 'Humans grow too', t: 'Humans grow too: baby, toddler, child, teenager, adult. Animals always grow into adults of the same kind as their parents.', b: 'A line of the same family person growing: baby, toddler, child, teenager, adult, older adult.',
      check: { q: 'What does a tadpole grow into?', o: ['A frog', 'A fish', 'A bird'], a: 0 } } ],
  answer: { t: 'Yes! The joey is the kangaroo\'s offspring. It will grow and grow until it becomes an adult kangaroo, just like its mum. All animals, including humans, have offspring that grow into adults.', b: 'Mia at home drawing a kangaroo life cycle: tiny joey in pouch, joey peeking out, young kangaroo, adult kangaroo.' },
  words: [['offspring', 'The babies or young of an animal or person.'], ['adult', 'A fully grown animal or person.'], ['life cycle', 'How a living thing is born, grows and has its own young.']],
  quiz: [
    { q: 'What will a joey grow into?', o: ['An adult kangaroo', 'A koala', 'A bird'], a: 0 },
    { q: 'Which baby looks very different from its parent?', o: ['A caterpillar', 'A puppy', 'A lamb'], a: 0 },
    { q: 'What are animal babies called?', o: ['Offspring', 'Habitats', 'Bulbs'], a: 0 } ] },

{ id: 'w-g1-animals-2', topic: 'animals', topicName: 'Animals, including humans', icon: '🐈', child: 'Elif', place: 'Istanbul, Turkey', badge: 'Kind Carer',
  q: 'What does a kitten need to stay alive? Do I need the same things?',
  nc: 'Find out about and describe the basic needs of animals, including humans, for survival (water, food and air)',
  story: [
    { t: 'Elif lives in Istanbul, a big city in Turkey. Istanbul is famous for its street cats. People leave out bowls of food and water, and some even build little cat houses.', b: 'Elif (about 7, Turkish girl) on a hilly Istanbul street with a mosque dome in the distance, cats lounging on steps, a small wooden cat house and bowls by a shop door.' },
    { t: 'One morning, Elif finds a tiny kitten hiding in a box. It is mewing and its mum is not there. Elif\'s neighbour, Mr Kaya, the shopkeeper, comes to help.', b: 'Elif crouching by a cardboard box with a small grey kitten, Mr Kaya (older shopkeeper with an apron) bending down kindly.' },
    { t: '"We must look after it," says Mr Kaya. Elif nods. "But what does a kitten need to stay alive?" she asks. "Is it the same as me?"', b: 'Elif holding the kitten wrapped in a soft scarf, thought bubble with a bowl, a glass of water and a question mark.' } ],
  guess: ['Water, food and air, just like me', 'Only toys and cuddles', 'Kittens do not need anything'],
  steps: [
    { h: 'Water', t: 'All animals need water to stay alive, including humans. Elif puts a small bowl of clean water next to the kitten. She drinks water every day too.', b: 'The kitten lapping water from a bowl; Elif drinking from a glass beside it.',
      check: { q: 'Do all animals need water?', o: ['Yes', 'No, only fish', 'Only in summer'], a: 0 } },
    { h: 'Food', t: 'Animals need food to grow and get energy. A young kitten needs special kitten milk or soft kitten food. Elif needs food to grow too, but she eats different food from the kitten.', b: 'Kitten eating soft food from a dish, Elif eating a Turkish breakfast (simit bread, cheese, tomatoes, olives).',
      check: { q: 'Why do animals need food?', o: ['To grow and get energy', 'To stay clean', 'To sleep'], a: 0 } },
    { h: 'Air', t: 'Animals need air to breathe. We cannot see air, but it is all around us. The kitten breathes through its nose, just like Elif.', b: 'Kitten sleeping with a gently rising tummy, Elif taking a deep breath with soft air swirls drawn around them.',
      try: 'Put your hand on your chest and take a deep breath. Can you feel it move? You are breathing in air.' },
    { h: 'Shelter and care', t: 'Water, food and air are basic needs: no animal can live without them. Animals also need shelter to keep safe and warm. Mr Kaya finds a family who will love the kitten.', b: 'The kitten curled up in a warm cat house with a blanket; a smiling family arriving to adopt it, Elif waving.',
      check: { q: 'Which three things does every animal need to stay alive?', o: ['Water, food and air', 'Toys, a ball and a bed', 'Sunglasses, shoes and a hat'], a: 0 } } ],
  answer: { t: 'A kitten needs water, food and air to stay alive. These are its basic needs. Elif needs the same three things! All animals, including humans, need water, food and air to survive.', b: 'Elif and the adopted kitten with its new family. Three big icons above them: water, food, air.' },
  words: [['basic needs', 'The things a living thing must have to stay alive.'], ['survive', 'To stay alive.'], ['shelter', 'A safe place that protects from weather and danger.']],
  quiz: [
    { q: 'Which is NOT a basic need?', o: ['A toy', 'Water', 'Air'], a: 0 },
    { q: 'Do humans need the same basic needs as a kitten?', o: ['Yes: water, food and air', 'No, humans need nothing', 'Only food'], a: 0 },
    { q: 'What do we breathe?', o: ['Air', 'Water', 'Sand'], a: 0 } ] },

{ id: 'w-g1-animals-3', topic: 'animals', topicName: 'Animals, including humans', icon: '⚽', child: 'Kofi', place: 'Accra, Ghana', badge: 'Healthy Hero',
  q: 'How do I keep my body healthy and strong?',
  nc: 'Describe the importance for humans of exercise, eating the right amounts of different types of food, and hygiene',
  story: [
    { t: 'Kofi lives in Accra, the capital city of Ghana. Every afternoon, he plays football with his friends on the sandy pitch near his home.', b: 'Kofi (about 7, Ghanaian boy, football shirt) running with a ball on a sandy pitch, friends chasing, palm trees and colourful houses behind.' },
    { t: 'After the match, Kofi is hot and puffing. He puts his hand on his chest. His heart goes thump, thump, thump, very fast!', b: 'Kofi sitting on the ground after the game, sweating, hand on chest, a small drawing of a heart beating fast.' },
    { t: 'At home, Mum is cooking jollof rice with chicken and vegetables. Kofi runs to the table. "Wash your hands first!" says Mum. "And don\'t only eat the rice!" Kofi sighs. "Why do we have to do all these things?"', b: 'Ghanaian kitchen: Mum serving jollof rice, chicken and vegetables, a bowl of fruit; Kofi reaching for the food with muddy hands, Mum pointing to the sink.' } ],
  guess: ['By exercising, eating different healthy foods and keeping clean', 'By eating only rice', 'By sitting still all day'],
  steps: [
    { h: 'Exercise', t: 'When you exercise, your heart beats faster to send more blood to your muscles. Exercise makes your heart, lungs and muscles strong. Children should be active every day.', b: 'Children doing different activities: football, skipping, swimming, dancing. A heart and muscles icon with "stronger" arrows.',
      check: { q: 'What happens to your heart when you run?', o: ['It beats faster', 'It stops', 'It gets smaller'], a: 0 } },
    { h: 'Different foods', t: 'Your body needs different types of food. Rice and bread give energy. Chicken, fish and beans help you grow. Fruit and vegetables keep you well. Water keeps you going.', b: 'Kofi\'s plate divided into sections: jollof rice (energy), chicken and beans (growing), vegetables and fruit (staying well), and a glass of water.',
      check: { q: 'Which food helps your body grow?', o: ['Fish, chicken and beans', 'Only sweets', 'Only crisps'], a: 0 } },
    { h: 'The right amounts', t: 'Eating the right amounts matters. Too many sweets and fizzy drinks are bad for your teeth and body. A treat is fine sometimes.', b: 'A balance scale: lots of fruit, vegetables and grains on one side, a small treat on the other. A smiling tooth.',
      try: 'Draw your dinner tonight. Colour the parts that give energy, help you grow and keep you well.' },
    { h: 'Hygiene', t: 'Germs are tiny living things that can make us ill. We cannot see them. Washing hands with soap and water, brushing teeth and having a bath wash germs away.', b: 'Kofi washing his hands with soap at a sink, bubbles everywhere, cartoon germs (friendly-looking) washing away. Toothbrush and towel nearby.',
      check: { q: 'Why do we wash our hands with soap?', o: ['To wash away germs', 'To make them wet only', 'To change their colour'], a: 0 } } ],
  answer: { t: 'Kofi keeps his body healthy by exercising every day, eating the right amounts of different types of food, and keeping clean. Exercise makes his heart strong, food helps him grow, and washing his hands keeps germs away.', b: 'Kofi with clean hands enjoying a balanced plate of jollof rice, chicken and vegetables with his family, football by his chair.' },
  words: [['exercise', 'Moving your body to keep it fit and strong.'], ['hygiene', 'Keeping yourself clean to stay healthy.'], ['germs', 'Tiny living things that can make you ill.']],
  quiz: [
    { q: 'Which keeps your heart strong?', o: ['Exercise', 'Watching TV all day', 'Eating only sweets'], a: 0 },
    { q: 'When should you wash your hands?', o: ['Before eating', 'Never', 'Only on Fridays'], a: 0 },
    { q: 'Why do we eat fruit and vegetables?', o: ['They keep us well', 'They are made of plastic', 'They make our hands dirty'], a: 0 } ] },

/* ================= USES OF EVERYDAY MATERIALS ================= */
{ id: 'w-g1-materials-1', keepText: ['s1','s2','s3'], topic: 'materials', topicName: 'Uses of everyday materials', icon: '🏠', child: 'Aputi', place: 'Nunavut, Canada', badge: 'Home Builder',
  q: 'Why are homes made of different materials around the world?',
  nc: 'Identify and compare the suitability of a variety of everyday materials, including wood, metal, plastic, glass, brick, rock, paper and cardboard for particular uses',
  story: [
    { t: 'Aputi is Inuit. She lives in Iqaluit, in Nunavut, in the far north of Canada. In winter it is very cold and dark, and snow covers everything.', b: 'Aputi (about 7, Inuit girl, warm parka with fur-lined hood) in a snowy town with brightly painted houses, the sky pink and blue in the low winter light.' },
    { t: 'On a trip on the ice, Aputi\'s uncle builds an iglu. He cuts blocks of hard snow and stacks them in a dome. Inside, it is surprisingly cosy!', b: 'Aputi\'s uncle cutting snow blocks with a snow knife and building a dome-shaped iglu; Aputi peeking inside where a small lamp glows.' },
    { t: 'That night, Aputi video-calls her cousin Yasmin in Morocco. Yasmin\'s house is made of thick mud bricks, and it is hot and sunny there. "Why are our homes so different?" Aputi asks.', b: 'Split picture: Aputi in a warm house on a tablet; on the screen, Yasmin standing outside a red-brown mud-brick house in a sunny Moroccan village.' } ],
  guess: ['People choose materials that suit their weather and what they can find', 'People choose materials by their favourite colour', 'All homes are made of snow'],
  steps: [
    { h: 'Materials', t: 'Everything is made of materials. Homes can be made of wood, brick, rock, glass, metal, mud and even snow. Each material has different properties.', b: 'A row of material samples labelled: wood, brick, rock, glass, metal, mud brick, snow block.',
      check: { q: 'Which of these is a material?', o: ['Brick', 'Happy', 'Tuesday'], a: 0 } },
    { h: 'Snow for the Arctic', t: 'Packed snow is full of tiny air pockets. They stop the heat escaping, so an iglu stays warmer inside than the freezing air outside. And on the ice, there is plenty of snow to build with!', b: 'Cut-away of an iglu: warm orange inside, blue icy wind outside, small circles showing air pockets in the snow blocks.',
      check: { q: 'Why is an iglu warm inside?', o: ['Packed snow keeps the heat in', 'It has a heater made of ice', 'The snow is hot'], a: 0 } },
    { h: 'Mud for the desert', t: 'In Morocco, thick mud-brick walls keep the heat out during the hot day. Mud is easy to find there, and it dries hard in the sun.', b: 'A Moroccan mud-brick house with thick walls, bright sun outside and a cool shady room inside, children making mud bricks in wooden moulds.',
      try: 'Look around your home. Find three things made of different materials. Why do you think each material was chosen?' },
    { h: 'Right material, right job', t: 'People choose a material that is suitable for the job. Glass is see-through for windows. Metal is strong for roofs and pipes. Wood is strong and easy to cut for doors.', b: 'A house diagram with labels: glass windows (see-through), metal roof (strong, waterproof), wooden door (strong, easy to shape), brick walls (strong, hard).',
      check: { q: 'Why are windows made of glass?', o: ['Because it is see-through', 'Because it is soft', 'Because it bends'], a: 0 } } ],
  answer: { t: 'Homes are made of different materials because people choose materials that suit their weather and what they can find nearby. Snow keeps the heat in on the cold Arctic ice. Mud keeps the heat out in the hot desert.', b: 'Aputi and Yasmin on the video call again, each holding a drawing of their home with the materials labelled.' },
  words: [['material', 'What something is made of.'], ['suitable', 'Right for the job.'], ['property', 'What a material is like, for example hard, soft, see-through or waterproof.']],
  quiz: [
    { q: 'Why does an iglu suit the Arctic?', o: ['Snow keeps the heat in and there is lots of it', 'Snow is see-through', 'Snow is very hot'], a: 0 },
    { q: 'What do thick mud walls do in a hot place?', o: ['Keep the heat out', 'Melt in the rain only', 'Make the house shiny'], a: 0 },
    { q: 'Which material is best for a window?', o: ['Glass', 'Wood', 'Brick'], a: 0 } ] },

{ id: 'w-g1-materials-2', keepText: ['s1','s2'], topic: 'materials', topicName: 'Uses of everyday materials', icon: '🧥', child: 'Isla', place: 'Glasgow, Scotland', badge: 'Waterproof Wizard',
  q: 'How did people in rainy Scotland finally stay dry?',
  nc: 'Identify and compare the suitability of everyday materials for particular uses; true story: Charles Macintosh, Glasgow, 1823',
  story: [
    { t: 'Isla lives in Glasgow, in Scotland. It rains a lot in Glasgow! Isla has a yellow raincoat, and she loves jumping in puddles.', b: 'Isla (about 7, Scottish girl, freckles, yellow raincoat and blue wellies) jumping in a puddle on a rainy Glasgow street with old stone buildings.' },
    { t: 'On a school trip to a museum, Isla sees an old coat in a glass case. The sign says: "One of the first waterproof coats. Invented in Glasgow by Charles Macintosh, 1823."', b: 'Inside a museum: Isla and classmates looking at an old-fashioned dark coat in a glass case, a portrait of a man in 1800s clothes beside it.' },
    { t: 'Isla thinks about long ago. "Before that, people\'s coats were made of wool and cloth," says the guide. "In the rain, they got soaking wet!" Isla wonders, "How did Charles Macintosh make a coat that keeps the rain out?"', b: 'A drawing from long ago: people in wool coats and hats walking in heavy rain, dripping wet. Isla looking at it with a thought bubble.' } ],
  guess: ['He used a waterproof material that does not let water through', 'He made the coat very thick', 'He used paper'],
  steps: [
    { h: 'Soaking up water', t: 'Wool and cotton cloth are absorbent. That means they soak up water. They are great for keeping warm, but in the rain they get wet and heavy.', b: 'A wool scarf and a cotton shirt under a watering can, both getting dark, wet and heavy, water dripping.',
      check: { q: 'What does absorbent mean?', o: ['It soaks up water', 'It keeps water out', 'It is see-through'], a: 0 } },
    { h: 'A clever idea', t: 'Charles Macintosh was a chemist. In 1823 he found a way to melt rubber (from rubber trees) into a sticky liquid. He spread it between two pieces of cloth.', b: 'Charles Macintosh in his workshop with jars and a pot, spreading sticky brown rubber between two layers of cloth. A rubber tree picture on the wall.',
      check: { q: 'What did Charles Macintosh put between two pieces of cloth?', o: ['Rubber', 'Sand', 'Paper'], a: 0 } },
    { h: 'Waterproof!', t: 'Rubber is waterproof. It does not let water through. When it rained, the water ran off the coat instead of soaking in. People called it a "mackintosh" or "mac". People still say that today!', b: 'A man in a 1820s mackintosh coat in the rain, raindrops sliding off; in a small box, Isla in her modern raincoat with drops sliding off too.',
      try: 'Drip water onto a paper towel, a piece of cotton cloth, a plastic bag and a piece of foil. Which ones keep the water out?' },
    { h: 'Raincoats today', t: 'Today, most raincoats are made of plastic materials that are waterproof and light. Wellies are made of rubber. Umbrellas use waterproof cloth.', b: 'Isla\'s rain kit laid out: plastic raincoat, rubber wellies, umbrella, labelled "waterproof".',
      check: { q: 'Which material are wellies made of?', o: ['Rubber', 'Paper', 'Wool'], a: 0 } } ],
  answer: { t: 'Charles Macintosh kept people dry by using a waterproof material. He put a layer of rubber between two pieces of cloth. Rubber does not let water through, so the rain ran off the coat. We choose waterproof materials for rainy days.', b: 'Isla splashing in a puddle in her raincoat, a small inset of Charles Macintosh\'s coat in the museum smiling at her.' },
  words: [['waterproof', 'Does not let water through.'], ['absorbent', 'Soaks up water.'], ['inventor', 'A person who makes something new for the first time.']],
  quiz: [
    { q: 'Which material is waterproof?', o: ['Rubber', 'Wool', 'Paper towel'], a: 0 },
    { q: 'Where did Charles Macintosh invent his waterproof coat?', o: ['Glasgow, Scotland', 'Accra, Ghana', 'Tokyo, Japan'], a: 0 },
    { q: 'Why did wool coats get heavy in the rain?', o: ['Wool is absorbent', 'Wool is waterproof', 'Wool is made of metal'], a: 0 } ] },

{ id: 'w-g1-materials-3', topic: 'materials', topicName: 'Uses of everyday materials', icon: '🍜', child: 'Chen', place: 'Lanzhou, China', badge: 'Shape Changer',
  q: 'How can one lump of dough become long noodles?',
  nc: 'Find out how the shapes of solid objects made from some materials can be changed by squashing, bending, twisting and stretching',
  story: [
    { t: 'Chen lives in Lanzhou, a city in China. Lanzhou is famous for hand-pulled noodles. Chen\'s grandma makes them by hand every Sunday.', b: 'Chen (about 7, Chinese boy) in a cosy kitchen with his grandma, a wooden board, a bowl of flour, a lump of dough. A Lanzhou street with a noodle shop visible through the window.' },
    { t: 'Grandma squashes the dough, then rolls it into a thick sausage. She holds both ends and stretches it out wide. She twists it, folds it and stretches it again and again.', b: 'Grandma stretching a long rope of dough between her hands, dough twisting in the air, Chen watching with wide eyes and flour on his nose.' },
    { t: 'In just a few minutes, one lump has become a bundle of long, thin noodles! Chen pokes the leftover dough. "How did it change its shape like that?" he asks.', b: 'Grandma holding up dozens of long thin noodles, a pot steaming behind her. Chen pressing a small lump of dough with his finger.' } ],
  guess: ['Grandma used her hands to push and pull the dough into a new shape', 'The dough grew by itself', 'She used magic'],
  steps: [
    { h: 'Pushes and pulls', t: 'You can change the shape of some materials by pushing or pulling them. Grandma pushes and pulls the dough with her hands.', b: 'Hands pushing down on dough (arrow down "push") and pulling dough apart (arrows outward "pull").',
      check: { q: 'What changes the shape of the dough?', o: ['Pushing and pulling it', 'Looking at it', 'Singing to it'], a: 0 } },
    { h: 'Squash and bend', t: 'Squashing means pressing something to make it flatter. Bending means making something curve. You can squash dough, sponge and clay. You can bend a pipe cleaner or a straw.', b: 'Four small pictures: squashing dough flat, squashing a sponge, bending a pipe cleaner, bending a straw.',
      check: { q: 'What is squashing?', o: ['Pressing something flatter', 'Making it longer', 'Painting it'], a: 0 } },
    { h: 'Twist and stretch', t: 'Twisting means turning the ends in different ways. Stretching means pulling to make something longer. Grandma stretches the dough to make long noodles. You can stretch an elastic band too.', b: 'Grandma twisting the dough rope; next to it a child stretching an elastic band and twisting a pipe cleaner.',
      try: 'With playdough, try to squash, bend, twist and stretch it. Then try the same with a wooden pencil (gently!). Which material changes shape?' },
    { h: 'Not every material', t: 'Some materials change shape easily, like dough, clay and rubber. Others, like a rock, a glass or a wooden block, are hard and keep their shape. Do not try to bend glass!', b: 'Two groups: "changes shape" with dough, clay, elastic band, sponge; "keeps its shape" with rock, glass cup, wooden block.',
      check: { q: 'Which material keeps its shape when you push it?', o: ['A rock', 'Dough', 'A sponge'], a: 0 } } ],
  answer: { t: 'Grandma changed the shape of the dough by squashing, twisting and stretching it with her hands. Dough is a material that can change its shape when we push and pull it. Some materials, like rock and glass, keep their shape.', b: 'Chen and his grandma eating a big bowl of Lanzhou noodles in soup, Chen proudly holding up one long noodle he stretched himself.' },
  words: [['squash', 'To press something so it gets flatter.'], ['twist', 'To turn the ends of something in different directions.'], ['stretch', 'To pull something to make it longer.']],
  quiz: [
    { q: 'What did Grandma do to make the noodles long?', o: ['Stretched the dough', 'Froze the dough', 'Painted the dough'], a: 0 },
    { q: 'Which can you easily squash?', o: ['A sponge', 'A rock', 'A glass'], a: 0 },
    { q: 'To bend something means to...', o: ['make it curve', 'make it disappear', 'make it wet'], a: 0 } ] }

] };
