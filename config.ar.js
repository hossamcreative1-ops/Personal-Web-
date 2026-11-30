/**
 * HOSSAM ABDEL-GAWAD — PORTFOLIO CONFIG
 * كل بيانات الموقع هنا. عدّل هنا بس وارفع الملف.
 */
const CONFIG = {

  identity: {
    name: "حسام عبد الجواد",
    nameAr: "Hossam Abdel-Gawad",
    title: "Visual Content Creator",
    tagline: "Social Media Design · Reels Editing · Meta Ads",
    subtag: "Turning ideas into tangible results",
    bio: "بساعد العلامات التجارية على تقديم محتوى بصري جذاب من خلال تصميمات السوشيال ميديا، مع دعم المحتوى بالفيديو والإعلانات الرقمية.",
    email: "hossam.creative1@gmail.com",
    phone: "+20 121 244 1628",
    location: "مصر",
  },

  theme: {
    accent:        "#f5b83d",
    accentLight:   "#ffd98a",
    accentGlow:    "#f5b83d40",
    bg:            "#121110",
    bgCard:        "#1b1a18",
    bgCardHover:   "#232120",
    surface:       "#1b1a18",
    border:        "#2e2c29",
    textPrimary:   "#f3f1ec",
    textSecondary: "#a09c94",
    textMuted:     "#6b6860",
  },

  social: {
    whatsapp:  "https://wa.me/201212441628",
    behance:   "https://www.behance.net/ef55c0e3",
    linkedin:  "",
    instagram: "https://www.instagram.com/hossamcreative1/",
    youtube:   "https://www.youtube.com/@hossamcreative1",
    vimeo:     "",
    email:     "hossam.creative1@gmail.com",
  },

  // الريلز / الشورتس (المعرف = الجزء بعد /shorts/ في اللينك)
  reels: [
    { id: "bpUjK7dXmJw", title: "هل فعلاً أول مشهد بيحدد قوة الفيديو؟" },
    { id: "aU3woKhzT74", title: "التجربة الأولى للتصوير بالموبايل" },
    { id: "uxa4Tz36lHw", title: "دي مش مجرد بداية دي بداية حكاية" }
  ],

  // صور التصوير (كلها بإعدادات الكاميرا فقط)
  photos: [
    { src: "p1.jpg", title: "مصوّرة بإعدادات الكاميرا فقط", note: "تأثير البلور والفوكس" },
    { src: "p2.jpg", title: "Shot with camera settings only", note: "إضاءة خافتة وقت الغروب" },
    { src: "p3.jpg", title: "Shot with camera settings only", note: "الوضع الاحترافي · ISO 125 · 1/80 ث · EV 0 · WB 5200K" }
  ],

  // AI Visuals (فيديو الـ AI)
  aiVisuals: {
    eyebrow: "AI Visuals",
    title: "إضاءة خافتة، <span class=\"script\">سينمائي</span>.",
    lead: "مشهد تجريبي مصنوع بأدوات الذكاء الاصطناعي. أنا من يوجّه الشكل: إضاءة دافئة منخفضة، ولقطات قريبة، وعمق ميدان ضيق.",
    video: "ai-visuals.mp4",
    poster: "ai-poster.jpg",
    badge: "مفهوم مصنوع بالذكاء الاصطناعي",
    points: ["الشكل: ضوء مصباح دافئ منخفض", "اللقطات: دفتر ولقطات قريبة وكيبورد", "المقاس: 9:16 · 16 ثانية"]
  },

  // Case study (قسم دراسة الحالة)
  caseStudy: {
    eyebrow: "دراسة حالة · مشروع شخصي",
    title: "GAZA — From Ashes, We Rise",
    lead: "بوستر واحد، من الصفحة البيضاء إلى النسخة النهائية: كيف خططت له وراجعته وطوّرته.",
    flow: [
      { n: 1, ar: "الفكرة",        en: "Idea",        sub: "على حسب مود التصميم", chips: ["حزين", "سعيد", "بسيط", "كلاسيك"] },
      { n: 2, ar: "كلمات مفتاحية", en: "Keywords",    sub: "نوع التصميم",          chips: ["سوشيال", "بوستر", "بروشور", "فلاير"] },
      { n: 3, ar: "تغذية بصرية",   en: "Visual feed", sub: "المنصات",              chips: ["انستجرام", "بنترست", "بيهانس"] },
      { n: 4, ar: "Moodboard",     en: "Moodboard",   sub: "جمع الأفكار",          chips: [] },
      { n: 5, ar: "الاسكتش",       en: "Sketch",      sub: "رسم التخطيط قبل التفاصيل", chips: [] }
    ],
    steps: [
      { t: "Idea",       d: "Define the message first, then the keywords and the design type: social post, poster or flyer." },
      { t: "Mood board", d: "Collect visual references from Instagram, Behance and Pinterest, and note the sources." },
      { t: "Sketch",     d: "Rough the layout on paper so the composition is decided before the details." },
      { t: "Review",     d: "Mark what to fix on the first version (light, sky, focus, text), then build the final." }
    ],
    before: { src: "g1.jpg", label: "النسخة الأولى" },
    after:  { src: "d2.jpg", label: "النهائية" },
    diff: "حرّك الشريط. النسخة النهائية فيها إضاءة أدفأ وأشعة على الطفل وطيور في السماء وعلم متوهج وجملة عن الأمل بدل الفقد.",
    gallery: [
      { src: "g2.jpg", title: "اسكتش التخطيط", note: "خطتي المكتوبة بخط اليد: الفكرة والكلمات المفتاحية والمودبورد والاسكتش" },
      { src: "g3.jpg", title: "علامات المراجعة", note: "ما حددته للإصلاح في النسخة الأولى" }
    ]
  },

  videos: [
    { id: "Ye7b_9H83wA", platform: "youtube", title: "أول فيديو لي على البرمير - هل يستحق المشاهدة؟", category: "مونتاج", tags: [], featured: true },
    { id: "1188893778",  platform: "vimeo",   title: "أول فيديو لمحاولة الحفاظ على الملامح",          category: "ذكاء اصطناعي",   tags: [], featured: false }
  ],

  designs: [
    { src: "d1.jpg", title: "White Black Friday",                    category: "تصميم سوشيال ميديا", tags: [], featured: false },
    { src: "d2.jpg", title: "Gaza — From Ashes, We Rise",            category: "معالجة صور",  tags: [], featured: false },
    { src: "d3.jpg", title: "اليوم الوطني السعودي 95",                 category: "تصميم سوشيال ميديا", tags: [], featured: false },
    { src: "d4.jpg", title: "بانر حملة رمضان",               category: "تصميم إعلاني",         tags: [], featured: true  },
    { src: "d5.jpg", title: "اليوم الوطني 95 · نسخة بالأبيض والأسود",   category: "دراسة مفهوم",       tags: [], featured: false },
    { src: "d6.jpg", title: "اليوم الوطني 95 · نسخة ملونة",category: "دراسة مفهوم",       tags: [], featured: false },
    { src: "https://res.cloudinary.com/dlv72mxl5/image/upload/v1776959339/474092009_122208513122210045_7246867498698929885_n_hs5fnl.jpg", title: "تصميم عيادة أسنان", category: "تصميم سوشيال ميديا", tags: [], featured: false },
    { src: "https://res.cloudinary.com/dlv72mxl5/image/upload/v1776959340/hossam-abdel_gawx-_lzgabt.jpg", title: "بوستر", category: "معالجة صور", tags: [], featured: false }
  ],

  certificates: [
    { title: "Strategy Consulting Essentials", issuer: "McKinsey & Company", logo: "M", date: "2024", credential: "#", color: "#1a73e8", featured: true },
    { title: "Google Digital Marketing", issuer: "Google", logo: "G", date: "2024", credential: "#", color: "#EA4335", featured: false },
    { title: "أساسيات الرسم للتحريك", issuer: "Yanfaa", logo: "Y", date: "2024", credential: "https://drive.google.com/file/d/1hiKbUNzPDkijNq0uGnvULbRdv9Ffzh4o/view?usp=drive_link", color: "#8aa0ff", featured: false },
    { title: "Reels From Scratch To Screen", issuer: "Yanfaa", logo: "Y", date: "2024", credential: "https://drive.google.com/file/d/1r9Xel3dTGHLS72E30oFYT7w0-_EnIVNY/view?usp=drive_link", color: "#8aa0ff", featured: false }
  ],

  // icon: design | video | ads
  services: [
    { icon: "design", title: "تصميم السوشيال ميديا", desc: "بوستات وكاروسيل وستوريز بهوية موحّدة، ليظهر حسابك كعلامة تجارية واحدة.", main: true },
    { icon: "video",  title: "مونتاج الريلز والشورتس", desc: "قصّات نظيفة وكابشن وإيقاع مصمَّم لأول ثلاث ثوانٍ وآخر عشر." },
    { icon: "ads",    title: "إعلانات ميتا (ميديا باير)", desc: "إعداد Pixel والكتالوج وهيكل الحملات بشكل صحيح، وتسميات واضحة لتسهل قراءة النتائج." }
  ],

  ui: {
    marquee: ["تصميم سوشيال","مونتاج ريلز","إعلانات ميتا","فوتوشوب","بريمير برو","تسويق إبداعي"],
    tap: "اضغط للتشغيل", cam: "إعدادات الكاميرا فقط", cred: "عرض الشهادة ↗",
    contactSub: "أقيم في {loc}. أرسل لي ما تحتاجه وموعدك المطلوب، وأرد بسرعة.",
    subject: "استفسار عن مشروع", sound: "اضغط لتشغيل الصوت", soundOn: "الصوت يعمل", email: "إيميل",
    waText: "مرحباً حسام، أود مناقشة مشروع."
  },
  display: {
    showReels: true,
    showVideoSection: true,
    showDesignSection: true,
    showCertificates: true,
    showServices: true,
  },
};

(function applyTheme() {
  const r = document.documentElement.style, t = CONFIG.theme;
  r.setProperty("--accent", t.accent);        r.setProperty("--accent-light", t.accentLight);
  r.setProperty("--accent-glow", t.accentGlow); r.setProperty("--bg", t.bg);
  r.setProperty("--bg-card", t.bgCard);       r.setProperty("--bg-card-hover", t.bgCardHover);
  r.setProperty("--surface", t.surface);      r.setProperty("--border", t.border);
  r.setProperty("--text-primary", t.textPrimary); r.setProperty("--text-secondary", t.textSecondary);
  r.setProperty("--text-muted", t.textMuted);
})();
