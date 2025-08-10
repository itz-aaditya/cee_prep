export const mockTests = [
  {
    id: 1,
    title: "CEE Mock Test 2025-I",
    questions: 100,
    duration: 120, // in minutes
    status: "Available",
    isPublished: true,
    publishDate: null, // This test is available immediately
  },
  {
    id: 2,
    title: "CEE Mock Test 2025-II",
    questions: 100,
    duration: 120,
    status: "Available",
    isPublished: true,
    // This test will open on August 15, 2025, at 10:00 AM
    publishDate: "2025-08-15T10:00:00", 
  },
  {
    id: 3,
    title: "Physics Mock Test",
    questions: 20,
    duration: 30,
    status: "Available",
    isPublished: true,
    publishDate: null,
  },
  {
    id: 4,
    title: "Upcoming CEE Mock Test",
    questions: 100,
    duration: 120,
    status: "Coming Soon",
    isPublished: false, // This test is not yet visible to users
    publishDate: null,
  },
];

export const mockTestQuestions = [
  {
    id: 1,
    testId: 1,
    category: 'Zoology',
    text: "Which of the following is correctly matched?",
    options: [
      "Traumatology - study of hairs",
      "Splanchnology - study of joints",
      "Tectology - study of structural organization",
      "Sitology - study of whale"
    ],
    correctAnswer: 2,
  },
  {
    id: 2,
    testId: 1,
    category: 'Zoology',
    text: "The mammals evolved from the reptiles in the:",
    options: [
      "Cretaceous",
      "Triassic",
      "Devonian",
      "Carboniferous"
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    testId: 1,
    category: 'Zoology',
    text: "What was the principal missing element in Darwin's concept of evolution?",
    options: [
      "Knowledge of heredity and variation",
      "Concept of missing link",
      "Convincing of fossil records",
      "Concrete evidence for the operation of natural selection"
    ],
    correctAnswer: 0,
  },
  {
    id: 4,
    testId: 1,
    category: 'Zoology',
    text: "Nearest ancestor of Homo sapiens who used to bury dead bodies is:",
    options: [
      "Neanderthal man",
      "Java ape man",
      "Cro-magnon man",
      "Peking man"
    ],
    correctAnswer: 0,
  },
  {
    id: 5,
    testId: 1,
    category: 'Zoology',
    text: "Contractile vacuole is present in:",
    options: [
      "marine protozoans",
      "fresh water protozoans",
      "both a & b",
      "parasitic protozoans"
    ],
    correctAnswer: 2,
  },
  {
    id: 6,
    testId: 1,
    category: 'Zoology',
    text: "Silicoblast is one of the:",
    options: [
      "Porocytes",
      "Scleroblasts",
      "Thesocytes",
      "Calcoblast"
    ],
    correctAnswer: 1,
  },
  {
    id: 7,
    testId: 1,
    category: 'Zoology',
    text: "Gyanecophoric canal is the canal in female that lodges the male, it is found in some members of:",
    options: [
      "Cestoda",
      "Trematoda",
      "Turbellaria",
      "Aphsmida"
    ],
    correctAnswer: 0,
  },
  {
    id: 8,
    testId: 1,
    category: 'Zoology',
    text: "Embryonated eggs of Ascaris is:",
    options: [
      "An egg with gastrula",
      "An egg after 2nd moult",
      "An egg with juvenile",
      "An unfertilized eggs"
    ],
    correctAnswer: 2,
  },
  {
    id: 9,
    testId: 1,
    category: 'Zoology',
    text: "Body with distinct head and segmented body bears parapodia are the characteristic features of class:",
    options: [
      "Polychaeta",
      "Oligochaeta",
      "Hirudinea",
      "Archiannelida"
    ],
    correctAnswer: 0,
  },
  {
    id: 10,
    testId: 1,
    category: 'Zoology',
    text: "Housefly has:",
    options: [
      "1 pair of wings",
      "2 pairs of wings",
      "3 pairs of wings",
      "None"
    ],
    correctAnswer: 0,
  },
  {
    id: 11,
    testId: 1,
    category: 'Zoology',
    text: "Axial gland is the other name of heart in:",
    options: [
      "Molluscs",
      "Echinoderms",
      "Crustaceans",
      "Annelids"
    ],
    correctAnswer: 1,
  },
  {
    id: 12,
    testId: 1,
    category: 'Zoology',
    text: "Foramen of Panizzae is associated with:",
    options: [
      "brain of reptile",
      "lung of lizard",
      "brain of rabbit",
      "heart of lizard"
    ],
    correctAnswer: 3,
  },
  {
    id: 13,
    testId: 1,
    category: 'Zoology',
    text: "Recurrence of high temperature in malaria at intervals is due to completion of:",
    options: [
      "Erythrocytic schizogony",
      "Sporogony",
      "gamogony",
      "Exo-erythrocytic schizogony"
    ],
    correctAnswer: 0,
  },
  {
    id: 14,
    testId: 1,
    category: 'Zoology',
    text: "Motile, elongated zygote of Plasmodium is found in:",
    options: [
      "RBC of man",
      "Gut of mosquito",
      "Liver of human",
      "Salivary glands of mosquito"
    ],
    correctAnswer: 1,
  },
  {
    id: 15,
    testId: 1,
    category: 'Zoology',
    text: "Septal nephridia of earthworm poured into:",
    options: [
      "Buccal cavity",
      "Intestine",
      "pharynx",
      "body surface"
    ],
    correctAnswer: 1,
  },
  {
    id: 16,
    testId: 1,
    category: 'Zoology',
    text: "Supra-pharyngeal nerves in earthworm:",
    options: [
      "1 pair",
      "4 pairs",
      "8 pairs",
      "12 pairs"
    ],
    correctAnswer: 1,
  },
  {
    id: 17,
    testId: 1,
    category: 'Zoology',
    text: "In earthworm, larger pair of seminal vesicles is located in segment:",
    options: [
      "10th",
      "11th",
      "12th",
      "13th"
    ],
    correctAnswer: 2,
  },
  {
    id: 18,
    testId: 1,
    category: 'Zoology',
    text: "The phenomenon of neoteny leading to a axolotl larva is exhibited by:",
    options: [
      "all amphibians",
      "all birds",
      "some birds",
      "some amphibians"
    ],
    correctAnswer: 3,
  },
  {
    id: 19,
    testId: 1,
    category: 'Zoology',
    text: "In frog, the gray crescent is visible in:",
    options: [
      "ovulated egg",
      "unfertilized egg",
      "fertilized egg",
      "immature egg"
    ],
    correctAnswer: 2,
  },
  {
    id: 20,
    testId: 1,
    category: 'Zoology',
    text: "Spiral valve in heart of frog is present in:",
    options: [
      "sinus venosus",
      "truncus arteriosus",
      "auricle and ventricle",
      "right auricle"
    ],
    correctAnswer: 1,
  },
  {
    id: 21,
    testId: 1,
    category: 'Zoology',
    text: "Paneth's cells are found in:",
    options: [
      "Crypts of Lieberkühn",
      "Peyer's patches",
      "Organ of corti",
      "Islets of Langerhans"
    ],
    correctAnswer: 0,
  },
  {
    id: 22,
    testId: 1,
    category: 'Zoology',
    text: "Most of Carbondioxide from cell respiration is transported in the form of:",
    options: [
      "carbonic acid",
      "Bicarbonates of K and Na",
      "Sodium bicarbonate",
      "dissolved Carbon dioxide"
    ],
    correctAnswer: 1,
  },
  {
    id: 23,
    testId: 1,
    category: 'Zoology',
    text: "The internal carotid artery:",
    options: [
      "supplies impure blood to kidney",
      "supplies oxygenated blood to brain",
      "brings impure blood from the brain",
      "supplies oxygenated blood to heart"
    ],
    correctAnswer: 1,
  },
  {
    id: 24,
    testId: 1,
    category: 'Zoology',
    text: "Unique feature of pectoral girdle is:",
    options: [
      "Acetabulum",
      "Foramen of magnum",
      "Glenoid cavity",
      "Olecranon process"
    ],
    correctAnswer: 2,
  },
  {
    id: 25,
    testId: 1,
    category: 'Zoology',
    text: "Which membrane is a part of embryonic contribution to placenta formation?",
    options: [
      "Allantois",
      "Yolk sac",
      "Chorion",
      "Amnion"
    ],
    correctAnswer: 2,
  },
  {
    id: 26,
    testId: 1,
    category: 'Zoology',
    text: "Glucose and 75% water is absorbed in:",
    options: [
      "PCT",
      "DCT",
      "Collecting tubule",
      "loop of Henle"
    ],
    correctAnswer: 0,
  },
  {
    id: 27,
    testId: 1,
    category: 'Zoology',
    text: "Action potential in nerve cell is created by:",
    options: [
      "potassium ions",
      "chloride ions",
      "sodium ions",
      "calcium ions"
    ],
    correctAnswer: 2,
  },
  {
    id: 28,
    testId: 1,
    category: 'Zoology',
    text: "The tectorial membrane is found in:",
    options: [
      "the eye of frogs",
      "the eye of mammals",
      "the ear of mammals",
      "the tongue of frogs and mammals"
    ],
    correctAnswer: 2,
  },
  {
    id: 29,
    testId: 1,
    category: 'Zoology',
    text: "Which of the following is responsible for 'calcification of bones' by stimulating osteoblastic activity?",
    options: [
      "Insulin",
      "ADH",
      "Parathormone",
      "Thyroxine"
    ],
    correctAnswer: 2,
  },
  {
    id: 30,
    testId: 1,
    category: 'Zoology',
    text: "The expulsion of completely, developed foetus from the uterus is known as:",
    options: [
      "ovulation",
      "oviposition",
      "Gestation",
      "parturition"
    ],
    correctAnswer: 3,
  },
  {
    id: 31,
    testId: 1,
    category: 'Zoology',
    text: "Step ladder pattern of fever is present in:",
    options: [
      "Typhoid",
      "Tuberculosis",
      "AIDS",
      "Cancer"
    ],
    correctAnswer: 0,
  },
  {
    id: 32,
    testId: 1,
    category: 'Zoology',
    text: "Testis is connected to the abdominal cavity by:",
    options: [
      "Inguinal canal",
      "Gubernaculums",
      "Rete - testis",
      "Laurer's canal"
    ],
    correctAnswer: 1,
  },
  {
    id: 33,
    testId: 1,
    category: 'Zoology',
    text: "Lymphocytes that activate B cells and T cells are:",
    options: [
      "Activator B cells",
      "Cytotoxic T cells",
      "Macrophages",
      "Helper T cells"
    ],
    correctAnswer: 3,
  },
  {
    id: 34,
    testId: 1,
    category: 'Zoology',
    text: "Which of the disease is not transmitted by housefly?",
    options: [
      "Typhoid",
      "Yellow fever",
      "Cholera",
      "Dysentery"
    ],
    correctAnswer: 1,
  },
  {
    id: 35,
    testId: 1,
    category: 'Zoology',
    text: "The outermost layer of skin called stratum corneum is composed by:",
    options: [
      "completely dead and keratinized cells",
      "living and most actively dividing cells",
      "most of dead keratinized cells but some living cells",
      "living keratinized cells"
    ],
    correctAnswer: 0,
  },
  {
    id: 36,
    testId: 1,
    category: 'Zoology',
    text: "Nissl granules are found in cyton of nerve cells. These granules are made up of:",
    options: [
      "Proteins",
      "DNA",
      "Amino acids",
      "RER"
    ],
    correctAnswer: 3,
  },
  {
    id: 37,
    testId: 1,
    category: 'Zoology',
    text: "Multi-unit smooth muscles occur on the walls of:",
    options: [
      "stomach",
      "intestine",
      "large blood vessels",
      "urinary bladder"
    ],
    correctAnswer: 2,
  },
  {
    id: 38,
    testId: 1,
    category: 'Zoology',
    text: "Tendons and ligaments are:",
    options: [
      "epithelial tissue",
      "muscular tissues",
      "fibrous connective tissue",
      "connective tissue"
    ],
    correctAnswer: 2,
  },
  {
    id: 39,
    testId: 1,
    category: 'Zoology',
    text: "Which of the following is not adaptive feature in volant adaptation of birds?",
    options: [
      "Uricotelic excretion",
      "Preen gland",
      "Arteodactyly",
      "Short tail"
    ],
    correctAnswer: 2,
  },
  {
    id: 40,
    testId: 1,
    category: 'Zoology',
    text: "The daily cycle of a activity that occur over a 24 hours period of time is called as:",
    options: [
      "Taxis behaviour",
      "kinesis behaviour",
      "Circadian rhythm",
      "stimulus response"
    ],
    correctAnswer: 2,
  },
];
