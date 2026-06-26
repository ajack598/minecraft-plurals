/*
  Plural Craft word bank.
  Each item has a singular prompt, one preferred plural, optional accepted alternatives,
  a category, and a short rule note shown after answering.
*/
const PLURAL_WORDS = [
  {
    "singular": "block",
    "plural": "blocks",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "pickaxe",
    "plural": "pickaxes",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "torch",
    "plural": "torches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "box",
    "plural": "boxes",
    "category": "Add -es",
    "note": "Words ending in x usually add -es."
  },
  {
    "singular": "fox",
    "plural": "foxes",
    "category": "Add -es",
    "note": "Words ending in x usually add -es."
  },
  {
    "singular": "wish",
    "plural": "wishes",
    "category": "Add -es",
    "note": "Words ending in sh usually add -es."
  },
  {
    "singular": "bus",
    "plural": "buses",
    "category": "Add -es",
    "note": "Many words ending in s add -es."
  },
  {
    "singular": "church",
    "plural": "churches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "dish",
    "plural": "dishes",
    "category": "Add -es",
    "note": "Words ending in sh usually add -es."
  },
  {
    "singular": "class",
    "plural": "classes",
    "category": "Add -es",
    "note": "Words ending in ss usually add -es."
  },
  {
    "singular": "glass",
    "plural": "glasses",
    "category": "Add -es",
    "note": "Words ending in ss usually add -es."
  },
  {
    "singular": "dress",
    "plural": "dresses",
    "category": "Add -es",
    "note": "Words ending in ss usually add -es."
  },
  {
    "singular": "match",
    "plural": "matches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "watch",
    "plural": "watches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "brush",
    "plural": "brushes",
    "category": "Add -es",
    "note": "Words ending in sh usually add -es."
  },
  {
    "singular": "crash",
    "plural": "crashes",
    "category": "Add -es",
    "note": "Words ending in sh usually add -es."
  },
  {
    "singular": "quiz",
    "plural": "quizzes",
    "category": "Double then -es",
    "note": "Quiz doubles the z before adding -es."
  },
  {
    "singular": "hero",
    "plural": "heroes",
    "category": "Add -es",
    "note": "Some words ending in o add -es."
  },
  {
    "singular": "potato",
    "plural": "potatoes",
    "category": "Add -es",
    "note": "Some words ending in o add -es."
  },
  {
    "singular": "tomato",
    "plural": "tomatoes",
    "category": "Add -es",
    "note": "Some words ending in o add -es."
  },
  {
    "singular": "echo",
    "plural": "echoes",
    "category": "Add -es",
    "note": "Some words ending in o add -es."
  },
  {
    "singular": "volcano",
    "plural": "volcanoes",
    "alternatives": [
      "volcanos"
    ],
    "category": "Add -es",
    "note": "Volcanoes is the usual classroom spelling; volcanos is also seen."
  },
  {
    "singular": "piano",
    "plural": "pianos",
    "category": "Add -s",
    "note": "Some words ending in o only add -s."
  },
  {
    "singular": "photo",
    "plural": "photos",
    "category": "Add -s",
    "note": "Some words ending in o only add -s."
  },
  {
    "singular": "radio",
    "plural": "radios",
    "category": "Add -s",
    "note": "Some words ending in o only add -s."
  },
  {
    "singular": "baby",
    "plural": "babies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "city",
    "plural": "cities",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "party",
    "plural": "parties",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "story",
    "plural": "stories",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "berry",
    "plural": "berries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "cherry",
    "plural": "cherries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "library",
    "plural": "libraries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "dictionary",
    "plural": "dictionaries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "factory",
    "plural": "factories",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "country",
    "plural": "countries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "army",
    "plural": "armies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "enemy",
    "plural": "enemies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "puppy",
    "plural": "puppies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "fairy",
    "plural": "fairies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "lorry",
    "plural": "lorries",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "key",
    "plural": "keys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "toy",
    "plural": "toys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "boy",
    "plural": "boys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "day",
    "plural": "days",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "valley",
    "plural": "valleys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "monkey",
    "plural": "monkeys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "knife",
    "plural": "knives",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "life",
    "plural": "lives",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "wife",
    "plural": "wives",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "leaf",
    "plural": "leaves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "loaf",
    "plural": "loaves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "half",
    "plural": "halves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "wolf",
    "plural": "wolves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "shelf",
    "plural": "shelves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "elf",
    "plural": "elves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "thief",
    "plural": "thieves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "calf",
    "plural": "calves",
    "category": "f/fe to -ves",
    "note": "Some words ending in f or fe change to -ves."
  },
  {
    "singular": "scarf",
    "plural": "scarves",
    "alternatives": [
      "scarfs"
    ],
    "category": "f/fe to -ves",
    "note": "Scarves is the usual classroom spelling; scarfs is also accepted."
  },
  {
    "singular": "hoof",
    "plural": "hooves",
    "alternatives": [
      "hoofs"
    ],
    "category": "f/fe to -ves",
    "note": "Hooves and hoofs are both accepted."
  },
  {
    "singular": "chief",
    "plural": "chiefs",
    "category": "f exceptions",
    "note": "Some f words do not change to -ves. Chief becomes chiefs."
  },
  {
    "singular": "roof",
    "plural": "roofs",
    "category": "f exceptions",
    "note": "Some f words do not change to -ves. Roof becomes roofs."
  },
  {
    "singular": "cliff",
    "plural": "cliffs",
    "category": "f exceptions",
    "note": "Some f words do not change to -ves. Cliff becomes cliffs."
  },
  {
    "singular": "child",
    "plural": "children",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "person",
    "plural": "people",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "man",
    "plural": "men",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "woman",
    "plural": "women",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "mouse",
    "plural": "mice",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "tooth",
    "plural": "teeth",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "foot",
    "plural": "feet",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "goose",
    "plural": "geese",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "ox",
    "plural": "oxen",
    "category": "Irregular",
    "note": "Some plurals are irregular and must be remembered."
  },
  {
    "singular": "die",
    "plural": "dice",
    "category": "Irregular",
    "note": "A single cube is a die; more than one are dice."
  },
  {
    "singular": "cactus",
    "plural": "cacti",
    "alternatives": [
      "cactuses"
    ],
    "category": "Irregular",
    "note": "Cacti is traditional; cactuses is also accepted."
  },
  {
    "singular": "fungus",
    "plural": "fungi",
    "alternatives": [
      "funguses"
    ],
    "category": "Irregular",
    "note": "Fungi is traditional; funguses is also accepted."
  },
  {
    "singular": "nucleus",
    "plural": "nuclei",
    "category": "Irregular",
    "note": "Some Latin-based words have irregular plurals."
  },
  {
    "singular": "radius",
    "plural": "radii",
    "alternatives": [
      "radiuses"
    ],
    "category": "Irregular",
    "note": "Radii is traditional; radiuses is also accepted."
  },
  {
    "singular": "stimulus",
    "plural": "stimuli",
    "category": "Irregular",
    "note": "Some Latin-based words have irregular plurals."
  },
  {
    "singular": "crisis",
    "plural": "crises",
    "category": "Irregular",
    "note": "Some words ending in -is change to -es."
  },
  {
    "singular": "analysis",
    "plural": "analyses",
    "category": "Irregular",
    "note": "Some words ending in -is change to -es."
  },
  {
    "singular": "axis",
    "plural": "axes",
    "category": "Irregular",
    "note": "Axis becomes axes."
  },
  {
    "singular": "basis",
    "plural": "bases",
    "category": "Irregular",
    "note": "Basis becomes bases."
  },
  {
    "singular": "sheep",
    "plural": "sheep",
    "category": "No change",
    "note": "Some words have the same singular and plural form."
  },
  {
    "singular": "fish",
    "plural": "fish",
    "alternatives": [
      "fishes"
    ],
    "category": "No change",
    "note": "Fish is the usual plural; fishes can mean different kinds of fish."
  },
  {
    "singular": "deer",
    "plural": "deer",
    "category": "No change",
    "note": "Some words have the same singular and plural form."
  },
  {
    "singular": "moose",
    "plural": "moose",
    "category": "No change",
    "note": "Some words have the same singular and plural form."
  },
  {
    "singular": "species",
    "plural": "species",
    "category": "No change",
    "note": "Species is the same in singular and plural."
  },
  {
    "singular": "aircraft",
    "plural": "aircraft",
    "category": "No change",
    "note": "Aircraft is the same in singular and plural."
  },
  {
    "singular": "salmon",
    "plural": "salmon",
    "category": "No change",
    "note": "Some animal names can stay the same in plural."
  },
  {
    "singular": "trout",
    "plural": "trout",
    "category": "No change",
    "note": "Some animal names can stay the same in plural."
  },
  {
    "singular": "zombie",
    "plural": "zombies",
    "category": "Add -s",
    "note": "Zombie becomes zombies by adding -s."
  },
  {
    "singular": "creeper",
    "plural": "creepers",
    "category": "Add -s",
    "note": "Creeper becomes creepers by adding -s."
  },
  {
    "singular": "skeleton",
    "plural": "skeletons",
    "category": "Add -s",
    "note": "Skeleton becomes skeletons by adding -s."
  },
  {
    "singular": "villager",
    "plural": "villagers",
    "category": "Add -s",
    "note": "Villager becomes villagers by adding -s."
  },
  {
    "singular": "witch",
    "plural": "witches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "branch",
    "plural": "branches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "sandwich",
    "plural": "sandwiches",
    "category": "Add -es",
    "note": "Words ending in ch often add -es."
  },
  {
    "singular": "compass",
    "plural": "compasses",
    "category": "Add -es",
    "note": "Words ending in ss usually add -es."
  },
  {
    "singular": "diamond",
    "plural": "diamonds",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "emerald",
    "plural": "emeralds",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "ruby",
    "plural": "rubies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "trophy",
    "plural": "trophies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "journey",
    "plural": "journeys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "donkey",
    "plural": "donkeys",
    "category": "Vowel + y",
    "note": "Vowel + y usually just adds -s."
  },
  {
    "singular": "pony",
    "plural": "ponies",
    "category": "-y to -ies",
    "note": "Consonant + y usually changes to -ies."
  },
  {
    "singular": "chest",
    "plural": "chests",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "furnace",
    "plural": "furnaces",
    "category": "Add -s",
    "note": "Furnace already ends with e, so it only needs -s."
  },
  {
    "singular": "village",
    "plural": "villages",
    "category": "Add -s",
    "note": "Village already ends with e, so it only needs -s."
  },
  {
    "singular": "cave",
    "plural": "caves",
    "category": "Add -s",
    "note": "Cave already ends with e, so it only needs -s."
  },
  {
    "singular": "axe",
    "plural": "axes",
    "category": "Add -s",
    "note": "Axe already ends with e, so it only needs -s."
  },
  {
    "singular": "cow",
    "plural": "cows",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "pig",
    "plural": "pigs",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "chicken",
    "plural": "chickens",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "horse",
    "plural": "horses",
    "category": "Add -s",
    "note": "Horse already ends with e, so it only needs -s."
  },
  {
    "singular": "rabbit",
    "plural": "rabbits",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  },
  {
    "singular": "llama",
    "plural": "llamas",
    "category": "Add -s",
    "note": "Most nouns become plural by adding -s."
  }
];
