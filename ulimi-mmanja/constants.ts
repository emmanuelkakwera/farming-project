import { Language, Translation, User, UserRole, Farm, FarmType } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  [Language.ENGLISH]: {
    welcome: "Welcome to ULIMI M'MANJA",
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    myFarms: "My Farms",
    addFarm: "Add New Farm",
    aiDoctor: "AI Smart Doctor",
    community: "Community Chat",
    admin: "Admin Panel",
    logout: "Logout",
    selectLanguage: "Select Language",
    analyze: "Analyze",
    uploadImage: "Take/Upload Picture",
    loading: "Consulting AI Doctor...",
    results: "Diagnosis Results",
    localRemedy: "First Aid (Local Materials)",
    vetMedicine: "Professional/Chemical Solution",
    soilAnalysis: "Soil Analysis",
    animalHealth: "Animal Health",
    cropHealth: "Crop Health",
    createRecord: "Add Activity Record",
    recordType: "Activity Type",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    details: "View Details",
    
    organicFertilizer: "Organic Fertilizer",
    chemicalFertilizer: "Chemical Fertilizer",
    suitableCrops: "Suitable Crops",
    prevention: "Prevention & Guidance",
    crop: "Crop",
    animal: "Animal",
    soil: "Soil",

    studyHub: "Farming Library",
    marketPrices: "Market Prices",
    phoneNumber: "Phone Number",
    location: "Location",
    price: "Price",
    market: "Market",
    unit: "Unit",
    typeMessage: "Type a message...",
    readMore: "Read Guide",

    cropRotation: "Crop Rotation Planner",
    planRotation: "Plan Rotation",
    currentCrop: "Current Crop",
    previousCrop: "Previous Crop (Optional)",
    soilType: "Soil Type (e.g. Sandy, Clay)",
    generatePlan: "Generate Plan",
    generating: "Creating Rotation Plan...",
    rotationPlan: "3-Season Rotation Plan",
    season: "Season",
    reason: "Why this crop?",
    benefit: "Benefit"
  },
  [Language.CHICHEWA]: {
    welcome: "Takulandirani ku ULIMI M'MANJA",
    login: "Lowani",
    register: "Lembetsani",
    dashboard: "Tsamba Lalikulu",
    myFarms: "Mafamu Anga",
    addFarm: "Onjezani Famu",
    aiDoctor: "Dokotala wa AI",
    community: "Bwalo la Alimi",
    admin: "Gawo la Admin",
    logout: "Tulukani",
    selectLanguage: "Sankhani Chilankhulo",
    analyze: "Fufuzani",
    uploadImage: "Jambulani/ikani Chithunzi",
    loading: "Tikufunsa Dokotala...",
    results: "Zotsatira za Kafukufuku",
    localRemedy: "Thandizo Loyamba (Zapakhomo)",
    vetMedicine: "Mankhwala a Chipatala",
    soilAnalysis: "Kuyeza Nthaka",
    animalHealth: "Umoyo wa Ziweto",
    cropHealth: "Umoyo wa Mbewu",
    createRecord: "Lembani Zochitika",
    recordType: "Mtundu wa Zochitika",
    save: "Sungani",
    cancel: "Letsani",
    delete: "Chotsani",
    details: "Onani Zonse",

    organicFertilizer: "Manyowa a Chilengedwe",
    chemicalFertilizer: "Manyowa a mu Thumba",
    suitableCrops: "Mbewu Zoyenera",
    prevention: "Malangizo Owonjezera",
    crop: "Mbewu",
    animal: "Ziweto",
    soil: "Nthaka",

    studyHub: "Maphunziro a Ulimi",
    marketPrices: "Mitengo ku Msika",
    phoneNumber: "Nambala ya Foni",
    location: "Boma/Dera",
    price: "Mtengo",
    market: "Msika",
    unit: "Muyeso",
    typeMessage: "Lembani uthenga...",
    readMore: "Werengani",

    cropRotation: "Kusintha Mbewu (Rotation)",
    planRotation: "Konzani Ndondomeko",
    currentCrop: "Mbewu yomwe ilipo",
    previousCrop: "Mbewu yapita",
    soilType: "Mtundu wa Nthaka",
    generatePlan: "Pangani Ndondomeko",
    generating: "Tikukonza Ndondomeko...",
    rotationPlan: "Ndondomeko ya Zaka 3",
    season: "Nyengo",
    reason: "Chifukwa chani?",
    benefit: "Phindu lake"
  }
};

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Chimwemwe Banda',
    role: UserRole.FARMER,
    location: 'Lilongwe',
    avatar: 'https://picsum.photos/100/100?random=1',
    password: 'password123',
    phoneNumber: '0991234567'
  },
  {
    id: 'u2',
    name: 'Grace Phiri',
    role: UserRole.FARMER,
    location: 'Blantyre',
    avatar: 'https://picsum.photos/100/100?random=2',
    password: 'password123',
    phoneNumber: '0888765432'
  },
  {
    id: 'admin1',
    name: 'Admin',
    role: UserRole.ADMIN,
    location: 'Mzuzu',
    avatar: 'https://picsum.photos/100/100?random=3',
    password: '123',
    phoneNumber: '+265999000000'
  }
];

export const MOCK_FARMS: Farm[] = [
  {
    id: 'f1',
    ownerId: 'u1',
    name: 'Banda Piggery',
    type: FarmType.ANIMAL,
    subtype: 'Pigs (Nkhumba)',
    size: '15 Head',
    records: [
      { id: 'r1', date: '2023-10-05', type: 'health', description: 'Administered Iron Vaccine to 5 day old piglets.', notes: 'All healthy.' }
    ]
  },
  {
    id: 'f2',
    ownerId: 'u1',
    name: 'Lilongwe Maize Field',
    type: FarmType.CROP,
    subtype: 'Maize (Chimanga)',
    size: '2 Hectares',
    records: []
  }
];

export const MOCK_MARKET_PRICES = [
  { id: '1', crop: 'Maize (Chimanga)', market: 'Lilongwe (Mitundu)', price: 'MK 25,000', unit: '50kg Bag', trend: 'up' },
  { id: '2', crop: 'Maize (Chimanga)', market: 'Blantyre (Limbe)', price: 'MK 28,000', unit: '50kg Bag', trend: 'up' },
  { id: '3', crop: 'Soya', market: 'Kasungu', price: 'MK 850', unit: '1kg', trend: 'down' },
  { id: '4', crop: 'Groundnuts (Mtedza)', market: 'Mchinji', price: 'MK 1,200', unit: '1kg', trend: 'stable' },
  { id: '5', crop: 'Beans (Nyemba)', market: 'Dedza', price: 'MK 1,500', unit: '1kg', trend: 'up' },
  { id: '6', crop: 'Rice (Mpunga)', market: 'Karonga', price: 'MK 1,100', unit: '1kg', trend: 'stable' },
];

// Used for small snippets in Dashboard
export const ANIMAL_GUIDES: Record<string, string> = {
  "Pigs (Nkhumba)": "Pigs need special care. At 3 days: Clip needle teeth. At 5 days: Inject Iron dextran (1-2ml) to prevent anemia. Wean at 4-6 weeks.",
  "Poultry (Nkhuku)": "Vaccinate against Newcastle at 1 week (eye drop) and 3 weeks (drinking water). Keep coop dry.",
  "Goats (Mbuzi)": "Deworm every 3 months. Watch for bloating if feeding on wet fresh grass.",
  "Cattle (Ng'ombe)": "Dip regularly to kill ticks. Vaccinate against East Coast Fever.",
  "Sheep (Nkhosa)": "Similar to goats, but watch for internal parasites. Shear wool if necessary for breed.",
  "Rabbits (Kalulu)": "Keep hutch clean and dry. Avoid wet greens. Breeding starts at 6 months.",
  "Donkeys (Aboulu)": "Ensure hooves are trimmed. Do not overload. Deworm regularly.",
};

// Lists for Dropdowns
export const CROPS_LIST = [
  "Maize (Chimanga)", 
  "Rice (Mpunga)", 
  "Groundnuts (Mtedza)", 
  "Soybean (Mtedza wa Soya)", 
  "Cotton (Thonje)",
  "Cassava (Chinangwa)", 
  "Sweet Potatoes (Mbatata)", 
  "Sorghum (Mapira)", 
  "Millet (Mawere)", 
  "Tobacco (Fodya)", 
  "Tea (Tiye)", 
  "Coffee (Khofi)", 
  "Sugarcane (Nzimbe)"
];

export const ANIMALS_LIST = [
  "Cattle (Ng'ombe)", 
  "Goats (Mbuzi)", 
  "Sheep (Nkhosa)", 
  "Pigs (Nkhumba)", 
  "Poultry (Nkhuku)",
  "Rabbits (Kalulu)",
  "Donkeys (Aboulu)"
];

// Detailed Study Data with Bilingual Support - Updated from LUANAR Book
export const ANIMAL_STUDY_DATA: Record<string, any> = {
  "Cattle (Ng'ombe)": {
    image: "https://images.unsplash.com/photo-1536818147250-93a52862d559?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        {
          title: "Breeds & Systems",
          content: "• Indigenous: Malawi Zebu (Hardy, disease resistant).\n• Dairy: Friesian/Holstein (High milk), Ayrshire.\n• Beef: Brahman (Heat tolerant).\n• Systems: Extensive (Grazing) vs Intensive (Stall feeding/Zero grazing). Zero grazing is recommended for dairy to control disease and feed intake."
        },
        {
          title: "Housing (Khola)",
          content: "• Beef: Strong kraals, well-drained. If fattening steers, ensure floor space of 4-6 m²/animal.\n• Dairy: Housing is mandatory. Concrete floors are best to prevent hoof rot and collect manure easily. Roofed area is essential for calves."
        },
        {
          title: "Nutrition & Feeding",
          content: "• Main feed: Roughages (Napier grass, Maize stover) and Concentrates (Maize bran/Madeya, Cotton seed cake).\n• Supplement with Urea Molasses Blocks (UMB) or salt licks.\n• Dairy: 'Steaming up' (extra feeding) 6-8 weeks before calving is crucial for high milk yield."
        },
        {
          title: "Health & Disease Control",
          content: "• East Coast Fever (ECF): Transmitted by brown ear ticks. Control by dipping/spraying (weekly in rainy season).\n• Foot & Mouth Disease: Viral (blisters on mouth/feet). No cure, vaccination is key.\n• Mastitis: Inflammation of udder due to poor hygiene. Use teat dips."
        }
      ],
      [Language.CHICHEWA]: [
        {
          title: "Mitundu ya Ng'ombe",
          content: "• Malawi Zebu: Yosamva matenda, imapirira.\n• Za Mkaka: Friesian (Mkaka wambiri).\n• Za Nyama: Brahman.\n• Kasamalidwe: Kusiyira (Extensive) kapena Kudyera m'khola (Stall feeding). Kudyera m'khola ndikwabwino ku ng'ombe za mkaka."
        },
        {
          title: "Khola",
          content: "Khola likhale lolimba, la simenti kuti zikhwala zisawole. Ikani denga kuti mvula isagwe mkatikati. Ana ang'ombe afunika malo awoawo owuma."
        },
        {
          title: "Zakudya",
          content: "• Chakudya: Udzu (Napier), Madeya, ndi Mtedza/Thonje (Cake).\n• Mchere: Perekani mchere wa miyala kapena UMB.\n• Ng'ombe zamkaka: Zipatseni chakudya chowonjezera (Steaming up) patatsala miyezi iwiri kuti zibereke."
        },
        {
          title: "Matenda & Chithandizo",
          content: "• Nthenda ya Nkhufi (ECF): Imapha kwambiri. Sambitsani ng'ombe (Dipping) sabata iliyonse.\n• Chiwewe (Foot & Mouth): Zilonda mkamwa ndi mapazi. Katemera ndiye njira yokhayo.\n• Mastitis: Kutupa bere. Sambitsani mawere bwino musanakame."
        }
      ]
    }
  },
  "Goats (Mbuzi)": {
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        {
          title: "Breeds",
          content: "• Local Malawi Goat: Hardy, good for meat.\n• Boer Goat: Excellent for meat, fast growing.\n• Dairy Breeds: Saanen, Alpine, Toggenburg (Not common in villages but high milk)."
        },
        {
          title: "Housing - The Raised Khola",
          content: "• The 'Pigeon Type' or Raised Khola is highly recommended.\n• Floor: Slatted (with gaps) to allow droppings to fall through.\n• Benefits: Keeps goats dry, prevents Pneumonia and Worm infestation (internal parasites)."
        },
        {
          title: "Nutrition",
          content: "Goats are browsers (prefer leaves/shrubs over grass). They need variety. Supplement with legume hay (groundnut tops), maize bran, and salt licks. Avoid tethering in the same spot for too long."
        },
        {
          title: "Health",
          content: "• Pneumonia: Coughing/nasal discharge. Caused by cold/wet housing.\n• Worms: Pot belly, staring coat. Deworm every 3 months.\n• Foot Rot: Caused by wet mud. Trim hooves regularly."
        }
      ],
      [Language.CHICHEWA]: [
        {
          title: "Mitundu ya Mbuzi",
          content: "• Mbuzi yaku Malawi: Imapirira matenda.\n• Boer: Imakula msanga, nyama yambiri.\n• Za Mkaka: Saanen (Sizipezeka kwambiri m'midzi)."
        },
        {
          title: "Khola la Nsanja (Raised Khola)",
          content: "• Khola liyenera kukhala lokwezeka (ngati nkhunda).\n• Pansi: Pakhale mipata kuti ndowe zizigwera pansi.\n• Ubwino: Zimapewa chibayo ndi nyongolotsi chifukwa mbuzi sizigona pamatope."
        },
        {
          title: "Zakudya",
          content: "Mbuzi zimakonda kudya masamba a mitengo. Perekani makaka a mtedza ndi madeya. Musamazimangirire malo amodzi nthawi yayitali."
        },
        {
          title: "Umoyo",
          content: "• Chibayo: Kutsokomola. Chimabwera chifukwa cha kuzizira/madzi.\n• Nyongolotsi: Mimba yaikulu, ubweya woyima. Patsani mankhwala miyezi 3 iliyonse.\n• Kuwola Zikhwala: Dulani zikhwala pafupipafupi."
        }
      ]
    }
  },
  "Sheep (Nkhosa)": {
    image: "https://images.unsplash.com/photo-1484557985045-6f550a260bf2?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { title: "Breeds & Management", content: "• Breeds: Indigenous Malawi Sheep, Dorper (Meat).\n• Sheep are grazers (prefer short grass). They flock together, making them easier to herd than goats." },
        { title: "Housing", content: "Similar to goats but they need protection from rain as wet wool causes Fleece Rot and pneumonia. Raised floors are also good but dry earth floors with bedding work if kept dry." },
        { title: "Health Issues", content: "• Internal Parasites (Worms): Major killer. Rotational grazing helps reduce worm burden.\n• Foot Rot: Very susceptible if kept in wet/muddy areas.\n• Tail Docking: Often done to keep the animal clean from faeces." },
        { title: "Breeding", content: "Ewes lamb once a year. Gestation is 5 months. 'Flushing' (extra feeding) ewes before mating increases chances of twins." }
      ],
      [Language.CHICHEWA]: [
        { title: "Mitundu & Kasamalidwe", content: "• Mitundu: Nkhosa zaku Malawi, Dorper (Za nyama).\n• Nkhosa zimadya udzu wapansi. Ndi zosavuta kuweta chifukwa zimayendera limodzi." },
        { title: "Khola", content: "Zimafunika kutetezedwa ku mvula. Ubweya ukanyowa zimadwala chibayo. Khola likhale louma nthawi zonse." },
        { title: "Matenda", content: "• Nyongolotsi: Zimavutitsa kwambiri nkhosa. Sinthani malo odyetsera.\n• Kuwola Mapazi: Musazisunge pamatope.\n• Kudula mchira: Zimathandiza kuti nkhosa zizikhala zaukhondo." },
        { title: "Kubereka", content: "Zimabereka kamodzi pachaka. Patsani chakudya chowonjezera (Flushing) musanaberekese kuti zibereke mapasa." }
      ]
    }
  },
  "Pigs (Nkhumba)": {
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { title: "Breeds", content: "• Large White: Fast growth, good mothering.\n• Landrace: Long body, drooping ears.\n• Indigenous: Hardy but slower growth." },
        { title: "Housing", content: "• Pigs cannot sweat effectively; housing must be cool/shaded.\n• Floors: Concrete is essential for commercial rearing to allow cleaning.\n• Farrowing Pen: Use guard rails to prevent the sow from crushing piglets." },
        { title: "Piglet Care (Critical)", content: "• Iron Injection: Sow milk is low in iron. Inject piglets with Iron Dextran at 3-5 days to prevent anemia.\n• Teeth Clipping: Clip needle teeth at 1-2 days to prevent injury to sow's udder." },
        { title: "Health - ASF", content: "• African Swine Fever (ASF): Viral, incurable, high death rate. Control by BIOSECURITY (Fencing, no visitors, foot baths). Do not feed kitchen swill containing pork products." }
      ],
      [Language.CHICHEWA]: [
        { title: "Mitundu", content: "• Large White: Imakula msanga.\n• Landrace: Yaliwiro, makutu ogwa.\n• Yaku Malawi: Imapirira koma imachedwa kukula." },
        { title: "Khola", content: "• Nkhumba sizituluka thukuta; khola likhale la mphepo.\n• Pansi pa simenti ndipabwino.\n• Malo a ana: Ikani zotchinga (guard rails) kuti mayi asapondere ana." },
        { title: "Kusamala Ana", content: "• Jakisoni wa Iron: Mkaka wa nkhumba ulibe iron wokwanira. Bayani ana masiku 3-5 atabadwa.\n• Kudula Mano: Dulani mano akuthwa a ana kuti asalume mawere a mayi." },
        { title: "Matenda - ASF", content: "• African Swine Fever: Ilibe mankhwala. Tetezani khola (Biosecurity). Musalole alendo kulowa mu khola. Musapereke zotsalira za nyama ya nkhumba." }
      ]
    }
  },
  "Poultry (Nkhuku)": {
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { title: "Breeds", content: "• Broilers: Meat birds (Cobb 500, Ross). Market ready in 6-8 weeks.\n• Layers: Eggs (Hyline, Shaver). Lay for 12-18 months.\n• Black Australorp (Mikolongwe): Dual purpose (meat/eggs), hardy." },
        { title: "Housing Systems", content: "• Deep Litter: Birds on floor with sawdust/husks. Good for welfare.\n• Battery Cage: High density, easy disease control but higher cost.\n• Free Range: Indigenous chickens. Provide night shelter." },
        { title: "Nutrition", content: "• Broilers: Starter (high protein) -> Grower -> Finisher.\n• Layers: Layers mash + Calcium (Oyster shells) for strong eggshells.\n• Water: Ad libitum (always available)." },
        { title: "Health - Newcastle", content: "• Newcastle Disease (Chikwangwala): Major killer. Signs: twisting neck, green diarrhea.\n• Vaccination Schedule: Day 7 (Eye drop), Day 21 (Water), then every 3 months." }
      ],
      [Language.CHICHEWA]: [
        { title: "Mitundu", content: "• Broilers: Za nyama (masabata 6-8).\n• Layers: Za mazira.\n• Black Australorp (Mikolongwe): Yamphamvu, mazira ndi nyama." },
        { title: "Nyumba", content: "• Deep Litter: Pansi pa utuchi kapena mungu. Ndiyabwino.\n• Free Range: Nkhuku za kumudzi. Zimafuna khola lausiku." },
        { title: "Zakudya", content: "• Broilers: Starter -> Grower -> Finisher.\n• Layers: Chakudya cha mazira + Calcium (zigogolo) kuti mazira alimbe.\n• Madzi: Azikhalapo nthawi zonse." },
        { title: "Chikwangwala (Newcastle)", content: "• Nthenda yoopsa kwambiri. Zizindikiro: kupotoza khosi, kutsegula chimbudzi chobiriwira.\n• Katemera: Masiku 7 (m'maso), Masiku 21 (m'madzi), ndipo miyezi 3 iliyonse." }
      ]
    }
  },
  "Rabbits (Kalulu)": {
    image: "https://images.unsplash.com/photo-1585110396067-4e8ba8c91699?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { title: "Why Rabbits?", content: "High protein meat, low fat. Very prolific (short pregnancies). Requires small space." },
        { title: "Housing", content: "• Hutches: Must be raised off ground. Wire mesh floors allow droppings to pass (Self-cleaning).\n• Location: Out of direct wind and rain. Ideally under a roof or shade." },
        { title: "Feeding - Hindgut Fermenters", content: "• Rabbits eat soft pellets (night faeces) to re-digest nutrients (Coprophagy). This is normal.\n• Diet: Grass, Hay, Weeds, Vegetable scraps. Wilt greens to prevent bloating. Clean water is vital." },
        { title: "Health", content: "• Coccidiosis: Diarrhea in young rabbits. Avoid dirty floors.\n• Ear Mites: Crusts in ears. Treat with oil or acaricides." }
      ],
      [Language.CHICHEWA]: [
        { title: "Ubwino wa Kalulu", content: "Nyama yabwino, amachuluka msanga. Amafuna malo ang'ono." },
        { title: "Khola", content: "• Khola likhale la nsanja. Pansi pa waya kuti ndowe zizigwa pansi.\n• Ikani khola pamalo pomwe mphepo siyikunka kwambiri." },
        { title: "Zakudya", content: "• Kalulu amadya ndowe zake zofewa (Coprophagy) kutiapeze mavitamini. Izi ndizabwinobwino.\n• Chakudya: Udzu, Masamba. Yanikani masamba pang'ono kuti asatupa mimba." },
        { title: "Umoyo", content: "• Coccidiosis: Kutsegula m'mimba. Yeretsani khola.\n• Mites: Mabala m'makutu. Thirani mafuta." }
      ]
    }
  },
  "Donkeys (Aboulu)": {
    image: "",
    sections: {
      [Language.ENGLISH]: [
        { title: "General Care", content: "Donkeys are hardy drought-resistant animals used for transport/draught power. They require patience in handling." },
        { title: "Housing", content: "Simple shelter to protect from rain. They are hardy animals but hoof rot is common in wet mud. Ensure dry standing area." },
        { title: "Nutrition", content: "Grazing on grass and crop residues. Supplement with maize bran if working hard. Provide plenty of water." },
        { title: "Health", content: "• Hooves: Trim regularly to prevent lameness.\n• Wounds: Treat harness sores immediately. Do not overload (max 50kg back load).\n• Deworming: Regular deworming is necessary." }
      ],
      [Language.CHICHEWA]: [
        { title: "Chisamaliro", content: "Aboulu ndi amphamvu ndipo amagwira ntchito yonyamula katundu. Amafuna kuleza mtima." },
        { title: "Khola", content: "Malo a denga kungoti zisaone mvula. Malo akhale owuma kuti zikhwala zisawole." },
        { title: "Zakudya", content: "Zimadya udzu ndi zotsalira kumunda. Perekani madeya ngati zikugwira ntchito." },
        { title: "Umoyo", content: "• Zikhwala: Dulani pafupipafupi.\n• Mabala: Chiritsani mabala a zingwe msanga. Musanyamule katundu wolemera kwambiri.\n• Nyongolotsi: Patsani mankhwala." }
      ]
    }
  }
};

export const CROP_STUDY_DATA: Record<string, any> = {
  "Maize (Chimanga)": {
    image: "https://images.unsplash.com/photo-1616708304907-2856dc37e6f6?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { 
          title: "Introduction & Ecology", 
          content: "Maize (Zea mays) is the main staple food in Malawi. Optimal temp: 21-30°C. Common varieties include Dent corn (MH12, MH18) and Flint corn." 
        },
        { 
          title: "Step-by-Step Planting Guide", 
          content: "1. Prepare land early (May/June) to incorporate residues.\n2. Construct ridges 90cm apart.\n3. Wait for the first good planting rains (Mid-Dec).\n4. Dig planting stations 25cm apart on top of the ridge.\n5. Place 1 seed per station at 5cm depth. Cover with soil firmly.\n6. If using 75cm ridges, verify if you should plant 1 seed at 25cm or 3 seeds at 90cm (check seed packet)." 
        },
        {
          title: "Management by Growth Stage",
          content: "• Germination (Week 1-2): Check for germination. Replant (gap) any missing stations immediately.\n• Vegetative (Week 3-4): First Weeding. Apply Basal Fertilizer (23:21:0) - 1 cup (No.5) per station.\n• Knee High (Week 5-7): Top Dressing. Apply Urea/CAN. Do second weeding and banking (re-building ridges).\n• Tasseling/Silking: Critical water stage. Scout for Armyworms and Stalk borers. Do not disturb roots."
        },
        { 
          title: "Pests & Diseases", 
          content: "• Stalk-borer: Attacks funnel. Use Dipterex 2.5%.\n• Armyworm: Spray Carbaryl 85% WP (Sevin).\n• Witchweed (Striga): Uproot before flowering." 
        },
        { 
          title: "Harvesting", 
          content: "Harvest when cobs turn brown and grain has black layer. Dry to 10-12% moisture. Store with Actellic dust." 
        }
      ],
      [Language.CHICHEWA]: [
        { 
          title: "Mawu Oyamba", 
          content: "Chimanga ndi chakudya chachikulu m'Malawi. Mitundu: MH12, MH18 (Dent) ndi ina." 
        },
        { 
          title: "Kadzalidwe (Khwerero ndi Khwerero)", 
          content: "1. Konzani munda msanga (May/June).\n2. Pangani mizere mipata 90cm.\n3. Dikirani mvula yoyamba (Dec).\n4. Kumba maenje mipata 25cm pamwamba pa mzere.\n5. Ikani mbewu imodzi pa dzenje (kuya 5cm). Tsyirani dothi.\n6. Ngati mizere ili 75cm, funsani alangizi (kawirikawiri mbewu imodzi pa 25cm)." 
        },
        {
          title: "Kusamalira pa Magulu a Kukula",
          content: "• Kumera (Sabata 1-2): Onani ngati chimanga chamera. Bwezerani (Gapping) pamene palibe.\n• Kukula (Sabata 3-4): Palani koyamba. Ikani Manyowa oyamba (23:21:0).\n• M'maondo (Sabata 5-7): Ikani Manyowa achiwiri (Urea). Palani kachiwiri ndikuwunjira (Banking).\n• Kutulutsa Ndevu: Musasokoneze mizu. Yang'anani mbozi."
        },
        { 
          title: "Matenda & Tizilombo", 
          content: "• Nthonga (Stalk-borer): Gwiritsani ntchito Dipterex.\n• Mbozi (Armyworm): Ikani mankhwala a Carbaryl (Sevin).\n• Kaufiti (Striga): Zulani musanatulutse maluwa." 
        },
        { 
          title: "Kukolola", 
          content: "Kololani chimanga chikawuma (magogodo akuda). Wumitsani bwino. Thirani mankhwala a Actellic m'nkhokwe." 
        }
      ]
    }
  },
  "Rice (Mpunga)": {
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { 
          title: "Overview", 
          content: "Varieties: Faya (150 days), Kilombero, Senga (116 days). Grown in lowlands/dambos." 
        },
        { 
          title: "Step-by-Step Planting (Transplanting)", 
          content: "1. Nursery: Prepare a raised seedbed near water. Sow seeds thinly. Keep moist.\n2. Puddling: Plough the main field while flooded to create mud (puddle).\n3. Transplanting: Move seedlings when they have 4-5 leaves (approx 3-4 weeks old).\n4. Spacing: Plant 2-3 seedlings per station at 23cm x 23cm spacing." 
        },
        {
          title: "Management by Stage",
          content: "• Seedling Stage: Keep water level low (2-3cm) to allow rooting.\n• Tillering (Vegetative): Increase water depth to 5-10cm. Apply Basal fertilizer. Weed control is crucial here.\n• Panicle Initiation (Pregnant): Apply Top Dressing (Urea). Maintain constant water level.\n• Ripening: Drain the field 2 weeks before harvesting to allow uniform ripening and easier harvesting."
        },
        { 
          title: "Pests & Diseases", 
          content: "• Rice Blast: Fungal disease. Use resistant varieties (Vyawo).\n• Birds: Scaring birds (mpheta) is mandatory during ripening." 
        },
        { 
          title: "Harvesting", 
          content: "Cut with sickle when straw is yellowish but still slightly green. Thresh on mat/tarpaulin." 
        }
      ],
      [Language.CHICHEWA]: [
        { 
          title: "Mawu Oyamba", 
          content: "Mitundu: Faya, Kilombero, Senga. Umalimidwa m'madambo." 
        },
        { 
          title: "Kadzalidwe (Kuoka)", 
          content: "1. Nazale: Pangani nazale pafupi ndi madzi. Dzalani mbewu.\n2. Kukonza Munda: Limani munda uli ndi madzi kuti ukhale matope (Puddling).\n3. Kuoka: Chotsani miche pakapita masabata 3-4.\n4. Mipata: Okani miche 2-3 pa dzenje. Mipata 23cm x 23cm." 
        },
        {
          title: "Kusamalira",
          content: "• Kubiriwira: Madzi akhale 2-3cm.\n• Nthambi (Tillering): Wonjezerani madzi 5-10cm. Ikani manyowa oyamba. Chotsani udzu.\n• Mimba: Ikani manyowa a Urea. Sungani madzi.\n• Kucha: Pwetsani madzi patatsala sabata ziwiri kuti mpunga uche bwino."
        },
        { 
          title: "Matenda", 
          content: "• Rice Blast: Gwiritsani ntchito mbewu zosamva matenda.\n• Mbalame: Thamangitsani mbalame mpunga wakucha." 
        },
        { 
          title: "Kukolola", 
          content: "Dulani ndi chikwakwa. Punthani pa mphasa." 
        }
      ]
    }
  },
  "Groundnuts (Mtedza)": {
    image: "https://images.unsplash.com/photo-1565060169680-ba83eb720023?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { 
          title: "Varieties", 
          content: "CG7 (Oil), Chalimbana (Confectionery), Nsinjiro (Rosette resistant)." 
        },
        { 
          title: "Step-by-Step Planting", 
          content: "1. Prepare ridges 75cm apart. Use sandy loam soils.\n2. Plant EARLY with first rains (Essential for Rosette control).\n3. Single Row: 1 seed at 10-15cm apart.\n4. Double Row (Recommended for CG7): 2 rows on one ridge, 30cm between rows, 15cm between plants." 
        },
        {
           title: "Management by Stage",
           content: "• Vegetative Stage: Keep weed-free. Termite control.\n• Flowering Stage: Flowers produce 'pegs' that grow into the soil. Apply Gypsum if available to help pod formation.\n• Pegging Stage: STOP WEEDING. Do not disturb the soil or earth up, as this damages the developing pegs/pods.\n• Pod Filling: Ensure moisture if possible."
        },
        { 
          title: "Diseases", 
          content: "Rosette Virus (Transmitted by Aphids). Control by early planting and correct spacing." 
        },
        { 
          title: "Harvesting", 
          content: "Lift when inside of shell turns dark brown. Dry on A-frames to avoid Aflatoxin." 
        }
      ],
      [Language.CHICHEWA]: [
        { 
          title: "Mitundu", 
          content: "CG7, Chalimbana, Nsinjiro." 
        },
        { 
          title: "Kadzalidwe", 
          content: "1. Mizere 75cm. Nthaka ya mchenga.\n2. Dzalani MSANGA ndi mvula yoyamba.\n3. Mzere Umodzi: 15cm pakati pa mbewu.\n4. Mizere Iwiri (Double Row): Dzalani mizere iwiri pa khola limodzi kuti mtedza uchuluke." 
        },
        {
           title: "Kusamalira",
           content: "• Kukula: Palani udzu.\n• Maluwa: Maluwa amatulutsa 'tuvi' tomwe timalowa m'nthaka.\n• Kulowa m'nthaka (Pegging): MUSAPALE UDZU. Musapangire, chifukwa mudzadula tuvi/tedza womwe ukupangika pansi.\n• Kucha: Onetsetsani kuti mtedza wakhwima."
        },
        { 
          title: "Matenda", 
          content: "Rosette (Kuwuma nsonga/chikasu). Pewani podzala msanga." 
        },
        { 
          title: "Kukolola", 
          content: "Kololani mkati mwa koko mukada. Wumitsani bwino." 
        }
      ]
    }
  },
  "Soybean (Mtedza wa Soya)": {
    image: "https://images.unsplash.com/photo-1599351478174-8495a947493a?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { 
          title: "Varieties", 
          content: "Ocepara-4, Tikolore, Makwacha." 
        },
        { 
          title: "Step-by-Step Planting", 
          content: "1. Inoculation: Mix seed with Rhizobium inoculant (slurry with sugar) in shade. Plant immediately.\n2. Spacing: 75cm ridges. Plant 2 rows per ridge.\n3. Station: Drill or plant stations 5cm apart." 
        },
        {
          title: "Management by Stage",
          content: "• Emergence: Protect from birds/pests.\n• Vegetative: Weed early. Soybeans are poor weed competitors initially.\n• Flowering: Scouting for semi-loopers (caterpillars). Do not apply Nitrogen fertilizer (it fixes its own).\n• Pod Formation: Keep field clean."
        },
        { 
          title: "Diseases", 
          content: "Rust (Fungal). Use Fungicides if severe." 
        },
        { 
          title: "Harvesting", 
          content: "Harvest when pods rattle. Thresh carefully." 
        }
      ],
      [Language.CHICHEWA]: [
        { 
          title: "Mitundu", 
          content: "Ocepara-4, Tikolore." 
        },
        { 
          title: "Kadzalidwe", 
          content: "1. Inoculant: Sakanizani mbewu ndi mankhwala a Rhizobium (ndi shuga) pamthunzi.\n2. Mipata: Mizere 75cm. Dzalani mizere iwiri pa khola.\n3. Dzalani mocheperako (5cm)." 
        },
        {
          title: "Kusamalira",
          content: "• Kumera: Tetezani ku mbalame.\n• Kukula: Palani msanga. Soya salimbana ndi udzu poyamba.\n• Maluwa: Yang'anani mbozi. Musathire manyowa a Urea.\n• Makoko: Sungani munda waukhondo."
        },
        { 
          title: "Matenda", 
          content: "Dzimbiri (Rust)." 
        },
        { 
          title: "Kukolola", 
          content: "Kololani makoko akamalira (rattle). Punthani mosamala." 
        }
      ]
    }
  },
  "Cotton (Thonje)": {
    image: "https://images.unsplash.com/photo-1594294435866-933391b10a2f?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { 
          title: "Varieties", 
          content: "Makoka 2000, Rasam 17." 
        },
        { 
          title: "Step-by-Step Planting", 
          content: "1. Deadline: Must plant before January 7th.\n2. Spacing: 90cm ridges. Stations 60cm apart.\n3. Seeds: Plant 5-6 seeds per station at 2cm depth." 
        },
        {
           title: "Management by Stage",
           content: "• Seedling (15cm tall): THINNING is mandatory. Remove weak plants, leave 3 strong plants per station.\n• Squaring (Flower buds): Scout for pests. Start spraying pesticide (Wuxal/Boron may be added).\n• Flowering/Boll Formation: Critical pest control (Bollworms). Spray weekly.\n• Boll Opening: Stop spraying. Keep clean."
        },
        { 
          title: "Pest Control", 
          content: "Bollworms (Decistab/Karate), Aphids (Dimethoate)." 
        },
        { 
          title: "Harvesting", 
          content: "Grade A (White) vs Grade B. Use cotton packs, no plastic." 
        }
      ],
      [Language.CHICHEWA]: [
        { 
          title: "Mitundu", 
          content: "Makoka 2000, Rasam 17." 
        },
        { 
          title: "Kadzalidwe", 
          content: "1. Nthawi: Dzalani pasanafike 7 January.\n2. Mipata: Mizere 90cm. Maenje 60cm.\n3. Mbewu: Ikani mbewu 5-6 pa dzenje." 
        },
        {
           title: "Kusamalira",
           content: "• Kuchepetsa (Thinning): Chotsani miche yofooka ikafika 15cm. Siyani 3 pa dzenje.\n• Maluwa (Squaring): Yambani kupopera mankhwala.\n• Zipatso (Bolls): Tetezani ku mbozi (Bollworms). Poperani sabata iliyonse.\n• Kucha: Siyani kupopera."
        },
        { 
          title: "Tizilombo", 
          content: "Bollworms (Decistab), Nsabwe." 
        },
        { 
          title: "Kukolola", 
          content: "Sankhani thonje loyera (Grade A). Musagwiritse ntchito matumba a pulasitiki." 
        }
      ]
    }
  },
  "Cassava (Chinangwa)": {
    image: "https://images.unsplash.com/photo-1615485925828-b80c1033b006?auto=format&fit=crop&q=80&w=800",
    sections: {
      [Language.ENGLISH]: [
        { title: "Soil", content: "Sandy loam soils. Drought tolerant." },
        { title: "Planting Guide", content: "1. Cuttings: Use disease-free cuttings (20-30cm long) from middle stem.\n2. Planting: Plant at 45 degree angle or flat (if dry). Bury 2/3 of cutting.\n3. Spacing: 90cm x 90cm." },
        { title: "Management", content: "• Establishment: Replant failures.\n• Weeding: Weed during first 3-4 months. Once canopy closes, weeds are suppressed.\n• Harvest: Piecemeal (harvest as needed) or bulk." },
        { title: "Diseases", content: "Cassava Mosaic (Virus). Use clean cuttings." }
      ],
      [Language.CHICHEWA]: [
        { title: "Nthaka", content: "Nthaka ya mchenga. Chimapirira chilala." },
        { title: "Kadzalidwe", content: "1. Zikolo: Gwiritsani ntchito zikolo zathanzi (20-30cm).\n2. Kuoka: Okani modutsa (45 degrees). Kwirirani mbali yayikulu.\n3. Mipata: 90cm x 90cm." },
        { title: "Kusamalira", content: "• Kukula: Bwezerani zomwe sizinagwire.\n• Kupala: Palani miyezi yoyambirira (3-4).\n• Kukolola: Kololani pang'ono pang'ono kapena zonse." },
        { title: "Matenda", content: "Cassava Mosaic. Gwiritsani ntchito zikolo zathanzi." }
      ]
    }
  },
  "Tobacco (Fodya)": {
    image: "",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting Guide", content: "1. Nursery: Raise seedlings in sterile seedbeds (fumigated).\n2. Transplanting: Plant when seedlings have pencil thickness.\n3. Spacing: 120cm between ridges, 60cm between plants." },
        { title: "Management Stages", content: "• Vegetative: Banking/Ridging up high.\n• Topping: Remove flower head to encourage leaf growth.\n• Desuckering: Remove suckers (axillary buds) immediately after topping.\n• Harvesting: Reap bottom leaves first (priming)." },
        { title: "Diseases", content: "Wildfire, Mosaic Virus." }
      ],
      [Language.CHICHEWA]: [
        { title: "Kadzalidwe", content: "1. Nazale: Lerani miche pa nazale waukhondo.\n2. Kuoka: Okani miche ikakhala ngati pensulo.\n3. Mipata: 120cm mizere, 60cm miche." },
        { title: "Kusamalira", content: "• Kukula:unjirani dothi (Banking).\n• Kudula Mutu (Topping): Dulani maluwa kuti masamba akule.\n• Desuckering: Chotsani mphukira (suckers) mukadula mutu.\n• Kukolola: Yambani ndi masamba apansi." },
        { title: "Matenda", content: "Wildfire, Mosaic Virus." }
      ]
    }
  },
  "Sweet Potatoes (Mbatata)": {
    image: "",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting Guide", content: "1. Vines: Use tip cuttings (30cm long).\n2. Ridges: Make HIGH ridges for tuber expansion.\n3. Planting: Plant 30cm apart." },
        { title: "Management", content: "• Weeding: Keep clean initially.\n• Hilling Up: Repair cracks in ridges to prevent weevils reaching tubers." },
        { title: "Pests", content: "Sweet Potato Weevil." }
       ],
       [Language.CHICHEWA]: [
        { title: "Kadzalidwe", content: "1. Mikoka: Gwiritsani ntchito nsonga (30cm).\n2. Mizere: Pangani mizere ikuluikulu.\n3. Mipata: 30cm." },
        { title: "Kusamalira", content: "• Kupala: Palani udzu.\n• Kuwunjira: Tsekani ming'alu pa mizere kuti tizilombo tisalowe." },
        { title: "Tizilombo", content: "Weevils." }
       ]
    }
  },
  "Sorghum (Mapira)": {
    image: "https://images.unsplash.com/photo-1563810246231-15c4456637b7?auto=format&fit=crop&q=80&w=800",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting Guide", content: "Similar to Maize. Spacing 75cm x 25cm. Tolerates drought/flooding." },
        { title: "Management", content: "• Thinning: Thin to 1-2 plants per station.\n• Bird Scaring: Critical at dough stage (grain filling)." },
        { title: "Pests", content: "Stem borers, Birds." }
       ],
       [Language.CHICHEWA]: [
         { title: "Kadzalidwe", content: "Mofanana ndi Chimanga. Mipata 75cm x 25cm. Amapirira chilala." },
         { title: "Kusamalira", content: "• Kuchepetsa: Siyani mbewu 1-2 pa dzenje.\n• Mbalame: Thamangitsani mbalame mapira akacha." },
         { title: "Tizilombo", content: "Mbalame, Nthonga." }
       ]
    }
  },
  "Millet (Mawere)": {
    image: "https://images.unsplash.com/photo-1635848773950-c834a3407669?auto=format&fit=crop&q=80&w=800",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting", content: "Broadcast seeds or drill in lines 45cm apart. Lightly cover." },
        { title: "Management", content: "• Weeding: Essential as millet seedlings are small.\n• Harvesting: Cut heads with knife." },
        { title: "Pests", content: "Birds are the main pest." }
       ],
       [Language.CHICHEWA]: [
         { title: "Kadzalidwe", content: "Mwayuni mbewu kapena mizere 45cm. Kwirirani pang'ono." },
         { title: "Kusamalira", content: "• Kupala: Palani bwino chifukwa mawere amachepa poyamba.\n• Kukolola: Dulani ngala." },
         { title: "Tizilombo", content: "Mbalame." }
       ]
    }
  },
  "Tea (Tiye)": {
    image: "",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting", content: "Use vegetative propagation (cuttings) in nursery for 18 months. Field spacing 120cm x 60cm." },
        { title: "Management", content: "• Pruning: Develop plucking table.\n• Plucking: Pluck 'two leaves and a bud' regularly (every 10-14 days)." },
        { title: "Diseases", content: "Armillaria (Root rot)." }
       ],
       [Language.CHICHEWA]: [
         { title: "Kadzalidwe", content: "Gwiritsani ntchito zikolo za ku nazale (miyezi 18). Mipata 120cm x 60cm." },
         { title: "Kusamalira", content: "• Kudulira: Pangani chitsamba.\n• Kutcha: Tchani masamba awiri ndi pachimake (two leaves and a bud)." },
         { title: "Matenda", content: "Armillaria." }
       ]
    }
  },
   "Coffee (Khofi)": {
    image: "https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=800",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting", content: "Seedlings from nursery. Dig large pits (60cm deep) filled with manure/topsoil." },
        { title: "Management", content: "• Mulching: Keep soil covered with mulch.\n• Pruning: Remove old stems (Agobiada/Multiple stem system)." },
        { title: "Diseases", content: "Coffee Berry Disease." }
       ],
       [Language.CHICHEWA]: [
         { title: "Kadzalidwe", content: "Miche ya ku nazale. Kumbani maenje akulu (60cm) ndikuikamo manyowa." },
         { title: "Kusamalira", content: "• Phasa (Mulching): Phimbani nthaka.\n• Kudulira: Chotsani nthambi zakale." },
         { title: "Matenda", content: "Matenda a zipatso." }
       ]
    }
  },
  "Sugarcane (Nzimbe)": {
    image: "https://images.unsplash.com/photo-1581431886199-a96883ba596f?auto=format&fit=crop&q=80&w=800",
    sections: {
       [Language.ENGLISH]: [
        { title: "Planting", content: "Plant setts (stem cuttings with 3 buds) in furrows. Overlap setts." },
        { title: "Management", content: "• Weed Control: Critical in early stages.\n• Irrigation: Needs abundant water.\n• Harvesting: Cut at ground level. Burn trash if necessary." },
        { title: "Diseases", content: "Smut." }
       ],
       [Language.CHICHEWA]: [
         { title: "Kadzalidwe", content: "Dzalani zikolo za maso atatu (setts) m'ngalande." },
         { title: "Kusamalira", content: "• Kupala: Palani msanga.\n• Madzi: Nzimbe zimafuna madzi ambiri.\n• Kukolola: Dulani pansi penipeni." },
         { title: "Matenda", content: "Smut." }
       ]
    }
  },
};