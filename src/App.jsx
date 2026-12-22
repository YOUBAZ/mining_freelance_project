export const WHATSAPP = "https://wa.me/201035133043";

const WA_TEXT = {
  ar: "السلام عليكم، وصلت من موقع MAE Metals.\nالمنتج/الخدمة المطلوبة: \nالكمية: ",
  en: "Hello, I came from the MAE Metals website.\nProduct/Service needed: \nQuantity: ",
};
export const waLink = () => {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const lang = /(^|\/)en(\/|$)/.test(path) ? "en" : "ar";
  return `${WHATSAPP}?text=${encodeURIComponent(WA_TEXT[lang])}`;
};
export const FACEBOOK = "https://www.facebook.com/MAEMETALSGROUP";
export const MAP = "https://maps.google.com/?q=30.069674,31.201166";
export const EMAIL = "info@maemetalsgroup.com";

export const copy = {
  en: {
    dir: "ltr",
    title: "MAE Metals Group | Import and supply for the mining sector",
    desc: "MAE Metals Group supplies mining materials and equipment in Egypt: activated carbon, JinChan, sodium cyanide and mercury, with import and international trade coordination.",
    nav: [
      { href: "#about", label: "About" },
      { href: "#services", label: "Services" },
      { href: "#products", label: "Products" },
      { href: "#process", label: "Process" },
      { href: "#contact", label: "Contact" },
    ],
    headerCta: "Request a quote",
    langLabel: "عربي",
    hero: {
      h1: "Gold exploration, mining materials supply and international trade",
      p: "An Egyptian group working across gold exploration and drilling, the supply of mining materials and consumables, and international trade and import.",
      primary: "Browse products",
      secondary: "Talk to us",
    },
    stats: [
      { value: 15, label: "Years in the sector, since 2011" },
      { value: 6, label: "Countries we import from" },
      { value: 2, label: "Sites: Mohandessin and Aswan" },
    ],
    about: {
      eyebrow: "ABOUT US",
      h2: "An Egyptian group specialised in mining and international trade",
      p1: "MAE Metals Group has worked since 2011 across gold exploration and drilling, support for mining operations, the sourcing and import of raw materials and industrial supplies, and the management of international trade operations.",
      p2: "We act as a trusted commercial link between mining companies and industrial buyers on one side, and approved suppliers in international markets on the other, with professional supply-chain management and clear technical and commercial communication that keeps specifications matched and contractual terms met.",
    },
    services: {
      eyebrow: "SERVICES",
      h2: "What we do",
      items: [
        {
          title: "Mining and exploration support",
          text: "Supply of the materials and operating consumables behind drilling and mineral processing, with every technical requirement studied and matched to the best available supply channel.",
        },
        {
          title: "Raw material sourcing and import",
          text: "Identification of international supply sources and import of selected raw materials and industrial supplies, with careful assessment of specification, origin, documentation and shipping requirements.",
        },
        {
          title: "International trade facilitation",
          text: "Building and coordinating commercial relationships between buyers and suppliers across borders, with full transparency on technical and commercial data.",
        },
        {
          title: "Import coordination for clients",
          text: "Managing and coordinating import procedures on a client's behalf within a clear framework that sets out responsibilities, required documents, regulatory requirements and commercial terms.",
        },
      ],
    },
    products: {
      eyebrow: "PRODUCTS",
      h2: "Products and materials of commercial interest",
      lead: "Availability, technical specification and supply arrangements are confirmed independently for every order.",
      equipment: {
        title: "Exploration and mining equipment",
        lead: "Equipment that supports exploration work and open-pit operations, matched to the requirements of each site.",
        items: [
          {
            img: "/img/s1.jpg",
            title: "Drilling rigs",
            text: "Heavy drilling equipment for exploration and ore extraction work.",
          },
          {
            img: "/img/s2.jpg",
            title: "Heavy transport trucks",
            text: "Haulage of ore and equipment across open-pit mining sites.",
          },
          {
            img: "/img/s3.jpg",
            title: "Crushing and grinding plant",
            text: "Crushing and milling equipment for grinding and sizing mineral ore.",
          },
          {
            img: "/img/eq-container-full.jpg",
            title: "Container shipping",
            text: "Preparation and coordination of mining equipment shipments in international containers.",
          },
        ],
      },
      materials: {
        title: "Mining materials",
        lead: "Materials used in extraction and processing, supplied with their technical data and safety requirements.",
        items: [
          {
            img: "/img/p1c.jpg",
            title: "Activated carbon",
            sub: "Activated Carbon · Coconut Shell · 6×12 · Grade 1",
            text: "High-hardness granular carbon for gold extraction, steam-activated from coconut shell.",
            specs: [
              "Grade 1 · CTC 62",
              "Mesh size 6×12",
              "Iodine number 1100",
              "Packing 25 kg bags",
              "Origin India",
            ],
          },
          {
            img: "/img/p2c.jpg",
            title: "Jinchan",
            sub: "Metallic Ore Dressing Agent · JinChan · 25 kg",
            text: "A chemical reagent for mineral ore processing: an eco-friendly, lower-toxicity alternative to sodium cyanide for dissolving and extracting gold from oxide and sulphide ores and tailings.",
            specs: [
              "Lower toxicity than sodium cyanide",
              "Heap leaching and CIP / CIL",
              "Runs on existing cyanide equipment",
              "Packing 25 kg (N.W. 25 kg)",
              "Origin China · ISO 9001:2015",
            ],
          },
          {
            img: "/img/p4c.jpg",
            title: "Sodium cyanide",
            sub: "Sodium Cyanide",
            text: "One of the most effective materials in industrial gold extraction.",
            specs: [
              "Origin: Czech Republic and China",
              "Form: white briquettes",
            ],
            note: "Highly hazardous material: handled and used under strict safety procedures, with protective equipment, training and supervision.",
          },
          {
            img: "/img/p5c.jpg",
            title: "Mercury",
            sub: "Mercury (Hg)",
            text: "Metallic mercury that collects free gold physically by adhesion to the ore particles, then releases it by evaporation, in the traditional gold recovery method.",
            specs: [
              "Packed in steel flasks · UN 2809",
              "Amalgamation of free gold",
            ],
            note: "Toxic material: protective instructions and safe disposal must be followed, and use requires authorisation and supervision.",
          },
        ],
      },
    },
    process: {
      eyebrow: "HOW WE WORK",
      h2: "From request to delivery",
      items: [
        {
          n: "01",
          title: "Technical requirements",
          text: "Specification, grade, quantity, destination and required documents are defined.",
        },
        {
          n: "02",
          title: "Supply source assessment",
          text: "Direct contact with suppliers to verify origin, availability, packaging and lead time.",
        },
        {
          n: "03",
          title: "Commercial and shipping coordination",
          text: "Prices, payment terms, responsibilities and shipping routes aligned.",
        },
        {
          n: "04",
          title: "Documents and execution",
          text: "Commercial and shipping documents reviewed so clearance and delivery land on schedule.",
        },
      ],
    },
    why: {
      eyebrow: "WHY MAE",
      h2: "Why work with MAE Metals Group",
      items: [
        {
          title: "Sector-specific expertise",
          text: "A practical understanding of what mining and exploration sites need, alongside the mechanics of import and international trade.",
        },
        {
          title: "Transparent communication",
          text: "Technical specifications, contractual terms and documents carried accurately between client and supplier.",
        },
        {
          title: "High flexibility",
          text: "Supply and shipping solutions shaped around each project’s conditions and volume.",
        },
        {
          title: "Long-term partnerships",
          text: "A commitment to professionalism and reliability, to build commercial relationships that last.",
        },
      ],
    },
    trade: {
      h2: "International trade, from source to site",
      p: "We coordinate import from global markets and follow shipping and documentation through to delivery, on a clear path where every step and every date is known.",
    },
    contact: {
      eyebrow: "CONTACT",
      h2: "Let’s start working together",
      lead: "We welcome enquiries from mining companies, exploration firms, industrial buyers, suppliers and international trade partners.",
      ask: "Send your request: product name and grade, industrial use, quantity, preferred packaging, destination and timeline. We come back with confirmed specifications and a quotation.",
      mail: "Send a quote request",
      wa: "WhatsApp us",
      items: [
        {
          label: "Head office",
          value: "7 Queen Zobeida Sq, Ahmed Oraby St, Mohandessin, Giza",
        },
        { label: "Exploration sites", value: "Alaqi and Edfu, Aswan" },
        { label: "WhatsApp", value: "0103 513 3043", ltr: true },
        { label: "Phone", value: "0106 342 3553", ltr: true },
        { label: "Landline", value: "02 3303 2627", ltr: true },
        { label: "Email", value: "info@maemetalsgroup.com", ltr: true },
      ],
      map: "Head office location",
      facebook: "Facebook page",
    },
    footer: "© 2026 MAE Metals Group. All rights reserved.",
  },

  ar: {
    dir: "rtl",
    title: "MAE Metals Group | استيراد وتوريد لقطاع التعدين",
    desc: "مجموعة MAE Metals لتوريد خامات ومستلزمات التعدين في مصر: الكربون المنشط، جين شان، سيانيد الصوديوم، والزئبق، مع خدمات الاستيراد والتجارة الدولية.",
    nav: [
      { href: "#about", label: "من نحن" },
      { href: "#services", label: "خدماتنا" },
      { href: "#products", label: "المنتجات" },
      { href: "#process", label: "طريقة عملنا" },
      { href: "#contact", label: "تواصل معنا" },
    ],
    headerCta: "اطلب عرض سعر",
    langLabel: "EN",
    hero: {
      h1: "الاستكشاف والتنقيب عن الذهب وتوريد خامات ومستلزمات التعدين",
      p: "مجموعة مصرية تعمل في الاستكشاف والتنقيب عن الذهب، وتوريد خامات ومستلزمات التعدين، والتجارة الدولية والاستيراد.",
      primary: "تصفح المنتجات",
      secondary: "كلمنا",
    },
    stats: [
      { value: 15, label: "سنة خبرة في القطاع منذ 2011" },
      { value: 6, label: "دول نستورد منها" },
      { value: 2, label: "موقعان: المهندسين وأسوان" },
    ],
    about: {
      eyebrow: "من نحن",
      h2: "مجموعة مصرية متخصصة في التعدين والتجارة الدولية",
      p1: "تعمل MAE Metals Group منذ 2011 في الاستكشاف والتنقيب عن الذهب، ودعم أنشطة التعدين، وتوفير واستيراد المواد الخام والمستلزمات الصناعية، إلى جانب إدارة عمليات التجارة الدولية.",
      p2: "نعمل كحلقة وصل تجارية موثوقة بين شركات التعدين والمشترين الصناعيين من جهة، والموردين المعتمدين في الأسواق العالمية من جهة أخرى، بإدارة احترافية لسلسلة التوريد وتواصل فني وتجاري واضح يضمن مطابقة المواصفات والالتزام بالشروط التعاقدية.",
    },
    services: {
      eyebrow: "خدماتنا",
      h2: "ما نقدمه",
      items: [
        {
          title: "دعم التعدين والتنقيب",
          text: "توريد المواد والمستلزمات التشغيلية اللازمة لأعمال الحفر ومعالجة الخامات، مع دراسة كل متطلب فني ومطابقته بأفضل قناة توريد متاحة.",
        },
        {
          title: "توريد واستيراد الخامات",
          text: "تحديد مصادر التوريد العالمية واستيراد خامات ومستلزمات صناعية مختارة، مع تقييم دقيق للمواصفات والمنشأ والمستندات ومتطلبات الشحن.",
        },
        {
          title: "تيسير التجارة الدولية",
          text: "بناء وتنسيق العلاقات التجارية بين المشترين والموردين عبر الحدود، بشفافية كاملة في البيانات الفنية والتجارية.",
        },
        {
          title: "تنسيق الاستيراد للعملاء",
          text: "إدارة وتنسيق إجراءات الاستيراد نيابة عن العميل داخل إطار واضح يحدد المسؤوليات والمستندات المطلوبة والمتطلبات التنظيمية والشروط التجارية.",
        },
      ],
    },
    products: {
      eyebrow: "المنتجات",
      h2: "منتجات ومواد ذات أهمية تجارية",
      lead: "يتم تأكيد التوافر والمواصفات الفنية وترتيبات التوريد بشكل مستقل لكل طلب.",
      equipment: {
        title: "معدات التنقيب والتعدين",
        lead: "معدات تدعم أعمال التنقيب والتشغيل السطحي، حسب متطلبات كل موقع.",
        items: [
          {
            img: "/img/s1.jpg",
            title: "حفارات الحفر",
            text: "معدات حفر ثقيلة تدعم أعمال التنقيب واستخراج الخامات.",
          },
          {
            img: "/img/s2.jpg",
            title: "شاحنات النقل الثقيل",
            text: "نقل الخامات والمعدات داخل مواقع التعدين السطحي.",
          },
          {
            img: "/img/s3.jpg",
            title: "معدات التكسير والطحن",
            text: "معدات تكسير وطواحين لطحن وتنعيم الخامات المعدنية.",
          },
          {
            img: "/img/eq-container-full.jpg",
            title: "شحن المعدات بالحاويات",
            text: "تجهيز وتنسيق شحن معدات التعدين عبر الحاويات الدولية.",
          },
        ],
      },
      materials: {
        title: "خامات ومستلزمات التعدين",
        lead: "مواد تُستخدم في الاستخلاص والمعالجة، تُورَّد بمواصفاتها الفنية ومتطلبات السلامة الخاصة بها.",
        items: [
          {
            img: "/img/p1c.jpg",
            title: "الكربون المنشط",
            sub: "Activated Carbon · قشور جوز الهند · 6×12 · صنف أول",
            text: "كربون حبيبي عالي الصلابة لاستخلاص وتعدين الذهب، منشّط بالبخار من قشور جوز الهند.",
            specs: [
              "صنف أول · CTC 62",
              "الحجم الحبيبي 6×12",
              "رقم اليودين 1100",
              "التعبئة شكاير 25 كجم",
              "المنشأ الهند",
            ],
          },
          {
            img: "/img/p2c.jpg",
            title: "جين شان",
            sub: "Metallic Ore Dressing Agent · JinChan · 25 كجم",
            text: "كاشف كيميائي لمعالجة الخامات المعدنية، بديل صديق للبيئة وأقل سمية من سيانيد الصوديوم، لإذابة واستخلاص الذهب من الخامات المؤكسدة والكبريتيدية ومخلفات التعدين.",
            specs: [
              "أقل سمية من سيانيد الصوديوم",
              "الترشيح الكومي و CIP / CIL",
              "يعمل بمعدات السيانيد دون تغيير خطوط الإنتاج",
              "التعبئة 25 كجم (صافي 25 كجم)",
              "المنشأ الصين · ISO 9001:2015",
            ],
          },
          {
            img: "/img/p4c.jpg",
            title: "سيانيد الصوديوم",
            sub: "Sodium Cyanide",
            text: "من أكثر المواد فاعلية في استخلاص الذهب على المستوى الصناعي.",
            specs: ["المنشأ: التشيك والصين", "الشكل: قوالب بيضاء"],
            note: "مادة عالية الخطورة: تُداول وتُستخدم وفق إجراءات سلامة صارمة، بمعدات وقاية وتدريب وإشراف.",
          },
          {
            img: "/img/p5c.jpg",
            title: "الزئبق",
            sub: "Mercury (Hg)",
            text: "زئبق معدني يجمع الذهب الحر فيزيائيًا عبر التصاقه بحبيبات الخام، ثم يُفصل بالتبخير، وهي الطريقة التقليدية في استخلاص الذهب.",
            specs: ["تعبئة في براميل صلب · UN 2809", "ملغمة الذهب الحر"],
            note: "مادة سامة: يجب الالتزام بتعليمات الحماية والتخلص الآمن، ويُستخدم تحت تصريح وإشراف.",
          },
        ],
      },
    },
    process: {
      eyebrow: "طريقة عملنا",
      h2: "من الطلب إلى التسليم",
      items: [
        {
          n: "01",
          title: "المتطلبات الفنية",
          text: "تحديد المواصفات والدرجة والكمية ومكان التسليم والمستندات المطلوبة.",
        },
        {
          n: "02",
          title: "تقييم مصدر التوريد",
          text: "تواصل مباشر مع الموردين للتحقق من المنشأ والتوافر والتغليف ومدة التوريد.",
        },
        {
          n: "03",
          title: "التنسيق التجاري والشحن",
          text: "توحيد الأسعار وشروط الدفع والمسؤوليات وخطوط الشحن.",
        },
        {
          n: "04",
          title: "المستندات والتنفيذ",
          text: "مراجعة المستندات التجارية ومستندات الشحن لضمان الإفراج والتسليم في الموعد.",
        },
      ],
    },
    why: {
      eyebrow: "لماذا MAE",
      h2: "لماذا تعمل مع MAE Metals Group",
      items: [
        {
          title: "خبرة في القطاع",
          text: "فهم عملي لاحتياجات مواقع التعدين والتنقيب، إلى جانب آليات الاستيراد والتجارة الدولية.",
        },
        {
          title: "تواصل واضح",
          text: "نقل دقيق للمواصفات الفنية والشروط التعاقدية والمستندات بين العميل والمورد.",
        },
        {
          title: "مرونة عالية",
          text: "حلول توريد وشحن مصممة حول ظروف كل مشروع وحجمه.",
        },
        {
          title: "شراكات طويلة الأمد",
          text: "التزام بالمهنية والموثوقية لبناء علاقات تجارية تدوم.",
        },
      ],
    },
    trade: {
      h2: "التجارة الدولية من المصدر إلى الموقع",
      p: "نتابع الاستيراد من الأسواق العالمية وننسق الشحن والمستندات حتى التسليم، في مسار واضح تعرف فيه كل خطوة وكل موعد.",
    },
    contact: {
      eyebrow: "تواصل معنا",
      h2: "لنبدأ العمل معًا",
      lead: "نرحب باستفسارات شركات التعدين والتنقيب والمشترين الصناعيين والموردين وشركاء التجارة الدولية.",
      ask: "أرسل طلبك موضحًا: اسم المنتج والدرجة والمواصفات، والاستخدام الصناعي، والكمية، والتغليف المفضل، وميناء أو وجهة التسليم، والموعد المطلوب. نرد عليك بمواصفات مؤكدة وعرض سعر.",
      mail: "أرسل طلب عرض سعر",
      wa: "راسلنا على واتساب",
      items: [
        {
          label: "المكتب الرئيسي",
          value:
            "شارع أحمد عرابي، ميدان الملكة زبيدة، رقم 7، المهندسين، الجيزة",
        },
        { label: "مواقع التنقيب", value: "العلاقي وإدفو، أسوان" },
        { label: "واتساب", value: "0103 513 3043", ltr: true },
        { label: "هاتف", value: "0106 342 3553", ltr: true },
        { label: "أرضي", value: "02 3303 2627", ltr: true },
        {
          label: "البريد الإلكتروني",
          value: "info@maemetalsgroup.com",
          ltr: true,
        },
      ],
      map: "لوكيشن المكتب",
      facebook: "صفحة الفيسبوك",
    },
    footer: "© 2026 MAE Metals Group. جميع الحقوق محفوظة.",
  },
};
