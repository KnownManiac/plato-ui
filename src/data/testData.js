// Test mode configuration.
// To add a new participant: add their email to TEST_USERS and add a matching
// entry to CHAPTERS with 5 parts, each containing a pre-generated screenplay.
//
// Background images go in /public/test-assets/<chapterKey>/bg1.jpg … bg5.jpg
//
// Screenplay item format (same structure the backend API returns):
//   { text, module, url, question, answer, options }
//
// module values:
//   "avatar"              – whiteboard text slide (url = "title:Title|line1|line2")
//   "quiz"                – multiple choice      (question, answer, options = "A;B;C;D")
//   "interactivequestion" – typed answer          (question, url = expected answer)

export const TEST_USERS = {
  // "student.email@example.com": "chapterKey"
  "girinath@gmail.com": "chapterA",
  "student.b@example.com": "chapterB",
  "girinath19@gmail.com": "chapterC"
};

export const CHAPTERS = {
  chapterA: {
    title: "Newton's Laws of Motion",
    parts: [
      {
        title: "Part 1: Introduction to Forces",
        backgroundImage: "/test-assets/chapterA/bg1.jpg",
        screenplay: [
          {
            text: "Today we are learning about Newton's Laws of Motion, the foundation of classical mechanics.",
            module: "avatar",
            url: "title:Newton's Laws of Motion|Describes how objects move and respond to forces|Developed by Sir Isaac Newton in 1687",
          },
          {
            text: "A force is a push or pull that can change the motion of an object.",
            module: "avatar",
            url: "title:What is a Force?|A push or pull acting on an object|Measured in Newtons (N)",
          },
        ],
      },
      {
        title: "Part 2: First Law – Inertia",
        backgroundImage: "/test-assets/chapterA/bg2.jpg",
        screenplay: [
          {
            text: "Newton's First Law tells us that an object at rest stays at rest unless acted on by a force.",
            module: "avatar",
            url: "title:Newton's First Law|An object at rest stays at rest|An object in motion stays in motion",
          },
          {
            text: "Inertia is the tendency of an object to resist any change in its state of motion.",
            module: "avatar",
            url: "title:Inertia|Resistance to change in motion|Greater mass means greater inertia",
          },
        ],
      },
      {
        title: "Part 3: Second Law – F = ma",
        backgroundImage: "/test-assets/chapterA/bg3.jpg",
        screenplay: [
          {
            text: "Newton's Second Law says the acceleration of an object depends on the net force and its mass.",
            module: "avatar",
            url: "title:Newton's Second Law|Force equals mass times acceleration|formula:F = m × a",
          },
          {
            text: "Doubling the force doubles the acceleration, while doubling the mass halves it.",
            module: "avatar",
            url: "title:Applying F = ma|Force and acceleration are directly proportional|Mass and acceleration are inversely proportional",
          },
        ],
      },
      {
        title: "Part 4: Third Law – Action and Reaction",
        backgroundImage: "/test-assets/chapterA/bg4.jpg",
        screenplay: [
          {
            text: "Newton's Third Law states that for every action there is an equal and opposite reaction.",
            module: "avatar",
            url: "title:Newton's Third Law|Every action has an equal and opposite reaction|Forces always occur in pairs",
          },
          {
            text: "When you push against a wall, the wall pushes back on you with the same force.",
            module: "avatar",
            url: "title:Action–Reaction Pairs|Equal in magnitude, opposite in direction|Act on different objects",
          },
        ],
      },
      {
        title: "Part 5: Real-World Applications",
        backgroundImage: "/test-assets/chapterA/bg5.jpg",
        screenplay: [
          {
            text: "Newton's Laws explain everyday phenomena from car crashes to rocket launches.",
            module: "avatar",
            url: "title:Applications of Newton's Laws|Car safety systems use inertia principles|Rockets apply the third law for thrust",
          },
          {
            text: "To summarise, Newton's three laws together give us a complete picture of how forces govern motion.",
            module: "avatar",
            url: "title:Summary|First Law: inertia|Second Law: F=ma|Third Law: action–reaction",
          },
        ],
      },
    ],
  },
  chapterB: {
    title: "Introduction to Photosynthesis",
    parts: [
      {
        title: "Part 1: What is Photosynthesis?",
        backgroundImage: "/test-assets/chapterB/bg1.jpg",
        screenplay: [
          {
            text: "Today we are learning about photosynthesis, the process plants use to make their own food.",
            module: "avatar",
            url: "title:Photosynthesis|How plants convert light into food|Occurs in the chloroplasts of plant cells",
          },
          {
            text: "Photosynthesis takes in carbon dioxide and water, and produces glucose and oxygen.",
            module: "avatar",
            url: "title:The Overall Reaction|Inputs: CO₂ + H₂O + light energy|Outputs: glucose + oxygen",
          },
        ],
      },
      {
        title: "Part 2: Chlorophyll and Light",
        backgroundImage: "/test-assets/chapterB/bg2.jpg",
        screenplay: [
          {
            text: "Chlorophyll is the green pigment inside chloroplasts that captures light energy from the sun.",
            module: "avatar",
            url: "title:Chlorophyll|Green pigment found in chloroplasts|Absorbs red and blue light most efficiently",
          },
          {
            text: "Plants appear green because chlorophyll reflects green wavelengths back to our eyes.",
            module: "avatar",
            url: "title:Why Plants Look Green|Chlorophyll reflects green light|Absorbs other wavelengths for energy",
          },
        ],
      },
      {
        title: "Part 3: The Light Reactions",
        backgroundImage: "/test-assets/chapterB/bg3.jpg",
        screenplay: [
          {
            text: "The light reactions occur in the thylakoid membrane and convert light energy into chemical energy.",
            module: "avatar",
            url: "title:Light Reactions|Occur in the thylakoid membrane|Convert light energy to ATP and NADPH",
          },
          {
            text: "During the light reactions, water molecules are split and oxygen is released as a by-product.",
            module: "avatar",
            url: "title:Splitting Water|Water is broken into hydrogen and oxygen|Oxygen is released into the atmosphere",
          },
        ],
      },
      {
        title: "Part 4: The Calvin Cycle",
        backgroundImage: "/test-assets/chapterB/bg4.jpg",
        screenplay: [
          {
            text: "The Calvin Cycle occurs in the stroma and uses the energy from the light reactions to build glucose.",
            module: "avatar",
            url: "title:The Calvin Cycle|Occurs in the stroma of the chloroplast|Uses ATP and NADPH to fix carbon dioxide",
          },
          {
            text: "Carbon dioxide from the air is 'fixed' into organic molecules during the Calvin Cycle.",
            module: "avatar",
            url: "title:Carbon Fixation|CO₂ is incorporated into sugar molecules|Produces 3-carbon compounds that form glucose",
          },
        ],
      },
      {
        title: "Part 5: Factors Affecting Photosynthesis",
        backgroundImage: "/test-assets/chapterB/bg5.jpg",
        screenplay: [
          {
            text: "The rate of photosynthesis is affected by light intensity, carbon dioxide concentration, and temperature.",
            module: "avatar",
            url: "title:Limiting Factors|Light intensity affects energy available|CO₂ concentration affects carbon fixation rate",
          },
          {
            text: "To summarise, photosynthesis is the vital process that sustains almost all life on Earth by producing food and oxygen.",
            module: "avatar",
            url: "title:Summary|Converts light, CO₂ and water into glucose and oxygen|Foundation of most food chains on Earth",
          },
        ],
      },
    ],
  },
  chapterC: {
    title: "Matter and Materials",
    parts: [
      {
        title: "Part 1: The Stuff Everything Is Made Of",
        backgroundImage: "/test-assets/chapterC/bg1.jpg",
        screenplay: [
          {
            text: "Let's get started!",
            module: "start",
          },
          {
            text: "Imagine you are sitting at your desk right now. Your pencil, notebook, water bottle, chair, clothes, and even the air around you may look completely different, but they all have something in common. They are all connected to matter and materials. Matter is the stuff that makes up the world, and materials are the substances we use to make useful things. By the end of this lesson, you will understand why ice keeps its shape, why water takes the shape of a glass, why air spreads everywhere, and how natural things around us become clothes, food, and household objects.",
            module: "avatar",
            url: "title:Matter and Materials|Matter has mass and occupies space|Materials are used to make objects|We use natural and man-made materials every day|This lesson explains how everyday things are obtained and used",
          },
          {
            text: "Before we go deeper, let me check what you already know from your own surroundings.",
            module: "interactivequestion",
            question: "Name one thing near you that takes up space.",
            url: "any object with mass and space",
          },
          {
            text: "Matter is anything that has mass and occupies space. Mass means the amount of substance in something, and occupying space means it takes up room. A stone, a glass of water, a wooden table, steam from hot water, and even the air inside a balloon are examples of matter. A common misconception is that only things we can hold are matter, but gases are matter too because they have mass and fill space. This matters in real life because understanding matter helps us explain cooking, cleaning, weather, transport, floating, sinking, and even how factories make useful products.",
            module: "avatar",
            url: "title:What is Matter?|Anything that has mass|Anything that occupies space|Examples: stone, water, air, steam|Gases are also matter even if we cannot hold them easily",
          },
          {
            text: "Matter can exist in three physical states: solid, liquid, and gas. These states are different because the tiny particles, called molecules, are arranged differently in each one. In a solid, molecules are packed very closely. In a liquid, molecules are less tightly packed and can move around more. In a gas, molecules are very far apart and move freely in all directions.",
            module: "avatar",
            url: "title:Three States of Matter|Solid|Liquid|Gas|The difference comes from how molecules are packed|Molecules are tiny particles that make up matter",
          },
          {
            text: "Here is a visual search that can help students compare the three states clearly.",
            module: "image",
            url: "kids science textbook diagram comparing solid liquid gas molecules ice water steam labeled simple educational",
          },
          {
            text: "Solids have a definite shape, size, and volume because their molecules are very closely packed. Think of an eraser, a pencil, a stone, or an ice cube. If you place an ice cube on a plate, it does not immediately take the shape of the plate because its particles are held in fixed positions. Solids are also almost incompressible, which means it is very hard to squeeze them into a much smaller space. A common misconception is that all solids are hard, but some solids like sponge or rubber can feel soft while still having a definite shape.",
            module: "avatar",
            url: "title:Solids|Molecules are very closely packed|Definite shape|Definite size and volume|Usually incompressible",
          },
          {
            text: "Liquids have a definite volume but no definite shape. Water in a bottle looks like the bottle, water in a bowl looks like the bowl, and juice in a glass takes the shape of the glass. This happens because liquid molecules are loosely packed compared with solids, so they can slide past each other. Liquids are negligibly compressible, meaning they do not shrink much when pressed. A common misconception is that liquids have no volume, but that is not true; a cup of water remains one cup even if you pour it into a different shaped container.",
            module: "avatar",
            url: "title:Liquids|Molecules are loosely packed|Definite volume|No definite shape|Take the shape of the container",
          },
          {
            text: "Gases have molecules that are very loosely packed. This is why gases spread out and fill the space available to them. Air inside a balloon fills the balloon, steam from hot water spreads into the room, and the smell of food travels through the air. Gases are highly compressible because there is a lot of empty space between their molecules. A common misconception is that air is empty, but air contains gases, and those gases are matter.",
            module: "avatar",
            url: "title:Gases|Molecules are very loosely packed|No definite shape|No definite volume|Highly compressible",
          },
          {
            text: "Time for a quick check on the three states of matter.",
            module: "quiz",
            question: "Which state of matter has a definite shape and definite volume?",
            answer: "Solid",
            options: "Solid;Liquid;Gas;Steam",
          },
          {
            text: "Now that we know what matter is, the next question is: how do we turn matter into the things we use every day? That brings us to materials. A material is a mixture or substance that makes up an object. Wood is a material used for furniture, cotton is a material used for clothes, metal is used for utensils, and plastic is used in bottles and containers. Materials may be pure or impure, natural or man-made, but what makes them useful is that they can be transformed into the objects we need.",
            module: "avatar",
            url: "title:What are Materials?|Materials make up objects|Can be pure or impure|Can be natural or man-made|Examples: wood, cotton, metal, plastic",
          },
          {
            text: "Think about how many materials are hidden inside an ordinary school bag. The fabric may come from cotton or polyester, the zip may be metal or plastic, the books come from paper, and the lunch box may be plastic or steel. One simple object can contain many different materials working together. This is why learning materials is not just science for exams, it helps us understand how the things around us are designed. It also helps us make better choices about reuse, recycling, and sustainability.",
            module: "genimage",
            url: "A kids friendly science book illustration of an open school bag with notebook, pencil, lunch box, water bottle, cloth, zip, and books visible, showing different everyday materials naturally, bright classroom setting, no text in the image",
          },
        ],
      },
  
      {
        title: "Part 2: Fibres, Fabrics, and How Clothes Begin",
        backgroundImage: "/test-assets/chapterC/bg2.jpg",
        screenplay: [
          {
            text: "Now that we understand matter and materials, let's follow one material very closely: the material used to make clothes. Your shirt, towel, bedsheet, school uniform, and curtains all begin with tiny thread-like materials called fibres. A fibre is a thin thread of natural or artificial substance. Fibres are important because they can be twisted into yarn, and yarn can be woven or knitted into fabric. This is the journey from tiny fibre to the cloth we use every day.",
            module: "avatar",
            url: "title:Fibres|Thin thread-like materials|Can be natural or artificial|Used to make cloth|Fibres become yarn and yarn becomes fabric",
          },
          {
            text: "Let me check what you already know from daily life.",
            module: "interactivequestion",
            question: "What is one thing in your home that is made of fabric?",
            url: "clothes towel curtain bedsheet pillow cover",
          },
          {
            text: "Natural fibres are obtained from plants and animals. Cotton, jute, coir, and flax are examples of plant fibres, while wool and silk are examples of animal fibres. These fibres matter because people have used them for thousands of years to make clothing, ropes, mats, bags, and household items. Cotton is soft and breathable, jute is strong and useful for sacks, and coir from coconut is rough and strong enough for mats and brushes. A common misconception is that all natural fibres are soft, but coir and jute can be quite rough.",
            module: "avatar",
            url: "title:Natural Fibres|Obtained from plants and animals|Plant fibres: cotton, jute, coir, flax|Animal fibres: wool, silk|Used in clothes, ropes, mats, bags, and household things",
          },
          {
            text: "Cotton comes from the cotton plant, which is a bushy plant about five to six feet high. Cotton grows well in black soil and alluvial soil, and the plant bears green pods called cotton balls. When the cotton balls mature, they burst open and expose the white fibres inside. These fibres are usually hand-picked from the plants. Cotton matters because it is used to manufacture cotton textiles, garments, pillows, mattresses, surgical bandages, dhotis, sarees, bedsheets, and table cloths.",
            module: "avatar",
            url: "title:Cotton|Grows on cotton plants|Grows well in black soil and alluvial soil|Cotton balls expose white fibres when mature|Used in garments, bedsheets, pillows, and bandages",
          },
          {
            text: "Here is a useful image search for showing cotton growing on plants and cotton balls opening.",
            module: "image",
            url: "cotton plant cotton balls white fibres opening kids textbook photo agriculture",
          },
          {
            text: "The process of separating raw cotton fibres from cotton seeds is called ginning. After ginning, the fibrous material left behind is called lint. Then the lint is thinned and pressed into balls. Short fibres and other impurities are removed through combing. This matters because fabric making is not magic; it is a step-by-step transformation from plant material to clean fibre.",
            module: "avatar",
            url: "title:Ginning|Separates cotton fibres from seeds|Fibrous material left is called lint|Combing removes short fibres and impurities|Important step before spinning",
          },
          {
            text: "After ginning comes spinning. Spinning is the process of making yarn from lint or fibre. On a small scale, spinning can be done by hand, but on a large scale it is done with spinning machines. Once yarn is ready, it can be converted into fabric by weaving or knitting. A common misconception is that yarn and fabric are the same, but yarn is thread-like, while fabric is the cloth made from many yarns arranged together.",
            module: "avatar",
            url: "title:Spinning and Yarn|Spinning makes yarn from fibre|Yarn is thread-like|Fabric is made from yarn|Large scale spinning uses machines",
          },
          {
            text: "Weaving and knitting are the two most important processes used for making fabric from yarn. Weaving makes fabric by arranging two sets of yarn together, usually crossing over and under each other. It is done by weavers on a machine called a loom, and looms can be hand-operated or power-operated. Knitting uses a single yarn to make a piece of fabric by forming loops. This is why a sweater can stretch more than a tightly woven bedsheet.",
            module: "avatar",
            url: "title:Yarn to Fabric|Weaving uses two sets of yarn|Weaving is done on a loom|Knitting uses a single yarn|Both can be done by hand or machine",
          },
          {
            text: "Let's see if you can connect the process correctly.",
            module: "quiz",
            question: "Which process separates cotton fibres from cotton seeds?",
            answer: "Ginning",
            options: "Spinning;Ginning;Weaving;Knitting",
          },
          {
            text: "Jute fibre is obtained from the stem of the jute plant. It has long, soft, and shiny fibres and is known as golden fibre because of its colour and cost effectiveness. Jute fibres are separated through a process called retting, then dried and converted into yarn in a way similar to cotton. Jute is used to make bags, carpets, curtains, ropes, cloth for wrapping bales of raw cotton, sacks for storing grains, and wall hangings. A common misconception is that jute is only used for rough sacks, but it is also used for decoration and household products.",
            module: "avatar",
            url: "title:Jute|Obtained from the stem of the jute plant|Known as golden fibre|Fibres are separated by retting|Used in bags, sacks, ropes, carpets, curtains, and wall hangings",
          },
          {
            text: "Coir fibre is obtained from the outer covering of coconut. It is rough, strong, and useful for products that need toughness rather than softness. Coir is used to make floor mats, door mats, brushes, ropes, and mattresses. This is a great example of how a part of a plant that might look like waste can become a useful material. A common misconception is that only the edible part of coconut is useful, but the husk also has important uses.",
            module: "avatar",
            url: "title:Coir|Obtained from the outer covering of coconut|Strong and rough fibre|Used in mats, brushes, ropes, and mattresses|Shows how plant parts can become useful materials",
          },
          {
            text: "Synthetic fibres are made by human beings with the help of chemical processes. They are also called man-made fibres or artificial fibres. Rayon is obtained from wood pulp, nylon from coal, polyester from petroleum products, and acrylic from natural gas. Synthetic fibres matter because they are often strong, cheap, quick to produce, and useful for many products. A common misconception is that synthetic fibres are always bad, but the real issue is how we use, wash, reuse, and dispose of them responsibly.",
            module: "avatar",
            url: "title:Synthetic Fibres|Made by human beings|Also called man-made or artificial fibres|Rayon: wood pulp|Nylon: coal|Polyester: petroleum products|Acrylic: natural gas",
          },
          {
            text: "Synthetic fibres have many everyday uses. Rayon is used to make rope, cloth, caps, tyre cords, and carpets. Nylon is used to make fishing nets, ropes, parachutes, fabrics, and bristles for brushes. Polyester is used to make fabric for suits and shirts, hoses, conveyor belts, films, PET bottles, and wires. Acrylic is used to make sweaters, shawls, and blankets. The key idea is that different fibres have different properties, so they are chosen based on the job they need to do.",
            module: "avatar",
            url: "title:Uses of Synthetic Fibres|Rayon: rope, cloth, caps, tyre cords, carpets|Nylon: fishing nets, ropes, parachutes, brush bristles|Polyester: suits, shirts, films, PET bottles, wires|Acrylic: sweaters, shawls, blankets",
          },
          {
            text: "Let's classify fibres now.",
            module: "quiz",
            question: "Which one of these is a synthetic fibre?",
            answer: "Nylon",
            options: "Cotton;Jute;Nylon;Coir",
          },
        ],
      },
  
      {
        title: "Part 3: Grains and Household Materials",
        backgroundImage: "/test-assets/chapterC/bg3.jpg",
        screenplay: [
          {
            text: "So far, we saw materials used for clothing. Now let's move to materials that become food. A grain is a small, hard, dry seed. Each grain is protected by a husk, and the husk encloses the seed. Many commercial grain crops are cereals and legumes. Wheat, maize, rice, beans, peas, barley, and millets are examples of whole grains. Grains matter because they feed a large part of the world's population every single day.",
            module: "avatar",
            url: "title:Grains|Small, hard, dry seeds|Protected by a husk|Examples: wheat, maize, rice, beans, peas, barley, millets|Important food source around the world",
          },
          {
            text: "Let me check what you already know about food grains.",
            module: "interactivequestion",
            question: "Name one grain that people eat regularly.",
            url: "rice wheat maize millet barley beans peas",
          },
          {
            text: "Wheat is one of the most important crops in the world. Whole wheat is valuable because it is rich in fibre, vitamins, and minerals. Wheat products include breads, cakes, pasta, wheat germ, and cracked wheat. A concrete example is that one loaf of bread may begin as wheat grains harvested from a field, ground into flour, mixed with water and other ingredients, and baked into bread. A common misconception is that wheat only means flour, but wheat can become many different food products.",
            module: "avatar",
            url: "title:Wheat|Important crop worldwide|Rich in fibre, vitamins, and minerals|Used in bread, cakes, pasta, wheat germ, and cracked wheat|One grain can become many foods",
          },
          {
            text: "Here is a useful image search for connecting wheat plants to wheat foods.",
            module: "image",
            url: "wheat crop bread pasta wheat germ cracked wheat kids textbook image",
          },
          {
            text: "Maize is also called corn. In many tropical and subtropical countries, especially Mexico and America, maize is a major food eaten by people. Yellow corn may promote eye health because it contains useful nutrients, and maize is also a rich source of many vitamins and minerals. Maize products include sweet corn, breakfast cereal, tortilla chips, tacos, and maize oil. A common misconception is that maize is only eaten as boiled corn, but it appears in many processed and cooked foods.",
            module: "avatar",
            url: "title:Maize|Also called corn|Important in Mexico and America|Used as sweet corn, cereal, tortilla chips, tacos, and maize oil|Rich source of vitamins and minerals",
          },
          {
            text: "Rice is a type of grass and is cultivated worldwide after sugarcane and maize. Large parts of the world's human population, especially people in Asia, use rice as their main food. Ninety percent of the world's rice production is in Asia. White rice contains a few essential nutrients, but brown rice is usually considered much healthier than white rice because it contains the fibrous bran. Rice idli, idiyappam, and rice aval, also called flattened rice, are food items prepared from rice.",
            module: "avatar",
            url: "title:Rice|A type of grass|Major food especially in Asia|Ninety percent of rice production is in Asia|Brown rice contains fibrous bran|Used in idli, idiyappam, and flattened rice",
          },
          {
            text: "Millets are a group of small seeded grasses. They are widely grown around the world as cereal crops for fodder and human food. Millets are rich in fibre and can help in weight loss when used as part of a balanced diet. Some millets are sorghum, foxtail millet, finger millet, pearl millet, barnyard millet, kodo millet, and little millet. A common misconception is that millets are old-fashioned foods, but many people are returning to millets because of their nutrition and versatility.",
            module: "avatar",
            url: "title:Millets|Small seeded grasses|Used for fodder and human food|Rich in fibre|Examples: sorghum, foxtail millet, finger millet, pearl millet, barnyard millet, kodo millet, little millet",
          },
          {
            text: "Time for a food grains check.",
            module: "quiz",
            question: "Which grain is also known as corn?",
            answer: "Maize",
            options: "Rice;Maize;Wheat;Millet",
          },
          {
            text: "Now let's connect materials to our homes. Household things are the products we use in our houses. Items found permanently in our homes are called household things. Furniture, kitchenware, clothes, towels, bedding, books, and electronic goods are examples. This matters because a house is almost like a mini museum of materials: wood, metal, cloth, plastic, glass, rubber, and electronic parts all work together to make daily life easier.",
            module: "avatar",
            url: "title:Household Things|Products used in our houses|Examples: furniture, kitchenware, clothes, towels, bedding, books, electronics|Made from many different materials|Help us understand material use in daily life",
          },
          {
            text: "Household things have changed a lot over time. In earlier days, people used radios, pendulum clocks, old lamps, and gramophones. In modern days, we use microwaves, refrigerators, washing machines, induction stoves, and many other electrical appliances. This shows how materials and technology develop together. A common misconception is that household objects are just objects, but each one reflects human needs, available materials, and scientific progress.",
            module: "avatar",
            url: "title:Old and Modern Household Things|Old: radio, clock, lamp, gramophone|Modern: microwave, refrigerator, washing machine, induction stove|Technology changes the materials we use|Household objects show scientific progress",
          },
          {
            text: "Think about your own home for a moment.",
            module: "interactivequestion",
            question: "Name one modern household thing that uses electricity.",
            url: "microwave refrigerator washing machine induction stove television fan",
          },
          {
            text: "Think about a refrigerator. It is not made from one simple material. It has metal for strength, plastic for shelves and insulation, rubber in the door seal, glass or plastic containers inside, and electronic parts to control cooling. This is why material selection matters in real life. If the wrong material is used, the object may break, leak, rust, melt, or become unsafe. Engineers and designers choose materials based on strength, weight, cost, safety, and purpose.",
            module: "genimage",
            url: "A kids friendly science book illustration of a modern refrigerator, microwave, washing machine, and induction stove in a clean home kitchen, showing everyday household objects made of different materials, bright and simple, no text in the image",
          },
        ],
      },
  
      {
        title: "Part 4: Floating, Sinking, Solubility, and Mixing",
        backgroundImage: "/test-assets/chapterC/bg4.jpg",
        screenplay: [
          {
            text: "Now we come to one of the most interesting mysteries in everyday science: why does a huge ship float, but a small coin sinks? At first, it may feel like heavy things should always sink and light things should always float. But that is not the full story. Whether something floats or sinks in water is determined by its density and the upward force of water called upthrust. This idea explains boats, swimming, fishing, life jackets, and even why an empty bottle floats.",
            module: "avatar",
            url: "title:Sinking and Floating|Some objects float and some sink|Depends on density and upthrust|Upthrust is the upward force from water|Explains boats, life jackets, and floating bottles",
          },
          {
            text: "Before I explain the answer, let me check your instinct.",
            module: "interactivequestion",
            question: "If you drop an empty plastic bottle in water, will it float or sink?",
            url: "float",
          },
          {
            text: "When an object is immersed in a liquid, the liquid exerts an upward force on the object. This upward force is called upthrust. If the weight of the object is greater than the upthrust, the object sinks. If the weight of the object is less than the upthrust, the object floats. A coin sinks because its weight is greater than the upthrust acting on it. An empty water bottle floats because its weight is less than the upthrust acting on it.",
            module: "avatar",
            url: "title:Upthrust|Liquid pushes upward on an immersed object|If weight is greater than upthrust, object sinks|If weight is less than upthrust, object floats|Coin sinks but empty bottle floats",
          },
          {
            text: "A fish can control the upthrust on its body. That is one reason it can float at different levels and go below the surface of water. Think about how useful that is: the fish does not always need to swim hard just to stay at one level. It can adjust itself in water and move more efficiently. This idea helps us understand not only fish, but also submarines, which control floating and sinking by changing how much water they take in or push out.",
            module: "genimage",
            url: "A kids friendly science book illustration of a fish underwater at different depths, with bubbles and clear water, showing the fish floating and moving below the surface naturally, no text in the image",
          },
          {
            text: "Let's test the floating and sinking idea.",
            module: "quiz",
            question: "Which of these is most likely to float in water?",
            answer: "Plastic ball",
            options: "Apple;Scissors;Silver fork;Plastic ball",
          },
          {
            text: "Now let's move from floating to dissolving. Some substances completely dissolve in water. We say these substances are soluble in water. Salt and sugar are common examples because when we stir them in water, they disappear from sight and mix with the water. But disappearing does not mean they are destroyed. The tiny particles spread through the water, which is why sugar water tastes sweet even though we cannot see the sugar crystals anymore.",
            module: "avatar",
            url: "title:Solubility of Solids in Water|Some substances dissolve completely|These are called soluble substances|Examples: salt and sugar|Dissolving means particles spread through water",
          },
          {
            text: "Some substances do not dissolve in water even after we stir for a long time. These are called insoluble substances. Sand, chalk powder, and saw dust are examples from the textbook activity. If you add sand to water, the sand settles down instead of disappearing. A common misconception is that stirring harder can dissolve anything, but some substances simply do not dissolve in water under normal conditions.",
            module: "avatar",
            url: "title:Insoluble Substances|Do not dissolve in water|Examples: sand, chalk powder, saw dust|Stirring does not dissolve every substance|Some particles settle or remain separate",
          },
          {
            text: "Let's check this with a simple question.",
            module: "quiz",
            question: "Which substance dissolves in water?",
            answer: "Sugar",
            options: "Sugar;Sand;Chalk powder;Saw dust",
          },
          {
            text: "Think about making lemonade. Sugar dissolves in water, lemon juice mixes in, and the drink tastes sweet and sour throughout. But if sand accidentally falls into the glass, it does not become part of the drink; it settles or stays separate. This difference matters in cooking, cleaning, medicine, farming, and water purification. For example, salt dissolves in soup, but rice grains do not dissolve when cooked. Knowing solubility helps us predict what will mix evenly and what will not.",
            module: "genimage",
            url: "A kids friendly science book illustration of a child making lemonade on a kitchen table with sugar, water, lemon, and a separate small bowl of sand nearby, bright simple educational style, no text in the image",
          },
          {
            text: "Now let's explore mixing liquids. Certain liquids are denser than other liquids. When we try to mix liquids with different densities, they may separate after we stop stirring. The heavier liquid settles at the bottom, and the lighter liquid floats on top. This is why oil can form a layer above water. A common misconception is that all liquids mix like water and juice, but liquids with very different properties may separate into layers.",
            module: "avatar",
            url: "title:Mixing Liquids|Some liquids are denser than others|Different densities can form layers|Heavier liquid settles at the bottom|Lighter liquid floats on top",
          },
          {
            text: "Let me check what you think will happen.",
            module: "interactivequestion",
            question: "When oil and water are mixed and left still, which liquid usually floats on top?",
            url: "oil",
          },
          {
            text: "This idea is useful in real life. Oil spills float on water because oil is less dense than water and does not mix well with it. In cooking, oil and water may separate in sauces unless we use methods to mix them better. In science laboratories, liquid layers help us compare density. In industries, separating liquids based on density is important for cleaning, processing, and making products. So mixing is not just about stirring; it is also about the properties of the liquids.",
            module: "avatar",
            url: "title:Why Mixing Matters|Oil can float on water|Cooking uses mixing and separation|Laboratories compare liquid density|Industries separate liquids based on properties|Stirring alone does not guarantee mixing",
          },
          {
            text: "At this point, we have followed a big story. We started with matter, then learned how matter becomes materials, how fibres become fabric, how grains become food, and how objects behave in water. Now let's use a short animation to connect floating and sinking with weight and upthrust. The key idea is simple: water pushes upward, gravity pulls downward, and the stronger effect decides what happens.",
            module: "manim",
            url: "Create a kid friendly STEM animation explaining floating and sinking. Show a blue water tank. Drop a coin into water with a downward arrow labeled weight and an upward arrow labeled upthrust. Make the downward arrow larger, and the coin sinks. Then drop an empty plastic bottle with a smaller downward arrow and larger upward arrow, and the bottle floats. Use simple labels only: weight, upthrust, sinks, floats. Keep visuals clean, colorful, and textbook style.",
          },
          {
            text: "Now let's use one more short animation to understand soluble and insoluble substances. When sugar dissolves, its tiny particles spread throughout the water. When sand is added, the particles remain separate and settle down. This is a powerful idea because it explains why some mixtures become uniform and others do not. It also helps us understand cooking, cleaning, and simple experiments we can do safely at home or school.",
            module: "manim",
            url: "Create a kid friendly STEM animation comparing sugar dissolving in water and sand not dissolving in water. Show two transparent beakers filled with water. In the first beaker, sugar crystals are added and tiny particles spread evenly through the water until they disappear. In the second beaker, sand is added and grains sink to the bottom. Use simple labels only: sugar, sand, soluble, insoluble. Keep it colorful, clean, and textbook style.",
          },
          {
            text: "To summarise, matter is anything that has mass and occupies space, and it can exist as solid, liquid, or gas. Materials are substances used to make the objects we use every day. Fibres can be natural, like cotton, jute, and coir, or synthetic, like rayon, nylon, polyester, and acrylic. Grains such as wheat, maize, rice, and millets are important food materials, while household things show us how different materials are used in real life. Finally, floating, sinking, solubility, and mixing show that objects and substances behave differently because of their properties.",
            module: "avatar",
            url: "title:Summary|Matter has mass and occupies space|Matter exists as solid, liquid, and gas|Materials make everyday objects|Fibres become yarn and fabric|Grains are important food sources|Floating, sinking, dissolving, and mixing depend on properties",
          },
          {
            text: "Final quick test before we finish.",
            module: "quiz",
            question: "What do we call substances that dissolve in water?",
            answer: "Soluble",
            options: "Soluble;Insoluble;Floating;Synthetic",
          },
          {
            text: "Would you like to learn more?",
            module: "recommendation",
            options: "States of matter;Natural and synthetic fibres;How cotton becomes fabric;Grains and food products;Floating, sinking, and density",
          },
          {
            text: "Thank you for watching.",
            module: "end",
          },
        ],
      },
    ],
  }
};
