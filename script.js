// Translation dictionaries
const translations = {
  fr: {
    nav_home: "Accueil",
    nav_about: "À Propos",
    nav_services: "Services",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",
    btn_appointment: "Prendre RDV",
    hero_subtitle: "Barber Code",
    hero_title: "Où chaque coupe est un chef-d'œuvre",
    hero_desc: "Expertise traditionnelle, style moderne.",
    about_tag: "À PROPOS DE NOUS",
    about_title: "Salon de coiffure professionnel",
    about_desc: "Depuis des années, Yassine Milano Barbershop se consacre à l'art de la coiffure masculine, alliant techniques intemporelles et style moderne. Fondé sur des traditions familiales, notre salon est devenu une communauté où les coupes expertes et le service exceptionnel se rencontrent.",
    stat_years: "ANNÉES D'EXPÉRIENCE",
    stat_products: "PRODUITS DE MARQUE",
    stat_barbers: "Barbiers Pros",
    stat_stories: "Histoires de Succès",
    stat_exp: "Années d'Expérience",
    stat_clients: "Clients Heureux",
    services_tag: "NOS SERVICES",
    services_title: "Prestations de Qualité",
    service1_title: "Coupe de Cheveux",
    service1_desc: "Coupes classiques et modernes adaptées à votre style.",
    service2_title: "Taille de Barbe",
    service2_desc: "Entretien et soin complet pour une barbe parfaite.",
    service3_title: "Rasage à l'ancienne",
    service3_desc: "Rasage traditionnel à la serviette chaude.",
    service4_title: "Soins du Visage",
    service4_desc: "Nettoyage et revitalisation de la peau.",
    portfolio_tag: "PORTFOLIO",
    portfolio_title: "Nos Réalisations",
    testimonials_tag: "TÉMOIGNAGES",
    testimonials_title: "Pourquoi nos clients nous choisissent",
    testimonial1_text: "\"Meilleure coupe que j'ai eue depuis des années. L'ambiance est top et le service est impeccable.\"",
    testimonial2_text: "\"Un souci du détail incroyable. On sent que ce sont de vrais passionnés. Je recommande vivement !\"",
    contact_tag: "NOUS CONTACTER",
    contact_title: "Prenez Rendez-vous",
    contact_location: "Localisation",
    contact_phone: "Téléphone",
    footer_desc: "Le salon où le style rencontre la tradition. Votre satisfaction est notre priorité.",
    footer_company: "Entreprise",
    footer_hours: "Horaires"
  },
  ar: {
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_services: "خدماتنا",
    nav_portfolio: "معرض الأعمال",
    nav_contact: "اتصل بنا",
    btn_appointment: "احجز موعد",
    hero_subtitle: "بربر كود",
    hero_title: "حيث كل قصة شعر هي تحفة فنية",
    hero_desc: "خبرة تقليدية، أسلوب عصري.",
    about_tag: "من نحن",
    about_title: "صالون حلاقة احترافي",
    about_desc: "منذ سنوات، يكرّس صالون ياسين ميلانو جهوده لفن الحلاقة الرجالية، حيث يجمع بين التقنيات الكلاسيكية والأسلوب العصري. تأسس على تقاليد عائلية عريقة، وأصبح صالوننا مجتمعاً يلتقي فيه الإتقان بالخدمة المتميزة.",
    stat_years: "سنوات الخبرة",
    stat_products: "منتجات أصلية",
    stat_barbers: "حلاقون محترفون",
    stat_stories: "قصص نجاح",
    stat_exp: "سنوات الخبرة",
    stat_clients: "عملاء سعداء",
    services_tag: "خدماتنا",
    services_title: "خدمات عالية الجودة",
    service1_title: "قص الشعر",
    service1_desc: "قصات كلاسيكية وعصرية تناسب أسلوبك.",
    service2_title: "تشذيب اللحية",
    service2_desc: "عناية كاملة للحصول على لحية مثالية.",
    service3_title: "الحلاقة التقليدية",
    service3_desc: "حلاقة تقليدية بالمنشفة الساخنة.",
    service4_title: "العناية بالبشرة",
    service4_desc: "تنظيف وتجديد حيوية البشرة.",
    portfolio_tag: "معرض الأعمال",
    portfolio_title: "أعمالنا",
    testimonials_tag: "آراء العملاء",
    testimonials_title: "لماذا يختارنا عملاؤنا",
    testimonial1_text: "\"أفضل قصة شعر حصلت عليها منذ سنوات. الأجواء رائعة والخدمة لا تشوبها شائبة.\"",
    testimonial2_text: "\"اهتمام مذهل بالتفاصيل. تشعر أنهم شغوفون حقاً بعملهم. أنصح بشدة!\"",
    contact_tag: "تواصل معنا",
    contact_title: "احجز موعدك",
    contact_location: "الموقع",
    contact_phone: "الهاتف",
    footer_desc: "الصالون حيث يلتقي الأسلوب بالتقاليد. رضاكم هو أولويتنا.",
    footer_company: "الشركة",
    footer_hours: "أوقات العمل"
  }
};

let currentLang = "fr";

function setLanguage(lang) {
  currentLang = lang;
  var html = document.getElementById("main-html");

  // Set direction and lang attribute
  if (lang === "ar") {
    html.setAttribute("dir", "rtl");
    html.setAttribute("lang", "ar");
  } else {
    html.removeAttribute("dir");
    html.setAttribute("lang", "fr");
  }

  // Update all elements with data-key
  var elements = document.querySelectorAll("[data-key]");
  for (var i = 0; i < elements.length; i++) {
    var key = elements[i].getAttribute("data-key");
    if (translations[lang][key]) {
      elements[i].textContent = translations[lang][key];
    }
  }

  // Update toggle button text
  var toggle = document.getElementById("lang-toggle");
  toggle.textContent = lang === "ar" ? "Français" : "العربية";
}

// Language toggle
document.getElementById("lang-toggle").addEventListener("click", function () {
  setLanguage(currentLang === "fr" ? "ar" : "fr");
});
