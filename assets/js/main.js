/* =========================================================
   IZEM — Interactions & bilingualisme (FR / AR)
   ========================================================= */
(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. Dictionnaire
     --------------------------------------------------------- */
  const dict = {
    fr: {
      'meta.title': 'Izem — Charbon de coco premium | 1 kg, 2 h de braise, sans odeur',
      'meta.desc': 'Charbon de noix de coco Izem : briquettes 100 % coco pressées sans additif chimique, 7 500 kcal/kg, 1,8 % de cendres, 2 h de combustion. Boîte de 1 kg. Commande directe en ligne, livraison au Maroc.',

      'a11y.skip': 'Aller au contenu',
      'a11y.menuOpen': 'Ouvrir le menu',
      'a11y.menuClose': 'Fermer le menu',
      'a11y.langToAr': 'Passer en arabe',
      'a11y.langToFr': 'Passer en français',

      'nav.brandSub': 'Charbon de coco',
      'nav.story': 'La marque',
      'nav.product': 'Le produit',
      'nav.analysis': 'Analyse',
      'nav.formats': 'Formats',
      'nav.faq': 'FAQ',
      'nav.cta': 'Commander',

      'hero.kicker': 'Charbon de noix de coco — Indonésie',
      'hero.title': 'Le charbon de coco,<br><em>élevé au rang d’art.</em>',
      'hero.lead': 'Briquettes 100 % coco, pressées sans additif chimique. Deux heures de braise stable, sans odeur acre — pour la chicha, le barbecue et l’encens.',
      'hero.cta1': 'Commander maintenant',
      'hero.cta2': 'Découvrir le produit',
      'hero.meta1': '1 kg',
      'hero.meta2': '120 briquettes',
      'hero.meta3': '20 × 20 × 20 mm',
      'hero.stat1l': 'de combustion',
      'hero.stat2l': 'kcal / kg',
      'hero.stat3l': 'de cendres',
      'hero.stat4l': 'noix de coco',

      'marquee.1': '100 % noix de coco',
      'marquee.2': 'Sans additif',
      'marquee.3': 'Sans odeur',
      'marquee.4': '2 h de braise',
      'marquee.5': 'Faible cendre',
      'marquee.6': 'Produit d’Indonésie',

      'story.kicker': 'La marque',
      'story.title': 'Le coco, <em>rien d’autre.</em>',
      'story.p1': 'Izem naît d’une exigence simple : un charbon qui ne pardonne pas l’approximation. Les coques de noix de coco sont sélectionnées en Indonésie, carbonisées puis pressées sans additif chimique, jusqu’à obtenir une briquette dense, régulière, d’une constance absolue.',
      'story.p2': 'Aucun arôme ajouté, aucun liant. Seulement la braise — celle qui tient deux heures et laisse l’arôme s’exprimer.',
      'story.fact1t': 'Importé par',
      'story.fact1d': 'El Faraj de Commerce SARL — Casablanca',
      'story.fact2t': 'Origine',
      'story.fact2d': 'Indonésie',
      'story.fact3t': 'Conditionnement',
      'story.fact3d': 'Boîte de 1 kg',
      'story.sign': 'Izem — Casablanca',

      'adv.kicker': 'Les avantages',
      'adv.title': 'Ce qui fait <em>la différence.</em>',
      'adv.1t': 'Deux heures de constance',
      'adv.1d': 'Une combustion régulière qui ne faiblit pas. Plus besoin de rallumer au milieu d’une session.',
      'adv.2t': 'Chaleur maîtrisée',
      'adv.2d': '7 500 kcal/kg pour une chaleur homogène, du premier cube au dernier.',
      'adv.3t': 'Ni odeur, ni fumée acre',
      'adv.3d': 'Aucun goût parasite. Seul l’arôme du tabac, du grill ou du bakhour s’exprime.',
      'adv.4t': 'Une matière pure',
      'adv.4d': '100 % coque de coco, sans additif chimique. Des cendres réduites à 1,8–2 %.',

      'spec.kicker': 'Analyse',
      'spec.title': 'Des chiffres, <em>pas des promesses.</em>',
      'spec.lead': 'Valeurs mesurées sur nos lots. De légères variations peuvent apparaître selon la carbonisation.',
      'spec.colA': 'Paramètres',
      'spec.colB': 'Résultats',
      'spec.r1': 'Cendres',
      'spec.r2': 'Carbone fixe',
      'spec.r3': 'Matières volatiles',
      'spec.r4': 'Pouvoir calorifique',
      'spec.r5': 'Durée de combustion',
      'spec.r5v': '2 h minimum',
      'spec.charTitle': 'Fiche technique',
      'spec.c1l': 'Dimensions',
      'spec.c2l': 'Pièces',
      'spec.c2v': '120 par kilo',
      'spec.c3l': 'Poids net',
      'spec.c4l': 'Origine',
      'spec.c4v': 'Indonésie',
      'spec.c5l': 'Conditionnement',
      'spec.c5v': 'Boîte',
      'spec.c6l': 'Conservation',
      'spec.c6v': 'Au sec',
      'spec.note': 'Briquettes pressées, sans additif chimique. Contrôle visuel de chaque lot avant conditionnement.',

      'pack.kicker': 'Le conditionnement',
      'pack.title': 'Une boîte <em>à la hauteur.</em>',
      'pack.lead': 'Noir profond, lion doré, filets d’or : le pack Izem est pensé comme un objet. Chaque panneau porte l’essentiel — origine, analyse, sécurité, usages — en français et en arabe.',
      'pack.cap1': 'Face avant — lion doré, poids net et nombre de pièces.',
      'pack.cap2': 'Dos — analyse, sécurité et coordonnées de l’importateur.',
      'pack.cap3': 'Avantages — les quatre promesses du produit, en deux langues.',
      'pack.cap4': 'Utilisations — chicha, barbecue, encens.',
      'pack.alt1': 'Face avant de la boîte Izem Coconut Charcoal',
      'pack.alt2': 'Dos de la boîte Izem : analyse et sécurité',
      'pack.alt3': 'Panneau avantages de la boîte Izem',
      'pack.alt4': 'Panneau utilisations de la boîte Izem',
      'pack.tab1': 'Face',
      'pack.tab2': 'Dos',
      'pack.tab3': 'Avantages',
      'pack.tab4': 'Utilisations',
      'pack.note': 'QR code vers izem.store — informations produit, traçabilité et contact direct.',

      'formats.kicker': 'Les formats',
      'formats.title': 'Trois formats, <em>une même exigence.</em>',
      'formats.lead': 'Tous conditionnés en boîte de 1 kg, briquettes de 20 × 20 × 20 mm. Choisissez le nombre de cubes adapté à votre usage.',
      'formats.cubes': 'briquettes',
      'formats.meta': '1 kg · 20 × 20 × 20 mm',
      'formats.c1n': '72',
      'formats.c1d': 'Le format découverte, pour les sessions occasionnelles.',
      'formats.c2n': '96',
      'formats.c2d': 'Le bon équilibre entre durée et régularité.',
      'formats.c3n': '120',
      'formats.c3d': 'Le format de référence : plus de cubes, plus de sessions.',
      'formats.choose': 'Choisir ce format',
      'formats.badge': 'Best-seller',
      'formats.note': 'Tarifs dégressifs pour les cafés, lounges et revendeurs. Livraison partout au Maroc — conditions confirmées sur WhatsApp.',

      'uses.kicker': 'Les usages',
      'uses.title': 'Trois façons <em>de l’aimer.</em>',
      'uses.1t': 'Chicha',
      'uses.1d': 'Une braise propre et durable. La chaleur reste stable, l’arôme du tabac reste intact, la session ne s’interrompt pas.',
      'uses.2t': 'Barbecue',
      'uses.2d': 'Une chaleur intense et régulière, sans fumée acre. Pour les grillades, les braisés et les cuissons longues.',
      'uses.3t': 'Encens & bakhour',
      'uses.3d': 'Une combustion lente et sans odeur parasite, pour diffuser le bakhour et les encens traditionnels.',

      'quote.text': 'La qualité et la sécurité,<br>pour votre confort.',
      'quote.note': 'À utiliser dans un lieu bien aéré. Tenir hors de portée des enfants.',

      'order.kicker': 'Commander',
      'order.title': 'Parlons de <em>votre commande.</em>',
      'order.lead': 'Particuliers, cafés-lounges, revendeurs : remplissez le formulaire. Votre commande nous parvient directement ; nous confirmons ensuite le tarif et la livraison.',
      'order.formTitle': 'Votre commande',
      'order.name': 'Nom complet',
      'order.namePh': 'Votre nom',
      'order.city': 'Ville',
      'order.cityPh': 'Casablanca',
      'order.phone': 'Téléphone / WhatsApp',
      'order.phonePh': '+212 6 61 10 77 44',
      'order.profile': 'Profil',
      'order.p1': 'Particulier',
      'order.p2': 'Café / lounge chicha',
      'order.p3': 'Revendeur / grossiste',
      'order.format': 'Format',
      'order.f72': '72 briquettes — 1 kg',
      'order.f96': '96 briquettes — 1 kg',
      'order.f120': '120 briquettes — 1 kg',
      'order.qty': 'Quantité (boîtes)',
      'order.msg': 'Message',
      'order.optional': '(optionnel)',
      'order.msgPh': 'Précisions, adresse de livraison, délai souhaité…',
      'order.error': 'Merci de renseigner votre nom, votre ville et un téléphone valide.',
      'order.submit': 'Envoyer ma commande',
      'order.sending': 'Envoi en cours…',
      'order.sendError': 'L’envoi a échoué. Réessayez, ou envoyez votre commande sur WhatsApp.',
      'order.doneKicker': 'Commande enregistrée',
      'order.doneTitle': 'Merci, c’est noté.',
      'order.doneText': 'Votre commande nous est parvenue. Nous vous contactons pour confirmer le tarif et la livraison.',
      'order.doneWa': 'Confirmer sur WhatsApp',
      'order.doneNew': 'Nouvelle commande',
      'order.hours': 'Réponse sous 24 h ouvrées — lundi au samedi.',
      'order.summary': 'Votre sélection',
      'order.sumProduct': 'Produit',
      'order.sumFormat': 'Format',
      'order.sumQty': 'Quantité',
      'order.sumWeight': 'Poids total',
      'order.sumNote': 'Tarif et livraison confirmés par téléphone ou WhatsApp. Aucun paiement en ligne.',
      'order.wa': 'Discuter sur WhatsApp',
      'order.addr': '64, rue Abdellah El Mediouini — Casablanca',

      'faq.kicker': 'Questions',
      'faq.title': 'Tout savoir, <em>avant la braise.</em>',
      'faq.q1': 'Comment allumer les briquettes ?',
      'faq.a1': 'Allumez un allume-charbon ou une source de chaleur périphérique, puis laissez les briquettes prendre sur les bords pendant 10 à 15 minutes. Elles sont prêtes lorsque la cendre grise recouvre les faces.',
      'faq.q2': 'Combien de temps brûlent-elles ?',
      'faq.a2': 'Deux heures minimum dans des conditions normales. Avec un bon tirage, la braise peut tenir plus longtemps.',
      'faq.q3': 'Est-ce vraiment sans odeur ?',
      'faq.a3': 'Aucun additif, aucun liant, aucun arôme n’est ajouté. À l’allumage, une légère odeur de coco peut se manifester ; elle disparaît dès que la braise est formée.',
      'faq.q4': 'Livrez-vous partout au Maroc ?',
      'faq.a4': 'Oui. Les délais et les frais sont confirmés sur WhatsApp selon votre ville et le volume commandé.',
      'faq.q5': 'Proposez-vous des tarifs revendeurs ?',
      'faq.a5': 'Oui, les tarifs sont dégressifs pour les cafés, lounges et revendeurs. Indiquez votre profil dans le formulaire de commande.',
      'faq.q6': 'D’où vient le produit ?',
      'faq.a6': 'Les briquettes sont fabriquées en Indonésie et importées par El Faraj de Commerce SARL, Casablanca.',
      'faq.q7': 'Quelles précautions prendre ?',
      'faq.a7': 'Utilisez toujours dans un lieu bien aéré, jamais dans un espace fermé : la combustion dégage du monoxyde de carbone. Tenir hors de portée des enfants et conserver au sec.',

      'footer.tag': 'Charbon de noix de coco — Casablanca, Maroc.',
      'footer.imported': 'Importé par El Faraj de Commerce SARL.',
      'footer.explore': 'Explorer',
      'footer.contact': 'Contact',
      'footer.info': 'Informations',
      'footer.legal1': 'Mentions légales',
      'footer.legal2': 'Confidentialité',
      'footer.rights': 'Tous droits réservés.',
      'footer.built': 'Conçu à Casablanca.',

      'bar.qty': '120 briquettes',
      'bar.product': 'Izem · 1 kg'
    },

    ar: {
      'meta.title': 'إيزم — فحم جوز الهند الفاخر | 1 كغ، ساعتان من الجمر، دون رائحة',
      'meta.desc': 'فحم جوز الهند إيزم: قوالب 100٪ من قشرة جوز الهند مضغوطة دون إضافات كيميائية، 7 500 كيلو كالوري/كغ، رماد 1,8٪، احتراق ساعتين. علبة 1 كغ. اطلب مباشرة، والتوصيل في المغرب.',

      'a11y.skip': 'انتقل إلى المحتوى',
      'a11y.menuOpen': 'فتح القائمة',
      'a11y.menuClose': 'إغلاق القائمة',
      'a11y.langToAr': 'التحويل إلى العربية',
      'a11y.langToFr': 'التحويل إلى الفرنسية',

      'nav.brandSub': 'فحم جوز الهند',
      'nav.story': 'العلامة',
      'nav.product': 'المنتج',
      'nav.analysis': 'التحليل',
      'nav.formats': 'الأحجام',
      'nav.faq': 'الأسئلة',
      'nav.cta': 'اطلب الآن',

      'hero.kicker': 'فحم جوز الهند — إندونيسيا',
      'hero.title': 'فحم جوز الهند،<br><em>في أرقى صوره.</em>',
      'hero.lead': 'قوالب فحم 100٪ من قشرة جوز الهند، مضغوطة دون أي إضافة كيميائية. ساعتان من الجمر الثابت، دون رائحة نفّاذة — للشيشة والشواء والبخور.',
      'hero.cta1': 'اطلب الآن',
      'hero.cta2': 'اكتشف المنتج',
      'hero.meta1': '1 كغ',
      'hero.meta2': '120 قطعة',
      'hero.meta3': '20 × 20 × 20 مم',
      'hero.stat1l': 'مدة الاحتراق',
      'hero.stat2l': 'كيلو كالوري / كغ',
      'hero.stat3l': 'نسبة الرماد',
      'hero.stat4l': 'جوز هند طبيعي',

      'marquee.1': '100٪ جوز الهند',
      'marquee.2': 'دون إضافات',
      'marquee.3': 'دون رائحة',
      'marquee.4': 'ساعتان من الجمر',
      'marquee.5': 'رماد قليل',
      'marquee.6': 'منتج إندونيسي',

      'story.kicker': 'العلامة',
      'story.title': 'جوز الهند، <em>لا شيء سواه.</em>',
      'story.p1': 'وُلدت إيزم من شرط واحد بسيط: فحم لا يقبل التنازلات. تُنتقى قشور جوز الهند في إندونيسيا، ثم تُفحَّم وتُضغط دون أي إضافة كيميائية، حتى تصبح القطعة كثيفة ومنتظمة وثابتة الجودة تمامًا.',
      'story.p2': 'لا نكهات مضافة، ولا مواد رابطة. فقط الجمر — الذي يدوم ساعتين ويترك النكهة تتكلم.',
      'story.fact1t': 'المستورد',
      'story.fact1d': 'شركة الفرج للتجارة ش.م.م — الدار البيضاء',
      'story.fact2t': 'المنشأ',
      'story.fact2d': 'إندونيسيا',
      'story.fact3t': 'التعبئة',
      'story.fact3d': 'علبة 1 كغ',
      'story.sign': 'إيزم — الدار البيضاء',

      'adv.kicker': 'المزايا',
      'adv.title': 'ما يصنع <em>الفرق.</em>',
      'adv.1t': 'ساعتان من الثبات',
      'adv.1d': 'احتراق منتظم لا يخبو. لا حاجة لإعادة الإشعال في منتصف الجلسة.',
      'adv.2t': 'حرارة محسوبة',
      'adv.2d': '7 500 كيلو كالوري/كغ لحرارة متجانسة، من أول قطعة إلى آخرها.',
      'adv.3t': 'لا رائحة ولا دخان لاذع',
      'adv.3d': 'لا طعم غريب. تبقى نكهة التبغ أو الشواء أو البخور وحدها.',
      'adv.4t': 'مادة نقية',
      'adv.4d': '100٪ قشرة جوز الهند، دون إضافات كيميائية. رماد لا يتجاوز 1,8–2٪.',

      'spec.kicker': 'التحليل',
      'spec.title': 'أرقام، <em>لا وعود.</em>',
      'spec.lead': 'قيم مقاسة على دفعاتنا. قد تظهر اختلافات طفيفة حسب عملية التفحيم.',
      'spec.colA': 'المعايير',
      'spec.colB': 'النتائج',
      'spec.r1': 'الرماد',
      'spec.r2': 'الكربون الثابت',
      'spec.r3': 'المواد المتطايرة',
      'spec.r4': 'القيمة الحرارية',
      'spec.r5': 'مدة الاحتراق',
      'spec.r5v': 'ساعتان كحد أدنى',
      'spec.charTitle': 'البطاقة التقنية',
      'spec.c1l': 'الأبعاد',
      'spec.c2l': 'القطع',
      'spec.c2v': '120 لكل كيلو',
      'spec.c3l': 'الوزن الصافي',
      'spec.c4l': 'المنشأ',
      'spec.c4v': 'إندونيسيا',
      'spec.c5l': 'التعبئة',
      'spec.c5v': 'علبة',
      'spec.c6l': 'التخزين',
      'spec.c6v': 'مكان جاف',
      'spec.note': 'قوالب مضغوطة دون إضافات كيميائية. فحص بصري لكل دفعة قبل التعبئة.',

      'pack.kicker': 'التغليف',
      'pack.title': 'علبة <em>بمستوى المنتج.</em>',
      'pack.lead': 'أسود عميق، أسد ذهبي، وإطارات من الذهب: علبة إيزم مصممة كقطعة، لا كمجرد غلاف. كل وجه يحمل الأساسيات — المنشأ، التحليل، السلامة، الاستخدامات — بالفرنسية والعربية.',
      'pack.cap1': 'الوجه الأمامي — الأسد الذهبي، الوزن الصافي وعدد القطع.',
      'pack.cap2': 'الظهر — التحليل، السلامة وبيانات المستورد.',
      'pack.cap3': 'المزايا — أربعة وعود، بالفرنسية والعربية.',
      'pack.cap4': 'الاستخدامات — الشيشة، الشواء والبخور.',
      'pack.alt1': 'الوجه الأمامي لعلبة إيزم',
      'pack.alt2': 'ظهر علبة إيزم: التحليل والسلامة',
      'pack.alt3': 'وجه المزايا في علبة إيزم',
      'pack.alt4': 'وجه الاستخدامات في علبة إيزم',
      'pack.tab1': 'الأمام',
      'pack.tab2': 'الظهر',
      'pack.tab3': 'المزايا',
      'pack.tab4': 'الاستخدامات',
      'pack.note': 'رمز QR نحو izem.store — معلومات المنتج، التتبع والتواصل المباشر.',

      'formats.kicker': 'الأحجام',
      'formats.title': 'ثلاثة أحجام، <em>وشرط واحد.</em>',
      'formats.lead': 'جميعها في علبة 1 كغ، قوالب 20 × 20 × 20 مم. اختر عدد القطع المناسب لاستخدامك.',
      'formats.cubes': 'قطعة',
      'formats.meta': '1 كغ · 20 × 20 × 20 مم',
      'formats.c1n': '72',
      'formats.c1d': 'حجم البداية، للجلسات العرضية.',
      'formats.c2n': '96',
      'formats.c2d': 'التوازن الأفضل بين المدة والانتظام.',
      'formats.c3n': '120',
      'formats.c3d': 'الحجم المرجعي: قطع أكثر، جلسات أطول.',
      'formats.choose': 'اختر هذا الحجم',
      'formats.badge': 'الأكثر مبيعًا',
      'formats.note': 'أسعار تفضيلية للمقاهي والصالات والموزعين. التوصيل إلى جميع أنحاء المغرب — التفاصيل عبر واتساب.',

      'uses.kicker': 'الاستخدامات',
      'uses.title': 'ثلاث طرق <em>لتحبيبه.</em>',
      'uses.1t': 'الشيشة',
      'uses.1d': 'جمر نظيف وطويل الأمد. تبقى الحرارة ثابتة، وتبقى نكهة التبغ كاملة، ولا تنقطع الجلسة.',
      'uses.2t': 'الشواء',
      'uses.2d': 'حرارة قوية ومنتظمة، دون دخان لاذع. للمشويات والطبخ البطيء.',
      'uses.3t': 'البخور',
      'uses.3d': 'احتراق بطيء دون رائحة دخيلة، لنشر البخور والعطور التقليدية.',

      'quote.text': 'الجودة والأمان،<br>لراحتكم.',
      'quote.note': 'يُستخدم في مكان جيد التهوية. يُحفظ بعيدًا عن متناول الأطفال.',

      'order.kicker': 'اطلب',
      'order.title': 'لنتحدث عن <em>طلبك.</em>',
      'order.lead': 'أفراد، مقاهي وصالات، موزعون: املأ الاستمارة. يصلنا طلبك مباشرة، ثم نؤكد السعر والتوصيل.',
      'order.formTitle': 'طلبك',
      'order.name': 'الاسم الكامل',
      'order.namePh': 'اسمك',
      'order.city': 'المدينة',
      'order.cityPh': 'الدار البيضاء',
      'order.phone': 'الهاتف / واتساب',
      'order.phonePh': '+212 6 61 10 77 44',
      'order.profile': 'الصفة',
      'order.p1': 'فرد',
      'order.p2': 'مقهى / صالة شيشة',
      'order.p3': 'موزع / تاجر جملة',
      'order.format': 'الحجم',
      'order.f72': '72 قطعة — 1 كغ',
      'order.f96': '96 قطعة — 1 كغ',
      'order.f120': '120 قطعة — 1 كغ',
      'order.qty': 'الكمية (علب)',
      'order.msg': 'رسالة',
      'order.optional': '(اختياري)',
      'order.msgPh': 'تفاصيل، عنوان التوصيل، المدة المطلوبة…',
      'order.error': 'يرجى إدخال الاسم والمدينة ورقم هاتف صحيح.',
      'order.submit': 'أرسل طلبي',
      'order.sending': 'جارٍ الإرسال…',
      'order.sendError': 'فشل الإرسال. أعد المحاولة، أو أرسل طلبك عبر واتساب.',
      'order.doneKicker': 'تم تسجيل الطلب',
      'order.doneTitle': 'شكرًا، تم التسجيل.',
      'order.doneText': 'وصلنا طلبك. سنتواصل معك لتأكيد السعر والتوصيل.',
      'order.doneWa': 'التأكيد عبر واتساب',
      'order.doneNew': 'طلب جديد',
      'order.hours': 'الرد خلال 24 ساعة عمل — من الاثنين إلى السبت.',
      'order.summary': 'اختيارك',
      'order.sumProduct': 'المنتج',
      'order.sumFormat': 'الحجم',
      'order.sumQty': 'الكمية',
      'order.sumWeight': 'الوزن الإجمالي',
      'order.sumNote': 'السعر والتوصيل يُؤكدان عبر الهاتف أو واتساب. لا يوجد دفع إلكتروني.',
      'order.wa': 'تواصل عبر واتساب',
      'order.addr': '64، شارع عبد الله المديوني — الدار البيضاء',

      'faq.kicker': 'الأسئلة',
      'faq.title': 'كل ما تحتاج معرفته، <em>قبل الجمر.</em>',
      'faq.q1': 'كيف أشعل القوالب؟',
      'faq.a1': 'أشعل قطعة فحم أو مصدر حرارة على الأطراف، واترك القوالب تشتعل من 10 إلى 15 دقيقة. تصبح جاهزة عندما يغطي الرماد الرمادي أوجهها.',
      'faq.q2': 'كم تدوم؟',
      'faq.a2': 'ساعتان كحد أدنى في الظروف العادية. مع تيار هواء جيد، يمكن أن يدوم الجمر أطول.',
      'faq.q3': 'هل هي حقًا دون رائحة؟',
      'faq.a3': 'لا تُضاف أي مواد أو روابط أو نكهات. عند الإشعال قد تظهر رائحة خفيفة لجوز الهند، وتزول بمجرد تشكّل الجمر.',
      'faq.q4': 'هل توصلون إلى كل المغرب؟',
      'faq.a4': 'نعم. تُحدَّد المدة والتكلفة عبر واتساب حسب مدينتك وحجم الطلب.',
      'faq.q5': 'هل لديكم أسعار للموزعين؟',
      'faq.a5': 'نعم، الأسعار تفضيلية للمقاهي والصالات والموزعين. حدّد صفتك في الاستمارة.',
      'faq.q6': 'من أين يأتي المنتج؟',
      'faq.a6': 'تُصنع القوالب في إندونيسيا وتُستورد عبر شركة الفرج للتجارة ش.م.م، الدار البيضاء.',
      'faq.q7': 'ما الاحتياطات؟',
      'faq.a7': 'استخدمه دائمًا في مكان جيد التهوية، ولا تستخدمه في مكان مغلق: الاحتراق ينتج أول أكسيد الكربون. يُحفظ بعيدًا عن الأطفال وفي مكان جاف.',

      'footer.tag': 'فحم جوز الهند — الدار البيضاء، المغرب.',
      'footer.imported': 'مستورد من طرف شركة الفرج للتجارة ش.م.م.',
      'footer.explore': 'استكشف',
      'footer.contact': 'اتصل بنا',
      'footer.info': 'معلومات',
      'footer.legal1': 'المعلومات القانونية',
      'footer.legal2': 'الخصوصية',
      'footer.rights': 'جميع الحقوق محفوظة.',
      'footer.built': 'صُمم في الدار البيضاء.',

      'bar.qty': '120 قطعة',
      'bar.product': 'إيزم · 1 كغ'
    }
  };

  const WA_NUMBER = '212661107744';
  const STORAGE_KEY = 'izem-lang';

  /* Google Sheet — collez ici l’URL du Web App Apps Script (finissant par /exec).
     Voir google-sheet/README.md. Tant que cette valeur est vide, le formulaire
     continue d’ouvrir WhatsApp comme avant. */
  const SHEET_ENDPOINT = '';

  const SHEET_MIN_DELAY = 1200; // anti-spam : temps minimal avant envoi
  let formOpenedAt = Date.now();
  let lang = 'fr';

  /* ---------------------------------------------------------
     2. Éléments
     --------------------------------------------------------- */
  const docEl      = document.documentElement;
  const body       = document.body;
  const header     = $('#siteHead');
  const progress   = $('#progressBar');
  const burger     = $('#burger');
  const nav        = $('#nav');
  const form       = $('#orderForm');
  const formError  = $('#formError');
  const submitBtn  = $('#orderSubmit');
  const submitLbl  = submitBtn ? submitBtn.querySelector('span') : null;
  const fmtSelect  = $('#fFormat');
  const qtyInput   = $('#fQty');
  const sumFormat  = $('#sumFormat');
  const sumQty     = $('#sumQty');
  const sumWeight  = $('#sumWeight');
  const donePanel  = $('#orderDone');
  const doneRecap  = $('#doneRecap');
  const doneWa     = $('#doneWa');
  const doneNew    = $('#doneNew');
  const galleryImg = $('#galleryImg');
  const galleryCap = $('#galleryCap');
  const galleryMain = $('.gallery-main');
  const yearEl     = $('#year');

  let galCapKey = 'pack.cap1';
  let galAltKey = 'pack.alt1';

  /* ---------------------------------------------------------
     3. Traduction
     --------------------------------------------------------- */
  function t(key) {
    return (dict[lang] && dict[lang][key]) || (dict.fr[key] !== undefined ? dict.fr[key] : '');
  }

  function applyLanguage(next, persist = true) {
    lang = next === 'ar' ? 'ar' : 'fr';
    docEl.lang = lang;
    docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    body.classList.toggle('lang-ar', lang === 'ar');

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[lang][key] !== undefined) el.textContent = dict[lang][key];
    });
    $$('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (dict[lang][key] !== undefined) el.innerHTML = dict[lang][key];
    });
    $$('[data-i18n-ph]').forEach(el => {
      const key = el.dataset.i18nPh;
      if (dict[lang][key] !== undefined) el.placeholder = dict[lang][key];
    });

    $$('.lang-label').forEach(el => { el.textContent = lang === 'ar' ? 'FR' : 'AR'; });
    $$('.lang').forEach(btn => {
      btn.setAttribute('aria-label', lang === 'ar' ? t('a11y.langToFr') : t('a11y.langToAr'));
      btn.setAttribute('lang', lang === 'ar' ? 'fr' : 'ar');
    });

    const barProduct = $('.mobile-bar-info b');
    if (barProduct) barProduct.textContent = t('bar.product');

    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    updateSummary();
    updateGalleryCaption();
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* stockage indisponible */ }
    }
  }

  /* ---------------------------------------------------------
     4. Menu mobile
     --------------------------------------------------------- */
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? t('a11y.menuClose') : t('a11y.menuOpen'));
    }
  }

  if (burger) {
    burger.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  }
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) setMenu(false);
  });

  /* ---------------------------------------------------------
     5. Langue
     --------------------------------------------------------- */
  $$('.lang').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(lang === 'fr' ? 'ar' : 'fr'));
  });

  let stored = null;
  try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  if (stored === 'ar') applyLanguage('ar', false);
  else applyLanguage('fr', false);

  /* ---------------------------------------------------------
     6. Galerie
     --------------------------------------------------------- */
  function updateGalleryCaption() {
    if (!galleryCap) return;
    galleryCap.textContent = t(galCapKey);
    if (galleryImg) galleryImg.alt = t(galAltKey);
  }

  $$('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;
      $$('.thumb').forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      galCapKey = btn.dataset.capKey;
      galAltKey = btn.dataset.altKey;
      galleryMain.classList.add('is-fading');
      window.setTimeout(() => {
        galleryImg.src = btn.dataset.src;
        updateGalleryCaption();
        galleryMain.classList.remove('is-fading');
      }, reduceMotion ? 0 : 180);
    });
  });

  /* ---------------------------------------------------------
     7. FAQ
     --------------------------------------------------------- */
  $$('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const willOpen = !item.classList.contains('open');
      $$('.faq-item').forEach(i => {
        i.classList.remove('open');
        const q = $('.faq-q', i);
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     8. Commande + récapitulatif
     --------------------------------------------------------- */
  function clampQty() {
    let v = parseInt(qtyInput.value, 10);
    if (isNaN(v) || v < 1) v = 1;
    if (v > 99) v = 99;
    return v;
  }

  function updateSummary() {
    if (!fmtSelect) return;
    const label = (fmtSelect.selectedOptions[0]?.textContent || '').split('—')[0].trim();
    const qty = clampQty();
    const isAr = lang === 'ar';
    if (sumFormat) sumFormat.textContent = label;
    if (sumQty) {
      sumQty.textContent = isAr
        ? `${qty} علبة`
        : `${qty} boîte${qty > 1 ? 's' : ''}`;
    }
    if (sumWeight) sumWeight.textContent = `${qty} ${isAr ? 'كغ' : 'kg'}`;
  }

  fmtSelect?.addEventListener('change', updateSummary);
  qtyInput?.addEventListener('input', updateSummary);
  qtyInput?.addEventListener('blur', () => {
    qtyInput.value = String(clampQty());
    updateSummary();
  });

  $$('.choose').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.format;
      if (fmtSelect) {
        fmtSelect.value = value;
        updateSummary();
      }
      const target = $('#commander');
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (form) {
        form.classList.add('is-flash');
        window.setTimeout(() => form.classList.remove('is-flash'), 1400);
      }
    });
  });

  function buildOrderText(order) {
    const lines = lang === 'ar'
      ? [
          'مرحبًا إيزم،',
          'أرغب في طلب:',
          '• المنتج: Izem Coconut Charcoal 1 kg',
          `• الحجم: ${order.formatLabel}`,
          `• الكمية: ${order.qty} علبة`,
          `• الاسم: ${order.name}`,
          `• الهاتف: ${order.phone}`,
          `• المدينة: ${order.city}`,
          `• الصفة: ${order.profile}`
        ]
      : [
          'Bonjour Izem,',
          'Je souhaite commander :',
          '• Produit : Izem Coconut Charcoal 1 kg',
          `• Format : ${order.formatLabel}`,
          `• Quantité : ${order.qty} boîte${order.qty > 1 ? 's' : ''}`,
          `• Nom : ${order.name}`,
          `• Téléphone : ${order.phone}`,
          `• Ville : ${order.city}`,
          `• Profil : ${order.profile}`
        ];

    if (order.message) {
      lines.push(lang === 'ar' ? `• رسالة: ${order.message}` : `• Message : ${order.message}`);
    }
    return lines.join('\n');
  }

  function waUrl(text) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function setBusy(busy) {
    if (submitBtn) submitBtn.disabled = busy;
    if (submitLbl) submitLbl.textContent = busy ? t('order.sending') : t('order.submit');
    if (form) form.classList.toggle('is-busy', busy);
  }

  function showDone(order) {
    if (!donePanel) return;
    if (doneRecap) {
      doneRecap.textContent = '';
      const qtyLabel = lang === 'ar'
        ? `${order.qty} علبة`
        : `${order.qty} boîte${order.qty > 1 ? 's' : ''}`;
      [
        [t('order.sumFormat'), order.formatLabel],
        [t('order.sumQty'), qtyLabel],
        [t('order.name'), order.name],
        [t('order.phone'), order.phone]
      ].forEach(([label, value]) => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        const b = document.createElement('b');
        span.textContent = label;
        b.textContent = value;
        li.append(span, b);
        doneRecap.append(li);
      });
    }
    if (doneWa) doneWa.href = waUrl(order.text);
    if (form) form.hidden = true;
    donePanel.hidden = false;
    donePanel.focus?.();
    donePanel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const nameEl = $('#fName');
    const cityEl = $('#fCity');
    const phoneEl = $('#fPhone');
    const name = nameEl.value.trim();
    const city = cityEl.value.trim();
    const phone = phoneEl.value.trim();
    const digits = phone.replace(/\D/g, '');

    if (!name || !city || digits.length < 8) {
      if (formError) formError.hidden = false;
      (!name ? nameEl : !city ? cityEl : phoneEl).focus();
      return;
    }
    if (formError) formError.hidden = true;

    const profileEl = $('#fProfile');
    const order = {
      name,
      city,
      phone,
      profile: profileEl.selectedOptions[0]?.textContent.trim() || '',
      formatLabel: (fmtSelect.selectedOptions[0]?.textContent || '').split('—')[0].trim(),
      format: fmtSelect.value,
      qty: clampQty(),
      message: $('#fMsg').value.trim()
    };
    order.text = buildOrderText(order);

    /* Pas encore d’URL Google Sheet : comportement WhatsApp d’origine. */
    if (!SHEET_ENDPOINT) {
      window.open(waUrl(order.text), '_blank', 'noopener');
      return;
    }

    const honey = $('#fWebsite');
    if (honey && honey.value.trim()) return;
    if (Date.now() - formOpenedAt < SHEET_MIN_DELAY) return;

    setBusy(true);
    const payload = {
      name: order.name,
      phone: order.phone,
      city: order.city,
      profile: $('#fProfile').value,
      format: order.format,
      qty: order.qty,
      message: order.message,
      lang,
      page: location.href,
      ref: `IZ-${Date.now().toString(36).toUpperCase()}`,
      elapsed: Date.now() - formOpenedAt,
      website: ''
    };

    try {
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      setBusy(false);
      formOpenedAt = Date.now();
      showDone(order);
    } catch (err) {
      setBusy(false);
      if (formError) {
        formError.innerHTML = `${t('order.sendError')} ` +
          `<a href="${waUrl(order.text)}" target="_blank" rel="noopener">WhatsApp</a>`;
        formError.hidden = false;
      }
    }
  });

  doneNew?.addEventListener('click', () => {
    form?.reset();
    if (fmtSelect) fmtSelect.value = '120';
    if (formError) formError.hidden = true;
    updateSummary();
    if (donePanel) donePanel.hidden = true;
    if (form) form.hidden = false;
    formOpenedAt = Date.now();
    setBusy(false);
    form?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    $('#fName')?.focus();
  });

  ['#fName', '#fCity', '#fPhone'].forEach(sel => {
    $(sel)?.addEventListener('input', () => {
      if (formError) formError.hidden = true;
    });
  });

  /* ---------------------------------------------------------
     9. Compteurs
     --------------------------------------------------------- */
  const fmtFR = new Intl.NumberFormat('fr-FR', { useGrouping: false });

  function formatCount(value, decimals, group) {
    let str = value.toFixed(decimals).replace('.', ',');
    if (group) {
      const parts = str.split(',');
      parts[0] = Number(parts[0]).toLocaleString('fr-FR');
      str = parts.join(',');
    }
    return str;
  }

  const counters = $$('[data-count]');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const startCounters = () => {
      counters.forEach(el => {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const group = el.dataset.group === '1';
        const duration = 1400;
        let t0 = null;
        const step = now => {
          if (t0 === null) t0 = now;
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = formatCount(target * eased, decimals, group);
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = formatCount(target, decimals, group);
        };
        requestAnimationFrame(step);
      });
    };
    const statsObserver = new IntersectionObserver((entries, obs) => {
      if (entries.some(en => en.isIntersecting)) {
        startCounters();
        obs.disconnect();
      }
    }, { threshold: .35 });
    const statsEl = $('.stats');
    if (statsEl) statsObserver.observe(statsEl);
    else startCounters();
  } else {
    counters.forEach(el => {
      const target = parseFloat(el.dataset.count);
      el.textContent = formatCount(target, parseInt(el.dataset.decimals || '0', 10), el.dataset.group === '1');
    });
  }

  /* ---------------------------------------------------------
     10. Révélations au scroll
     --------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    let revealed = false;
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealed = true;
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => io.observe(el));

    /* Filet de sécurité : si l'observateur ne répond pas (onglet en arrière-plan,
       navigateur restrictif), on affiche le contenu plutôt que de le perdre. */
    window.setTimeout(() => {
      if (!revealed) revealEls.forEach(el => el.classList.add('in'));
    }, 1500);
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------------------------------------------------------
     11. Header, progression, lien actif
     --------------------------------------------------------- */
  const navLinks = $$('.nav-list a');
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function onScrollFrame() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 12);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    let current = null;
    sections.forEach(sec => {
      if (sec.getBoundingClientRect().top <= 140) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('is-current', current !== null && a.getAttribute('href') === `#${current}`);
    });

    ticking = false;
  }
  function requestScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);
  onScrollFrame();

  /* ---------------------------------------------------------
     12. Tilt du pack
     --------------------------------------------------------- */
  const stage = $('#packStage');
  const packImg = stage ? $('.pack-img', stage) : null;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (stage && packImg && canHover && !reduceMotion) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      packImg.style.setProperty('--ry', `${-9 + px * 9}deg`);
      packImg.style.setProperty('--rx', `${1.4 - py * 5}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      packImg.style.removeProperty('--ry');
      packImg.style.removeProperty('--rx');
    });
  }

  /* ---------------------------------------------------------
     13. Divers
     --------------------------------------------------------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
      if (a.getAttribute('href') === '#main') setMenu(false);
    });
  });
})();
