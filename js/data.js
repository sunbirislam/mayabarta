/* =========================================================
   মায়াবার্তা / Mayabarta — সম্পাদনযোগ্য ডেটা ফাইল
   ---------------------------------------------------------
   এই ফাইলটি Notepad / VS Code দিয়ে খুলে বদলান, সেভ করুন, আর ব্রাউজারে
   রিফ্রেশ দিন।

   দুই ভাষা: প্রতিটি লেখার বাংলা সংস্করণ একটি নামে (যেমন name), আর তার
   ইংরেজি সংস্করণ একই নামের শেষে _en যোগ করে (যেমন name_en)।
   _en ফাঁকা বা না থাকলে ইংরেজি পেজেও বাংলা লেখাটাই দেখাবে।

   ⚠ নিয়ম: লেখাগুলো "..." (ডাবল কোটেশন) এর ভেতরে রাখুন, আর প্রতিটি
   লাইনের শেষে কমা (,) রাখুন। কোটেশন বা কমা মুছে গেলে সাইট ভেঙে যেতে পারে।
   ========================================================= */

window.MAYABARTA = {

  /* ---------- ১. সাধারণ সেটিংস ---------- */
  config: {
    brandName: "মায়াবার্তা",
    brandNameEn: "Mayabarta",

    // WhatsApp নম্বর (দেশের কোডসহ, + বা 0 ছাড়া)
    whatsappNumber: "8801309248078",
    // ওয়েবসাইটে যেভাবে নম্বর দেখাবে
    displayNumber: "01309248078",

    // সাইট প্রথমে খুললে কোন ভাষায় দেখাবে: "bn" (বাংলা) বা "en" (English)
    defaultLang: "bn",

    // রিভিউ স্লাইডার নিজে থেকে চলবে কি না (true/false)। ভিজিটর চাইলে থামাতে পারেন।
    reviewAutoplay: true,
    // গ্রাহকের "আপনার অনুভূতি জানান" বাটন। এখন বন্ধ; চালু করতে true করুন।
    customerShare: false,

    // অর্ডারের দিন থেকে কমপক্ষে কত দিন পরের তারিখে ডেলিভারি নেওয়া যাবে
    minDeliveryDays: 5,

    // true = বাংলা পেজে দাম বাংলা সংখ্যায় (৳৩৯৯), false = ইংরেজি সংখ্যায় (৳399)
    // (English পেজে সবসময় ইংরেজি সংখ্যা)
    useBengaliDigits: true,

    // সোশ্যাল / ইমেইল — ফাঁকা ("") থাকলে "শীঘ্রই আসছে" দেখাবে।
    // লিংক বসালে নিজে থেকেই বাটন চালু হয়ে যাবে।
    social: {
      facebook: "https://www.facebook.com/share/1AJdU2zHSd/",
      instagram: "",  // যেমন: "https://instagram.com/আপনার-আইডি"
      email: ""       // যেমন: "hello@example.com"
    },

    // মূল্য ও ডেলিভারি সম্পর্কিত নোট (প্যাকেজ ও অর্ডার ফর্মে দেখায়)
    // {days} লিখলে নিজে থেকে minDeliveryDays-এর সংখ্যা বসে যাবে।
    priceNote: "বিদ্র: সকল প্যাকেজ কাস্টমাইজ করে নেওয়া যাবে। তাতে মূল্য কম-বেশি হতে পারে। চূড়ান্ত মূল্য ও ডাক-খরচ WhatsApp-এ নিশ্চিত করা হবে।",
    priceNote_en: "Note: every package can be customized, and the price may go up or down accordingly. The final price and postage will be confirmed on WhatsApp.",
    imageNote: "ছবিগুলো উদাহরণস্বরূপ; বাস্তব উপহার ও সাজসজ্জা কিছুটা ভিন্ন হতে পারে।",
    imageNote_en: "Photos are illustrative; the actual gifts and styling may differ slightly.",
    deliveryInfo: "ডাকযোগে পাঠানো হয়: অর্ডারের দিন থেকে কমপক্ষে {days} দিন পরের একটি তারিখ বেছে নিতে পারবেন। এটি ডাকঘরে পৌঁছে দেওয়ার সম্ভাব্য তারিখ, প্রাপকের হাতে পৌঁছানোর তারিখ নয়। পুরোনো দিনের অনুভূতি ধরে রাখতে বাংলাদেশ ডাকযোগে পাঠানো হয়, তাই প্রাপকের হাতে পেতে সময় কম-বেশি লাগতে পারে। কাস্টমাইজেশনে সময় বেশি লাগতে পারে।",
    deliveryInfo_en: "Sent by post: you can choose a date at least {days} days after the day you order. This is the estimated date we hand it over to the post office, not the date it reaches the recipient. To keep the feeling of the old days, it is sent through Bangladesh Post, so it may reach the recipient a little sooner or later. Customization may take longer."
  },

  /* ---------- ২. অর্ডার ফর্মের ড্রপডাউন অপশন ----------
     বাংলা তালিকা ও ইংরেজি তালিকার ক্রম একই রাখুন (১ম ↔ ১ম)।
     WhatsApp মেসেজে সবসময় বাংলা লেখাটাই যায়, যাতে আপনারা সহজে পড়তে পারেন। */
  orderOptions: {
    occasions: ["জন্মদিন", "অ্যানিভার্সারি", "প্রপোজাল", "ভালোবাসা প্রকাশ", "সারপ্রাইজ", "ধন্যবাদ জানানো", "ক্ষমা চাওয়া", "বন্ধুত্বের বার্তা", "অন্যান্য"],
    occasions_en: ["Birthday", "Anniversary", "Proposal", "Expressing love", "Surprise", "Saying thank you", "Saying sorry", "Message of friendship", "Other"],
    letterTypes: ["রোমান্টিক", "আবেগঘন", "কৃতজ্ঞতার", "ক্ষমা চাওয়ার", "শুভেচ্ছার", "বন্ধুত্বের", "আপনারা সিদ্ধান্ত নিন"],
    letterTypes_en: ["Romantic", "Heartfelt", "Gratitude", "Apology", "Greetings", "Friendship", "You decide"],
    languages: ["বাংলা", "English", "বাংলা ও English দুটোই"],
    languages_en: ["Bengali", "English", "Both Bengali & English"]
  },

  /* ---------- ৩. সার্ভিস (৮টি) ----------
     packageIds: ক্লিক করলে কোন প্যাকেজ খুলবে (নিচের প্যাকেজের id)।
       - একটি id দিলে সেই প্যাকেজের বিস্তারিত খুলবে
       - একাধিক দিলে প্যাকেজ সেকশনে নিয়ে গিয়ে সেগুলো হাইলাইট করবে
       - ফাঁকা [] রাখলে WhatsApp-এ জানতে চাওয়ার মেসেজ খুলবে
  */
  services: [
    {
      title: "ব্যক্তিগত চিঠি লেখা",
      title_en: "Personal Letter Writing",
      description: "আপনার মনের কথাগুলো সাজিয়ে লিখে দিই—আপনার হয়ে, আপনার মতো করে।",
      description_en: "We put your feelings into words — on your behalf, in your voice.",
      image: "images/svc-01.jpg",
      alt: "মোমের সিল দেওয়া পুরোনো ধাঁচের খাম ও কলম",
      alt_en: "A vintage envelope with a wax seal, and a pen",
      packageIds: ["letter"]
    },
    {
      title: "হাতে লেখা চিঠি",
      title_en: "Handwritten Letters",
      description: "হাতের লেখার উষ্ণতায় পৌঁছে যাক আপনার অনুভূতি।",
      description_en: "Let your feelings arrive in the warmth of handwriting.",
      image: "images/svc-02.jpg",
      alt: "কলম দিয়ে হাতে লেখা বাংলা চিঠি",
      alt_en: "A Bengali letter written by hand with a pen",
      packageIds: ["handwritten"]
    },
    {
      title: "চিঠি ও উপহার",
      title_en: "Letter & Gift",
      description: "চিঠির সঙ্গে ছোট্ট একটি কাস্টমাইজড উপহার, যত্নে মোড়ানো।",
      description_en: "A small customized gift alongside your letter, wrapped with care.",
      image: "images/svc-03.jpg",
      alt: "বার্গান্ডি ফিতায় বাঁধা ক্রাফট কাগজের উপহার",
      alt_en: "A kraft-paper gift tied with a burgundy ribbon",
      packageIds: ["letter-gift"]
    },
    {
      title: "সারপ্রাইজ গিফট বক্স",
      title_en: "Surprise Gift Box",
      description: "যত্ন করে সাজানো বক্স—খুললেই যেন মুখে হাসি ফোটে।",
      description_en: "A carefully arranged box that brings a smile the moment it opens.",
      image: "images/svc-04.jpg",
      alt: "ছবি, স্ক্রল ও টেডি সাজানো সারপ্রাইজ বক্স",
      alt_en: "A surprise box arranged with photos, a scroll and a teddy",
      packageIds: ["surprise-box"]
    },
    {
      title: "মেমোরি বক্স",
      title_en: "Memory Box",
      description: "ছবি, স্মৃতির কার্ড আর চিঠিতে সাজানো একটি কিপসেক।",
      description_en: "A keepsake arranged with photos, memory cards and a letter.",
      image: "images/svc-05.jpg",
      alt: "শুকনো ফুল ভরা কাচের বোতল",
      alt_en: "A glass bottle filled with dried flowers",
      packageIds: ["memory-box"]
    },
    {
      title: "প্রপোজাল প্যাকেজ",
      title_en: "Proposal Package",
      description: "ভালোবাসার সবচেয়ে বিশেষ কথাটি বলার একটি সুন্দর আয়োজন।",
      description_en: "A beautiful way to say the most special words of your heart.",
      image: "images/svc-06.jpg",
      alt: "লাল গোলাপ ও হাতে লেখা কার্ড",
      alt_en: "A red rose and a handwritten card",
      packageIds: ["proposal"]
    },
    {
      title: "জন্মদিন ও অ্যানিভার্সারি",
      title_en: "Birthday & Anniversary",
      description: "বিশেষ দিনে বিশেষ মানুষের জন্য চিঠি ও উপহারের আয়োজন।",
      description_en: "Letters and gifts for special people on special days.",
      image: "images/svc-07.jpg",
      alt: "জ্বলন্ত মোমবাতি ও কার্ড",
      alt_en: "A lit candle and a card",
      packageIds: ["birthday", "anniversary"]
    },
    {
      title: "ফুল ও চিঠির আয়োজন",
      title_en: "Flowers & Letter Arrangement",
      description: "ফুল আর চিঠির মিলনে ভালোবাসার ছোট্ট আয়োজন। আপনার পছন্দ আমাদের জানান।",
      description_en: "A small arrangement of flowers and a letter. Tell us what you have in mind.",
      image: "images/svc-08.jpg",
      alt: "পুরোনো কাগজে মোড়ানো লাল গোলাপের তোড়া",
      alt_en: "A bouquet of red roses wrapped in old paper",
      packageIds: []
    }
  ],

  /* ---------- ৪. প্যাকেজ (৮টি) ----------
     বদলানো যাবে: price (শুধু সংখ্যা), name, tagline, description,
     includes (যা যা থাকবে), customization, image।
     নতুন প্যাকেজ যোগ করতে একটি { ... }, ব্লক কপি করে id বদলে দিন।
     badge: "জনপ্রিয়" লিখলে কার্ডে ব্যাজ দেখাবে (ফাঁকা রাখলে কিছু না)।
     priceNote: যেমন "থেকে" লিখলে দামের পাশে দেখাবে।
     price: null দিলে দামের জায়গায় priceText / priceText_en-এর লেখা দেখাবে।
  */
  packages: [
    {
      id: "letter",
      name: "চিঠির প্যাকেজ",
      name_en: "Letter Package",
      price: 99,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-01.jpg",
      alt: "সুতোয় বাঁধা পুরোনো ডাকঘরের খামের বান্ডিল",
      alt_en: "A bundle of old postal envelopes tied with string",
      tagline: "মনের কথা সাজানো একটি আবেগঘন চিঠি, সুন্দর খামে।",
      tagline_en: "A heartfelt letter, arranged from your feelings, in a beautiful envelope.",
      description: "আপনার অনুভূতিগুলো যত্ন করে সাজিয়ে লিখে দেওয়া হবে একটি ব্যক্তিগত চিঠিতে—ভিন্টেজ কাগজে, সাজানো খামে। সঙ্গে থাকবে ছোট্ট একটি হাতে লেখা নোট। যাঁরা প্রথমবার মনের কথা লিখে পাঠাতে চান, তাঁদের জন্য এটি সবচেয়ে সহজ শুরু।",
      description_en: "Your feelings are carefully arranged into a personal letter — on vintage paper, in a decorative envelope — with a small handwritten note alongside. It is the easiest way to start for anyone sending their feelings in writing for the first time.",
      includes: [
        "ব্যক্তিগত আবেগঘন চিঠি",
        "প্রিমিয়াম ভিন্টেজ চিঠির কাগজ",
        "সাজানো খাম",
        "ছোট্ট একটি হাতে লেখা নোট"
      ],
      includes_en: [
        "A personalized, heartfelt letter",
        "Premium vintage letter paper",
        "Decorative envelope",
        "A small handwritten note"
      ],
      customization: [
        "চিঠির ভাষা: বাংলা, English বা দুটোই",
        "চিঠির ধরন ও উপলক্ষ",
        "প্রাপকের নাম ও আপনার বলা কথাগুলো",
        "চাইলে প্রেরকের পরিচয় গোপন রাখা"
      ],
      customization_en: [
        "Letter language: Bengali, English or both",
        "Letter type and occasion",
        "The recipient's name and the things you want to say",
        "Optionally keep the sender anonymous"
      ]
    },
    {
      id: "handwritten",
      name: "হাতে লেখা চিঠি",
      name_en: "Handwritten Letter",
      price: 179,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-02.jpg",
      alt: "কলম দিয়ে হাতে লেখা বাংলা চিঠি",
      alt_en: "A Bengali letter written by hand with a pen",
      tagline: "হাতের লেখায় উপস্থাপিত চিঠি, মোমের সিলসহ।",
      tagline_en: "A letter presented in handwriting, sealed with wax.",
      description: "কিছু অনুভূতি হাতের লেখাতেই সবচেয়ে সুন্দর। আপনার ব্যক্তিগত চিঠিটি হাতে লেখা উপস্থাপনায় সাজানো হবে ভিন্টেজ খামে, সঙ্গে থাকবে সিল ও যত্নের প্যাকেজিং।",
      description_en: "Some feelings are most beautiful in handwriting. Your personal letter is presented by hand in a vintage envelope, finished with a seal and carefully packaged.",
      includes: [
        "ব্যক্তিগত চিঠি",
        "হাতে লেখা উপস্থাপনা",
        "ভিন্টেজ খাম",
        "ওয়াক্স সিল বা সাজানো সিল",
        "সুন্দর প্যাকেজিং"
      ],
      includes_en: [
        "A personalized letter",
        "Handwritten presentation",
        "Vintage envelope",
        "Wax seal or decorative seal",
        "Elegant packaging"
      ],
      customization: [
        "চিঠির ভাষা ও ধরন",
        "সিলের ধরন (ওয়াক্স সিল বা সাজানো সিল) — WhatsApp-এ আলোচনা সাপেক্ষে",
        "প্রাপকের নাম ও আপনার বার্তা",
        "চাইলে প্রেরকের পরিচয় গোপন রাখা"
      ],
      customization_en: [
        "Letter language and type",
        "Seal style (wax or decorative) — to be discussed on WhatsApp",
        "The recipient's name and your message",
        "Optionally keep the sender anonymous"
      ]
    },
    {
      id: "letter-gift",
      name: "চিঠি + ছোট্ট উপহার",
      name_en: "Letter + Small Gift",
      price: null,   // দাম নির্দিষ্ট নয় — নিচের priceText দেখাবে
      priceText: "কাস্টমাইজেশনের উপর নির্ভর করে", priceText_en: "Depends on customization",
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-03.jpg",
      alt: "লাল গোলাপের পাশে হাতে লেখা কার্ড ও কাঠের হৃদয়",
      alt_en: "A red rose beside a handwritten card and a wooden heart",
      tagline: "চিঠির সঙ্গে ছোট্ট একটি কাস্টমাইজড উপহার ও গ্রিটিং কার্ড।",
      tagline_en: "A letter with a small customized gift and a greeting card.",
      description: "একটি ব্যক্তিগত চিঠির সঙ্গে থাকবে প্রিয় মানুষের পছন্দের কথা ভেবে বেছে নেওয়া ছোট্ট একটি কাস্টমাইজড উপহার, সাজানো প্যাকেজিংয়ে আর একটি গ্রিটিং কার্ডসহ।",
      description_en: "A personal letter comes with one small customized gift, chosen with your loved one's tastes in mind, in decorative packaging with a greeting card.",
      includes: [
        "ব্যক্তিগত চিঠি",
        "একটি ছোট কাস্টমাইজড উপহার",
        "সাজানো গিফট প্যাকেজিং",
        "গ্রিটিং কার্ড"
      ],
      includes_en: [
        "A personalized letter",
        "One small customized gift",
        "Decorative gift packaging",
        "Greeting card"
      ],
      customization: [
        "উপহারের ধরন বা পছন্দ — WhatsApp-এ আলোচনা সাপেক্ষে",
        "চিঠির ভাষা, ধরন ও উপলক্ষ",
        "গ্রিটিং কার্ডের বার্তা",
        "চাইলে প্রেরকের পরিচয় গোপন রাখা"
      ],
      customization_en: [
        "Type or choice of gift — to be discussed on WhatsApp",
        "Letter language, type and occasion",
        "The message on the greeting card",
        "Optionally keep the sender anonymous"
      ]
    },
    {
      id: "surprise-box",
      name: "ভালোবাসার সারপ্রাইজ বক্স",
      name_en: "Love Surprise Box",
      price: 1499,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-04.jpg",
      alt: "ছবি, স্ক্রল ও টেডি সাজানো ক্রাফট বক্স",
      alt_en: "A kraft box arranged with photos, a scroll and a teddy",
      tagline: "চিঠি আর ছোট ছোট রোমান্টিক উপহারে সাজানো সারপ্রাইজ বক্স।",
      tagline_en: "A surprise box arranged with a letter and small romantic gifts.",
      description: "যত্ন করে সাজানো একটি গিফট বক্স, যার ভেতরে থাকবে আপনার ব্যক্তিগত চিঠি আর ছোট ছোট রোমান্টিক উপহার। সাজানো মোড়কে সারপ্রাইজ উপস্থাপনায় পৌঁছে যাবে প্রিয় মানুষের হাতে।",
      description_en: "A carefully arranged gift box holding your personal letter and small romantic gifts. It reaches your loved one in decorative wrapping, presented as a surprise.",
      includes: [
        "ব্যক্তিগত চিঠি",
        "যত্ন করে সাজানো গিফট বক্স",
        "ছোট ছোট রোমান্টিক উপহার",
        "সাজানো মোড়ক",
        "সারপ্রাইজ উপস্থাপনা"
      ],
      includes_en: [
        "A personalized letter",
        "A carefully arranged gift box",
        "Small romantic gifts",
        "Decorative wrapping",
        "Surprise presentation"
      ],
      customization: [
        "বক্সের উপলক্ষ ও থিম — WhatsApp-এ আলোচনা সাপেক্ষে",
        "চিঠির ভাষা ও ধরন",
        "আপনার বার্তা ও প্রাপকের পছন্দ-অপছন্দ",
        "চাইলে প্রেরকের পরিচয় গোপন রাখা"
      ],
      customization_en: [
        "Occasion and theme of the box — to be discussed on WhatsApp",
        "Letter language and type",
        "Your message and the recipient's likes and dislikes",
        "Optionally keep the sender anonymous"
      ]
    },
    {
      id: "memory-box",
      name: "মেমোরি বক্স",
      name_en: "Memory Box",
      price: 1799,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-05.jpg",
      alt: "পুরোনো ক্যামেরা, বই ও ছবির স্মৃতি",
      alt_en: "An old camera, books and photographs",
      tagline: "ছবি, স্মৃতির কার্ড ও চিঠিতে সাজানো একটি কিপসেক বক্স।",
      tagline_en: "A keepsake box arranged with photos, memory cards and a letter.",
      description: "যে স্মৃতিগুলো সারাজীবন যত্ন করে রাখতে চান, সেগুলো সাজানো হবে একটি কিপসেক বক্সে—আপনার ব্যক্তিগত স্মৃতির চিঠি, সাজানো ছবি আর মেমোরি কার্ডসহ।",
      description_en: "The memories you want to treasure for life are arranged in a keepsake box — with your personal memory letter, arranged photos and memory cards.",
      includes: [
        "ব্যক্তিগত স্মৃতির চিঠি",
        "ছবি সাজানো",
        "মেমোরি কার্ড",
        "কিপসেক বক্স",
        "সাজানো প্যাকেজিং"
      ],
      includes_en: [
        "A personalized memory letter",
        "Photo arrangement",
        "Memory cards",
        "Keepsake box",
        "Decorative packaging"
      ],
      customization: [
        "ছবি বাছাই ও সাজানোর পছন্দ (ছবি WhatsApp-এ পাঠাতে হবে)",
        "মেমোরি কার্ডের বার্তা",
        "চিঠির ভাষা ও ধরন",
        "চাইলে প্রেরকের পরিচয় গোপন রাখা"
      ],
      customization_en: [
        "Choice and arrangement of photos (photos are sent over WhatsApp)",
        "The messages on the memory cards",
        "Letter language and type",
        "Optionally keep the sender anonymous"
      ]
    },
    {
      id: "proposal",
      name: "প্রপোজাল প্যাকেজ",
      name_en: "Proposal Package",
      price: 2499,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-06.jpg",
      alt: "পুরোনো কাগজে মোড়ানো লাল গোলাপের তোড়া",
      alt_en: "A bouquet of red roses wrapped in old paper",
      tagline: "ভালোবাসার সবচেয়ে বিশেষ কথাটি বলার রোমান্টিক আয়োজন।",
      tagline_en: "A romantic arrangement for saying the most special words of love.",
      description: "জীবনের সবচেয়ে বিশেষ প্রশ্নটির জন্য একটি ব্যক্তিগত প্রপোজাল লেটার, রোমান্টিক গিফট সাজসজ্জা আর প্রিমিয়াম প্যাকেজিং—সঙ্গে একটি বিশেষ বার্তার কার্ড।",
      description_en: "For the most important question of your life: a personal proposal letter, a romantic gift arrangement and premium packaging, with a special message card.",
      includes: [
        "ব্যক্তিগত প্রপোজাল লেটার",
        "রোমান্টিক গিফট অ্যারেঞ্জমেন্ট",
        "প্রিমিয়াম প্যাকেজিং",
        "বিশেষ বার্তার কার্ড"
      ],
      includes_en: [
        "A personalized proposal letter",
        "Romantic gift arrangement",
        "Premium packaging",
        "Special message card"
      ],
      customization: [
        "প্রপোজালের গল্প ও আপনাদের স্মৃতি",
        "চিঠির ভাষা ও ধরন",
        "বার্তার কার্ডের লেখা",
        "ডাকে পাঠানোর সম্ভাব্য তারিখ — WhatsApp-এ নিশ্চিত করা হবে"
      ],
      customization_en: [
        "Your story and shared memories for the proposal",
        "Letter language and type",
        "The text of the message card",
        "Estimated posting date — confirmed on WhatsApp"
      ]
    },
    {
      id: "birthday",
      name: "জন্মদিনের আয়োজন",
      name_en: "Birthday Celebration",
      price: 1499,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-07.jpg",
      alt: "ফিতায় বাঁধা জন্মদিনের উপহার বক্স",
      alt_en: "A birthday gift box tied with ribbon",
      tagline: "জন্মদিনের চিঠি, কাস্টমাইজড উপহার ও গ্রিটিং কার্ড।",
      tagline_en: "A birthday letter, a customized gift and a greeting card.",
      description: "প্রিয় মানুষের জন্মদিনকে আরও বিশেষ করে তুলতে থাকছে একটি জন্মদিনের চিঠি, কাস্টমাইজড উপহার আর গ্রিটিং কার্ড—সবকিছু সাজানো প্যাকেজিংয়ে।",
      description_en: "To make a loved one's birthday even more special: a birthday letter, a customized gift and a greeting card, all in decorative packaging.",
      includes: [
        "জন্মদিনের চিঠি",
        "কাস্টমাইজড জন্মদিনের উপহার",
        "গ্রিটিং কার্ড",
        "সাজানো প্যাকেজিং"
      ],
      includes_en: [
        "Birthday letter",
        "Customized birthday gift",
        "Greeting card",
        "Decorative packaging"
      ],
      customization: [
        "উপহারের ধরন বা পছন্দ — WhatsApp-এ আলোচনা সাপেক্ষে",
        "চিঠির ভাষা ও ধরন",
        "গ্রিটিং কার্ডের বার্তা",
        "জন্মদিনের তারিখ বুঝে ডাকে পাঠানো"
      ],
      customization_en: [
        "Type or choice of gift — to be discussed on WhatsApp",
        "Letter language and type",
        "The message on the greeting card",
        "Posted with the birthday in mind"
      ]
    },
    {
      id: "anniversary",
      name: "অ্যানিভার্সারি প্যাকেজ",
      name_en: "Anniversary Package",
      price: 1999,
      priceNote: "", priceNote_en: "",
      badge: "", badge_en: "",
      image: "images/pkg-08.jpg",
      alt: "সোনালি নকশার বার্গান্ডি স্মৃতির বই",
      alt_en: "A burgundy keepsake book with gold detailing",
      tagline: "অ্যানিভার্সারি চিঠি ও স্মৃতি-অনুপ্রাণিত উপহার।",
      tagline_en: "An anniversary letter and a memory-inspired gift.",
      description: "একসঙ্গে কাটানো সময়ের স্মৃতি মনে রেখে লেখা একটি অ্যানিভার্সারি চিঠি, স্মৃতি-অনুপ্রাণিত উপহার আর রোমান্টিক প্যাকেজিং—সঙ্গে আপনার ব্যক্তিগত বার্তা।",
      description_en: "An anniversary letter written around the time you have spent together, a memory-inspired gift and romantic packaging, with your personal message.",
      includes: [
        "অ্যানিভার্সারি চিঠি",
        "স্মৃতি-অনুপ্রাণিত উপহার",
        "রোমান্টিক প্যাকেজিং",
        "ব্যক্তিগত বার্তা"
      ],
      includes_en: [
        "Anniversary letter",
        "Memory-inspired gift",
        "Romantic packaging",
        "Personalized message"
      ],
      customization: [
        "আপনাদের স্মৃতি ও বিশেষ মুহূর্তের কথা",
        "উপহারের ধরন — WhatsApp-এ আলোচনা সাপেক্ষে",
        "চিঠির ভাষা ও ধরন",
        "অ্যানিভার্সারির তারিখ বুঝে ডাকে পাঠানো"
      ],
      customization_en: [
        "Your memories and special moments",
        "Type of gift — to be discussed on WhatsApp",
        "Letter language and type",
        "Posted with the anniversary in mind"
      ]
    }
  ],

  /* ---------- ৫. "প্রিয় মানুষদের কথা" (স্লাইডার) ----------
     এখনকার সবগুলো লেখা নমুনা (placeholder), আসল গ্রাহকের রিভিউ নয়, তাই
     isSample: true দেওয়া আছে এবং সাইটে ছোট "নমুনা" চিহ্ন দেখায়।

     আসল রিভিউ যোগ করতে: গ্রাহকের অনুমতি নিয়ে লেখাটি নিচে একটি নতুন
     { ... } ব্লকে বসান এবং isSample: false করুন — সেটিতে চিহ্ন দেখাবে না।
  */
  testimonials: [
    { text: "দূর থেকে প্রিয় মানুষের জন্য কিছু পাঠানো কঠিন ছিল। চিঠিটা পড়ে মনে হলো যেন সত্যিই পাশে আছি।",
      text_en: "It was hard to send something to my loved one from far away. Reading the letter, it felt as if I was right there beside them.",
      who: "একজন প্রবাসী প্রেরক", who_en: "A sender living abroad", isSample: true },
    { text: "খামটা খুলতেই পুরোনো দিনের গন্ধ। এমন চিঠি অনেকদিন পাইনি।",
      text_en: "The moment I opened the envelope, it smelled of the old days. I haven't received a letter like this in years.",
      who: "একজন প্রাপক", who_en: "A recipient", isSample: true },
    { text: "আমার বলা কথাগুলো এত সুন্দর করে সাজানো হয়েছে, আমি নিজেও এভাবে লিখতে পারতাম না।",
      text_en: "My words were arranged so beautifully, I couldn't have written them this way myself.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "বাবা-মায়ের বিবাহবার্ষিকীতে বিদেশ থেকে কিছু পাঠাতে চেয়েছিলাম। চিঠিটা পড়ে মায়ের চোখে জল এসে গিয়েছিল।",
      text_en: "I wanted to send something for my parents' anniversary from abroad. Reading the letter, my mother's eyes filled with tears.",
      who: "প্রবাসে থাকা একজন সন্তান", who_en: "A child living abroad", isSample: true },
    { text: "হাতে লেখা চিঠিটা আলমারিতে যত্ন করে তুলে রেখেছি।",
      text_en: "I have kept the handwritten letter safely in my cupboard.",
      who: "একজন প্রাপক", who_en: "A recipient", isSample: true },
    { text: "সারপ্রাইজ বক্সটা খোলার সময় সবার চোখ চকচক করছিল।",
      text_en: "Everyone's eyes sparkled as the surprise box was opened.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "জন্মদিনে এমন একটা চিঠি পাব ভাবিনি। সারাদিন বারবার পড়েছি।",
      text_en: "I never expected a letter like this on my birthday. I read it again and again all day.",
      who: "একজন প্রাপক", who_en: "A recipient", isSample: true },
    { text: "প্যাকেজিংটা এত যত্ন করে করা, খুলতেই মন ভালো হয়ে গেল।",
      text_en: "The packaging was so carefully done that opening it lifted my mood at once.",
      who: "একজন প্রাপক", who_en: "A recipient", isSample: true },
    { text: "মনের কথা বলতে পারি না বলে সবসময় পিছিয়ে থাকি। এবার চিঠিটাই আমার হয়ে বলে দিল।",
      text_en: "I always hold back because I can't say what's in my heart. This time the letter said it for me.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "মেমোরি বক্সে পুরোনো ছবি আর স্মৃতির টুকরোগুলো দেখে সে অনেকক্ষণ চুপ করে ছিল।",
      text_en: "Seeing the old photos and little memories in the memory box, she stayed silent for a long while.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "প্রস্তাবের চিঠিটা পড়ার পর আর কিছু বলার দরকার হয়নি। সব ঠিকঠাক সাজানো ছিল।",
      text_en: "After reading the proposal letter, nothing more needed to be said. Everything was arranged just right.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "দাদুর জন্য পাঠিয়েছিলাম। হাত কাঁপছিল তাঁর, তবু পুরোটা পড়লেন।",
      text_en: "I sent it for my grandfather. His hands trembled, yet he read all of it.",
      who: "একজন নাতি", who_en: "A grandchild", isSample: true },
    { text: "বন্ধুর জন্মদিনে ছোট একটা বক্স পাঠিয়েছিলাম। ও ফোন করে অনেকক্ষণ কথাই বলতে পারেনি।",
      text_en: "I sent a little box for my friend's birthday. When they called, they couldn't speak for a long moment.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true },
    { text: "চিঠির ভাষাটা এত আপন লেগেছে, মনে হলো আমারই কথা কেউ শুনে লিখেছে।",
      text_en: "The language of the letter felt so close, as if someone had listened and written down my own words.",
      who: "একজন প্রাপক", who_en: "A recipient", isSample: true },
    { text: "বিবাহবার্ষিকীর রাতে দুজনে মিলে চিঠিটা পড়লাম। অনেক পুরোনো কথা মনে পড়ে গেল।",
      text_en: "On our anniversary night we read the letter together. It brought back so many old memories.",
      who: "একজন প্রেরক", who_en: "A sender", isSample: true }
  ],



  /* ---------- ৬. FAQ ----------
     উত্তরে {days} লিখলে নিজে থেকে minDeliveryDays-এর সংখ্যা বসবে। */
  faqs: [
    {
      q: "কীভাবে অর্ডার করব?",
      q_en: "How do I order?",
      a: "পছন্দের প্যাকেজে “অর্ডার করুন” চাপুন, ফর্মটি পূরণ করুন, তারপর তৈরি হওয়া মেসেজটি দেখে নিয়ে WhatsApp-এ পাঠিয়ে দিন। চাইলে সরাসরি আমাদের WhatsApp-এও মেসেজ করতে পারেন।",
      a_en: "Press “Order now” on the package you like, fill in the form, review the message it creates and send it on WhatsApp. You can also message us on WhatsApp directly."
    },
    {
      q: "চিঠি কি আমার হয়ে লিখে দেবেন?",
      q_en: "Will you write the letter on my behalf?",
      a: "জি। আপনি আপনার অনুভূতি, প্রাপকের সঙ্গে সম্পর্ক আর স্মৃতির কথা জানালে আমরা সেগুলো সাজিয়ে আপনার হয়ে চিঠি লিখে দেব। আপনি নিজে লিখে পাঠালে সেটিও আমরা সুন্দর করে উপস্থাপন করতে পারব।",
      a_en: "Yes. Tell us your feelings, your relationship with the recipient and your memories, and we will arrange them into a letter on your behalf. If you write it yourself, we can present it beautifully too."
    },
    {
      q: "হাতে লেখা চিঠি পাওয়া যাবে?",
      q_en: "Can I get a handwritten letter?",
      a: "জি, “হাতে লেখা চিঠি” প্যাকেজে হাতে লেখা উপস্থাপনা থাকে। অন্য প্যাকেজেও হাতে লেখার বিষয়ে আমাদের WhatsApp-এ জিজ্ঞেস করে নিতে পারেন।",
      a_en: "Yes — the “Handwritten Letter” package includes handwritten presentation. For the other packages, you can ask us about handwriting on WhatsApp."
    },
    {
      q: "উপহার কাস্টমাইজ করা যাবে?",
      q_en: "Can the gift be customized?",
      a: "যেসব প্যাকেজে উপহার আছে, সেখানে প্রাপকের পছন্দ অনুযায়ী উপহার সাজানোর চেষ্টা করা হয়। আপনার ইচ্ছা আমাদের জানান—কী করা সম্ভব এবং কতটা সময় লাগবে, তা WhatsApp-এ নিশ্চিত করা হবে। কাস্টমাইজেশনে সময় বেশি লাগতে পারে।",
      a_en: "For packages that include a gift, we try to arrange it around the recipient's tastes. Tell us what you have in mind — what is possible and how long it will take is confirmed on WhatsApp. Customization may take longer."
    },
    {
      q: "প্রাপকের হাতে কবে পৌঁছাবে? বাংলাদেশের যেকোনো স্থানে পাঠানো যায়?",
      q_en: "When will it reach the recipient? Can you send anywhere in Bangladesh?",
      a: "পুরোনো দিনের অনুভূতি ধরে রাখতে আমরা বাংলাদেশ ডাকযোগে পাঠাই। অর্ডার ফর্মে আপনি যে তারিখ বেছে নেন, সেটি ডাকঘরে পৌঁছে দেওয়ার সম্ভাব্য তারিখ (অর্ডারের দিন থেকে কমপক্ষে {days} দিন পরে), প্রাপকের হাতে পৌঁছানোর তারিখ নয়। ডাকযোগে প্রাপকের হাতে পেতে সময় কম-বেশি লাগতে পারে। প্রাপকের ঠিকানা জানালে ডাক-খরচ ও সম্ভাব্য সময় WhatsApp-এ জানিয়ে দেব।",
      a_en: "To keep the feeling of the old days, we send by Bangladesh Post. The date you choose in the order form is the estimated date we hand it over to the post office (at least {days} days after the day you order), not the date it reaches the recipient. By post, it may reach them a little sooner or later. Share the recipient's address and we will confirm the postage and likely timing on WhatsApp."
    },
    {
      q: "বিদেশ থেকে অর্ডার করা যাবে?",
      q_en: "Can I order from abroad?",
      a: "অবশ্যই। আপনি বিদেশে থাকলেও অর্ডার ফর্মে নিজের WhatsApp নম্বর (দেশের কোডসহ) আর বাংলাদেশে থাকা প্রাপকের ঠিকানা দিয়ে অর্ডার করতে পারেন। মূল্য পরিশোধের নিয়ম WhatsApp-এ জানানো হবে।",
      a_en: "Absolutely. From abroad, give your WhatsApp number (with country code) and the recipient's address in Bangladesh in the order form. How to pay will be shared on WhatsApp."
    },
    {
      q: "প্রাপকের কাছে প্রেরকের পরিচয় গোপন রাখা যাবে?",
      q_en: "Can the sender's identity be kept secret from the recipient?",
      a: "জি। অর্ডার ফর্মে “প্রেরকের পরিচয় গোপন রাখতে চাই” অপশনটি বেছে নিন। তাহলে আমরা সেই অনুযায়ী চিঠি ও প্যাকেজিং প্রস্তুত করব।",
      a_en: "Yes. Tick “Keep the sender's identity anonymous” in the order form and we will prepare the letter and packaging accordingly."
    },
    {
      q: "অর্ডার কনফার্ম করতে কী করতে হবে?",
      q_en: "What do I need to do to confirm my order?",
      a: "ফর্ম পূরণ করে WhatsApp-এ মেসেজ পাঠানোর পর আমরা আপনার সঙ্গে যোগাযোগ করব। বিস্তারিত, মূল্য ও ডেলিভারি নিশ্চিত হওয়ার পরই আপনার অর্ডার কনফার্ম হবে। শুধু ফর্ম পূরণ করলেই অর্ডার কনফার্ম হয় না।",
      a_en: "After filling in the form and sending the message on WhatsApp, we will get in touch with you. Your order is confirmed only after the details, price and delivery are agreed. Filling in the form alone does not confirm an order."
    }
  ]
};
