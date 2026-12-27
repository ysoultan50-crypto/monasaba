window.DESIGNS_ALL=window.DESIGNS_ALL||{};
/* birthday-curtain */
window.DESIGNS_ALL["birthday-curtain"]=(function(){
window.DESIGN = {
  look: {
    title: "ستارة حمراء",
    vars: { "--bg":"#140A0C","--ink":"#FFF3E6","--muted":"#C9AFA6","--accent":"#E4BE7B","--accent2":"#B0362F",
            "--card":"#F8EFE1","--cardInk":"#2C1B14","--radius":"16px","--font":"'El Messiri',serif" },
    motion: "fade", grain: true
  },
  data: {
    kicker: "الستارة بتتفتح على واحد بس",
    title: "الليلة ليلتك",
    sub: "اقعد في النص.. العرض كله عنك.",
    hint: "دوس والستارة تتفتح",
    messageTitle: "قبل ما تبدأ",
    body: [
      "في ناس بتعدّي في حياتنا، وفي ناس بتعمل الفرق.",
      "إنت من التانيين، ومش محتاج حد يقولك.",
      "النهاردة بنحتفل بيك، وبالسنة اللي جاية كمان."
    ],
    sign: "— كلنا",
    photos: [
      { src:"../../assets/img/ex/9035381.webp", alt:"بنت بتحضن أمها", title:"الحضن اللي بيفضل", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/36799066.webp", alt:"عيلة مجتمعة على سفرة", title:"سفرة العيلة", date:"كل خميس" },
      { src:"../../assets/img/ex/7872454.webp", alt:"قعدة في كافيه", title:"قهوتنا", date:"٢٠٢٤" }
    ],
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta: "اطفّي الشمعة",
    cta2: "يلا بينا"
  },
  sections: ["curtain","message","photos","wish","final"],
  final: { title: "كل سنة وإنت بخير", sub: "وعقبال سنين كتير كلها فرح." }
};

return window.DESIGN;
})();

/* birthday-game */
window.DESIGNS_ALL["birthday-game"]=(function(){
window.DESIGN = {
  look: {
    title: "شاشة لعبة",
    vars: { "--bg":"#080A08","--ink":"#C8F7C8","--muted":"#7FA57F","--accent":"#8CE38C","--accent2":"#E4BE7B",
            "--card":"#0F160F","--cardInk":"#C8F7C8","--radius":"6px","--font":"'El Messiri',serif" },
    motion: "fade", grain: false
  },
  data: {
    line1: "> LOADING MEMORIES...",
    line2: "> 1 PLAYER   ·   3 LIVES   ·   ∞ حب",
    press: "PRESS START",
    title: "LEVEL UP",
    hint: "دوس على الشاشة",
    messageTitle: "رسالة من المطوّر",
    body: [
      "اللعبة دي اتصممت لشخص واحد بس.",
      "كل level عدّيته كان بيصعب، وإنت كسبته.",
      "السنادي level جديد، وإنت جاهز له."
    ],
    sign: "— GAME MASTER",
    photos: [
      { src:"../../assets/img/ex/7872454.webp", alt:"كافيه", title:"SAVE POINT 1", date:"٢٠٢٤" },
      { src:"../../assets/img/ex/36799066.webp", alt:"سفرة", title:"SAVE POINT 2", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/41548304.webp", alt:"بحر", title:"SAVE POINT 3", date:"٢٠٢٣" }
    ],
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta: "اطفّي الشمعة",
    cta2: "CONTINUE"
  },
  sections: ["game","message","photos","wish","final"],
  final: { title: "GAME ON", sub: "سنة جديدة، وإنت لسه أقوى لاعب." }
};

return window.DESIGN;
})();

/* birthday-gift */
window.DESIGNS_ALL["birthday-gift"]=(function(){
window.DESIGN = {
  look: {
    title: "صندوق هدايا",
    vars: { "--bg":"#12100E","--ink":"#FFF7EC","--muted":"#CBB49B","--accent":"#E8A05C","--accent2":"#7FBFA8",
            "--card":"#FFF6E8","--cardInk":"#3A2A18","--radius":"22px","--font":"'El Messiri',serif" },
    motion: "scale", grain: false
  },
  data: {
    kicker: "في حاجة مستنياك",
    title: "افتح.. مش هتندم",
    sub: "العلبة صغيرة، بس اللي جواها مش صغير.",
    hint: "دوس على العلبة",
    messageTitle: "الهدية الحقيقية",
    body: [
      "مش هقدر أغلّف السنادي حاجة تساوي إنت.",
      "بس أقدر أقولك إن كل حاجة حلوة حصلت، إنت كنت فيها.",
      "كل سنة وإنت السبب إن البيت ده بيضحك."
    ],
    sign: "— بحبك",
    photos: [
      { src:"../../assets/img/ex/36799066.webp", alt:"عيلة مجتمعة", title:"لمّة", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/41548304.webp", alt:"البحر وقت الغروب", title:"يوم البحر", date:"٢٠٢٣" },
      { src:"../../assets/img/ex/7872454.webp", alt:"قهوة", title:"قهوة الصبح", date:"كل يوم" }
    ],
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta: "اطفّي الشمعة",
    cta2: "يلا"
  },
  sections: ["gift","photos","message","wish","final"],
  final: { title: "كل سنة وإنت أحلى", sub: "ويارب السنة الجاية أحلى من اللي فاتت." }
};

return window.DESIGN;
})();

/* birthday-magazine */
window.DESIGNS_ALL["birthday-magazine"]=(function(){
window.DESIGN = {
  look: {
    title: "غلاف مجلة",
    vars: { "--bg":"#0C0B09","--ink":"#F6EFE3","--muted":"#B6A691","--accent":"#E4BE7B","--accent2":"#8E2F3A",
            "--card":"#F7F1E4","--cardInk":"#241C14","--radius":"10px","--font":"'El Messiri',serif" },
    motion: "fade", grain: true
  },
  data: {
    mast: "LUVEMORA",
    tag: "THE ART OF MOMENTS",
    lines: ["العدد الخاص", "ملف كامل عنك"],
    kicker: "غلاف العدد",
    title: "أنت خبر السنة",
    sub: "مجلة كاملة عن أحلى واحد فينا.",
    hint: "دوس على الغلاف",
    photo: "../../assets/img/ex/14715889.webp",
    messageTitle: "كلمة التحرير",
    body: [
      "العدد ده مكتوب عن واحد بس: إنت.",
      "من غير إنت، كل الصفحات كانت هتفضل بيضا.",
      "كل سنة وإنت الخبر الحلو اللي بنستناه."
    ],
    sign: "— هيئة التحرير",
    photos: [
      { src:"../../assets/img/ex/9035381.webp", alt:"حضن", title:"صورة الغلاف", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/36799066.webp", alt:"سفرة", title:"تحقيق العدد", date:"العيلة" },
      { src:"../../assets/img/ex/7872454.webp", alt:"كافيه", title:"حديث المدينة", date:"٢٠٢٤" }
    ],
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta: "اطفّي الشمعة",
    cta2: "يلا"
  },
  sections: ["magazine","message","photos","wish","final"],
  final: { title: "عدد جديد كل سنة", sub: "وإنت غلافه على طول." }
};

return window.DESIGN;
})();

/* birthday-stars */
window.DESIGNS_ALL["birthday-stars"]=(function(){
window.DESIGN = {
  look: {
    title: "خريطة نجوم",
    vars: { "--bg":"#05070D","--ink":"#EAF0FF","--muted":"#93A2C0","--accent":"#9FC4FF","--accent2":"#E4BE7B",
            "--card":"#F3F6FF","--cardInk":"#101A2C","--radius":"18px","--font":"'El Messiri',serif" },
    motion: "fade", grain: false
  },
  data: {
    kicker: "في نجوم بتحكي عنك",
    title: "خط النجوم اللي شكلك",
    sub: "دوس والنجوم توصل لبعضها.",
    hint: "دوس والنجوم توصل",
    points: "28,190 88,128 150,160 205,72 268,120 332,44",
    messageTitle: "حاجة عن النجوم",
    body: [
      "النجوم بعيدة، بس إحنا شايفينها.",
      "وإنت بعيد عن العين قريب من القلب، حاجة كده.",
      "كل سنة وإنت النجمة اللي بنهتدي بيها."
    ],
    sign: "— اللي بيحبوك",
    photos: [
      { src:"../../assets/img/ex/41548304.webp", alt:"بحر وقت الغروب", title:"آخر النهار", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/9035381.webp", alt:"حضن", title:"حضن", date:"٢٠٢٥" },
      { src:"../../assets/img/ex/36799066.webp", alt:"لمة", title:"لمة", date:"كل جمعة" }
    ],
    text: "اطفّي الشمعة واطلب أمنيتك.",
    cta: "اطفّي الشمعة",
    cta2: "يلا"
  },
  sections: ["starmap","message","photos","wish","final"],
  final: { title: "كل سنة وإنت بخير", sub: "ونجومك تفضل مضيئة." }
};

return window.DESIGN;
})();
