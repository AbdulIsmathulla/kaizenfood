/* =============================================================
   KAIZEN FOODS – ENGLISH / ARABIC LANGUAGE SWITCH
   -------------------------------------------------------------
   • The HTML pages are NOT rewritten. English stays the default.
   • Clicking the language button in the navbar swaps every
     visible text (and image alt / aria-label) to Arabic,
     switches the page to RTL, and remembers the choice.
   • To fix or improve a translation, edit the dictionaries below
     (keys are the original English text, lower-cased).
============================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "kaizen-lang";
  var BOOTSTRAP_LTR = "bootstrap.min.css";
  var BOOTSTRAP_RTL = "bootstrap.rtl.min.css";

  /* ---------- 1. UI TEXT ---------- */
  var UI = {
    /* page titles */
    "kaizen foods – authentic japanese cuisine in saudi arabia": "كايزن فودز – المطبخ الياباني الأصيل في المملكة العربية السعودية",
    "branch locations – kaizen foods": "مواقع الفروع – كايزن فودز",
    "service & bio – kaizen foods": "الخدمات والقيادة – كايزن فودز",
    "full menu – kaizen foods": "القائمة الكاملة – كايزن فودز",

    /* navbar */
    "kaizen foods": "كايزن فودز",
    "home": "الرئيسية",
    "about": "من نحن",
    "gallery": "المعرض",
    "brands": "العلامات التجارية",
    "contact": "تواصل معنا",
    "branches": "الفروع",
    "service & bio": "خدماتنا",
    "menu": "القائمة",
    "toggle navigation": "تبديل القائمة",
    "skip intro": "تخطي المقدمة",
    "kaizen foods logo": "شعار كايزن فودز",

    /* hero */
    "authentic japanese cuisine · saudi arabia": "المطبخ الياباني الأصيل · المملكة العربية السعودية",
    "bringing the rich heritage and authentic": "نقدّم تراث اليابان العريق ونكهاتها الأصيلة",
    "flavors of japan to the heart of saudi arabia — crafted with passion,": "إلى قلب المملكة العربية السعودية — بكل شغف،",
    "served with precision.": "ونقدّمها بكل دقة.",
    "view our menu": "عرض قائمتنا",
    "find a branch": "ابحث عن فرع",
    "scroll": "مرّر",

    /* about */
    "about kaizen foods": "عن كايزن فودز",
    "years of excellence": "سنوات من التميّز",
    "our story": "قصتنا",
    "where japan meets": "حيث تلتقي اليابان",
    "saudi arabia": "بالسعودية",
    "at": "في",
    "kaizenfoods": "كايزن فودز",
    ", we bring the rich heritage and authentic flavors of japan to the heart of saudi arabia. our mission to become the region's leading innovator in fast-casual dining, creating qsr brands that inspire loyalty, deliver quality, and scale efficiently.":
      "، نقدّم تراث اليابان العريق ونكهاتها الأصيلة إلى قلب المملكة العربية السعودية. مهمتنا أن نصبح الرائد الإقليمي في الابتكار ضمن قطاع المطاعم السريعة العصرية، عبر إنشاء علامات تجارية للمطاعم سريعة الخدمة (QSR) تكسب ولاء العملاء وتقدّم الجودة وتتوسع بكفاءة.",
    "authentic japanese recipes": "وصفات يابانية أصيلة",
    "traditional techniques, finest ingredients sourced daily": "تقنيات تقليدية وأجود المكونات تُوفَّر يومياً",
    "served in 90 seconds": "تُقدَّم خلال 90 ثانية",
    "fast without compromise — our signature promise": "سرعة دون تنازل — وعدنا المميّز",
    "12+ branches and 3+ cloud kitckens across ksa": "أكثر من 12 فرعاً وأكثر من 3 مطابخ سحابية في أنحاء المملكة",
    "riyadh, jeddah, al khobar, alula and more": "الرياض، جدة، الخبر، العلا وغيرها",
    "1m+": "+1M",
    "happy customers": "عميل سعيد",
    "branches in ksa": "فرع في المملكة",
    "90s": "90 ثانية",
    "average serve time": "متوسط وقت التقديم",
    "customer rating": "تقييم العملاء",

    /* gallery */
    "our gallery": "معرضنا",
    "feast for the eyes": "تجربة تستحق أن تُرى",
    "signature roll": "رول مميز",
    "fresh selection": "تشكيلة طازجة",
    "premium dish": "طبق فاخر",
    "golden flavour": "نكهة ذهبية",
    "restaurant favourite": "المفضّل في المطعم",
    "house special": "تخصّص المطعم",
    "chef creation": "إبداع الشيف",

    /* new menu (home) */
    "new menu": "اكتشف جديدنا",
    "hand-picked favourites crafted by our executive chef — available at all branches.": "أطباق مفضّلة مختارة بعناية من إبداع الشيف التنفيذي — متوفرة في جميع الفروع.",
    "new": "جديد",
    "calories": "السعرات الحرارية",
    "view full menu →": "اكتشف قائمتنا←",

    /* experience */
    "experience": "تجربة",
    "our special spaces": "أجواؤنا المميّزة",
    "the cushion lounge": "صالة الكوشن",
    "fishface for love": "فيش فيس صُنع بحب",
    "step up to our counter and fresh japanese flavours, made with care and served with a smile, are all waiting for you.": "تفضّل بزيارة كاونترنا، فنكهات يابانية طازجة، أُعدّت بعناية وتُقدَّم بابتسامة، بانتظارك.",
    "private dining": "جلسات خاصة",
    "ambiance": "الأجواء",
    "dining area": "منطقة الجلوس",
    "enjoy a modern, stylish dining atmosphere with delicious meals and warm hospitality. perfect for friendly meetups, offering a memorable dining experience in saudi arabia.": "استمتع بأجواء طعام عصرية وأنيقة مع وجبات لذيذة وضيافة دافئة. مثالية للقاءات الأصدقاء، وتقدّم تجربة طعام لا تُنسى في المملكة العربية السعودية.",

    /* brands / behind the scenes / delivery */
    "our family": "عائلتنا",
    "our brands": "علاماتنا التجارية",
    "fish face": "فيش فيس",
    "kaizen catering": "كايزن للتموين",
    "kaizen b2b": "كايزن للشركات",
    "behind the scenes": "خلف الكواليس",
    "crafted with": "مصنوع بكل",
    "passion": "شغف",
    "from the first slice of the food to final plating, every dish at kaizen is a craft. watch how our chefs bring tokyo's finest techniques to your table in riyadh.": "من أول شريحة إلى التقديم النهائي، كل طبق في كايزن هو حرفة. شاهد كيف يقدّم طهاتنا أرقى تقنيات طوكيو إلى طاولتك في الرياض.",
    "order online": "اطلب أونلاين",
    "delivery partners": "شركاء التوصيل",
    "get your favourite kaizen dishes delivered right to your door.": "احصل على أطباق كايزن المفضّلة لديك حتى باب منزلك.",
    "keeta": "كيتا", "jahez": "جاهز", "ninja": "نينجا", "the chefz": "ذا شيفز", "zyda": "زيدا", "hunger station": "هنقرستيشن",

    /* footer */
    "bringing the authentic flavors of japan to saudi arabia since 2019. quality, consistency, and passion — in every bite.": "نقدّم نكهات اليابان الأصيلة إلى المملكة العربية السعودية منذ 2019. جودة وثبات وشغف — في كل لقمة.",
    "instagram": "إنستغرام", "whatsapp": "واتساب", "tiktok": "تيك توك", "facebook": "فيسبوك",
    "navigate": "تنقّل",
    "about us": "من نحن",
    "locations": "المواقع",
    "riyadh": "الرياض", "jeddah": "جدة", "al khobar": "الخبر", "alula": "العلا",
    "📍 al takasusi, riyadh": "📍 التخصصي، الرياض",
    "vision 2030": "رؤية 2030",
    "© 2026 kaizen foods. all rights reserved.": "© 2026 كايزن فودز. جميع الحقوق محفوظة.",
    "back to top": "العودة للأعلى",
    "chat on whatsapp": "تواصل عبر واتساب",

    /* branches page */
    "our locations": "مواقعنا",
    "find a fish face branch near you across saudi arabia": "ابحث عن أقرب فرع من فيش فيس في أنحاء المملكة العربية السعودية",
    "kingdom-wide": "في أنحاء المملكة",
    "outside riyadh": "خارج الرياض",
    "capital city": "العاصمة",
    "riyadh branches": "فروع الرياض",
    "an nakheel": "النخيل",
    "our first branch": "فرعنا الأول",
    "al yasmin": "الياسمين",
    "al dabab": "الضباب",
    "diplomatic quarter": "الحي الدبلوماسي",
    "an nuzha": "النزهة",
    "kafd": "كافد",
    "king faisal hospital": "مستشفى الملك فيصل",
    "kingdom center": "مركز المملكة",
    "roshn front": "واجهة روشن",
    "coming soon": "قريباً",
    "new branch": "فرع جديد",
    "opening soon 🎉": "يفتتح قريباً 🎉",
    "dark kitchen": "مطبخ سحابي",
    "cloud branches": "الفروع السحابية",
    "wadi laban": "وادي لبن", "wadi laba": "وادي لبن",
    "al rawdah": "الروضة",
    "qurtuba": "قرطبة",
    "📍 view on map": "📍 عرض على الخريطة",
    "since 5 years": "منذ 5 سنوات",
    "since 4 years": "منذ 4 سنوات",
    "since 3 years": "منذ 3 سنوات",
    "since 2 years": "منذ سنتين",
    "since a year": "منذ سنة",
    "since a years": "منذ سنة",

    /* bio page */
    "service & leadership": "الخدمات والقيادة",
    "meet the people behind the flavors": "تعرّف على الأشخاص وراء النكهات",
    "the team": "الفريق",
    "our leadership": "قيادتنا",
    "mr. rakan": "الأستاذ راكان",
    "chairman": "رئيس مجلس الإدارة",
    "business visionary": "رائد أعمال صاحب رؤية",
    "strategic leader": "قائد استراتيجي",
    "growth driver": "محرّك النمو",
    "mr. khatib": "الأستاذ الخطيب",
    "general manager": "المدير العام",
    "operations expert": "خبير عمليات",
    "team leader": "قائد فريق",
    "process optimization": "تحسين العمليات",
    "hover on a card to flip it ↑": "مرّر المؤشر على البطاقة لقلبها ↑",
    "what we offer": "ما نقدّمه",
    "our services": "خدماتنا",
    "sushi & japanese cuisine": "سوشي ومأكولات يابانية",
    "authentic sushi dishes prepared daily by our expert chefs using the finest ingredients.": "أطباق سوشي أصيلة يعدّها طهاتنا الخبراء يومياً من أجود المكونات.",
    "catering": "التموين",
    "pre-selected meals": "وجبات محددة مسبقاً",
    "corporate and private event catering with premium quality — tailored to your occasion.": "تموين فعاليات الشركات والمناسبات الخاصة بجودة عالية — مصمَّم ليناسب مناسبتك.",
    "food supply chain": "سلسلة إمداد الأغذية",
    "reliable supply of fresh japanese ingredients distributed across saudi arabia.": "إمداد موثوق بالمكونات اليابانية الطازجة يُوزَّع في جميع أنحاء المملكة العربية السعودية.",
    "catering services": "خدمات التموين",
    "on-site catering": "تموين في الموقع",
    "full catering setup to your venue": "تجهيز تموين كامل في موقعك",
    "full set menu with hot & cold buffet": "قائمة متكاملة مع بوفيه ساخن وبارد",
    "live poke bowl & burrito stations": "محطات مباشرة لبوكي بول وبوريتو",
    "live cooking experiences for hot dishes": "تجارب طهي مباشرة للأطباق الساخنة",
    "customizable menus": "قوائم قابلة للتخصيص",
    "suitable for events of any size": "مناسب للفعاليات بجميع أحجامها",
    "food delivery catering": "تموين بالتوصيل",
    "signature dishes from our menu": "أطباق مميّزة من قائمتنا",
    "multiple options": "خيارات متعددة",
    "pick-up and delivery options": "خيارات الاستلام والتوصيل",
    "ideal for small gatherings": "مثالي للتجمعات الصغيرة",
    "affordable packages": "باقات بأسعار مناسبة",

    /* full menu page */
    "our full menu": "قائمتنا الكاملة",
    "explore every dish crafted by our executive team": "اكتشف كل طبق أبدعه فريقنا التنفيذي",
    "regular": "عادي",
    "small": "صغير",
    "make it your own poke": "صمّم البوكي الخاص بك",
    "make your own": "صمّم بنفسك",
    "poke bowl": "بوكي بول",
    "sushi burrito": "سوشي بوريتو",
    "sushi": "سوشي",
    "taco": "تاكو",
    "tamaki": "تيماكي",
    "temaki": "تيماكي",
    "side orders": "أطباق جانبية",
    "hot bowls": "أطباق ساخنة",
    "gathering boxes": "علب المناسبات"
  };

  /* ---------- 2. MENU ITEM NAMES ---------- */
  /* Flavours used in "<flavour> Poke / Burrito - Regular / Small" */
  var FLAVOUR = {
    "": "",
    "chef's salmon (sashimi)": "سلمون الشيف (ساشيمي)",
    "chef's salmon (honey glazed)": "سلمون الشيف (بالعسل)",
    "salmon & kani (sashimi)": "سلمون وكاني (ساشيمي)",
    "salmon & kani (honey glaze)": "سلمون وكاني (بالعسل)",
    "shrimp tempura & kani": "روبيان تمبورا وكاني",
    "kani salad": "سلطة كاني", 
    "chicken tempura": "دجاج تمبورا",
    "keto salmon (sashimi)": "سلمون كيتو (ساشيمي)",
    "smoked salmon": "سلمون مدخّن",
    "vegan": "نباتي",
    "crunchy salmon (sashimi)": "سلمون مقرمش (ساشيمي)",
    "crunchy salmon (honey glaze)": "سلمون مقرمش (بالعسل)",
    "spicy tuna": "تونة حارة",
    "shrimp tempura": "روبيان تمبورا",
    "crispy crab unagi": "كراب مقرمش بالأوناجي",
    "salmon tuna (sashimi)": "سلمون وتونة (ساشيمي)",
    "the chef's mongolian beef": "لحم بقري منغولي من الشيف",
    "curry shrimp tempura": "روبيان تمبورا بالكاري",
    "veggie": "خضار"
  };
  var KIND = { "poke": "بوكي", "burrito": "بوريتو" };
  var SIZE = { "regular": "عادي", "small": "صغير" };

  /* Other item names (exact) */
  var ITEM = {
    "poke bowl": "بوكي بول",
    "sushi burrito": "سوشي بوريتو",
    "coach bushra poke": "بوكي كوتش بشرى",
    "poke coach bushra": "بوكي كوتش بشرى",
    "poke bowl box - 6 small": "علبة بوكي بول - 6 صغير",
    "poke box (6 small poke bowls)": "بوكس بوكي (6 أطباق بوكي صغيرة)",
    "royale sushi box (32 pieces)": "بوكس سوشي رويال (32 قطعة)",
    "premium sushi box (12 pieces)": "بوكس سوشي بريميوم (12 قطعة)",
    "sushi box (12 pieces)": "بوكس سوشي (12 قطعة)",
    "chicken katsu curry": "كاري دجاج كاتسو",
    "crab rangoon taco": "تاكو كراب رانغون",
    "crab spring rolls": "سبرنغ رول الكراب",
    "crazy california sushi": "سوشي كريزي كاليفورنيا",
    "crunchy salmon bites": "لقيمات السلمون المقرمشة",
    "dynamite shrimp rock(s)": "روبيان دايناميت روك",
    "fish face special fried rice": "أرز مقلي خاص من فيش فيس",
    "honey crispy shrimp": "روبيان مقرمش بالعسل",
    "kani maki roll": "كاني ماكي رول",
    "orange chicken": "دجاج بالبرتقال",
    "philadelphia maki roll": "فيلادلفيا ماكي رول",
    "salmon maki roll": "سلمون ماكي رول",
    "shrimp tempura maki roll": "روبيان تمبورا ماكي رول",
    "shrimp unagi temaki": "تيماكي روبيان بالأوناجي",
    "spicy shrimp taco": "تاكو روبيان حار",
    "spicy truffle salmon maki": "ماكي سلمون بالكمأة الحارة",
    "spicy tuna temaki": "تيماكي تونة حارة",
    "tobiko roll": "توبيكو رول",
    "truffle rangoon temaki": "تيماكي ترافل رانغون",
    "truffle salmon taco": "تاكو ترافل سلمون",
    "tuna maki roll": "تونة ماكي رول",
    "unagi shrimp maki": "ماكي روبيان بالأوناجي",
    "wasabi salmon temaki": "تيماكي سلمون بالواسابي"
  };

  /* ---------- 3. INGREDIENTS (comma-separated descriptions) ---------- */
  var ING = {
    "2 chicken tempura poke": "2 بوكي دجاج تمبورا",
    "avocado": "أفوكادو", "avocado cubes": "مكعبات أفوكادو", "avocado slice": "شرائح أفوكادو",
    "avocado mixed with salsa verde": "أفوكادو ممزوج بصلصة سالسا فيردي",
    "brown rice": "أرز بني", "white rice": "أرز أبيض", "sushi rice": "أرز سوشي", "cauliflower rice": "أرز القرنبيط",
    "white rice with chicken": "أرز أبيض مع الدجاج",
    "carrots": "جزر",
    "cashew nuts": "الكاجو", "cashews nuts": "الكاجو",
    "chicken tempura": "دجاج تمبورا",
    "cilantro": "كزبرة",
    "crab": "كراب", "crab sticks": "أعواد الكراب", "sushi crab": "كراب سوشي",
    "sushi crab mixed with chimichurri sauce": "كراب سوشي ممزوج بصلصة التشيميتشوري",
    "crazy california": "كريزي كاليفورنيا",
    "cream cheese": "جبنة كريمية", "cream cheeses": "جبنة كريمية", "cream cheses": "جبنة كريمية",
    "crispy crab": "كراب مقرمش", "crispy crab unagi": "كراب مقرمش بالأوناجي",
    "crunchy": "مقرمش",
    "crunchy salmon (sashimi)": "سلمون مقرمش (ساشيمي)",
    "cucumber": "خيار",
    "curry sauce": "صلصة الكاري",
    "dynamite sauce": "صلصة الداينمايت", "spicy dynamite sauce": "صلصة الداينمايت الحارة",
    "edamame": "إدامامي",
    "egg": "بيض", "eggplant": "باذنجان",
    "fresh salmon": "سلمون طازج",
    "fresh salmon mixed with spicy wasabi mayo sauce": "سلمون طازج ممزوج بصلصة الواسابي مايو الحارة",
    "furikake": "فوريكاكي",
    "ginger": "زنجبيل",
    "green onion": "بصل أخضر", "spring onion": "بصل أخضر",
    "grilled shrimp": "روبيان مشوي",
    "guacamole": "جواكامولي",
    "hand roll of nori sheet": "رول يدوي من ورق النوري",
    "honey glazed crispy chicken thighs topped with sesame seeds and gochujang sauce": "أفخاذ دجاج مقرمشة بالعسل مع السمسم وصلصة الغوتشوجانغ",
    "honey glazed salmon": "صلصة الصويا",
    "honey mustard sauce": "صلصة العسل والخردل",
    "japanese mayo": "مايونيز ياباني",
    "kani salad": "سلطة كاني",
    "katsu chicken cubes": "مكعبات دجاج كاتسو",
    "katsu curry sauce and japanese pickles": "صلصة كاري الكاتسو ومخلل ياباني",
    "lettuce": "خس",
    "mango": "إدامامي",
    "mix sushi - crazy california": "تشكيلة سوشي - كريزي كاليفورنيا",
    "mix sushi - philadelphia maki roll": "تشكيلة سوشي - فيلادلفيا ماكي رول",
    "mongolian beef": "لحم بقري منغولي",
    "the chef's mongolian beef": "لحم بقري منغولي من الشيف",
    "nori sheet": "ورق النوري",
    "panko": "بانكو",
    "panko crumbs outside": "فتات البانكو من الخارج",
    "pickled jalapeno": "هالابينو مخلل", "red jalapeno": "هالابينو أحمر",
    "pineapple cubes": "مكعبات أناناس",
    "ponzu sauce": "صلصة البونزو",
    "raw salmon": "سلمون نيء", "raw tuna": "تونة نيئة",
    "red onions": "بصل أحمر",
    "salmon": "سلمون", "salmon cuts": "قطع سلمون", "smoked salmon": "سلمون مدخّن",
    "seaweed": "أعشاب بحرية",
    "seaweed taco shell": "قشرة تاكو من الأعشاب البحرية",
    "sesame oil sauce": "صلصة زيت السمسم", "sesame sauce": "صلصة السمسم", "sesame seeds": "بذور السمسم",
    "shrimp tempura": "روبيان تمبورا", "tempura shrimp": "روبيان تمبورا",
    "shrimp tempura & kani": "روبيان تمبورا وكاني",
    "shrimp tempura tossed in honey and sriracha sauce topped with togarashi": "روبيان تمبورا مقلّب بالعسل وصلصة السريراتشا مع التوجاراشي",
    "shrimps": "روبيان",
    "soy sauce": "صلصة الصويا", "soya sauce": "صلصة الصويا", "sweet soya sauce": "صلصة الصويا الحلوة",
    "spicy truffle salmon maki": "سبايسي ترافل سلمون ماكي",
    "spicy wasabi mayo sauce": "صلصة الواسابي مايو الحارة", "wasabi mayo sauce": "صلصة الواسابي مايو",
    "spinach": "سبانخ",
    "spring roll filled with sushi crab": "سبرنغ رول محشو بكراب السوشي",
    "steamed shrimp": "روبيان مطهو على البخار",
    "steamed shrimp mixed with cajun seasoning": "روبيان مطهو على البخار مع بهارات كاجون",
    "sweetcorn": "ذرة حلوة",
    "tobiko": "توبيكو",
    "tofu dill sauce": "صلصة التوفو والشبت",
    "togarashi": "توجاراشي",
    "topped with salmon and truffle mayo sauce": "مغطى بالسلمون وصلصة مايونيز الكمأة",
    "topped with unagi sauce": "مغطى بصلصة الأوناجي",
    "truffle mayo sauce": "صلصة مايونيز الكمأة",
    "tuna": "تونة",
    "turnip": "لفت",
    "unagi (eel)": "أوناجي (ثعبان البحر)", "unagi sauce": "صلصة الأوناجي",
    "unagi shrimp maki": "ماكي روبيان بالأوناجي",
    "with soya sauce aside": "مع صلصة الصويا جانباً",
    "with spicy dynamite sauce aside": "مع صلصة الداينمايت الحارة جانباً",
    "wonton": "ونتون", "wontons": "ونتون",
    "yum yum sauce": "صلصة يوم يوم"
  };

  /* Whole descriptions that cannot be split on commas */
  var DESC = {
    "build your own poke bowl by choosing your base, protein, mix-ins, sauces, and enjoy a fresh, delicious meal made just the way you like it":
      "صمّم بوكي بول الخاص بك باختيار القاعدة والبروتين والإضافات والصلصات، واستمتع بوجبة طازجة ولذيذة تُحضَّر تماماً كما تحب.",
    "build your own sushi burrito by choosing your base, protein, mix-ins, and sauces, and enjoy a fresh, delicious meal made just the way you like it":
      "صمّم سوشي بوريتو الخاص بك باختيار القاعدة والبروتين والإضافات والصلصات، واستمتع بوجبة طازجة ولذيذة تُحضَّر تماماً كما تحب.",
    "mixed sushi rolls with colorful soy paper - smoked salmon, crispy crab, shrimp tempura, and crunchy chicken. served with soy sauce, ginger, and wasabi for the perfect easy starter":
      "رولات سوشي مشكّلة بورق الصويا الملوّن - سلمون مدخّن، كراب مقرمش، روبيان تمبورا، ودجاج مقرمش. تُقدَّم مع صلصة الصويا والزنجبيل والواسابي لبداية سهلة ومثالية.",
    "mix sushi - smoked salmon, crispy crab, shrimp tempura and crunchy chicken served with soy sauce, ginger and wasabi":
      "تشكيلة سوشي - سلمون مدخّن، كراب مقرمش، روبيان تمبورا ودجاج مقرمش. تُقدَّم مع صلصة الصويا والزنجبيل والواسابي.",
    "white rice with chicken, egg, shrimps, red onions, sweetcorn, and mushrooms. garnished with spring onions & cashew nuts":
      "أرز أبيض مع الدجاج والبيض والروبيان والبصل الأحمر والذرة الحلوة والفطر. مزيّن بالبصل الأخضر والكاجو."
  };

  var ALLERGEN = {
    "gluten": "الجلوتين", "crustaceans": "القشريات", "eggs": "البيض", "fish": "الأسماك",
    "soybeans": "الصويا", "soy": "الصويا", "milk": "الحليب", "nuts": "المكسرات",
    "peanuts": "الفول السوداني", "sesame": "السمسم", "sulphites": "الكبريتيت",
    "mustard": "الخردل", "mollusca": "الرخويات", "shellfish": "المحار"
  };

  /* ---------- helpers ---------- */
  var AR_COMMA = "، ";

  function clean(s) {
    return String(s).replace(/[​‌‍﻿]/g, "").replace(/\s+/g, " ").trim();
  }
  function lc(s) { return clean(s).toLowerCase(); }
  function tidyParens(s) { return s.replace(/\(\s+/g, "(").replace(/\s+\)/g, ")"); }

  function translateList(text, dict) {
    var parts = text.replace(/\.\s*$/, "").split(/\s*,\s*|\s+\.\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var key = tidyParens(lc(parts[i]));
      if (!key) continue;
      var t = dict[key];
      if (t === undefined) return null;
      out.push(t);
    }
    return out.length ? out.join(AR_COMMA) : null;
  }

  function translateItemName(raw) {
    var s = tidyParens(lc(raw));
    if (ITEM[s] !== undefined) return ITEM[s];
    var size = "";
    var m = s.match(/\s*-?\s*(regular|small)$/);
    if (m) { size = SIZE[m[1]]; s = s.slice(0, m.index); }
    s = s.replace(/\s*-\s*$/, "").trim();
    if (ITEM[s] !== undefined) return ITEM[s] + (size ? " - " + size : "");
    var kind = "";
    var k = s.match(/\s+(poke|burrito)$/);
    if (k) { kind = KIND[k[1]]; s = s.slice(0, k.index).trim(); }
    if (FLAVOUR[s] === undefined) return null;
    var name = kind ? kind + (FLAVOUR[s] ? " " + FLAVOUR[s] : "") : FLAVOUR[s];
    return name + (size ? " - " + size : "");
  }

  function translateText(raw) {
    var s = lc(raw);
    if (!s) return null;
    if (UI[s] !== undefined) return UI[s];

    var m;
    /* prices & calories */
    if ((m = s.match(/^sar\s*(\d+)$/))) return m[1] + " ر.س";
    if ((m = s.match(/^calories?\s*(\d+)$/))) return "السعرات الحرارية " + m[1];

    /* allergens */
    if ((m = clean(raw).match(/^allergens\s*:\s*(.*)$/i))) {
      var list = translateList(m[1], ALLERGEN);
      if (list) return "مسببات الحساسية: " + list;
      var nm = translateItemName(m[1]);
      if (nm) return "مسببات الحساسية: " + nm;
      return null;
    }

    /* whole descriptions, ingredient lists, item names */
    var d = s.replace(/\.\s*$/, "");
    if (DESC[d] !== undefined) return DESC[d];
    var nameT = translateItemName(raw);
    if (nameT) return nameT;
    var ing = translateList(clean(raw), ING);
    if (ing) return ing;

    /* emoji / symbol prefix (e.g. "📍 Riyadh") */
    if ((m = clean(raw).match(/^([^\p{L}\p{N}]+?)\s*(\p{L}.*)$/u))) {
      var inner = UI[lc(m[2])];
      if (inner !== undefined) return m[1] + " " + inner;
    }
    return null;
  }

  /* ---------- state ---------- */
  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "ar" || q === "en") { localStorage.setItem(STORAGE_KEY, q); return q; }
    } catch (e) {}
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === "ar" || v === "en") return v;
    } catch (e) {}
    return "en";
  }
  function saveLang(l) { try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {} }

  var lang = readLang();
  var root = document.documentElement;

  /* ---------- direction, fonts, bootstrap RTL ---------- */
  function swapBootstrap(toRtl) {
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute("href") || "";
      if (toRtl && h.indexOf(BOOTSTRAP_LTR) > -1 && h.indexOf("rtl") === -1) {
        links[i].setAttribute("href", h.replace(BOOTSTRAP_LTR, BOOTSTRAP_RTL));
      } else if (!toRtl && h.indexOf(BOOTSTRAP_RTL) > -1) {
        links[i].setAttribute("href", h.replace(BOOTSTRAP_RTL, BOOTSTRAP_LTR));
      }
    }
  }
  function ensureArabicFont() {
    if (document.getElementById("kaizen-ar-font")) return;
    var l = document.createElement("link");
    l.id = "kaizen-ar-font";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap";
    document.head.appendChild(l);
  }
  function applyDirection(l) {
    root.setAttribute("lang", l);
    root.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
    swapBootstrap(l === "ar");
    if (l === "ar") ensureArabicFont();
  }

  applyDirection(lang);
  if (lang === "ar") root.classList.add("i18n-pending"); /* hides page until translated, avoids a flash of English */

  /* ---------- DOM translation ---------- */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  var SKIP_SEL = ".wave-text, .loader-text, [data-no-i18n]";
  var textOriginals = new WeakMap();
  var attrOriginals = new WeakMap();
  var ATTRS = ["alt", "title", "aria-label", "placeholder"];
  var BIDI_LTR = ["📞", "✉️"]; /* phone / e-mail keep left-to-right */

  function isLtrLine(s) {
    for (var i = 0; i < BIDI_LTR.length; i++) if (s.indexOf(BIDI_LTR[i]) === 0) return true;
    return false;
  }

  function translateTextNode(node, toAr) {
    var orig = textOriginals.has(node) ? textOriginals.get(node) : node.nodeValue;
    if (!textOriginals.has(node)) textOriginals.set(node, orig);
    if (!toAr) { if (node.nodeValue !== orig) node.nodeValue = orig; return; }

    var trimmed = clean(orig);
    if (!trimmed) return;
    if (isLtrLine(trimmed)) { node.nodeValue = orig.replace(trimmed, "⁦" + trimmed + "⁩"); return; }
    var t = translateText(orig);
    if (t === null) { missing(trimmed); return; }
    var lead = (orig.match(/^\s*/) || [""])[0];
    var trail = (orig.match(/\s*$/) || [""])[0];
    node.nodeValue = lead + t + trail;
  }

  function translateAttrs(el, toAr) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var store = attrOriginals.get(el);
      if (!store) { store = {}; attrOriginals.set(el, store); }
      if (!(a in store)) store[a] = el.getAttribute(a);
      if (!toAr) { el.setAttribute(a, store[a]); continue; }
      var t = translateText(store[a]);
      if (t !== null) el.setAttribute(a, t);
    }
  }

  var missingList = [];
  function missing(s) { if (missingList.indexOf(s) === -1) missingList.push(s); }
  window.__kaizenMissing = missingList; /* handy for checking what is still untranslated */

  function walk(node, toAr) {
    if (node.nodeType === 3) { translateTextNode(node, toAr); return; }
    if (node.nodeType !== 1 || SKIP_TAGS[node.tagName]) return;
    if (node.matches && node.matches(SKIP_SEL)) return;
    translateAttrs(node, toAr);
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c, toAr);
  }

  function applyLanguage(l) {
    var toAr = l === "ar";
    applyDirection(l);
    walk(document.body, toAr);
    var tEl = document.querySelector("title");
    if (tEl) {
      if (!textOriginals.has(tEl)) textOriginals.set(tEl, tEl.textContent);
      var o = textOriginals.get(tEl);
      tEl.textContent = toAr ? (translateText(o) || o) : o;
    }
    updateToggle(l);
    root.classList.remove("i18n-pending");
  }

  /* ---------- language toggle button (added to the navbar) ---------- */
  var toggleBtn = null;
  function updateToggle(l) {
    if (!toggleBtn) return;
    toggleBtn.textContent = "🌐 " + (l === "ar" ? "en" : "ar");
    toggleBtn.setAttribute("lang", l === "ar" ? "en" : "ar");
    toggleBtn.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
  }
  function addToggle() {
    var list = document.querySelector("#navbarNav .navbar-nav");
    if (!list || document.getElementById("langToggle")) return;
    var li = document.createElement("li");
    li.className = "nav-item lang-switch-item";
    toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.id = "langToggle";
    toggleBtn.className = "lang-switch";
    toggleBtn.setAttribute("data-no-i18n", "");
    li.appendChild(toggleBtn);
    list.appendChild(li);
    toggleBtn.addEventListener("click", function () {
      lang = lang === "ar" ? "en" : "ar";
      saveLang(lang);
      applyLanguage(lang);
    });
  }

  function init() {
    addToggle();
    applyLanguage(lang);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
