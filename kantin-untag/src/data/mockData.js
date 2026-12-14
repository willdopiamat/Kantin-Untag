// Data Kantin Untag Surabaya (ETS Desain Sistem)
export const KIOSKS_DATA = [
  {
    id: "kios-1",
    name: "Kantin 1",
    owner: "Kantin Untag",
    code: "Kios A-01",
    tagline: "Nasi rumahan · Kios A-01",
    description: "Masakan rumahan, rasa selalu nyaman. Masakan khas rumahan dengan bahan segar setiap hari.",
    rating: 4.8,
    reviewCount: 128,
    prepTime: "10–15 menit",
    status: "Buka",
    hours: "07.00–16.00",
    category: "Makanan",
    cuisine: "Nasi rumahan",
    color: "#C73532",
    logoText: "1",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    menus: [
      // MAKANAN
      {
        id: "m-101",
        name: "Ayam Sambal Matah",
        price: 18000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi hangat, ayam goreng krispi, sambal matah segar, dan lalapan dari Kantin - 01.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1625937286074-9ca519d5d9df?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Telur Ceplok / Dadar", price: 3000 },
          { name: "Ekstra Sambal Matah", price: 2000 },
          { name: "Tahu & Tempe Goreng", price: 3000 }
        ]
      },
      {
        id: "m-102",
        name: "Nasi Kuning Komplit",
        price: 16000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi kuning harum rempah dengan suwiran ayam gurih, telur iris, serundeng, dan sambal khas.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Telur Balado Utuh", price: 4000 },
          { name: "Perkedel Kentang", price: 2500 }
        ]
      },
      {
        id: "m-103",
        name: "Nasi Telur Balado",
        price: 12000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi pulen hangat dengan telur bumbu balado pedas manis dan tumis buncis tempe orek.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ekstra Telur Balado", price: 4000 },
          { name: "Kerupuk Udang", price: 2000 }
        ]
      },
      {
        id: "m-105",
        name: "Nasi Ayam Geprek Bawang",
        price: 17000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi hangat dengan ayam krispi gurih ditumbuk sambal bawang pedas segar dan irisan timun.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Keju Mozarella Leleh", price: 4000 },
          { name: "Telur Dadar", price: 3000 }
        ]
      },
      {
        id: "m-106",
        name: "Nasi Campur Surabaya",
        price: 19000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi putih dengan empal suwir gurih, sambal goreng kentang ati, serundeng, mi, dan sambal bajak.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Perkedel Kentang", price: 2500 },
          { name: "Telur Balado", price: 4000 }
        ]
      },
      {
        id: "m-107",
        name: "Nasi Bakar Cakalang Suwir",
        price: 16000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Makanan",
        desc: "Nasi bakar harum daun pisang dengan isian cakalang suwir bumbu pedas dan kemangi segar.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Tahu & Tempe Goreng", price: 3000 }
        ]
      },
      // MINUMAN
      {
        id: "m-104",
        name: "Es Teh Manis",
        price: 4000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Minuman",
        desc: "Teh melati seduh dingin dengan gula tebu asli penyegar dahaga.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ukuran Jumbo", price: 2000 }
        ]
      },
      {
        id: "m-108",
        name: "Es Jeruk Nipis Peras",
        price: 5000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Minuman",
        desc: "Perasan jeruk nipis asli segar dingin pelepas rasa eneg dan dahaga setelah kuliah.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Biji Selasih", price: 1500 }
        ]
      },
      {
        id: "m-109",
        name: "Es Blewah Untag",
        price: 6000,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Minuman",
        desc: "Serutan buah blewah harum manis segar dengan sirup cocopandan dan es batu dingin.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-110",
        name: "Air Mineral Botol Dingin",
        price: 3500,
        kioskId: "kios-1",
        kioskName: "Kantin 1",
        category: "Minuman",
        desc: "Air mineral higienis 600ml disajikan dingin menyegarkan.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80",
        addons: []
      }
    ]
  },
  {
    id: "kios-2",
    name: "Kantin 2",
    owner: "Bakso & Mie Cak Parno",
    code: "Kios A-02",
    tagline: "Mi & bakso · Kios A-02",
    description: "Bakso sapi asli dengan kuah kaldu sapi kaya rempah dan mi kenyal racikan istimewa.",
    rating: 4.8,
    reviewCount: 95,
    prepTime: "10–15 menit",
    status: "Buka",
    hours: "07.00–16.00",
    category: "Makanan",
    cuisine: "Mi & bakso",
    color: "#C73532",
    logoText: "2",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    menus: [
      // MAKANAN
      {
        id: "m-201",
        name: "Bakso Halus & Urat Komplit",
        price: 15000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Makanan",
        desc: "Bakso sapi urat & halus dengan tahu bakso lembut, siomay kukus, mi kuning, dan kuah kaldu segar.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Gorengan Bakso (2 pcs)", price: 3000 },
          { name: "Lontong Daun", price: 3000 },
          { name: "Tetelan Sapi Gurih", price: 5000 }
        ]
      },
      {
        id: "m-202",
        name: "Mie Ayam Pangsit",
        price: 14000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Makanan",
        desc: "Mie kenyal dengan potongan ayam kecap gurih manis, caisim hijau segar, dan pangsit renyah.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Bakso Sapi (2 pcs)", price: 4000 },
          { name: "Pangsit Goreng Tambahan", price: 3000 }
        ]
      },
      {
        id: "m-204",
        name: "Bakso Mercon Pedas Nampol",
        price: 18000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Makanan",
        desc: "Bakso jumbo isi cacahan cabai rawit pedas meledak di mulut dengan bihun dan tahu bakso.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Tetelan Sapi Gurih", price: 5000 },
          { name: "Gorengan Bakso (2 pcs)", price: 3000 }
        ]
      },
      {
        id: "m-205",
        name: "Mie Pangsit Bakso Komplit",
        price: 17000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Makanan",
        desc: "Mie ayam gurih disajikan dengan 2 butir bakso sapi halus dan pangsit kuah lembut kaldu sapi.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Pangsit Goreng Crispy", price: 3000 }
        ]
      },
      {
        id: "m-206",
        name: "Bakso Keju Lumer",
        price: 18000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Makanan",
        desc: "Bakso sapi premium berisi lelehan keju cheddar gurih nikmat berpadu kuah kaldu segar.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Lontong Daun", price: 3000 }
        ]
      },
      // MINUMAN
      {
        id: "m-203",
        name: "Es Jeruk Manis",
        price: 5000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Minuman",
        desc: "Perasan jeruk asli segar dingin penghilang dahaga setelah makan bakso.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-207",
        name: "Es Teh Manis Segar",
        price: 4000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Minuman",
        desc: "Es teh melati manis dingin teman setia makan mie ayam dan bakso.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ukuran Jumbo", price: 2000 }
        ]
      },
      {
        id: "m-208",
        name: "Es Campur Cak Parno",
        price: 8000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Minuman",
        desc: "Es serut dingin dengan cincau hitam, mutiara, blewah manis, dan sirup frambos legit.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-209",
        name: "Es Sirup Frambos Selasih",
        price: 5000,
        kioskId: "kios-2",
        kioskName: "Kantin 2",
        category: "Minuman",
        desc: "Sirup merah frambos dingin dengan taburan biji selasih kenyal penyegar kerongkongan.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80",
        addons: []
      }
    ]
  },
  {
    id: "kios-3",
    name: "Kantin 3",
    owner: "Soto Nusantara Cak Anggelo",
    code: "Kios A-03",
    tagline: "Masakan lokal · Kantin - 03",
    description: "Kuliner otentik Jawa Timur dengan kuah soto koya gurih dan aneka lauk tradisional.",
    rating: 4.7,
    reviewCount: 84,
    prepTime: "10–15 menit",
    status: "Buka",
    hours: "07.00–16.00",
    category: "Makanan",
    cuisine: "Masakan lokal",
    color: "#C73532",
    logoText: "3",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
    menus: [
      // MAKANAN
      {
        id: "m-301",
        name: "Soto Ayam Koya Gurih",
        price: 15000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Makanan",
        desc: "Soto ayam khas Lamongan dengan suwiran ayam kampung, telur rebus, soun, koya melimpah, dan jeruk nipis.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ekstra Koya Spesial", price: 2000 },
          { name: "Telur Asin Utuh", price: 4000 }
        ]
      },
      {
        id: "m-302",
        name: "Nasi Rawon Daging",
        price: 20000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Makanan",
        desc: "Rawon daging sapi empuk khas Jawa Timur dengan kuah kluwek hitam pekat dan sambal terasi tauge.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Telur Asin", price: 4000 },
          { name: "Tempe Goreng Ketumbar", price: 2500 }
        ]
      },
      {
        id: "m-303",
        name: "Soto Daging Madura",
        price: 22000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Makanan",
        desc: "Potongan daging sapi empuk dalam kuah kaldu rempah bening gurih bertabur daun bawang dan bawang goreng.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Telur Asin", price: 4000 },
          { name: "Kerupuk Kulit", price: 3000 }
        ]
      },
      {
        id: "m-304",
        name: "Tahu Tek Telur Surabaya",
        price: 14000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Makanan",
        desc: "Tahu dadar telur krispi dipadu lontong, tauge, kerupuk, disiram petis udang Surabaya gurih medok.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ekstra Petis Pedas", price: 2000 },
          { name: "Lontong Daun", price: 3000 }
        ]
      },
      {
        id: "m-305",
        name: "Lontong Balap Cak Anggelo",
        price: 13000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Makanan",
        desc: "Lontong dengan tauge segar renyah, tahu goreng, lentho tolo krispi, dan sambal petis gurih sedap.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Sate Kerang Bumbu Manis", price: 6000 }
        ]
      },
      // MINUMAN
      {
        id: "m-306",
        name: "Es Sinom Segar Tradisional",
        price: 5000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Minuman",
        desc: "Jamu sinom kunyit asam khas Jawa Timur rasa manis segar alami yang menyehatkan.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-307",
        name: "Es Beras Kencur Untag",
        price: 6000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Minuman",
        desc: "Minuman tradisional beras kencur berkhasiat menyegarkan badan sehabis sesi kuliah padat.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-308",
        name: "Es Teh Melati Dingin",
        price: 4000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Minuman",
        desc: "Teh melati seduh wangi dingin penyegar dahaga setelah menikmati soto dan rawon hangat.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ukuran Jumbo", price: 2000 }
        ]
      },
      {
        id: "m-309",
        name: "Es Jeruk Peras Murni",
        price: 5000,
        kioskId: "kios-3",
        kioskName: "Kantin 3",
        category: "Minuman",
        desc: "Perasan jeruk segar asli dengan gula pasir murni dingin menyegarkan.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
        addons: []
      }
    ]
  },
  {
    id: "kios-4",
    name: "Kantin 4",
    owner: "Kopi & Teh Segar Kampus",
    code: "Kios A-04",
    tagline: "Kopi & minuman · Kantin - 04",
    description: "Minuman pelepas dahaga dan racikan kopi fresh untuk menemani sesi kuliah dan nugas.",
    rating: 4.9,
    reviewCount: 142,
    prepTime: "5–10 menit",
    status: "Buka",
    hours: "07.00–16.00",
    category: "Minuman",
    cuisine: "Kopi & minuman",
    color: "#C73532",
    logoText: "4",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
    menus: [
      // SEMUA ITEM DI KANTIN 4 ADALAH MINUMAN
      {
        id: "m-401",
        name: "Es Teh Segar Jumbo",
        price: 5000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Es Teh - Kantin - 04. Teh harum melati porsi besar dengan es batu higienis.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Biji Selasih", price: 1500 },
          { name: "Lemon Slice", price: 2000 }
        ]
      },
      {
        id: "m-402",
        name: "Es Kopi Susu Gula Aren",
        price: 10000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Espresso robusta mantap dipadu susu creamy dan gula aren murni khas Jawa.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ekstra Shot Espresso", price: 4000 },
          { name: "Cincau Hitam", price: 2000 }
        ]
      },
      {
        id: "m-403",
        name: "Es Cokelat Lumer",
        price: 9000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Cokelat pekat dingin dengan taburan cokelat serut nikmat.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Topping Boba", price: 3000 }
        ]
      },
      {
        id: "m-404",
        name: "Matcha Latte Ice",
        price: 12000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Matcha murni berpadu susu segar creamy dingin dengan rasa manis pas untuk menemani nugas.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Boba Kenyal", price: 3000 },
          { name: "Ekstra Krim Susu", price: 2000 }
        ]
      },
      {
        id: "m-405",
        name: "Thai Tea Original Ice",
        price: 9000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Racikan teh Thailand otentik dengan susu kental manis dan susu evaporasi lembut.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Boba Kenyal", price: 3000 }
        ]
      },
      {
        id: "m-406",
        name: "Lemon Tea Segar Kampus",
        price: 7000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Teh hitam wangi berpadu perasan lemon segar asli pembangkit semangat.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Biji Selasih", price: 1500 }
        ]
      },
      {
        id: "m-407",
        name: "Avocado Coffee Float",
        price: 14000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Perpaduan alpukat kental dengan espresso kopi mantap dan satu scoop es krim vanila.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-408",
        name: "Americano Dingin Arabika",
        price: 8000,
        kioskId: "kios-4",
        kioskName: "Kantin 4",
        category: "Minuman",
        desc: "Double shot espresso arabika disajikan dingin dengan es batu, murni tanpa gula.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        addons: []
      }
    ]
  },
  {
    id: "kios-5",
    name: "Kantin 5",
    owner: "Aneka Jus Segar & Dessert Buah",
    code: "Kios A-05",
    tagline: "Jus buah asli · Kios A-05",
    description: "Aneka jus buah segar murni tanpa pemanis buatan, sop buah segar, dan es kelapa muda alami.",
    rating: 4.9,
    reviewCount: 110,
    prepTime: "5–10 menit",
    status: "Buka",
    hours: "07.00–16.00",
    category: "Minuman",
    cuisine: "Jus & dessert buah",
    color: "#C73532",
    logoText: "5",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
    menus: [
      // SEMUA ITEM DI KANTIN 5 ADALAH MINUMAN
      {
        id: "m-501",
        name: "Jus Alpukat Kocok Gurih",
        price: 12000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Jus alpukat mentega kental dengan kucuran susu kental manis cokelat tebal.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Ekstra Susu Cokelat", price: 2000 }
        ]
      },
      {
        id: "m-502",
        name: "Jus Mangga Harum Manis",
        price: 10000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Mangga harum manis segar diblender kental dengan es batu dingin dan gula murni.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-503",
        name: "Es Kelapa Muda Jeruk",
        price: 10000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Daging kelapa muda lembut dengan air kelapa murni dipadu perasan jeruk manis segar.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        addons: [
          { name: "Biji Selasih", price: 1500 }
        ]
      },
      {
        id: "m-504",
        name: "Sop Buah Segar Untag",
        price: 12000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Potongan melon, semangka, pepaya, blewah, nata de coco dalam kuah sirup susu manis dingin.",
        isFavorite: true,
        image: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-505",
        name: "Jus Buah Naga Merah",
        price: 11000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Buah naga merah segar diblender lembut kaya serat dan antioksidan penambah stamina.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
        addons: []
      },
      {
        id: "m-506",
        name: "Es Campur Buah Salju",
        price: 13000,
        kioskId: "kios-5",
        kioskName: "Kantin 5",
        category: "Minuman",
        desc: "Es serut dingin menggunung dengan aneka buah segar, agar-agar, mutiara, dan susu kental manis.",
        isFavorite: false,
        image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=600&q=80",
        addons: []
      }
    ]
  }
];

export const INITIAL_ORDERS = [
  {
    id: "KU-8492",
    kioskId: "kios-1",
    kioskName: "Kantin 1",
    kioskCode: "Kios A-01",
    pickupLocation: "Kantin Pusat · Kios A-01",
    orderTime: "Hari ini, 11:45",
    pickupTime: "12:00 - 12:15",
    takeawayType: "Makan di tempat",
    paymentMethod: "QRIS",
    paymentStatus: "Lunas",
    status: "ready", // 'confirmed', 'cooking', 'ready', 'completed'
    items: [
      {
        id: "m-101",
        name: "Ayam Sambal Matah",
        price: 18000,
        quantity: 1,
        spiceLevel: "Sedang",
        note: "Sambalnya banyakin sedikit ya bu",
        addons: ["Telur Ceplok / Dadar"]
      }
    ],
    subtotal: 21000,
    serviceFee: 1000,
    discount: 1000,
    total: 21000
  },
  {
    id: "KU-7120",
    kioskId: "kios-2",
    kioskName: "Kantin 2",
    kioskCode: "Kios A-02",
    pickupLocation: "Kantin Pusat · Kios A-02",
    orderTime: "Kemarin, 12:30",
    pickupTime: "12:45",
    takeawayType: "Bungkus",
    paymentMethod: "Tunai",
    paymentStatus: "Selesai",
    status: "completed",
    items: [
      {
        id: "m-201",
        name: "Bakso Halus & Urat Komplit",
        price: 15000,
        quantity: 1,
        spiceLevel: "Pedas",
        note: "Kuah dipisah",
        addons: ["Gorengan Bakso (2 pcs)"]
      }
    ],
    subtotal: 18000,
    serviceFee: 1000,
    discount: 1000,
    total: 18000
  }
];
