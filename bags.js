const packingData = [
  {
    id: "race-day-pack",
    name: "Race Day Pack",
    originalName: "Rucksack",
    icon: "🎒",
    illustration: "rucksack",
    colour: "#e10600",
    subtitle: "Everything needed while at the circuit",
    warning: false,
    pockets: [
      {
        id: "front-pocket",
        name: "Front Pocket",
        icon: "👜",
        notes: "Quick-access items in the front of the rucksack.",
        items: [
          { icon: "🕶️", name: "Sunglasses", qty: 1, category: "Essentials", priority: "high", notes: "Front pocket" },
          { icon: "🔋", name: "Power bank", qty: 1, category: "Electronics", priority: "high", notes: "Front pocket" },
          { icon: "🔌", name: "Charging cable", qty: 1, category: "Electronics", priority: "high", notes: "Front pocket" },
          { icon: "👓", name: "Glasses wipes", qty: 2, category: "Cleaning", priority: "normal", notes: "Front pocket" },
          { icon: "👁️", name: "Eyelid cleaning wipes", qty: 2, category: "Medical", priority: "normal", notes: "Front pocket" },
          { icon: "🧼", name: "Antibacterial wipes", qty: 2, category: "Hygiene", priority: "normal", notes: "Front pocket" },
          { icon: "⚡", name: "Electrolytes", qty: 1, category: "Health", priority: "high", notes: "Front pocket" },
          { icon: "🍬", name: "Energy tablets", qty: 2, category: "Food / Energy", priority: "normal", notes: "Front pocket" },
          { icon: "🍬", name: "Glucose tablets", qty: 1, category: "Food / Energy", priority: "normal", notes: "Front pocket" },
          { icon: "📍", name: "Samsung Tag", qty: 1, category: "Tracking", priority: "high", notes: "Front pocket" }
        ]
      },
      {
        id: "main-pocket",
        name: "Main Pocket",
        icon: "📦",
        notes: "Main rucksack storage.",
        items: [
          { icon: "💧", name: "Insulated hydration sleeve", qty: 1, category: "Hydration", priority: "high", notes: "Main pocket" },
          { icon: "🚰", name: "Hydration bladder with drinking tube", qty: 1, category: "Hydration", priority: "high", notes: "Inside insulated hydration sleeve" },
          { icon: "🥤", name: "Lucozade", qty: 1, category: "Drink", priority: "normal", notes: "Main pocket" },
          { icon: "🚰", name: "Mercedes metal water bottle", qty: 1, category: "Hydration", priority: "high", notes: "Main pocket" }
        ]
      },
      {
        id: "side-pocket",
        name: "Side Pocket",
        icon: "🎒",
        notes: "Side pocket of rucksack.",
        items: [
          { icon: "🧴", name: "Sun cream", qty: 1, category: "Sun care", priority: "high", notes: "Side pocket" },
          { icon: "🧼", name: "Hand gel", qty: 1, category: "Hygiene", priority: "high", notes: "Side pocket" }
        ]
      }
    ]
  },

  {
    id: "pit-stop-toiletries",
    name: "Pit Stop Toiletries",
    originalName: "Toiletries Bag",
    icon: "🧴",
    illustration: "toiletries",
    colour: "#8b5cf6",
    subtitle: "Toiletries, medicines and personal care",
    warning: false,
    pockets: [
      {
        id: "front-pocket",
        name: "Front Pocket",
        icon: "👜",
        notes: "Front pocket of toiletries bag.",
        items: [
          { icon: "🧻", name: "Flannels", qty: 9, category: "Washing", priority: "normal", notes: "Front pocket" },
          { icon: "🧼", name: "Antibacterial wipe packets", qty: 1, category: "Hygiene", priority: "normal", notes: "Front pocket" }
        ]
      },
      {
        id: "towel-section",
        name: "Main Pocket - Towel Section",
        icon: "🧺",
        notes: "Main pocket section with towels, not inside the plastic bag.",
        items: [
          { icon: "🏖️", name: "Big towel", qty: 1, category: "Towels", priority: "normal", notes: "Main towel section" },
          { icon: "🏖️", name: "Mini towel", qty: 1, category: "Towels", priority: "normal", notes: "Main towel section" },
          { icon: "🦟", name: "Insect bite healer", qty: 1, category: "Medical", priority: "normal", notes: "Main section with towels" }
        ]
      },
      {
        id: "divider-section",
        name: "Divider Section",
        icon: "🗂️",
        notes: "Small divider section inside the main pocket.",
        items: [
          { icon: "🧴", name: "Deodorants", qty: 2, category: "Toiletries", priority: "normal", notes: "Divider section" },
          { icon: "👓", name: "Glasses wipes", qty: 1, category: "Cleaning", priority: "normal", notes: "Large amount in divider section" },
          { icon: "👁️", name: "Eyelid wipes", qty: 1, category: "Medical", priority: "normal", notes: "Large amount in divider section" },
          { icon: "🪞", name: "Mini mirror", qty: 1, category: "Toiletries", priority: "normal", notes: "Divider section" }
        ]
      },
      {
        id: "medical-plastic-bag",
        name: "Plastic Bag Inside Main Pocket",
        icon: "🛍️",
        notes: "Medical and personal care bag inside the main toiletries pocket.",
        items: [
          { icon: "🌞", name: "Aftersun", qty: 1, category: "Sun care", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🦟", name: "Bug spray", qty: 1, category: "Outdoor", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🧼", name: "Antibacterial hand wash", qty: 1, category: "Hygiene", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🩹", name: "Savlon", qty: 1, category: "Medical", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🧼", name: "Antibacterial hand gel", qty: 3, category: "Hygiene", priority: "normal", notes: "Inside plastic bag" },
          { icon: "💊", name: "Piriton", qty: 1, category: "Medical", priority: "normal", notes: "Inside plastic bag" },
          { icon: "💊", name: "Nurofen", qty: 1, category: "Medical", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🩹", name: "Plasters", qty: 1, category: "Medical", priority: "normal", notes: "Inside plastic bag" },
          { icon: "💄", name: "Nivea lip balm", qty: 1, category: "Toiletries", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🍬", name: "Sore throat tablets", qty: 1, category: "Medical", priority: "normal", notes: "Inside plastic bag" },
          { icon: "🧴", name: "Clinique Redness Solutions moisturiser", qty: 1, category: "Skincare", priority: "normal", notes: "Inside plastic bag" }
        ]
      },
      {
        id: "toothbrush-bag",
        name: "White Plastic Bag On Top",
        icon: "🪥",
        notes: "Toothpaste items in small plastic bag on top of everything.",
        items: [
          { icon: "🫧", name: "Mouthwash", qty: 1, category: "Dental", priority: "normal", notes: "White plastic bag on top" },
          { icon: "🦷", name: "Colgate toothpaste", qty: 1, category: "Dental", priority: "normal", notes: "White plastic bag on top" },
          { icon: "🪥", name: "Oral-B electric toothbrush case", qty: 1, category: "Dental", priority: "normal", notes: "White plastic bag on top" },
          { icon: "🪥", name: "Electric toothbrush", qty: 1, category: "Dental", priority: "normal", notes: "Inside Oral-B case" },
          { icon: "🧴", name: "Bulldog Oil Control moisturiser", qty: 1, category: "Skincare", priority: "normal", notes: "White plastic bag on top" }
        ]
      }
    ]
  },

  {
    id: "walking-gear",
    name: "Walking Gear",
    originalName: "Walking Boots Bag",
    icon: "🥾",
    illustration: "boots",
    colour: "#22c55e",
    subtitle: "Boots and walking socks",
    warning: false,
    pockets: [
      {
        id: "main-section",
        name: "Main Section",
        icon: "🥾",
        notes: "Walking boots bag.",
        items: [
          { icon: "🥾", name: "Walking boots", qty: 1, category: "Footwear", priority: "high", notes: "Inside walking boots bag" },
          { icon: "🧦", name: "Walking socks", qty: 3, category: "Footwear", priority: "normal", notes: "Inside walking boots bag" }
        ]
      }
    ]
  },

  {
    id: "camping-comfort",
    name: "Camping Comfort",
    originalName: "Tesco Bag",
    icon: "🛒",
    illustration: "tesco",
    colour: "#facc15",
    subtitle: "Blanket and comfort items",
    warning: false,
    pockets: [
      {
        id: "main-section",
        name: "Main Section",
        icon: "🛒",
        notes: "Tesco bag.",
        items: [
          { icon: "🛏️", name: "Blanket", qty: 1, category: "Camping", priority: "normal", notes: "Inside Tesco bag" }
        ]
      }
    ]
  },

  {
    id: "shower-kit",
    name: "Shower Kit",
    originalName: "Yellow Shower Bag",
    icon: "🚿",
    illustration: "shower",
    colour: "#0ea5e9",
    subtitle: "Shower towel and wash bag",
    warning: false,
    pockets: [
      {
        id: "main-section",
        name: "Main Section",
        icon: "🚿",
        notes: "Yellow shower bag main section.",
        items: [
          { icon: "🏖️", name: "Blue shower towel", qty: 1, category: "Shower", priority: "normal", notes: "Inside yellow shower bag" },
          { icon: "🗑️", name: "Black bin bag", qty: 1, category: "Bags", priority: "normal", notes: "Inside yellow shower bag" },
          { icon: "🛍️", name: "White plastic bag with handles", qty: 1, category: "Bags", priority: "normal", notes: "Inside yellow shower bag" }
        ]
      },
      {
        id: "wash-bag",
        name: "Wash Bag",
        icon: "🧼",
        notes: "Wash bag inside yellow shower bag.",
        items: [
          { icon: "🪞", name: "Mini mirror", qty: 1, category: "Toiletries", priority: "normal", notes: "Inside wash bag" },
          { icon: "🧴", name: "Dove shampoo", qty: 1, category: "Shower", priority: "normal", notes: "Inside wash bag" },
          { icon: "🧴", name: "Bulldog Oil Control face wash", qty: 1, category: "Skincare", priority: "normal", notes: "Inside wash bag" },
          { icon: "🧼", name: "Dove soap in soap dispenser", qty: 1, category: "Shower", priority: "normal", notes: "Inside wash bag" }
        ]
      }
    ]
  },

  {
    id: "clothing-camping-kit",
    name: "Clothing & Camping Kit",
    originalName: "Blue Clothes Bag",
    icon: "👕",
    illustration: "clothes",
    colour: "#737373",
    subtitle: "Main clothes, layers and campsite kit",
    warning: false,
    pockets: [
      {
        id: "end-pockets",
        name: "End Pockets",
        icon: "📦",
        notes: "End pockets of the blue clothes bag.",
        items: [
          { icon: "🩲", name: "Boxers", qty: 7, category: "Clothing", priority: "normal", notes: "End pockets" }
        ]
      },
      {
        id: "side-mini-pocket",
        name: "Side Mini Pocket",
        icon: "🧦",
        notes: "Small side pocket of the blue clothes bag.",
        items: [
          { icon: "🧦", name: "Trainer socks", qty: 7, category: "Clothing", priority: "normal", notes: "Side mini pocket" }
        ]
      },
      {
        id: "main-big-section",
        name: "Main Big Section",
        icon: "📦",
        notes: "Large main section of the blue clothes bag.",
        items: [
          { icon: "🩳", name: "Shorts", qty: 3, category: "Clothing", priority: "normal", notes: "Main big section" },
          { icon: "👖", name: "Jeans", qty: 1, category: "Clothing", priority: "normal", notes: "Main big section" },
          { icon: "🌧️", name: "Waterproof trousers", qty: 1, category: "Weather", priority: "high", notes: "Main big section" },
          { icon: "🧥", name: "Hoodie", qty: 1, category: "Clothing", priority: "normal", notes: "Main big section" },
          { icon: "👕", name: "Tent / camp T-shirts", qty: 4, category: "Clothing", priority: "normal", notes: "For when back at the tent" },
          { icon: "👕", name: "Daytime T-shirts", qty: 4, category: "Clothing", priority: "normal", notes: "Main part of the day" },
          { icon: "🏎️", name: "Ferrari T-shirts", qty: 2, category: "F1 Clothing", priority: "normal", notes: "Included in daytime T-shirts" },
          { icon: "🏁", name: "Mercedes T-shirts", qty: 2, category: "F1 Clothing", priority: "normal", notes: "Included in daytime T-shirts" },
          { icon: "🧻", name: "White plastic bag with toilet roll", qty: 1, category: "Camping", priority: "normal", notes: "Main big section" },
          { icon: "🧻", name: "Large toilet roll", qty: 1, category: "Camping", priority: "normal", notes: "Loose next to white bag" },
          { icon: "🥤", name: "Lucozade", qty: 3, category: "Drink", priority: "normal", notes: "Main big section" },
          { icon: "🛍️", name: "Plastic carrier bag", qty: 1, category: "Bags", priority: "normal", notes: "Contains power banks and charging cables" },
          { icon: "🔋", name: "Power banks", qty: 2, category: "Electronics", priority: "high", notes: "Inside plastic carrier bag" },
          { icon: "🔌", name: "USB to USB-C charging cables", qty: 2, category: "Electronics", priority: "high", notes: "Inside plastic carrier bag" },
          { icon: "🏕️", name: "Tent organiser", qty: 1, category: "Camping", priority: "normal", notes: "Main big section" },
          { icon: "🧰", name: "Adventure pocket knife metal tools", qty: 2, category: "Tools", priority: "normal", notes: "Main big section" },
          { icon: "🌧️", name: "Mercedes waterproof coat", qty: 1, category: "Weather", priority: "high", notes: "Main big section" },
          { icon: "🎒", name: "Waterproof bag protector", qty: 1, category: "Weather", priority: "high", notes: "Main big clothes bag" },
          { icon: "📷", name: "Camera", qty: 1, category: "Electronics", priority: "high", notes: "Large main clothes pocket section" }
        ]
      },
      {
        id: "long-side-pocket",
        name: "Long Side Pocket",
        icon: "🗂️",
        notes: "Long side pocket of blue clothes bag.",
        items: [
          { icon: "🛍️", name: "White plastic bags", qty: 2, category: "Bags", priority: "normal", notes: "Long side pocket" },
          { icon: "🧻", name: "Toilet paper inside white bags", qty: 1, category: "Camping", priority: "normal", notes: "Inside the two white plastic bags" }
        ]
      },
      {
        id: "top-pocket",
        name: "Top Pocket",
        icon: "🔝",
        notes: "Pocket on top of the blue clothes bag.",
        items: [
          { icon: "🗑️", name: "Black bin bags", qty: 4, category: "Bags", priority: "normal", notes: "Top pocket" },
          { icon: "🛍️", name: "White smaller plastic bags", qty: 3, category: "Bags", priority: "normal", notes: "Top pocket" },
          { icon: "👖", name: "Belts", qty: 2, category: "Clothing", priority: "normal", notes: "Top pocket" }
        ]
      }
    ]
  },

  {
    id: "race-accessories",
    name: "Race Accessories",
    originalName: "B&M Bargains Bag",
    icon: "🛍️",
    illustration: "bm",
    colour: "#f97316",
    subtitle: "Lights, caps and extra race-day items",
    warning: false,
    pockets: [
      {
        id: "bottom-of-bag",
        name: "Bottom Of Bag",
        icon: "⬇️",
        notes: "Bottom of B&M Bargains bag.",
        items: [
          { icon: "🧴", name: "Extra sun cream in black plastic bag", qty: 1, category: "Sun care", priority: "high", notes: "Very bottom of B&M Bargains bag" }
        ]
      },
      {
        id: "main-section",
        name: "Main Section",
        icon: "📦",
        notes: "Main section of B&M Bargains bag.",
        items: [
          { icon: "🏮", name: "Solar-powered lantern", qty: 1, category: "Camping", priority: "normal", notes: "Main section" },
          { icon: "💡", name: "LED light bulb", qty: 1, category: "Camping", priority: "normal", notes: "Main section" },
          { icon: "✨", name: "Glow-in-the-dark tape", qty: 1, category: "Camping", priority: "normal", notes: "Main section" },
          { icon: "🧢", name: "White Ferrari cap", qty: 1, category: "F1 Clothing", priority: "normal", notes: "Main section" },
          { icon: "🧢", name: "Ferrari cap", qty: 1, category: "F1 Clothing", priority: "normal", notes: "Main section" },
          { icon: "🧢", name: "McLaren Mercedes cap", qty: 2, category: "F1 Clothing", priority: "normal", notes: "Main section" },
          { icon: "🧥", name: "Grey crop / coat", qty: 1, category: "Clothing", priority: "normal", notes: "Main section" }
        ]
      }
    ]
  },

  {
    id: "parents-house-bag",
    name: "Parents House Bag",
    originalName: "Travel To Parents Bag",
    icon: "🏠",
    illustration: "parents",
    colour: "#2563eb",
    subtitle: "Items to leave at parents’ house",
    warning: false,
    pockets: [
      {
        id: "main-section",
        name: "Main Section",
        icon: "🏠",
        notes: "Travel bag for parents’ house.",
        items: [
          { icon: "🩲", name: "Boxers", qty: 4, category: "Clothing", priority: "normal", notes: "Parents house bag" },
          { icon: "👕", name: "T-shirts", qty: 4, category: "Clothing", priority: "normal", notes: "Parents house bag" },
          { icon: "🧦", name: "Socks", qty: 4, category: "Clothing", priority: "normal", notes: "Parents house bag" },
          { icon: "🩳", name: "Shorts", qty: 1, category: "Clothing", priority: "normal", notes: "Parents house bag" },
          { icon: "🧴", name: "Bulldog face wash", qty: 1, category: "Skincare", priority: "normal", notes: "Parents house bag" },
          { icon: "🧴", name: "Bulldog Oil Control moisturiser", qty: 1, category: "Skincare", priority: "normal", notes: "Parents house bag" },
          { icon: "🧴", name: "Deodorant", qty: 1, category: "Toiletries", priority: "normal", notes: "Parents house bag" },
          { icon: "🦷", name: "Toothpaste", qty: 1, category: "Dental", priority: "normal", notes: "Parents house bag" }
        ]
      }
    ]
  },

  {
    id: "final-checklist",
    name: "Final Checklist",
    originalName: "Last-Minute Bag",
    icon: "⏰",
    illustration: "lastminute",
    colour: "#ef4444",
    subtitle: "Last-minute essentials before leaving",
    warning: true,
    reminderTitle: "Last-minute reminder",
    reminderMessage: "Before you leave, remember to add your toothbrush, shaver, Clinique moisturiser and hairbrush.",
    pockets: [
      {
        id: "last-minute-essentials",
        name: "Last-Minute Essentials",
        icon: "⚠️",
        notes: "These are items you use before leaving and must add at the last minute.",
        items: [
          { icon: "🪥", name: "Toothbrush", qty: 1, category: "Dental", priority: "must-pack", notes: "Add last minute before leaving" },
          { icon: "🪒", name: "Shaver", qty: 1, category: "Toiletries", priority: "must-pack", notes: "Add last minute before leaving" },
          { icon: "🧴", name: "Clinique Redness Solutions moisturiser", qty: 1, category: "Skincare", priority: "must-pack", notes: "Add last minute before leaving" },
          { icon: "💇", name: "Hairbrush", qty: 1, category: "Toiletries", priority: "must-pack", notes: "Add last minute before leaving" }
        ]
      }
    ]
  }
];