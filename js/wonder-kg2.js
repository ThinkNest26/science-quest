/* Science Quest by Curious Nest: Wonder Journeys for KG2 (National Curriculum Year 1).
   Each journey: a real-life story, a wonder question, small finding-out steps, the answer, key words and a quick quiz.
   Pictures: img/wonder/<journey id>/<page>.png (s1-s3 story, q wonder, f1-f4 steps, a answer).
   "b" is the picture brief for the designer; it is not shown on the website. */
window.SQ_WONDER = window.SQ_WONDER || {};
window.SQ_WONDER.kg2 = { name: 'KG2', year: 'Year 1', journeys: [

/* ================= PLANTS ================= */
{ id: 'w-kg2-plants-1', topic: 'plants', topicName: 'Plants', icon: '🌴', child: 'Hamad', badge: 'Root Explorer',
  q: 'How does a date palm drink water?',
  nc: 'Identify and describe the basic structure of common flowering plants, including trees',
  story: [
    { t: 'Hamad lives near a big farm. It is full of tall date palms. Every morning, Hamad waves to them from the bus.', b: 'A boy (Hamad, about 6) in a school bus window waving at a row of tall date palms on a farm. Morning sun.' },
    { t: 'One hot day, Hamad is very thirsty. He drinks a big cup of cold water. "Ahh! That is better," he says.', b: 'Hamad drinking from a cup at home, looking happy and cool. Hot sun outside the window.' },
    { t: 'Hamad looks at the date palms. They stand in the hot sun all day. "The palms must be thirsty too," he thinks. "But they have no mouth and no cup!"', b: 'Hamad looking up at a tall date palm in bright sun, a thought bubble with a cup and a question mark.' } ],
  guess: ['The palm drinks the rain with its leaves', 'The palm drinks water through its roots', 'The palm does not need water'],
  steps: [
    { h: 'Plants need water', t: 'All plants need water to live and grow, just like you. Without water, a plant goes droopy and dry.', b: 'Two potted plants side by side: one green and healthy, one droopy and brown. A small watering can.',
      check: { q: 'What happens to a plant with no water?', o: ['It gets droopy and dry', 'It grows taller', 'It turns blue'], a: 0 } },
    { h: 'Meet the roots', t: 'Under the ground, a plant has roots. Roots hold the plant in the soil, so the wind cannot blow it over. Roots also suck up water from the soil.', b: 'Cut-away picture of a date palm: trunk above ground, long roots spreading down into brown soil with blue water drops.',
      check: { q: 'Where are the roots?', o: ['Under the ground', 'At the top of the tree', 'On the leaves'], a: 0 } },
    { h: 'Up the trunk', t: 'The water goes up from the roots into the trunk. A trunk is the stem of a tree. It carries water all the way up, like a straw.', b: 'Date palm with blue arrows moving from the roots up the trunk. A small picture of a straw in a cup beside it.',
      try: 'Put a stick of celery in a glass of coloured water. Wait one day. Look at the leaves. The colour climbs up the stem!' },
    { h: 'To the leaves', t: 'The water reaches the leaves at the top. Leaves use water and sunlight to make food for the plant. Farmers also water date palms so they grow lots of dates.', b: 'Top of a date palm with green leaves and bunches of dates, sun shining, blue arrows reaching the leaves. A farmer with a hose at the bottom.',
      check: { q: 'What do the leaves need to make food?', o: ['Water and sunlight', 'Sand and stones', 'Ice cream'], a: 0 } } ],
  answer: { t: 'A date palm drinks water through its roots! The roots suck up water from the soil. The water travels up the trunk and into the leaves.', b: 'Hamad smiling next to a cut-away date palm showing roots, trunk and leaves labelled, blue arrows going up.' },
  words: [['roots', 'The parts of a plant under the ground. They hold the plant and take in water.'], ['trunk', 'The thick stem of a tree.'], ['leaves', 'The flat green parts of a plant. They make food.']],
  quiz: [
    { q: 'Which part of the plant takes in water?', o: ['The roots', 'The flowers', 'The dates'], a: 0 },
    { q: 'What is the trunk of a tree?', o: ['Its stem', 'Its root', 'Its fruit'], a: 0 },
    { q: 'Do plants need water?', o: ['Yes, all plants need water', 'No, never', 'Only on Fridays'], a: 0 } ] },

{ id: 'w-kg2-plants-2', topic: 'plants', topicName: 'Plants', icon: '🍂', child: 'Mariam', badge: 'Leaf Detective',
  q: 'Why does the tree in the park lose its leaves, but the palm tree does not?',
  nc: 'Identify and name a variety of common plants, including deciduous and evergreen trees',
  story: [
    { t: 'In November, Mariam goes to visit her cousin in London. It is cold and windy. Mariam wears a big coat and a woolly hat.', b: 'Mariam (girl, about 6) in a warm coat and hat at an airport or on a London street with her cousin. Grey sky.' },
    { t: 'In the park, the trees have no leaves! Their branches are bare. Crunchy brown leaves cover the ground. Mariam kicks them up into the air.', b: 'A park with bare trees and lots of orange-brown leaves on the ground. Mariam kicking leaves, laughing.' },
    { t: 'Back home in Dubai, Mariam looks at the palm tree in her garden. It is green all year. "Why does the palm keep its leaves," she asks, "when the London trees lose theirs?"', b: 'Mariam at home in a sunny garden pointing up at a green palm tree, a small picture of a bare tree in a thought bubble.' } ],
  guess: ['The London trees are sick', 'Some trees drop their leaves in autumn, and some keep them', 'Someone cut the leaves off'],
  steps: [
    { h: 'Two kinds of trees', t: 'Some trees lose all their leaves in autumn. They are called deciduous trees. Other trees keep green leaves all year. They are called evergreen trees.', b: 'Split picture: a deciduous tree with orange leaves falling (label: deciduous) and a green palm and pine tree (label: evergreen).',
      check: { q: 'A tree that keeps green leaves all year is…', o: ['evergreen', 'deciduous', 'broken'], a: 0 } },
    { h: 'Getting ready for winter', t: 'In cold places, winter is very cold with little sunshine. Deciduous trees drop their leaves to rest, like going to sleep. In spring, new leaves grow again.', b: 'The same deciduous tree in four small boxes: spring buds, green summer, orange autumn, bare winter.',
      check: { q: 'When do new leaves grow back?', o: ['In spring', 'Never', 'At night'], a: 0 } },
    { h: 'Evergreen trees', t: 'Date palms, ghaf trees and pine trees are evergreen. Old leaves fall a few at a time, so the tree always looks green.', b: 'A date palm, a ghaf tree and a pine tree side by side, all green. One old palm leaf on the ground.',
      try: 'Look at the trees around your school or home. Do they keep their leaves all year? Draw one tree each month!' },
    { h: 'Leaf hunt', t: 'Scientists look closely at leaves. Leaves can be big or small, long or round, smooth or spiky. Leaves help us name trees.', b: 'Mariam with a magnifying glass looking at different leaves: palm, oak, pine needle, ghaf.',
      check: { q: 'How can leaves help us?', o: ['They help us name trees', 'They tell the time', 'They make noise'], a: 0 } } ],
  answer: { t: 'The London tree is deciduous. It drops its leaves in autumn to rest through the cold winter. The palm is evergreen. It keeps its green leaves all year.', b: 'Mariam holding a brown leaf and a green palm leaf, smiling. A bare tree on one side, a palm on the other.' },
  words: [['deciduous', 'A tree that loses all its leaves in autumn.'], ['evergreen', 'A tree that keeps green leaves all year.'], ['season', 'A part of the year, like summer or winter.']],
  quiz: [
    { q: 'Is a date palm deciduous or evergreen?', o: ['Evergreen', 'Deciduous', 'Neither'], a: 0 },
    { q: 'When do deciduous trees lose their leaves?', o: ['In autumn', 'In spring', 'Every day'], a: 0 },
    { q: 'What grows back on deciduous trees in spring?', o: ['New leaves', 'Sand', 'Snow'], a: 0 } ] },

{ id: 'w-kg2-plants-3', topic: 'plants', topicName: 'Plants', icon: '🌼', child: 'Yusuf', badge: 'Plant Spotter',
  q: 'What plants are growing around our school?',
  nc: 'Identify and name a variety of common wild and garden plants',
  story: [
    { t: 'Yusuf\'s class has a new job. "Today we are plant detectives!" says Miss Huda. "Find as many plants as you can around our school."', b: 'A teacher (Miss Huda) holding clipboards in a school playground. Yusuf (boy, about 6) and classmates excited.' },
    { t: 'Yusuf finds a tall tree, some pink flowers on a wall and a little plant with a lovely smell. He even finds tiny plants growing between the stones!', b: 'Yusuf in a school garden: a tall ghaf tree, pink bougainvillea on a wall, a pot of mint, tiny weeds between paving stones.' },
    { t: 'Yusuf has lots of drawings. But he does not know their names. "How can I find out what these plants are called?" he wonders.', b: 'Yusuf sitting with a clipboard full of plant drawings, scratching his head, question marks around him.' } ],
  guess: ['Look closely at their leaves, flowers and size', 'Ask the plants', 'All plants have the same name'],
  steps: [
    { h: 'Trees and small plants', t: 'Trees are big plants with a hard, woody trunk. Many plants are small, with soft green stems. Look at the size and the stem first.', b: 'A big tree next to a small flowering plant in a pot, with labels: tree, trunk, plant, stem.',
      check: { q: 'A big plant with a woody trunk is a…', o: ['tree', 'flower', 'leaf'], a: 0 } },
    { h: 'Look at the flowers', t: 'Many plants have flowers. The flower\'s colour and shape help us find its name. Bougainvillea has bright pink or purple flowers. Sunflowers are big and yellow.', b: 'Close-ups of bougainvillea, a sunflower and a daisy, each with its name.',
      check: { q: 'Which plant has big yellow flowers?', o: ['Sunflower', 'Date palm', 'Grass'], a: 0 } },
    { h: 'Smell and touch', t: 'Some plants have a special smell, like mint. Some have soft leaves, and some are spiky, like a cactus. Always ask an adult before you touch a plant.', b: 'Yusuf smelling a mint plant. A cactus with spikes beside it and a small warning sign.',
      try: 'Gently rub a mint leaf between your fingers and smell it. Then smell a different leaf. Are they the same?' },
    { h: 'Wild and garden plants', t: 'Garden plants are planted by people. Wild plants grow by themselves, like little weeds between stones and plants in the desert.', b: 'Split picture: a neat school garden bed (garden plants) and small plants growing wild in the desert sand (wild plants).',
      check: { q: 'A plant that grows by itself is a…', o: ['wild plant', 'garden plant', 'toy plant'], a: 0 } } ],
  answer: { t: 'Yusuf found a ghaf tree, bougainvillea, mint and some wild weeds! We can name plants by looking closely at their size, stems, leaves and flowers.', b: 'Yusuf proudly showing his clipboard with labelled drawings: ghaf tree, bougainvillea, mint, weeds.' },
  words: [['tree', 'A big plant with a woody trunk.'], ['flower', 'The colourful part of a plant.'], ['wild plant', 'A plant that grows by itself, without people planting it.']],
  quiz: [
    { q: 'What helps us name a plant?', o: ['Its leaves, flowers and size', 'Its age', 'The weather'], a: 0 },
    { q: 'Which plant smells fresh when you rub its leaves?', o: ['Mint', 'Ghaf tree', 'Grass'], a: 0 },
    { q: 'Who plants garden plants?', o: ['People', 'Birds only', 'Nobody'], a: 0 } ] },

/* ================= ANIMALS, INCLUDING HUMANS ================= */
{ id: 'w-kg2-animals-1', topic: 'animals', topicName: 'Animals, including humans', icon: '🐟', child: 'Aisha', badge: 'Animal Sorter',
  q: 'Why does a fish have fins and a bird have wings?',
  nc: 'Identify and name a variety of common animals including fish, amphibians, reptiles, birds and mammals',
  story: [
    { t: 'On Saturday, Aisha goes to the aquarium with her grandpa. A big glass tunnel goes right under the water!', b: 'Aisha (girl, about 6) and her grandpa walking through an aquarium tunnel, fish swimming above.' },
    { t: 'Fish swim all around her. They wiggle their fins and swish their tails. A turtle paddles past. "Hello, turtle!" laughs Aisha.', b: 'Close view of colourful fish with fins and a sea turtle swimming over the tunnel. Aisha waving.' },
    { t: 'Outside, a seagull flaps its wings and flies into the sky. Aisha thinks. "Fish have fins. Birds have wings. Why are animals so different?"', b: 'Outside the aquarium by the sea: a seagull flying. Aisha looking from the bird to a fish poster, thinking.' } ],
  guess: ['Each animal\'s body helps it live in its home', 'Animals choose their body parts', 'All animals are the same'],
  steps: [
    { h: 'Fish', t: 'Fish live in water. They have fins and a tail to swim, and scales on their skin. They breathe under water with gills.', b: 'A fish with labels: fins, tail, scales, gills.',
      check: { q: 'What do fish use to swim?', o: ['Fins and a tail', 'Wings', 'Legs'], a: 0 } },
    { h: 'Birds', t: 'Birds have feathers, two wings and a beak. Most birds can fly. Birds lay eggs. Falcons, seagulls and flamingos are birds.', b: 'A falcon with labels: feathers, wings, beak. A nest with eggs.',
      check: { q: 'What do all birds have?', o: ['Feathers', 'Fur', 'Fins'], a: 0 } },
    { h: 'Mammals', t: 'Mammals have hair or fur. Mammal babies drink milk from their mothers. Camels, cats, whales and people are all mammals!', b: 'A mother camel with a baby camel, a cat, a whale and a happy family, labelled mammals.',
      check: { q: 'Which animal is a mammal?', o: ['A camel', 'A fish', 'A seagull'], a: 0 } },
    { h: 'Reptiles and amphibians', t: 'Reptiles, like lizards and turtles, have dry, scaly skin. Amphibians, like frogs, have smooth, wet skin. They can live in water and on land.', b: 'A desert lizard and a turtle (reptiles) and a green frog on a lily pad (amphibian), labelled.',
      try: 'Draw five animals you know. Sort them into fish, birds, mammals, reptiles and amphibians!' } ],
  answer: { t: 'A fish has fins because it lives in water and needs to swim. A bird has wings to fly through the air. Each animal\'s body helps it live in its home.', b: 'Aisha in the middle with a fish on one side and a bird on the other, arrows pointing to fins and wings.' },
  words: [['fins', 'Flat parts on a fish that help it swim.'], ['feathers', 'The soft covering on a bird.'], ['mammal', 'An animal with hair or fur whose babies drink milk.']],
  quiz: [
    { q: 'Which animal has feathers?', o: ['A falcon', 'A camel', 'A frog'], a: 0 },
    { q: 'A frog is an…', o: ['amphibian', 'insect', 'bird'], a: 0 },
    { q: 'Are people mammals?', o: ['Yes', 'No', 'Only babies'], a: 0 } ] },

{ id: 'w-kg2-animals-2', topic: 'animals', topicName: 'Animals, including humans', icon: '🦅', child: 'Arjun', badge: 'Food Finder',
  q: 'What does a falcon eat? Does a camel eat meat?',
  nc: 'Identify and name a variety of common animals that are carnivores, herbivores and omnivores',
  story: [
    { t: 'Arjun\'s family visits the desert. A falconer shows them his falcon. It sits on his glove and looks around with sharp eyes.', b: 'Arjun (boy, about 6) and his family in the desert watching a falconer with a falcon on his glove.' },
    { t: 'Nearby, a camel is chewing and chewing. It munches on dry plants and leaves. "Crunch, crunch!"', b: 'A camel eating leaves from a desert bush, mouth chewing. Arjun watching and smiling.' },
    { t: 'At lunch, Arjun eats rice, chicken and salad. He looks at the falcon and the camel. "Do all animals eat the same food as me?" he wonders.', b: 'Arjun at a picnic mat eating rice, chicken and salad, with the falcon and camel in the background.' } ],
  guess: ['All animals eat the same food', 'Some animals eat meat, some eat plants, some eat both', 'Animals do not need food'],
  steps: [
    { h: 'Meat eaters', t: 'Some animals eat only meat. They are called carnivores. A falcon is a carnivore. It catches small animals with its sharp claws and beak.', b: 'A falcon with sharp claws and a hooked beak, labelled carnivore. Lions and sharks small in the corner.',
      check: { q: 'An animal that eats only meat is a…', o: ['carnivore', 'herbivore', 'plant'], a: 0 } },
    { h: 'Plant eaters', t: 'Some animals eat only plants. They are called herbivores. Camels, goats and rabbits are herbivores. They eat leaves, grass and seeds.', b: 'A camel, a goat and a rabbit eating plants, labelled herbivores.',
      check: { q: 'Is a camel a carnivore or a herbivore?', o: ['Herbivore', 'Carnivore', 'Neither'], a: 0 } },
    { h: 'Eating both', t: 'Some animals eat plants and meat. They are called omnivores. People, bears and chickens can eat both!', b: 'A child eating a plate with vegetables and fish, a bear with berries and fish, a chicken pecking, labelled omnivores.',
      check: { q: 'Arjun eats rice, chicken and salad. He is an…', o: ['omnivore', 'herbivore', 'carnivore'], a: 0 } },
    { h: 'Teeth tell us', t: 'Look at teeth and beaks! Meat eaters often have sharp teeth or hooked beaks. Plant eaters often have flat teeth for chewing.', b: 'Side by side: a cat\'s sharp teeth and a camel\'s flat teeth, simple and friendly.',
      try: 'Look in a mirror at your own teeth. Can you find sharp teeth at the front and flat teeth at the back?' } ],
  answer: { t: 'A falcon eats meat, so it is a carnivore. A camel eats only plants, so it is a herbivore. People like Arjun can eat both, so they are omnivores.', b: 'Three plates labelled: falcon (meat), camel (leaves), Arjun (rice, chicken, salad). Arjun smiling.' },
  words: [['carnivore', 'An animal that eats only meat.'], ['herbivore', 'An animal that eats only plants.'], ['omnivore', 'An animal that eats plants and meat.']],
  quiz: [
    { q: 'What is a falcon?', o: ['A carnivore', 'A herbivore', 'An omnivore'], a: 0 },
    { q: 'What do herbivores eat?', o: ['Plants', 'Meat', 'Stones'], a: 0 },
    { q: 'Which animal is an omnivore?', o: ['A bear', 'A camel', 'A falcon'], a: 0 } ] },

{ id: 'w-kg2-animals-3', topic: 'animals', topicName: 'Animals, including humans', icon: '🍪', child: 'Lina', badge: 'Super Senses',
  q: 'How did I know cookies were baking before I saw them?',
  nc: 'Identify, name, draw and label the basic parts of the human body and say which part is associated with each sense',
  story: [
    { t: 'Lina is playing with her blocks in her bedroom. Her mum is in the kitchen.', b: 'Lina (girl, about 6) building a tall block tower in her bedroom. The door is open.' },
    { t: 'Suddenly, a warm, sweet smell floats into the room. "Mmm! Cookies!" shouts Lina. She runs to the kitchen.', b: 'Wavy lines of smell floating from the kitchen into Lina\'s room. Lina sniffing with her eyes closed, smiling.' },
    { t: 'Mum laughs. "How did you know? You could not see them!" Lina thinks. "How did I know the cookies were there?"', b: 'Kitchen: Mum taking a tray of cookies out of the oven. Lina at the door, finger on chin, thinking.' } ],
  guess: ['I used my nose to smell them', 'I used my elbow', 'I just guessed'],
  steps: [
    { h: 'Our five senses', t: 'Our body has five senses: sight, hearing, smell, taste and touch. Senses help us find out about the world around us.', b: 'A friendly child in the middle with five small icons around them: eye, ear, nose, tongue, hand.',
      check: { q: 'How many senses do we have?', o: ['Five', 'Two', 'Ten'], a: 0 } },
    { h: 'Smell', t: 'We smell with our nose. Smells travel through the air into our nose. That is how Lina smelled the cookies from her room!', b: 'Lina\'s nose with smell lines coming in, and a cookie. Label: nose, smell.',
      check: { q: 'Which body part do we smell with?', o: ['Nose', 'Ears', 'Knees'], a: 0 } },
    { h: 'Sight and hearing', t: 'We see with our eyes and hear with our ears. Lina could hear the oven door open. She saw the cookies when she got to the kitchen.', b: 'Lina with labels: eyes (seeing the cookies), ears (hearing the oven beep).',
      check: { q: 'We hear with our…', o: ['ears', 'eyes', 'hands'], a: 0 } },
    { h: 'Taste and touch', t: 'We taste with our tongue: sweet, salty or sour. We feel with our skin, especially our fingers: hot, cold, soft or rough. Careful, cookies are hot!', b: 'Lina tasting a cookie (tongue label) and gently touching a warm cookie with a fingertip (skin label).',
      try: 'Close your eyes. Ask someone to give you something to smell, like an orange or mint. Can you guess it with just your nose?' } ],
  answer: { t: 'Lina used her sense of smell! The smell of the cookies travelled through the air into her nose, so she knew they were there before she saw them.', b: 'Lina happily eating a cookie, with the five senses icons around her and the nose icon highlighted.' },
  words: [['senses', 'The ways our body finds out about the world.'], ['smell', 'The sense we use with our nose.'], ['taste', 'The sense we use with our tongue.']],
  quiz: [
    { q: 'Which sense do we use with our eyes?', o: ['Sight', 'Taste', 'Smell'], a: 0 },
    { q: 'Which part do we taste with?', o: ['Tongue', 'Nose', 'Ears'], a: 0 },
    { q: 'How do we know something is soft?', o: ['We touch it', 'We hear it', 'We smell it'], a: 0 } ] },

/* ================= EVERYDAY MATERIALS ================= */
{ id: 'w-kg2-materials-1', topic: 'materials', topicName: 'Everyday materials', icon: '🪟', child: 'Omar', badge: 'Material Master',
  q: 'Why are windows made of glass and not wood?',
  nc: 'Distinguish between an object and the material from which it is made; describe the simple physical properties of materials',
  story: [
    { t: 'Omar is drawing a picture of his house. He draws the walls, the door and the windows.', b: 'Omar (boy, about 6) at a table drawing his house with crayons.' },
    { t: 'He colours the door brown, because it is made of wood. Then he stops. "Could my window be wood too?" he asks his big sister.', b: 'Close-up of Omar\'s drawing: a brown wooden door, an empty window. Omar holding a brown crayon, looking at his sister.' },
    { t: 'His sister smiles. "Let\'s find out! Why do you think windows are made of glass?"', b: 'Omar and his sister standing by a real window, sunlight shining through the glass, a wooden door nearby.' } ],
  guess: ['Glass lets light through, so we can see out', 'Glass is the only material', 'Wood is too heavy for windows'],
  steps: [
    { h: 'Objects and materials', t: 'An object is a thing, like a window, a door or a cup. A material is what the object is made from, like glass, wood, plastic, metal or rock.', b: 'Objects with arrows to their material: window → glass, door → wood, spoon → metal, bucket → plastic.',
      check: { q: 'A door is the object. What material is it often made of?', o: ['Wood', 'Water', 'Paper'], a: 0 } },
    { h: 'See-through', t: 'Glass is transparent. That means it is see-through. Light shines through glass, so we can see outside and our room is bright.', b: 'Omar looking through a window at the garden, sunlight streaming in.',
      check: { q: 'What does transparent mean?', o: ['See-through', 'Very hard', 'Soft'], a: 0 } },
    { h: 'Not see-through', t: 'Wood is not see-through. It blocks the light. That is good for a door, because it keeps our home private and safe.', b: 'A wooden door blocking light, with a shadow behind it. Omar trying to look through it and seeing nothing.',
      try: 'Hold a piece of paper, a plastic bag and a book up to a window. Which ones let light through?' },
    { h: 'Right material, right job', t: 'We choose materials for what they can do. Glass for windows to see through. Wood for doors to keep us safe. Metal for spoons because it is strong.', b: 'Three objects with a tick: glass window, wooden door, metal spoon. A silly wooden window with a cross.',
      check: { q: 'Which is the best material for a window?', o: ['Glass', 'Wood', 'Rock'], a: 0 } } ],
  answer: { t: 'Windows are made of glass because glass is transparent. It lets light in and lets us see outside. Wood is not see-through, so it is better for doors.', b: 'Omar\'s finished drawing: a glass window with sunlight, a wooden door. Omar smiling.' },
  words: [['object', 'A thing, like a cup or a chair.'], ['material', 'What an object is made from.'], ['transparent', 'See-through, like glass.']],
  quiz: [
    { q: 'Which is a material?', o: ['Glass', 'Window', 'Chair'], a: 0 },
    { q: 'Which material is transparent?', o: ['Glass', 'Wood', 'Metal'], a: 0 },
    { q: 'Why are doors often made of wood?', o: ['They are strong and not see-through', 'They are see-through', 'They melt'], a: 0 } ] },

{ id: 'w-kg2-materials-2', topic: 'materials', topicName: 'Everyday materials', icon: '⛵', child: 'Sofia', badge: 'Boat Builder',
  q: 'Why did my paper boat get soggy and sink, but the plastic one floated?',
  nc: 'Describe the simple physical properties of a variety of everyday materials',
  story: [
    { t: 'Sofia makes a boat by folding paper. Her brother has a little plastic boat. "Let\'s race!" they say.', b: 'Sofia (girl, about 6) folding a paper boat. Her brother holding a small plastic toy boat. Excited faces.' },
    { t: 'They put the boats in the paddling pool. Splash! Both boats float. "Go, go, go!" they cheer.', b: 'Both boats floating in a paddling pool in a sunny garden. The children cheering.' },
    { t: 'But soon, Sofia\'s paper boat goes soft and soggy. It sinks down, down, down. The plastic boat keeps floating. "Why?" asks Sofia.', b: 'The paper boat soggy and sinking, the plastic boat still floating. Sofia looking surprised.' } ],
  guess: ['Paper soaks up water, but plastic does not', 'The paper boat was too slow', 'Water does not like paper'],
  steps: [
    { h: 'Soaking up water', t: 'Some materials soak up water. We say they are absorbent. Paper, sponges and towels are absorbent.', b: 'A sponge soaking up a puddle, a towel drying hands, a paper towel wiping a spill.',
      check: { q: 'A material that soaks up water is…', o: ['absorbent', 'waterproof', 'shiny'], a: 0 } },
    { h: 'Keeping water out', t: 'Some materials do not let water in. We say they are waterproof. Plastic, rubber and glass are waterproof.', b: 'Water drops rolling off a plastic raincoat, rubber boots in a puddle, a glass bottle of water.',
      check: { q: 'Which material is waterproof?', o: ['Plastic', 'Paper', 'A towel'], a: 0 } },
    { h: 'What happened to the boat?', t: 'The paper boat soaked up the water. It got heavy and soft, so it could not keep its shape. The plastic boat stayed dry and kept floating.', b: 'Close-up of the paper boat soaking up water (blue going into it) next to the dry plastic boat.',
      try: 'Drip water onto paper, plastic, a sponge and foil. Which ones soak it up? Which ones keep it out?' },
    { h: 'Choosing materials', t: 'For a boat, we need a waterproof material. That is why real boats are made of strong materials like metal, wood with special paint, or plastic.', b: 'A real fishing dhow, a metal ship and a plastic kayak on the sea.',
      check: { q: 'What do boats need to be?', o: ['Waterproof', 'Absorbent', 'Soggy'], a: 0 } } ],
  answer: { t: 'Paper is absorbent. It soaked up the water and went soggy, so the paper boat sank. Plastic is waterproof. It kept the water out, so the plastic boat floated.', b: 'Sofia holding a new boat made of a plastic tub, smiling. The soggy paper boat on a towel.' },
  words: [['absorbent', 'Soaks up water, like a sponge.'], ['waterproof', 'Does not let water in, like plastic.'], ['float', 'To stay on top of the water.']],
  quiz: [
    { q: 'Which material is absorbent?', o: ['A sponge', 'Plastic', 'Glass'], a: 0 },
    { q: 'Which would make the best toy boat?', o: ['A plastic tub', 'A tissue', 'A paper towel'], a: 0 },
    { q: 'What does waterproof mean?', o: ['It keeps water out', 'It soaks up water', 'It is made of water'], a: 0 } ] },

{ id: 'w-kg2-materials-3', topic: 'materials', topicName: 'Everyday materials', icon: '☂️', child: 'Salem', badge: 'Fair Tester',
  q: 'Which material would make the best umbrella?',
  nc: 'Compare and group together a variety of everyday materials on the basis of their simple physical properties',
  story: [
    { t: 'It almost never rains in Salem\'s town. But today, the sky is dark and grey. Plip, plop! Big raindrops start to fall.', b: 'Salem (boy, about 6) outside his school looking up at dark clouds, the first raindrops falling. Other children cheering at the rain.' },
    { t: 'Salem has no umbrella! He holds his paper drawing over his head. Soon it is soggy and the rain drips onto his hair.', b: 'Salem holding a soggy paper drawing over his head, water dripping on his hair, a funny face.' },
    { t: 'His friend Hana has a plastic umbrella. She is dry! "What is the best material for an umbrella?" Salem wonders.', b: 'Hana under a bright umbrella, dry. Salem next to her, wet, thinking.' } ],
  guess: ['Paper', 'Plastic', 'Cotton cloth'],
  steps: [
    { h: 'What does an umbrella need?', t: 'An umbrella must keep the rain off you. So it needs a waterproof material. It should also be light, so you can carry it.', b: 'A child holding an umbrella with rain bouncing off. Two tick labels: waterproof, light.',
      check: { q: 'An umbrella needs to be…', o: ['waterproof', 'absorbent', 'heavy'], a: 0 } },
    { h: 'Let\'s test!', t: 'Scientists test their ideas. Salem puts four materials over four cups: paper, cotton cloth, foil and plastic. He drips the same amount of water on each one.', b: 'Four cups in a row, each covered with a different material (paper, cotton, foil, plastic), a dropper above them.',
      check: { q: 'Why does Salem use the same amount of water on each?', o: ['To make it a fair test', 'To make it messy', 'Because he likes water'], a: 0 } },
    { h: 'Look inside', t: 'Water went through the paper and the cloth. The cups under the foil and the plastic stayed dry. Foil and plastic are waterproof!', b: 'The four cups: water inside the paper and cotton cups, dry cups under foil and plastic, with ticks and crosses.',
      try: 'Do Salem\'s test at home with an adult: cover cups with different materials and drip water on top. Which cup stays dry?' },
    { h: 'Strong and bendy', t: 'Foil tears easily. Plastic is waterproof and bendy, and it does not tear easily. That makes it a great choice for an umbrella.', b: 'Torn foil next to a strong plastic sheet being bent without tearing.',
      check: { q: 'Why is plastic better than foil for an umbrella?', o: ['It does not tear easily', 'It is shiny', 'It soaks up water'], a: 0 } } ],
  answer: { t: 'Plastic makes the best umbrella! It is waterproof, light and does not tear easily. Salem found out by doing a fair test.', b: 'Salem under his new plastic umbrella in the rain, smiling, with his test cups on a table.' },
  words: [['test', 'A way to find out if an idea is right.'], ['fair test', 'A test where we keep everything the same except one thing.'], ['property', 'What a material is like, such as waterproof or bendy.']],
  quiz: [
    { q: 'Which material kept the cup dry?', o: ['Plastic', 'Paper', 'Cotton cloth'], a: 0 },
    { q: 'Why do scientists do tests?', o: ['To find out if their ideas are right', 'To get wet', 'To make noise'], a: 0 },
    { q: 'Which would make a bad umbrella?', o: ['Paper', 'Plastic', 'Rubber'], a: 0 } ] },

/* ================= SEASONAL CHANGES ================= */
{ id: 'w-kg2-seasons-1', topic: 'seasons', topicName: 'Seasonal changes', icon: '☀️', child: 'Hana', badge: 'Weather Watcher',
  q: 'Why can we play outside all day in winter, but not in summer?',
  nc: 'Observe and describe weather associated with the seasons',
  story: [
    { t: 'In January, Hana plays in the park all afternoon. The air is cool and fresh. She wears a light jumper.', b: 'Hana (girl, about 6) playing on a slide in a sunny park in winter, wearing a light jumper. Families having picnics.' },
    { t: 'In July, Hana wants to go to the park again. But when she opens the door, hot air rushes in! The ground is too hot for her feet.', b: 'Hana at the open front door, a wave of heat, wobbly hot air over the street. Hana making a "too hot" face.' },
    { t: 'Hana goes back inside. "Why can I play outside all day in winter," she asks, "but not in summer?"', b: 'Hana inside an air-conditioned room, looking out of the window at the hot, empty park.' } ],
  guess: ['The weather changes with the seasons', 'The park closes in summer', 'The sun is broken'],
  steps: [
    { h: 'Four seasons', t: 'A year has four seasons: spring, summer, autumn and winter. The weather changes from one season to the next.', b: 'A circle split into four: spring (flowers), summer (strong sun), autumn (leaves falling), winter (cool, cloudy).',
      check: { q: 'How many seasons are there in a year?', o: ['Four', 'Two', 'Seven'], a: 0 } },
    { h: 'Summer', t: 'Summer is the hottest season. In the UAE, summer is very hot, sometimes over 45 degrees! We stay in the shade, drink lots of water and play inside at midday.', b: 'A strong sun over the desert, a thermometer showing hot, Hana drinking water in the shade.',
      check: { q: 'What should we do on a very hot day?', o: ['Drink water and stay in the shade', 'Run in the sun at midday', 'Wear a big coat'], a: 0 } },
    { h: 'Winter', t: 'Winter is the coolest season. In the UAE, winter is warm and sunny, with cool evenings and sometimes rain. It is a great time to play outside!', b: 'Children playing in a park in mild winter weather, a few clouds, one small rain cloud.',
      try: 'Be a weather watcher! Each day this week, draw the weather: sunny, cloudy, rainy, windy or foggy.' },
    { h: 'Weather words', t: 'We use weather words to describe the sky: sunny, cloudy, rainy, windy and foggy. In other countries, winter can bring ice and snow.', b: 'Five weather pictures with labels: sunny, cloudy, rainy, windy, foggy, plus a small snowy picture of another country.',
      check: { q: 'Which is a weather word?', o: ['Windy', 'Purple', 'Happy'], a: 0 } } ],
  answer: { t: 'The weather changes with the seasons. Winter in the UAE is cool and sunny, so we can play outside all day. Summer is very hot, so we stay cool inside at midday.', b: 'Split picture: Hana playing outside in winter, and Hana reading inside on a hot summer day. She is smiling in both.' },
  words: [['season', 'A part of the year with its own kind of weather.'], ['weather', 'What the sky and air are like: sunny, rainy, windy.'], ['temperature', 'How hot or cold something is.']],
  quiz: [
    { q: 'Which is the hottest season?', o: ['Summer', 'Winter', 'Autumn'], a: 0 },
    { q: 'What is winter like in the UAE?', o: ['Cool and sunny', 'Very hot', 'Snowy'], a: 0 },
    { q: 'Which is NOT a weather word?', o: ['Chair', 'Rainy', 'Sunny'], a: 0 } ] },

{ id: 'w-kg2-seasons-2', topic: 'seasons', topicName: 'Seasonal changes', icon: '🌙', child: 'Ben', badge: 'Day Length Detective',
  q: 'Why is it already dark before dinner in winter?',
  nc: 'Observe and describe how day length varies',
  story: [
    { t: 'In June, Ben plays football after school until dinner time. The sky is still bright and blue.', b: 'Ben (boy, about 6) playing football with friends in the late afternoon, bright blue sky. June on a calendar.' },
    { t: 'In December, Ben goes out to play football at the same time. But the sun is already going down. The sky turns orange, then dark.', b: 'Same place in December: Ben with a football, the sun setting, orange and purple sky. December on a calendar.' },
    { t: '"It is dinner time and it is dark!" says Ben. "Did the sun go to bed early?"', b: 'Ben at the dinner table looking out of a dark window, a clock showing dinner time, a sleepy cartoon sun.' } ],
  guess: ['Days are shorter in winter', 'The sun gets tired in winter', 'Someone turns off the sky'],
  steps: [
    { h: 'Day and night', t: 'In the day, the sun is in the sky and it is light. At night, the sun has set and it is dark. Every day has some daytime and some night-time.', b: 'A simple picture: day side with the sun, night side with the moon and stars.',
      check: { q: 'When is it light outside?', o: ['In the daytime', 'At night', 'Never'], a: 0 } },
    { h: 'Sunrise and sunset', t: 'Sunrise is when the sun comes up in the morning. Sunset is when the sun goes down in the evening.', b: 'Two pictures: sunrise over the sea with a rooster, and sunset over the desert.',
      check: { q: 'When the sun goes down in the evening, it is called…', o: ['sunset', 'sunrise', 'lunch'], a: 0 } },
    { h: 'Long days, short days', t: 'In summer, the sun rises early and sets late, so the days are long. In winter, the sun rises later and sets earlier, so the days are shorter.', b: 'Two bars or clocks: a long yellow daytime bar for June, a shorter one for December.',
      try: 'Ask an adult to help you look at the sunset time in a weather app once a week. Is it getting earlier or later?' },
    { h: 'Same in every country?', t: 'In some countries, the change is very big. In winter in some places, it is dark when children go to school and dark again when they come home!', b: 'A child in a snowy country walking to school with a torch in the dark.',
      check: { q: 'In winter, the days are…', o: ['shorter', 'longer', 'the same'], a: 0 } } ],
  answer: { t: 'In winter, the days are shorter. The sun sets earlier in the evening, so it is already dark at dinner time. In summer, the days are longer.', b: 'Ben with a calendar: a long sunny day for June and a short day for December. Ben smiling and pointing.' },
  words: [['sunset', 'When the sun goes down in the evening.'], ['sunrise', 'When the sun comes up in the morning.'], ['day length', 'How long the daytime lasts.']],
  quiz: [
    { q: 'When are the days longest?', o: ['Summer', 'Winter', 'Autumn'], a: 0 },
    { q: 'What happens at sunrise?', o: ['The sun comes up', 'The sun goes down', 'It rains'], a: 0 },
    { q: 'Why is it dark at dinner time in winter?', o: ['The sun sets earlier', 'The sun is broken', 'Clouds turn off the light'], a: 0 } ] }
] };
