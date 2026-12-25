(() => {
  "use strict";

  const STORAGE_KEYS = {
    people: "sadaqah_people_override_v1",
    stats: "sadaqah_stats_v1",
    theme: "sadaqah_theme_v1"
  };

  const ADHKAR = [
    {
      id: "istighfar",
      label: "استغفار",
      text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
      virtue: "الاستغفار يفتح أبواب الرحمة والمغفرة ويمحو السيئات بإذن الله."
    },
    {
      id: "subhan",
      label: "سبحان الله وبحمده",
      text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
      virtue: "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن."
    },
    {
      id: "tahlil",
      label: "لا إله إلا الله",
      text: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
      virtue: "أفضل الذكر لا إله إلا الله، بها يُرفع الدرجات وتُغفر الخطايا."
    },
    {
      id: "hamd",
      label: "الحمد لله",
      text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      virtue: "الحمد لله تملأ الميزان."
    },
    {
      id: "takbir",
      label: "الله أكبر",
      text: "اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا",
      virtue: "تعظيم الله جلّ جلاله وذكرٌ تطمئن به القلوب."
    },
    {
      id: "salat",
      label: "الصلاة على النبي",
      text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ",
      virtue: "من صلّى على النبي صلّى الله عليه بها عشراً."
    },
    {
      id: "hawqala",
      label: "الحوقلة",
      text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ",
      virtue: "كنز من كنوز الجنة."
    }
  ];

  // قوالب الأدعية المأثورة مع تغيير الضمائر تلقائياً (ذكر / أنثى / جمع)
  const DUAS = [
    {
      category: "دعاء مأثور للميت",
      m: "اللَّهُمَّ اغْفِرْ لِـ{NAME} وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ.",
      f: "اللَّهُمَّ اغْفِرْ لِـ{NAME} وَارْحَمْهَا، وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مُدْخَلَهَا، وَاغْسِلْهَا بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهَا مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ.",
      all: "اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ، وَعَافِهِمْ وَاعْفُ عَنْهُمْ، وَأَكْرِمْ نُزُلَهُمْ، وَوَسِّعْ مُدْخَلَهُمْ، وَاغْسِلْهُمْ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِمْ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ."
    },
    {
      category: "دعاء بنور القبر",
      m: "اللَّهُمَّ آنِسْ وَحْدَتَهُ، وَآنِسْ وَحْشَتَهُ، وَآنِسْ غُرْبَتَهُ، وَاجْعَلْ قَبْرَهُ رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ، وَلَا تَجْعَلْهُ حُفْرَةً مِنْ حُفَرِ النَّارِ.",
      f: "اللَّهُمَّ آنِسْ وَحْدَتَهَا، وَآنِسْ وَحْشَتَهَا، وَآنِسْ غُرْبَتَهَا، وَاجْعَلْ قَبْرَهَا رَوْضَةً مِنْ رِيَاضِ الْجَنَّةِ، وَلَا تَجْعَلْهُ حُفْرَةً مِنْ حُفَرِ النَّارِ.",
      all: "اللَّهُمَّ آنِسْ وَحْدَتَهُمْ، وَآنِسْ وَحْشَتَهُمْ، وَآنِسْ غُرْبَتَهُمْ، وَاجْعَلْ قُبُورَهُمْ رِيَاضاً مِنْ رِيَاضِ الْجَنَّةِ، وَلَا تَجْعَلْهَا حُفَراً مِنْ حُفَرِ النَّارِ."
    },
    {
      category: "دعاء برفعة الدرجات",
      m: "اللَّهُمَّ أَبْدِلْهُ دَاراً خَيْراً مِنْ دَارِهِ، وَأَهْلاً خَيْراً مِنْ أَهْلِهِ، وَأَدْخِلْهُ الْجَنَّةَ بِغَيْرِ حِسَابٍ وَلَا سَابِقَةِ عَذَابٍ.",
      f: "اللَّهُمَّ أَبْدِلْهَا دَاراً خَيْراً مِنْ دَارِهَا، وَأَهْلاً خَيْراً مِنْ أَهْلِهَا، وَأَدْخِلْهَا الْجَنَّةَ بِغَيْرِ حِسَابٍ وَلَا سَابِقَةِ عَذَابٍ.",
      all: "اللَّهُمَّ أَبْدِلْهُمْ دِياراً خَيْراً مِنْ دِيَارِهِمْ، وَأَهْلاً خَيْراً مِنْ أَهْلِهِمْ، وَأَدْخِلْهُمُ الْجَنَّةَ بِغَيْرِ حِسَابٍ وَلَا سَابِقَةِ عَذَابٍ."
    },
    {
      category: "دعاء بالتثبيت والرحمة",
      m: "اللَّهُمَّ إِنَّ {NAME} فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهِ مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَقِّ، فَاغْفِرْ لَهُ وَارْحَمْهُ إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.",
      f: "اللَّهُمَّ إِنَّ {NAME} فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهَا مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَقِّ، فَاغْفِرْ لَهَا وَارْحَمْهَا إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.",
      all: "اللَّهُمَّ إِنَّهُمْ فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهِمْ مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَقِّ، فَاغْفِرْ لَهُمْ وَارْحَمْهُمْ إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ."
    },
    {
      category: "دعاء بتجاوز السيئات",
      m: "اللَّهُمَّ إِنْ كَانَ {NAME} مُحْسِناً فَزِدْ فِي حَسَنَاتِهِ، وَإِنْ كَانَ مُسِيئاً فَتَجَاوَزْ عَنْ سَيِّئَاتِهِ، وَافْسَحْ لَهُ فِي قَبْرِهِ مَدَّ بَصَرِهِ، وَامْلَأْ قَبْرَهُ بِالرِّضَا وَالنُّورِ وَالْفُسْحَةِ وَالسُّرُورِ.",
      f: "اللَّهُمَّ إِنْ كَانَتْ {NAME} مُحْسِنَةً فَزِدْ فِي حَسَنَاتِهَا، وَإِنْ كَانَتْ مُسِيئَةً فَتَجَاوَزْ عَنْ سَيِّئَاتِهَا، وَافْسَحْ لَهَا فِي قَبْرِهَا مَدَّ بَصَرِهَا، وَامْلَأْ قَبْرَهَا بِالرِّضَا وَالنُّورِ وَالْفُسْحَةِ وَالسُّرُورِ.",
      all: "اللَّهُمَّ إِنْ كَانُوا مُحْسِنِينَ فَزِدْ فِي حَسَنَاتِهِمْ، وَإِنْ كَانُوا مُسِيئِينَ فَتَجَاوَزْ عَنْ سَيِّئَاتِهِمْ، وَافْسَحْ لَهُمْ فِي قُبُورِهِمْ مَدَّ بَصَرِهِمْ، وَامْلَأْ قُبُورَهُمْ بِالرِّضَا وَالنُّورِ وَالْفُسْحَةِ وَالسُّرُورِ."
    },
    {
      category: "دعاء بالجمع في الفردوس",
      m: "اللَّهُمَّ اجْمَعْهُ بِنَبِيِّكَ مُحَمَّدٍ ﷺ فِي الْفِرْدَوْسِ الْأَعْلَى، وَاسْقِهِ مِنْ حَوْضِهِ شَرْبَةً هَنِيئَةً مَرِيئَةً لَا يَظْمَأُ بَعْدَهَا أَبَداً، وَاجْمَعْنَا بِهِ فِي جَنَّاتِ النَّعِيمِ.",
      f: "اللَّهُمَّ اجْمَعْهَا بِنَبِيِّكَ مُحَمَّدٍ ﷺ فِي الْفِرْدَوْسِ الْأَعْلَى، وَاسْقِهَا مِنْ حَوْضِهِ شَرْبَةً هَنِيئَةً مَرِيئَةً لَا تَظْمَأُ بَعْدَهَا أَبَداً، وَاجْمَعْنَا بِهَا فِي جَنَّاتِ النَّعِيمِ.",
      all: "اللَّهُمَّ اجْمَعْهُمْ بِنَبِيِّكَ مُحَمَّدٍ ﷺ فِي الْفِرْدَوْسِ الْأَعْلَى، وَاسْقِهِمْ مِنْ حَوْضِهِ شَرْبَةً هَنِيئَةً مَرِيئَةً لَا يَظْمَؤُونَ بَعْدَهَا أَبَداً، وَاجْمَعْنَا بِهِمْ فِي جَنَّاتِ النَّعِيمِ."
    },
    {
      category: "دعاء بتجديد الرحمة",
      m: "اللَّهُمَّ ارْحَمْ {NAME} تَحْتَ الْأَرْضِ، وَاسْتُرْهُ يَوْمَ الْعَرْضِ، وَلَا تُخْزِهِ يَوْمَ يُبْعَثُونَ، يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ.",
      f: "اللَّهُمَّ ارْحَمْ {NAME} تَحْتَ الْأَرْضِ، وَاسْتُرْهَا يَوْمَ الْعَرْضِ، وَلَا تُخْزِهَا يَوْمَ يُبْعَثُونَ، يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ.",
      all: "اللَّهُمَّ ارْحَمْهُمْ تَحْتَ الْأَرْضِ، وَاسْتُرْهُمْ يَوْمَ الْعَرْضِ، وَلَا تُخْزِهِمْ يَوْمَ يُبْعَثُونَ، يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ."
    },
    {
      category: "دعاء جامع",
      m: "اللَّهُمَّ اجْعَلْ عَنْ يَمِينِهِ نُوراً، وَعَنْ شِمَالِهِ نُوراً، وَمِنْ فَوْقِهِ نُوراً، وَمِنْ تَحْتِهِ نُوراً، حَتَّى تَبْعَثَهُ آمِناً مُطْمَئِنّاً فِي نُورٍ مِنْ نُورِكَ.",
      f: "اللَّهُمَّ اجْعَلْ عَنْ يَمِينِهَا نُوراً، وَعَنْ شِمَالِهَا نُوراً، وَمِنْ فَوْقِهَا نُوراً، وَمِنْ تَحْتِهَا نُوراً، حَتَّى تَبْعَثَهَا آمِنَةً مُطْمَئِنَّةً فِي نُورٍ مِنْ نُورِكَ.",
      all: "اللَّهُمَّ اجْعَلْ عَنْ أَيْمَانِهِمْ نُوراً، وَعَنْ شَمَائِلِهِمْ نُوراً، وَمِنْ فَوْقِهِمْ نُوراً، وَمِنْ تَحْتِهِمْ نُوراً، حَتَّى تَبْعَثَهُمْ آمِنِينَ مُطْمَئِنِّينَ فِي نُورٍ مِنْ نُورِكَ."
    }
  ];

  const SURAHS = [
    {
      title: "سورة الفاتحة",
      note: "أمّ الكتاب — تُقرأ بنية الرحمة والمغفرة",
      wide: true,
      text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
    },
    {
      title: "آية الكرسي",
      note: "أعظم آية في كتاب الله",
      wide: true,
      text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ"
    },
    {
      title: "سورة الإخلاص",
      note: "تعدل ثلث القرآن — يُستحب قراءتها 3 مرات",
      wide: false,
      text: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"
    },
    {
      title: "سورة الفلق",
      note: "من المعوّذات — تُقرأ 3 مرات",
      wide: false,
      text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"
    },
    {
      title: "سورة الناس",
      note: "من المعوّذات — تُقرأ 3 مرات",
      wide: false,
      text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ"
    }
  ];

  // الحالة العامة للتطبيق
  const state = {
    people: [],
    stats: { totalTasbeeh: 0, totalAmeen: 0, byPerson: {} },
    activeTab: "people",
    activePersonId: null,
    duaTarget: "all",
    tasbeeh: {
      dhikrId: "istighfar",
      sessionCount: 0,
      target: 33,
      recipient: "all"
    },
    adminDraft: []
  };

  let toastTimer = null;

  // =====================================================================
  // أدوات مساعدة
  // =====================================================================

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      showToast("تعذّر الحفظ في المتصفح (قد تكون الصور كبيرة الحجم). جرّب تصدير ملف data.js.");
      return false;
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function getPortraitMarkup(person, isLarge = false) {
    const label = person.gender === "f" ? "رحمها الله" : "رحمه الله";
    const fallback = `
      <div class="portrait-fallback">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
        <span>${label}</span>
      </div>
    `;

    if (!person.photo) {
      return `<div class="portrait-inner">${fallback}</div>`;
    }

    return `
      <div class="portrait-inner" data-fallback-label="${label}">
        <img src="${escapeHtml(person.photo)}" alt="صورة ${escapeHtml(person.name)}" ${isLarge ? "" : 'loading="lazy"'} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="portrait-fallback" style="display:none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
          <span>${label}</span>
        </div>
      </div>
    `;
  }

  function getPersonById(id) {
    return state.people.find((p) => Number(p.id) === Number(id)) || null;
  }

  function getShareUrl(personId) {
    const base = window.location.href.split("#")[0].split("?")[0];
    if (personId && personId !== "all") {
      return `${base}#person=${personId}`;
    }
    return `${base}#people`;
  }

  function getShareMessage(personId) {
    if (personId && personId !== "all") {
      const p = getPersonById(personId);
      if (p) {
        const duaPhrase = p.gender === "f" ? "رحمها الله وأسكنها فسيح جناته" : "رحمه الله وأسكنه فسيح جناته";
        return `صدقة جارية عن روح ${p.name} (${duaPhrase}). شارك معنا في الاستغفار والدعاء من خلال الرابط:\n${getShareUrl(personId)}`;
      }
    }
    return `صدقة جارية ودعاء واستغفار للأحبّاء المتوفين (${state.people.length} من الأحبّاء). شارك معنا الأجر بالدعاء والاستغفار:\n${getShareUrl("all")}`;
  }

  function formatDuaText(dua, target) {
    if (target === "all") {
      return dua.all;
    }
    const person = getPersonById(target);
    if (!person) return dua.all;
    const template = person.gender === "f" ? dua.f : dua.m;
    return template.replaceAll("{NAME}", person.name);
  }

  // =====================================================================
  // التهيئة والروابط المباشرة
  // =====================================================================

  function initData() {
    const cfg = window.SITE_CONFIG || {};
    if (cfg.title) {
      document.title = cfg.title;
      document.getElementById("heroTitle").textContent = cfg.title;
      document.getElementById("brandTitle").textContent = cfg.title.split("—")[0].trim() || "صدقة جارية";
    }
    if (cfg.subtitle) document.getElementById("heroSubtitle").textContent = cfg.subtitle;
    if (cfg.quranVerse) document.getElementById("heroVerse").textContent = cfg.quranVerse;
    if (cfg.quranSource) document.getElementById("heroVerseSource").textContent = cfg.quranSource;
    if (cfg.showAdminButton === false) {
      document.getElementById("openAdminBtn").style.display = "none";
    }

    const basePeople = Array.isArray(window.MEMORIAL_PEOPLE) ? window.MEMORIAL_PEOPLE : [];
    const override = loadJson(STORAGE_KEYS.people, null);
    state.people = (Array.isArray(override) && override.length === basePeople.length ? override : basePeople).map((p, idx) => ({
      id: Number(p.id || idx + 1),
      name: p.name || `الشخص ${idx + 1}`,
      relation: p.relation || "نسألكم الفاتحة والدعاء بالرحمة والمغفرة",
      dateNote: p.dateNote || "",
      gender: p.gender === "f" ? "f" : "m",
      photo: p.photo ?? `images/${idx + 1}.jpg`
    }));

    const savedStats = loadJson(STORAGE_KEYS.stats, null);
    if (savedStats && typeof savedStats === "object") {
      state.stats = {
        totalTasbeeh: Number(savedStats.totalTasbeeh || 0),
        totalAmeen: Number(savedStats.totalAmeen || 0),
        byPerson: savedStats.byPerson && typeof savedStats.byPerson === "object" ? savedStats.byPerson : {}
      };
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      sun.style.display = theme === "dark" ? "block" : "none";
      moon.style.display = theme === "dark" ? "none" : "block";
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }

  function parseRouteFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const qPerson = params.get("person") || params.get("p");
    if (qPerson && getPersonById(qPerson)) {
      openProfile(Number(qPerson), false);
      return;
    }

    const hash = window.location.hash.replace(/^#/, "");
    const match = hash.match(/^(?:person|p)=(\d+)$/);
    if (match && getPersonById(match[1])) {
      openProfile(Number(match[1]), false);
      return;
    }

    if (["people", "tasbeeh", "duas", "quran"].includes(hash)) {
      switchTab(hash, false);
    } else {
      switchTab("people", false);
    }
  }

  function switchTab(tabName, updateHash = true) {
    state.activeTab = tabName;
    if (tabName !== "profile") {
      state.activePersonId = null;
    }

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${tabName}`);
    });

    if (tabName === "tasbeeh") {
      renderTasbeehWidget(document.getElementById("mainTasbeehHost"), state.tasbeeh.recipient);
    } else if (tabName === "duas") {
      renderDuasPanel();
    } else if (tabName === "people") {
      renderPeopleGrid();
    }

    if (updateHash && tabName !== "profile") {
      history.replaceState(null, "", `#${tabName}`);
    }

    updateStatsBar();
  }

  function openProfile(personId, updateHash = true) {
    const person = getPersonById(personId);
    if (!person) return;

    state.activePersonId = person.id;
    state.activeTab = "profile";
    state.tasbeeh.recipient = String(person.id);

    document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"));
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "view-profile");
    });

    const idx = state.people.findIndex((p) => p.id === person.id);
    document.getElementById("profileBadgeIndex").textContent = `${idx + 1} من ${state.people.length}`;
    document.getElementById("profilePortrait").innerHTML = getPortraitMarkup(person, true);
    document.getElementById("profileName").textContent = person.name;
    document.getElementById("profileBlessing").textContent =
      person.gender === "f" ? "رحمها الله وأسكنها فسيح جناته" : "رحمه الله وأسكنه فسيح جناته";
    document.getElementById("profileRelation").textContent = person.relation || "";
    const dateEl = document.getElementById("profileDate");
    dateEl.textContent = person.dateNote || "";
    dateEl.style.display = person.dateNote ? "block" : "none";
    document.getElementById("profileDuasSubtitle").textContent =
      `بنية الرحمة والمغفرة عن روح ${person.name}`;

    // تفعيل المسبحة الخاصة بهذا الشخص
    renderTasbeehWidget(document.getElementById("profileTasbeehHost"), String(person.id));

    // عرض أدعية مخصصة باسم الشخص وضميره الصحيح
    const profileDuasGrid = document.getElementById("profileDuasGrid");
    profileDuasGrid.innerHTML = DUAS.slice(0, 5)
      .map((d, i) => buildDuaCardHtml(d, String(person.id), `pdua-${i}`))
      .join("");
    bindDuaCardEvents(profileDuasGrid, String(person.id));

    if (updateHash) {
      history.replaceState(null, "", `#person=${person.id}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =====================================================================
  // رسم المكونات
  // =====================================================================

  function updateStatsBar() {
    document.getElementById("statPeopleCount").textContent = formatNumber(state.people.length);
    document.getElementById("statTotalTasbeeh").textContent = formatNumber(state.stats.totalTasbeeh);
    document.getElementById("statTotalAmeen").textContent = formatNumber(state.stats.totalAmeen);
    const tabPeople = document.getElementById("tabPeople");
    if (tabPeople) tabPeople.textContent = `الأحبّاء (${state.people.length})`;
  }

  function renderPeopleGrid() {
    const grid = document.getElementById("peopleGrid");
    grid.innerHTML = state.people
      .map((person, index) => {
        const count = Number(state.stats.byPerson[person.id] || 0);
        return `
          <article class="person-card">
            <span class="person-index">${index + 1}</span>
            <div class="portrait-frame">
              ${getPortraitMarkup(person, false)}
            </div>
            <h3 class="person-name">${escapeHtml(person.name)}</h3>
            <p class="person-relation">${escapeHtml(person.relation || "نسألكم الفاتحة والدعاء")}</p>
            <div class="person-date">${escapeHtml(person.dateNote || "")}</div>
            <div class="person-tasbeeh-pill" title="إجمالي التسبيحات المهداة">
              <span>${formatNumber(count)}</span>
              <span>تسبيحة</span>
            </div>
            <div class="person-card-actions">
              <button class="btn btn-primary btn-sm" type="button" data-open-person="${person.id}">الدعاء والصورة</button>
              <button class="btn btn-sm" type="button" data-share-person="${person.id}" title="مشاركة الرابط الخاص">مشاركة</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-person]").forEach((btn) => {
      btn.addEventListener("click", () => openProfile(Number(btn.dataset.openPerson)));
    });
    grid.querySelectorAll("[data-share-person]").forEach((btn) => {
      btn.addEventListener("click", () => openShareModal(String(btn.dataset.sharePerson)));
    });
  }

  function renderTasbeehWidget(host, recipientValue) {
    if (!host) return;
    const isProfile = host.id === "profileTasbeehHost";
    const activeDhikr = ADHKAR.find((d) => d.id === state.tasbeeh.dhikrId) || ADHKAR[0];
    const target = state.tasbeeh.target;
    const count = state.tasbeeh.sessionCount;
    const circumference = 2 * Math.PI * 86;
    const ratio = target > 0 ? Math.min(1, (count % target === 0 && count > 0 ? target : count % target) / target) : 0;
    const dashOffset = circumference * (1 - (target > 0 ? ratio : 0.15));

    const recipientOptions = [
      `<option value="all" ${recipientValue === "all" ? "selected" : ""}>جميع الأحبّاء (${state.people.length})</option>`,
      ...state.people.map(
        (p) => `<option value="${p.id}" ${String(recipientValue) === String(p.id) ? "selected" : ""}>${escapeHtml(p.name)}</option>`
      )
    ].join("");

    const recipientPerson = recipientValue !== "all" ? getPersonById(recipientValue) : null;
    const personalCount = recipientPerson ? Number(state.stats.byPerson[recipientPerson.id] || 0) : state.stats.totalTasbeeh;

    host.innerHTML = `
      <div class="dhikr-chips">
        ${ADHKAR.map(
          (d) => `<button type="button" class="chip ${d.id === activeDhikr.id ? "active" : ""}" data-dhikr="${d.id}">${escapeHtml(d.label)}</button>`
        ).join("")}
      </div>

      <p class="active-dhikr-text">${escapeHtml(activeDhikr.text)}</p>
      <p class="active-dhikr-virtue">${escapeHtml(activeDhikr.virtue)}</p>

      <button type="button" class="tasbeeh-ring-btn" data-tasbeeh-tap aria-label="اضغط للتسبيح">
        <svg class="tasbeeh-ring-svg" viewBox="0 0 200 200" aria-hidden="true">
          <circle class="ring-track" cx="100" cy="100" r="86" />
          <circle class="ring-progress" cx="100" cy="100" r="86"
            stroke-dasharray="${circumference.toFixed(2)}"
            stroke-dashoffset="${dashOffset.toFixed(2)}" />
        </svg>
        <div class="ring-center">
          <span class="ring-count" data-session-count>${formatNumber(count)}</span>
          <span class="ring-target">${target > 0 ? `الهدف: ${formatNumber(target)}` : "عدّ مفتوح"}</span>
          <span class="ring-tap-hint">اضغط للتسبيح</span>
        </div>
      </button>

      <div class="tasbeeh-controls">
        <select class="target-select" data-target-select aria-label="الهدف">
          <option value="33" ${target === 33 ? "selected" : ""}>33 تسبيحة</option>
          <option value="100" ${target === 100 ? "selected" : ""}>100 تسبيحة</option>
          <option value="1000" ${target === 1000 ? "selected" : ""}>1000 تسبيحة</option>
          <option value="0" ${target === 0 ? "selected" : ""}>مفتوح</option>
        </select>
        <button type="button" class="btn btn-sm" data-tasbeeh-reset>تصفير الجلسة</button>
      </div>

      <div class="tasbeeh-recipient">
        ${
          isProfile && recipientPerson
            ? `<span>تم إهداء <strong style="color:var(--primary);">${formatNumber(personalCount)}</strong> تسبيحة عن روح <strong>${escapeHtml(recipientPerson.name)}</strong></span>`
            : `<label>بنية إهداء الثواب إلى:
                 <select data-recipient-select>${recipientOptions}</select>
               </label>`
        }
      </div>
    `;

    host.querySelectorAll("[data-dhikr]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.tasbeeh.dhikrId = chip.dataset.dhikr;
        state.tasbeeh.sessionCount = 0;
        renderTasbeehWidget(host, recipientValue);
      });
    });

    const tapBtn = host.querySelector("[data-tasbeeh-tap]");
    tapBtn.addEventListener("click", () => {
      state.tasbeeh.sessionCount += 1;
      state.stats.totalTasbeeh += 1;

      const rec = state.tasbeeh.recipient;
      if (rec !== "all" && getPersonById(rec)) {
        state.stats.byPerson[rec] = Number(state.stats.byPerson[rec] || 0) + 1;
      }

      saveJson(STORAGE_KEYS.stats, state.stats);
      updateStatsBar();

      if (navigator.vibrate) {
        try { navigator.vibrate(18); } catch {}
      }

      const newCount = state.tasbeeh.sessionCount;
      const t = state.tasbeeh.target;
      if (t > 0 && newCount % t === 0) {
        showToast(`تقبّل الله منك — أتممت ${formatNumber(newCount)} تسبيحة 🌿`);
      }

      renderTasbeehWidget(host, rec);
      const nextBtn = host.querySelector("[data-tasbeeh-tap]");
      if (nextBtn) {
        nextBtn.classList.add("tasbeeh-pulse");
        setTimeout(() => nextBtn.classList.remove("tasbeeh-pulse"), 350);
      }
    });

    host.querySelector("[data-target-select]").addEventListener("change", (e) => {
      state.tasbeeh.target = Number(e.target.value);
      renderTasbeehWidget(host, recipientValue);
    });

    host.querySelector("[data-tasbeeh-reset]").addEventListener("click", () => {
      state.tasbeeh.sessionCount = 0;
      renderTasbeehWidget(host, recipientValue);
    });

    const recSelect = host.querySelector("[data-recipient-select]");
    if (recSelect) {
      recSelect.addEventListener("change", (e) => {
        state.tasbeeh.recipient = e.target.value;
        renderTasbeehWidget(host, e.target.value);
      });
    }
  }

  function buildDuaCardHtml(dua, target, keyId) {
    const text = formatDuaText(dua, target);
    return `
      <article class="dua-card">
        <div>
          <div class="dua-category">${escapeHtml(dua.category)}</div>
          <p class="dua-text">${escapeHtml(text)}</p>
        </div>
        <div class="dua-footer">
          <button type="button" class="btn btn-gold btn-sm" data-ameen-btn="${keyId}">آمين يا رب</button>
          <div class="dua-actions">
            <button type="button" class="btn btn-sm" data-copy-dua="${encodeURIComponent(text)}">نسخ</button>
            <button type="button" class="btn btn-whatsapp btn-sm" data-wa-dua="${encodeURIComponent(text)}">واتساب</button>
          </div>
        </div>
      </article>
    `;
  }

  function bindDuaCardEvents(container, target) {
    container.querySelectorAll("[data-ameen-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.stats.totalAmeen += 1;
        saveJson(STORAGE_KEYS.stats, state.stats);
        updateStatsBar();
        btn.textContent = "آمين ✓";
        showToast("اللهم استجب يا رب العالمين");
      });
    });

    container.querySelectorAll("[data-copy-dua]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = decodeURIComponent(btn.dataset.copyDua);
        copyText(`${text}\n\n${getShareUrl(target)}`, "تم نسخ الدعاء مع الرابط");
      });
    });

    container.querySelectorAll("[data-wa-dua]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = decodeURIComponent(btn.dataset.waDua);
        const waUrl = `https://wa.me/?text=${encodeURIComponent(`${text}\n\n${getShareUrl(target)}`)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    });
  }

  function renderDuasPanel() {
    const select = document.getElementById("duaPersonSelect");
    select.innerHTML = [
      `<option value="all" ${state.duaTarget === "all" ? "selected" : ""}>لجميع الأحبّاء (${state.people.length})</option>`,
      ...state.people.map(
        (p) => `<option value="${p.id}" ${String(state.duaTarget) === String(p.id) ? "selected" : ""}>${escapeHtml(p.name)}</option>`
      )
    ].join("");

    const grid = document.getElementById("duasGrid");
    grid.innerHTML = DUAS.map((d, i) => buildDuaCardHtml(d, state.duaTarget, `dua-${i}`)).join("");
    bindDuaCardEvents(grid, state.duaTarget);
  }

  function renderSurahsPanel() {
    const grid = document.getElementById("surahsGrid");
    grid.innerHTML = SURAHS.map(
      (s) => `
        <article class="surah-card ${s.wide ? "wide" : ""}">
          <h3 class="surah-title">${escapeHtml(s.title)}</h3>
          <p class="surah-text">${escapeHtml(s.text)}</p>
          <div class="surah-note">${escapeHtml(s.note)}</div>
        </article>
      `
    ).join("");
  }

  // =====================================================================
  // المشاركة والنسخ
  // =====================================================================

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "تم النسخ بنجاح");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg || "تم النسخ بنجاح");
      } catch {
        showToast("انسخ النص يدوياً من المربع");
      }
      ta.remove();
    }
  }

  function openShareModal(target = "all") {
    const modal = document.getElementById("shareModal");
    const select = document.getElementById("shareTargetSelect");
    select.innerHTML = [
      `<option value="all">الصفحة الكاملة (جميع الـ ${state.people.length} أشخاص)</option>`,
      ...state.people.map((p) => `<option value="${p.id}">صفحة ${escapeHtml(p.name)} فقط</option>`)
    ].join("");
    select.value = target && target !== "all" && getPersonById(target) ? String(target) : "all";

    syncSharePreview();

    const localHint = document.getElementById("localFileShareHint");
    localHint.style.display = window.location.protocol === "file:" ? "block" : "none";

    const nativeBtn = document.getElementById("nativeShareBtn");
    nativeBtn.style.display = typeof navigator.share === "function" ? "inline-flex" : "none";

    modal.classList.add("open");
  }

  function syncSharePreview() {
    const target = document.getElementById("shareTargetSelect").value;
    document.getElementById("shareLinkInput").value = getShareUrl(target);
    document.getElementById("shareMessagePreview").value = getShareMessage(target);
  }

  // =====================================================================
  // إدارة الـ 11 شخصاً والصور وتصدير data.js
  // =====================================================================

  function openAdminModal() {
    state.adminDraft = state.people.map((p) => ({ ...p }));
    renderAdminList();
    document.getElementById("adminModal").classList.add("open");
  }

  function renderAdminList() {
    const list = document.getElementById("adminList");
    list.innerHTML = state.adminDraft
      .map((person, idx) => {
        const hasPhoto = Boolean(person.photo);
        return `
          <div class="admin-row" data-admin-idx="${idx}">
            <div class="admin-photo-col">
              <div class="admin-thumb" id="adminThumb-${idx}">
                ${
                  hasPhoto
                    ? `<img src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.name)}" onerror="this.style.display='none'; this.parentElement.textContent='${idx + 1}';" />`
                    : `${idx + 1}`
                }
              </div>
              <label class="upload-label">
                اختيار صورة
                <input type="file" accept="image/*" data-upload-idx="${idx}" />
              </label>
              ${
                hasPhoto
                  ? `<button type="button" class="btn btn-sm" style="padding:2px 8px; font-size:0.72rem; width:100%;" data-clear-photo="${idx}">إزالة</button>`
                  : ""
              }
            </div>

            <div class="admin-fields">
              <div>
                <label class="field-label">الاسم (${idx + 1})</label>
                <input class="input" type="text" value="${escapeHtml(person.name)}" data-field="name" data-idx="${idx}" placeholder="مثال: المرحوم أحمد محمد" />
              </div>
              <div>
                <label class="field-label">الضمير بالدعاء</label>
                <select class="select-field" data-field="gender" data-idx="${idx}">
                  <option value="m" ${person.gender === "m" ? "selected" : ""}>ذكر (له / ارحمه)</option>
                  <option value="f" ${person.gender === "f" ? "selected" : ""}>أنثى (لها / ارحمها)</option>
                </select>
              </div>
              <div class="full">
                <label class="field-label">وصف قصير أو صلة القرابة</label>
                <input class="input" type="text" value="${escapeHtml(person.relation)}" data-field="relation" data-idx="${idx}" placeholder="نسألكم الفاتحة والدعاء بالرحمة والمغفرة" />
              </div>
              <div class="full">
                <label class="field-label">تاريخ الوفاة أو عبارة إضافية (اختياري)</label>
                <input class="input" type="text" value="${escapeHtml(person.dateNote || "")}" data-field="dateNote" data-idx="${idx}" placeholder="مثال: توفي في رمضان 1445 هـ" />
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll("[data-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.dataset.idx);
        state.adminDraft[idx][input.dataset.field] = input.value;
      });
      input.addEventListener("change", () => {
        const idx = Number(input.dataset.idx);
        state.adminDraft[idx][input.dataset.field] = input.value;
      });
    });

    list.querySelectorAll("[data-clear-photo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.clearPhoto);
        state.adminDraft[idx].photo = "";
        renderAdminList();
      });
    });

    list.querySelectorAll("[data-upload-idx]").forEach((fileInput) => {
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const idx = Number(fileInput.dataset.uploadIdx);
        try {
          const dataUrl = await compressImage(file, 480, 0.8);
          state.adminDraft[idx].photo = dataUrl;
          renderAdminList();
          showToast(`تم تجهيز صورة الشخص رقم ${idx + 1}`);
        } catch {
          showToast("تعذّر قراءة الصورة. جرّب صورة بصيغة JPG أو PNG.");
        }
      });
    });
  }

  function compressImage(file, maxSize, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const ratio = Math.min(1, maxSize / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function commitAdminDraft() {
    state.people = state.adminDraft.map((p, idx) => ({
      id: Number(p.id || idx + 1),
      name: (p.name || "").trim() || `الشخص ${idx + 1}`,
      relation: (p.relation || "").trim(),
      dateNote: (p.dateNote || "").trim(),
      gender: p.gender === "f" ? "f" : "m",
      photo: p.photo || ""
    }));
    saveJson(STORAGE_KEYS.people, state.people);
    refreshCurrentView();
    showToast("تم حفظ التعديلات على جهازك");
  }

  function exportDataJs() {
    commitAdminDraft();
    const cfg = window.SITE_CONFIG || {};
    const exportCfg = {
      ...cfg,
      // عند التصدير النهائي يمكنك تغييرها إلى false لإخفاء زر الإدارة عن الزوار
      showAdminButton: true
    };
    const content = `/**
 * ملف بيانات صفحة الصدقة الجارية (مُصدَّر تلقائياً)
 * ضع هذا الملف مكان data.js القديم ثم ارفع مجلد الموقع على Netlify أو GitHub Pages.
 */

window.SITE_CONFIG = ${JSON.stringify(exportCfg, null, 2)};

window.MEMORIAL_PEOPLE = ${JSON.stringify(state.people, null, 2)};
`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("تم تحميل ملف data.js جاهزاً للرفع");
  }

  function refreshCurrentView() {
    updateStatsBar();
    if (state.activeTab === "profile" && state.activePersonId) {
      openProfile(state.activePersonId, false);
    } else if (state.activeTab === "duas") {
      renderDuasPanel();
    } else if (state.activeTab === "tasbeeh") {
      renderTasbeehWidget(document.getElementById("mainTasbeehHost"), state.tasbeeh.recipient);
    } else {
      renderPeopleGrid();
    }
  }

  // =====================================================================
  // ربط الأحداث
  // =====================================================================

  function bindEvents() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("brandHomeLink").addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("people");
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    document.getElementById("openShareBtn").addEventListener("click", () => {
      openShareModal(state.activePersonId ? String(state.activePersonId) : "all");
    });
    document.getElementById("quickShareAllBtn").addEventListener("click", () => openShareModal("all"));
    document.getElementById("closeShareModalBtn").addEventListener("click", () => {
      document.getElementById("shareModal").classList.remove("open");
    });
    document.getElementById("shareTargetSelect").addEventListener("change", syncSharePreview);
    document.getElementById("copyShareLinkBtn").addEventListener("click", () => {
      copyText(document.getElementById("shareLinkInput").value, "تم نسخ الرابط بنجاح");
    });
    document.getElementById("shareWhatsappModalBtn").addEventListener("click", () => {
      const msg = document.getElementById("shareMessagePreview").value;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
    document.getElementById("nativeShareBtn").addEventListener("click", async () => {
      const target = document.getElementById("shareTargetSelect").value;
      try {
        await navigator.share({
          title: document.title,
          text: getShareMessage(target),
          url: getShareUrl(target)
        });
      } catch {}
    });

    document.getElementById("backToAllBtn").addEventListener("click", () => switchTab("people"));
    document.getElementById("profileCopyLinkBtn").addEventListener("click", () => {
      if (state.activePersonId) copyText(getShareUrl(state.activePersonId), "تم نسخ رابط هذه الصفحة");
    });
    document.getElementById("profileWhatsappBtn").addEventListener("click", () => {
      if (state.activePersonId) {
        window.open(`https://wa.me/?text=${encodeURIComponent(getShareMessage(state.activePersonId))}`, "_blank", "noopener,noreferrer");
      }
    });
    document.getElementById("prevPersonBtn").addEventListener("click", () => {
      const idx = state.people.findIndex((p) => p.id === state.activePersonId);
      const prevIdx = (idx - 1 + state.people.length) % state.people.length;
      openProfile(state.people[prevIdx].id);
    });
    document.getElementById("nextPersonBtn").addEventListener("click", () => {
      const idx = state.people.findIndex((p) => p.id === state.activePersonId);
      const nextIdx = (idx + 1) % state.people.length;
      openProfile(state.people[nextIdx].id);
    });

    document.getElementById("duaPersonSelect").addEventListener("change", (e) => {
      state.duaTarget = e.target.value;
      renderDuasPanel();
    });

    document.getElementById("openAdminBtn").addEventListener("click", openAdminModal);
    document.getElementById("closeAdminModalBtn").addEventListener("click", () => {
      document.getElementById("adminModal").classList.remove("open");
    });
    document.getElementById("saveAdminBtn").addEventListener("click", () => {
      commitAdminDraft();
      document.getElementById("adminModal").classList.remove("open");
    });
    document.getElementById("exportDataJsBtn").addEventListener("click", exportDataJs);
    document.getElementById("resetAdminBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.people);
      state.people = (window.MEMORIAL_PEOPLE || []).map((p, idx) => ({ ...p, id: Number(p.id || idx + 1) }));
      state.adminDraft = state.people.map((p) => ({ ...p }));
      renderAdminList();
      refreshCurrentView();
      showToast("تمت استعادة البيانات الافتراضية");
    });

    // إغلاق النوافذ بالضغط خارجها أو زر Esc
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
      }
    });

    window.addEventListener("hashchange", parseRouteFromUrl);
  }

  // تشغيل التطبيق
  initData();
  renderPeopleGrid();
  renderSurahsPanel();
  renderTasbeehWidget(document.getElementById("mainTasbeehHost"), state.tasbeeh.recipient);
  renderDuasPanel();
  updateStatsBar();
  bindEvents();
  parseRouteFromUrl();
})();
