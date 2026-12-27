window.DESIGNS_ALL=window.DESIGNS_ALL||{};
/* birthday-album */
window.DESIGNS_ALL["birthday-album"]=(function(){
window.DESIGN = {
  look: {
    title: "عيد ميلاد ألبوم",
    vars: { "--bg":"#F4EDE2","--ink":"#2B2219","--muted":"#6B5B49","--accent":"#9B6B3F","--accent2":"#C08A57",
            "--card":"#FFFDF8","--cardInk":"#2B2219","--radius":"10px","--font":"'El Messiri',serif" },
    motion: "slide", grain: false, music: "../../assets/music/birthday.mp3"
  },
  data: {
    messageTitle: "سنة كاملة في صور",
    introTitle: "ألبوم سنة كاملة",
    title: "ألبوم سنة كاملة",
    sub: "كل صورة فيها يوم من أيامنا.",
    photos: [
      { src:"../../assets/img/ex/36799066.webp", alt:"عيلة مجتمعة على سفرة أكل" },
      { src:"../../assets/img/ex/9035381.webp", alt:"بنت بتحضن أمها" },
      { src:"../../assets/img/ex/7872454.webp", alt:"اتنين قاعدين في كافيه" },
      { src:"../../assets/img/ex/41548304.webp", alt:"موج البحر وقت الغروب" },
      { src:"../../assets/img/ex/16451226.webp", alt:"ناس ماشية على كورس النيل" },
      { src:"../../assets/img/ex/14715889.webp", alt:"إيدين بتحمل ألبوم صور" }
    ],
    layout: "grid",
    cta: "اقرأ الرسالة",
    body: [
      "الألبوم ده مش صور وبس، ده سنة كاملة من أيامنا.",
      "كل صورة ليها حكاية، وكل حكاية فيها ناس بنحبهم.",
      "كل سنة وإنت الحكاية الحلوة في وسط كل ده."
    ],
    sign: "— من كلنا",
    text: "خد نفس، واطلب حاجة حلوة للسنة الجاية.",
    cta2: "يلا"
  },
  sections: ["intro","photos","message","wish","final"],
  final: { title: "كل سنة وإنت بخير", sub: "والألبوم لسه فيه صفحات فاضية كتير." }
};

return window.DESIGN;
})();

/* birthday-nature */
window.DESIGNS_ALL["birthday-nature"]=(function(){
window.DESIGN = {
  look: {
    title: "عيد ميلاد — ورد",
    vars: { "--bg":"#0E1410","--ink":"#F1F5EF","--muted":"#9FB3A3","--accent":"#D9B36C","--accent2":"#7FB08A",
            "--card":"#14201A","--cardInk":"#EFF5EF","--radius":"20px","--font":"'El Messiri',serif" },
    motion: "fade", grain: true, music: "../../assets/music/birthday.mp3"
  },
  data: {
    messageTitle: "كلام من القلب",
    introTitle: "كل سنة وإنت أحلى حاجة في الحديقة",
    kicker: "بوكيه ورد",
    sub: "ورد بلون الصبح، وكلام من القلب.", cta: "افتح",
    body: [
      "في ناس زي الورد: مش بيحتاجوا يتكلموا عشان يغيروا يوم حد.",
      "إنت واحدة من الناس دي.",
      "كل سنة وإنت بخير، وربنا يخليكي."
    ],
    sign: "— مريم",
    photos: [
      { src:"../../assets/img/ex/9035381.webp", alt:"بنت بتحضن أمها", title:"حضن", date:"" },
      { src:"../../assets/img/ex/16451226.webp", alt:"ناس ماشية على كورس النيل وقت الغروب", title:"الغروب", date:"" },
      { src:"../../assets/img/ex/36799066.webp", alt:"عيلة مجتمعة على سفرة أكل", title:"سفرة العيلة", date:"" }
    ],
    text: "أطفئي الشمعة واطلبي أمنيتك.",
    cta2: "خلصت"
  },
  sections: ["intro","message","photos","wish","final"],
  final: { title: "كل سنة وإنت بخير", sub: "وزي الورد.. تفضلي منورة." }
};

return window.DESIGN;
})();

/* birthday-playful */
window.DESIGNS_ALL["birthday-playful"]=(function(){
window.DESIGN = {
  look: {
    title: "عيد ميلاد مرح",
    vars: { "--bg":"#12100E","--ink":"#FFF6E9","--muted":"#C8B39A","--accent":"#FF9F5A","--accent2":"#5FD3C4",
            "--card":"#FFF3E2","--cardInk":"#3A2A18","--radius":"22px","--font":"'El Messiri',serif" },
    motion: "scale", grain: false, music: "../../assets/music/birthday.mp3"
  },
  data: {
    messageTitle: "حاجات بسيطة بتفرحنا",
    introTitle: "كل سنة وإنت أحلى",
    kicker: "مفاجأة", title: "كل سنة وإنت أحلى", title2: "حاجة في حياتنا",
    sub: "دوس وافتح.. في حاجات مستنياك جوه.", cta: "يلا نبدأ 🎉",
    photos: [
      { src:"../../assets/img/ex/36799066.webp", alt:"عيلة مجتمعة على سفرة أكل", title:"سفرة العيلة", date:"كل خميس" },
      { src:"../../assets/img/ex/9035381.webp", alt:"بنت بتحضن أمها", title:"حضن بيفضل في الذاكرة", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/7872454.webp", alt:"اتنين قاعدين في كافيه", title:"قهوتنا", date:"٢٠٢٤" },
      { src:"../../assets/img/ex/41548304.webp", alt:"موج البحر وقت الغروب", title:"يوم البحر", date:"٢٠٢٣" }
    ],
    title: "حاجات بسيطة بتفرحنا",
    body: [
      "السنة اللي فاتت كانت فيها حاجات كتير، بس وجودك هو الحاجة الحلوة اللي فيها.",
      "كل سنة بنكبر سوا، وكل سنة بنضحك على نفس الحكايات تاني.",
      "النهاردة يومك، وكلنا مستنيين نحتفل بيك."
    ],
    sign: "— كلنا",
    cta: "كمّل",
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta2: "اتمنيت؟ يلا"
  },
  sections: ["intro","photos","message","wish","final"],
  final: { title: "كل سنة وإنت بخير", sub: "وعقبال سنين كتير كلها فرح." }
};

return window.DESIGN;
})();

/* birthday-quiet */
window.DESIGNS_ALL["birthday-quiet"]=(function(){
window.DESIGN = {
  look: {
    title: "عيد ميلاد هادي",
    vars: { "--bg":"#0A0A0B","--ink":"#EAE6E0","--muted":"#8C8681","--accent":"#C9B79A","--accent2":"#8A7B66",
            "--card":"#111214","--cardInk":"#EAE6E0","--radius":"6px","--font":"'Amiri',serif" },
    motion: "fade", grain: true, music: "../../assets/music/wedding.mp3"
  },
  data: {
    messageTitle: "كلام مش بيتقال كل يوم",
    title: "كلام مش بيتقال كل يوم",
    body: [
      "مش هقول كلام كبير. هقول حاجة واحدة: إنت من الحاجات القليلة اللي بتخلي الدنيا أرحم.",
      "ساعات بنفتكر إن الناس اللي جانبنا عارفين إننا بنحبهم. غالبًا مش عارفين.",
      "فالنهاردة قلت أقولها بصراحة، من غير لف ودوران."
    ],
    sign: "— مني",
    cta: "كمّل",
    photos: [
      { src:"../../assets/img/ex/14715889.webp", alt:"إيدين بتحمل ألبوم صور قديم", title:"صور قديمة", date:"" },
      { src:"../../assets/img/ex/16451226.webp", alt:"ناس ماشية على كورس النيل وقت الغروب", title:"مشية النيل", date:"" },
      { src:"../../assets/img/ex/9035381.webp", alt:"بنت بتحضن أمها", title:"حضن", date:"" }
    ],
    text: "أمنية واحدة، وبس.",
    cta2: "خلصت"
  },
  sections: ["message","photos","wish","final"],
  final: { title: "كل سنة وإنت طيب", sub: "ومهما كبرنا، هفضل أشوفك زي أول يوم." }
};

return window.DESIGN;
})();
