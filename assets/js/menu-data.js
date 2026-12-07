/* ============================================================
   MARJAN — بيانات المنيو والفروع
   عدّل من هنا فقط: الأسعار، الأسماء، الأوصاف، الصور، الفروع.
   كل صورة في assets/img بنسختين: -900 و -450 (للموبايل).
   ============================================================ */

const MENU = {
  categories: [
    { id: "main",  ar: "أطباق رئيسية",  en: "Main Dishes" },
    { id: "fried", ar: "مقليات",         en: "Fried" },
    { id: "kids",  ar: "وجبات أطفال",   en: "Kids" },
    { id: "sweet", ar: "حلويات ومشروبات", en: "Sweets & Drinks" }
  ],

  items: [
    {
      id: "prawns", cat: "main", price: 89, img: "prawns", badge: "top",
      ar: { name: "جمبري مشوي على الفحم", desc: "نص كيلو جمبري جامبو بالثوم والليمون، يتشوى على الفحم ويقدّم مع صوص المرجان." },
      en: { name: "Charcoal Grilled Prawns", desc: "Half a kilo of jumbo prawns with garlic and lemon, grilled over charcoal, served with Marjan sauce." }
    },
    {
      id: "lobster", cat: "main", price: 149, img: "lobster", badge: "new",
      ar: { name: "استاكوزا بالزبدة والثوم", desc: "استاكوزا كاملة بزبدة الثوم والأعشاب، مع أرز بالخلطة أو بطاطس." },
      en: { name: "Garlic Butter Lobster", desc: "Whole lobster in garlic-herb butter, with spiced rice or fries." }
    },
    {
      id: "platter", cat: "main", price: 199, img: "platter", badge: "top",
      ar: { name: "بلاتر مرجان المشكل", desc: "جمبري، كابوريا، بلح البحر وكاليماري — يكفي شخصين، مع صوصين وسلطة." },
      en: { name: "Marjan Mixed Platter", desc: "Prawns, crab, mussels and calamari — serves two, with two sauces and salad." }
    },
    {
      id: "mussels", cat: "main", price: 69, img: "mussels", badge: "",
      ar: { name: "بلح البحر بالثوم", desc: "بلح بحر طازج في صوص الثوم والليمون مع خبز محمّص." },
      en: { name: "Garlic Mussels", desc: "Fresh mussels in a garlic-lemon broth with toasted bread." }
    },
    {
      id: "mixed-grill", cat: "main", price: 119, img: "mixed-grill", badge: "",
      ar: { name: "سمك وجمبري بحري", desc: "فيليه سمك مقلي وجمبري مقرمش مع أرز وسلطة كول سلو." },
      en: { name: "Fish & Shrimp Plate", desc: "Fried fish fillet and crispy shrimp with rice and coleslaw." }
    },
    {
      id: "fried-shrimp", cat: "fried", price: 75, img: "fried-shrimp", badge: "hot",
      ar: { name: "جمبري مقلي مقرمش", desc: "جمبري بحجم كبير في خليط مقرمش، مع صوص سبايسي مايونيز." },
      en: { name: "Crispy Fried Shrimp", desc: "Large shrimp in a crunchy batter with spicy mayo." }
    },
    {
      id: "calamari", cat: "fried", price: 65, img: "calamari", badge: "",
      ar: { name: "كاليماري مقرمش", desc: "حلقات كاليماري بالليمون والفلفل الأسود، مع صوص الثوم." },
      en: { name: "Crispy Calamari", desc: "Calamari rings with lemon and black pepper, garlic dip on the side." }
    },
    {
      id: "fish-chips", cat: "fried", price: 59, img: "fish-chips", badge: "",
      ar: { name: "فيش آند تشيبس", desc: "سمك أبيض مقلي مع بطاطس مقلية وصوص تارتار." },
      en: { name: "Fish & Chips", desc: "Battered white fish with fries and tartar sauce." }
    },
    {
      id: "nuggets", cat: "kids", price: 29, img: "nuggets", badge: "",
      ar: { name: "ناجتس بالبطاطس", desc: "وجبة أطفال: ٦ قطع ناجتس، بطاطس، وعصير." },
      en: { name: "Kids Nuggets", desc: "Six nuggets, fries and a juice box." }
    },
    {
      id: "basket", cat: "kids", price: 45, img: "basket", badge: "",
      ar: { name: "سلة دجاج وبطاطس", desc: "أصابع دجاج مقرمشة مع بطاطس وصوصين — للأطفال والكبار." },
      en: { name: "Chicken & Fries Basket", desc: "Crispy chicken tenders with fries and two dips — for kids and grown-ups." }
    },
    {
      id: "dessert", cat: "sweet", price: 32, img: "dessert", badge: "",
      ar: { name: "كيك الشوكولاتة", desc: "قطعة كيك شوكولاتة دافئة مع صوص شوكولاتة." },
      en: { name: "Chocolate Cake", desc: "Warm chocolate cake slice with chocolate sauce." }
    }
  ]
};

const BRANCHES = [
  { id: "riyadh",  ar: { city: "الرياض", area: "حي الياسمين — طريق الأمير محمد بن سلمان" }, en: { city: "Riyadh", area: "Al Yasmin — Prince Mohammed bin Salman Rd" }, hours: "12:00 — 01:00" },
  { id: "jeddah",  ar: { city: "جدة",   area: "الشاطئ — كورنيش الأمير سلطان" },              en: { city: "Jeddah", area: "Al Shati — Prince Sultan Corniche" },            hours: "12:00 — 01:00" },
  { id: "khobar",  ar: { city: "الخبر", area: "الكورنيش — شارع الأمير فيصل" },               en: { city: "Khobar", area: "Corniche — Prince Faisal St" },                  hours: "12:00 — 01:00" },
  { id: "makkah",  ar: { city: "مكة",   area: "العزيزية — شارع الحج" },                      en: { city: "Makkah", area: "Al Aziziyah — Al Hajj Rd" },                     hours: "12:00 — 02:00" },
  { id: "madinah", ar: { city: "المدينة", area: "العوالي — طريق الملك عبدالله" },             en: { city: "Madinah", area: "Al Awali — King Abdullah Rd" },                 hours: "12:00 — 01:00" }
];
