export type Language = 'en' | 'ne';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Tabs
    'tab.growth': 'Growth',
    'tab.daily': 'Daily',
    'tab.reminders': 'Reminders',

    // Growth screen
    'growth.title': 'Baby Growth',
    'growth.weeks': 'weeks',
    'growth.weeksToGo': '{n} weeks to go',
    'growth.dueAnyDay': 'Any day now',
    'growth.trimester1': 'First trimester',
    'growth.trimester2': 'Second trimester',
    'growth.trimester3': 'Third trimester',
    'growth.sizePrefix': 'Your little one is about the size of a',
    'growth.milestones': 'milestones this week',
    'growth.scanAge': 'Scan age',
    'growth.developing': "What's developing",
    'growth.thisWeek': 'This week',
    'growth.yourBody': 'Your body',
    'growth.justStarted': 'Just getting started',
    'growth.growingBeautifully': 'Growing beautifully',
    'growth.moreThanHalfway': 'More than halfway there',
    'growth.almostTime': 'Almost time',
    'growth.anyDayNow': 'Any day now',

    // Insight screen
    'insight.title': "Today's Insight",
    'insight.subtitle': 'A moment for you, mama',
    'insight.bodySignal': 'Body Signal',
    'insight.mindAnchor': 'Mind Anchor',
    'insight.tinyAction': 'Tiny Action',

    // Reminders screen
    'reminders.title': 'Reminders',
    'reminders.subtitle': 'Gentle nudges tailored to week {n}',
    'reminders.active': 'reminders active for your day',
    'reminders.loading': 'Loading reminders...',
    'reminders.permissionOff': 'Notifications are off. On a real device, enable them in settings to receive reminders.',
    'reminders.weekSpecific': 'This Week — Week {n}',
    'reminders.weekSpecificSub': 'Timely reminders just for where you are right now',
    'reminders.trimester1': '1st Trimester',
    'reminders.trimester1Sub': 'Focus on rest, nausea management, and folic acid',
    'reminders.trimester2': '2nd Trimester',
    'reminders.trimester2Sub': 'Focus on iron, calcium, omega-3s, and gentle movement',
    'reminders.trimester3': '3rd Trimester',
    'reminders.trimester3Sub': 'Focus on kick counts, rest, and birth preparation',
    'reminders.dailyEssentials': 'Daily Essentials',
    'reminders.dailyEssentialsSub': 'These gentle reminders stay with you throughout pregnancy',
    'reminders.footer': 'Reminders update automatically as your pregnancy progresses.\nThese are gentle suggestions, not medical instructions.',

    // Tabs
    'tab.nourish': 'Nourish',

    // Nourish screen
    'nourish.title': 'Nourish & Move',
    'nourish.trimester1': 'First trimester essentials',
    'nourish.trimester2': 'Second trimester fuel',
    'nourish.trimester3': 'Third trimester power',
    'nourish.food': 'Food',
    'nourish.yoga': 'Yoga',
    'nourish.foodIntro': 'Meals and snacks tailored to what your baby needs right now',
    'nourish.yogaIntro': 'Safe, gentle poses for your body at this stage',
    'nourish.recipe': 'How to make it',
    'nourish.safety': 'Safety note',
    'nourish.yogaDisclaimer': 'Always consult your healthcare provider before starting any exercise routine during pregnancy. Stop any pose that causes pain or discomfort.',

    // Nutrition spotlight
    'nutrition.didYouKnow': 'Did you know?',
    'nutrition.tryToday': 'Try today',
    'nutrition.source': 'Source',

    // Scan gallery
    'gallery.title': 'Scan Gallery',
    'gallery.add': 'Add Scan',
    'gallery.empty': 'No scans yet — tap + to add your first ultrasound photo',
    'gallery.addNote': 'Add a note (optional)',
    'gallery.noteHint': 'e.g. 20-week anatomy scan',
    'gallery.save': 'Save',
    'gallery.cancel': 'Cancel',
    'gallery.delete': 'Delete',
    'gallery.deleteConfirm': 'Remove this scan photo?',
    'gallery.week': 'Week',

    // Login
    'login.google': 'Continue with Google',
    'login.facebook': 'Continue with Facebook',
    'login.tiktok': 'Continue with TikTok',
    'login.skip': 'Continue without signing in',
    'login.guest': 'Continue as Guest',
    'login.signedInAs': 'Signed in as',
    'login.signOut': 'Sign out',

    // Research
    'research.label': 'Research Insight',
    'research.foodTip': 'What to eat',
    'research.source': 'Source',
    'research.tapExpand': 'Tap for food tips & source',
    'research.tapCollapse': 'Tap to collapse',

    // Onboarding
    'onboarding.appName': 'Aama',
    'onboarding.tagline': 'grow gently, together',
    'onboarding.welcome': 'A quiet, warm space to follow your pregnancy week by week.\nNo overwhelm — just what matters today.',
    'onboarding.disclaimer': 'This app offers general guidance only and is not medical advice.\nAlways talk to your healthcare provider.',
    'onboarding.begin': "Let's begin",
    'onboarding.dueDateTitle': 'When are you expecting?',
    'onboarding.dueDateSub': "This helps us show your baby's growth\nand personalize your daily insights.",
    'onboarding.ready': "I'm ready",
    'onboarding.roleTitle': 'Who are you?',
    'onboarding.roleSub': 'This helps us personalize your experience',
    'onboarding.mama': 'Mama',
    'onboarding.papa': 'Papa',

    'welcome.mama': 'Welcome, Mama',
    'welcome.papa': 'Welcome, Papa',
    'welcome.mamaName': 'Welcome, Mama {name}',
    'welcome.papaName': 'Welcome, Papa {name}',
    'welcome.default': 'Welcome',

    // Settings
    'settings.title': 'Settings',
    'settings.pregnancy': 'PREGNANCY',
    'settings.dueDate': 'Due date',
    'settings.notSet': 'Not set',
    'settings.currentWeek': 'Current week',
    'settings.preferences': 'PREFERENCES',
    'settings.units': 'Units',
    'settings.metric': 'Metric (g/cm)',
    'settings.imperial': 'Imperial (oz/in)',
    'settings.about': 'ABOUT',
    'settings.disclaimerFull': 'This app provides general pregnancy information for educational purposes only. It is not medical advice. Always consult your healthcare provider with questions about your pregnancy.',
    'settings.version': 'Aama v1.0.0',
    'settings.done': 'Done',
    'feedback.title': 'Send Feedback',
    'feedback.mood': 'How are you feeling about Aama?',
    'feedback.placeholder': 'Tell us what you love, what could be better, or any ideas...',
    'feedback.send': 'Send',
    'feedback.cancel': 'Cancel',
    'feedback.thanks': 'Thank you!',
    'feedback.thanksBody': 'Your email app will open with your feedback. Just hit send!',
    'feedback.button': 'Send Feedback',
    'feedback.noEmail': 'Email not available on this device. Please send feedback to hello@aama.app',
    'settings.scanAge': 'Ultrasound age',
    'settings.optional': 'Optional',
    'settings.scanHint': 'Enter the date and gestational age from your ultrasound or scan report.',
    'settings.scanDateLabel': 'Scan date',
    'settings.scanAgeLabel': 'Age at scan',
    'settings.weeks': 'Weeks',
    'settings.days': 'Days',
    'settings.clear': 'Clear',
    'settings.scanWeeksError': 'Please enter weeks between 1 and 42.',
    'settings.scanDateError': 'Please enter a valid scan date.',

    'settings.role': 'I am',

    // Days
    'day.1': 'Sunday',
    'day.2': 'Monday',
    'day.3': 'Tuesday',
    'day.4': 'Wednesday',
    'day.5': 'Thursday',
    'day.6': 'Friday',
    'day.7': 'Saturday',

    // Categories
    'cat.hydration': 'Hydration',
    'cat.nutrition': 'Nutrition',
    'cat.wellness': 'Wellness',
    'cat.medical': 'Medical',
    'cat.movement': 'Movement',
  },

  ne: {
    // Tabs
    'tab.growth': 'वृद्धि',
    'tab.daily': 'दैनिक',
    'tab.reminders': 'सम्झाउनी',

    // Growth screen
    'growth.title': 'बच्चाको वृद्धि',
    'growth.weeks': 'हप्ता',
    'growth.weeksToGo': '{n} हप्ता बाँकी',
    'growth.dueAnyDay': 'जुनसुकै दिन',
    'growth.trimester1': 'पहिलो तिमाही',
    'growth.trimester2': 'दोस्रो तिमाही',
    'growth.trimester3': 'तेस्रो तिमाही',
    'growth.sizePrefix': 'तपाईंको बच्चा लगभग यो जत्तिको छ:',
    'growth.milestones': 'यो हप्ताका उपलब्धिहरू',
    'growth.scanAge': 'स्क्यान उमेर',
    'growth.developing': 'के विकास भइरहेको छ',
    'growth.thisWeek': 'यो हप्ता',
    'growth.yourBody': 'तपाईंको शरीर',
    'growth.justStarted': 'भर्खरै सुरु भयो',
    'growth.growingBeautifully': 'राम्रोसँग बढ्दै',
    'growth.moreThanHalfway': 'आधा भन्दा बढी पुगियो',
    'growth.almostTime': 'लगभग समय भयो',
    'growth.anyDayNow': 'जुनसुकै दिन अब',

    // Insight screen
    'insight.title': 'आजको अन्तरदृष्टि',
    'insight.subtitle': 'तपाईंको लागि एक क्षण, आमा',
    'insight.bodySignal': 'शरीरको संकेत',
    'insight.mindAnchor': 'मनको आधार',
    'insight.tinyAction': 'सानो कदम',

    // Reminders screen
    'reminders.title': 'सम्झाउनीहरू',
    'reminders.subtitle': 'हप्ता {n} को लागि कोमल सम्झाउनी',
    'reminders.active': 'सम्झाउनी आजको लागि सक्रिय',
    'reminders.loading': 'सम्झाउनी लोड हुँदैछ...',
    'reminders.permissionOff': 'सूचना बन्द छ। सम्झाउनी प्राप्त गर्न सेटिङमा सक्षम गर्नुहोस्।',
    'reminders.weekSpecific': 'यो हप्ता — हप्ता {n}',
    'reminders.weekSpecificSub': 'तपाईं अहिले जहाँ हुनुहुन्छ त्यसको लागि समयमै सम्झाउनी',
    'reminders.trimester1': 'पहिलो तिमाही',
    'reminders.trimester1Sub': 'आराम, वाकवाकी व्यवस्थापन, र फोलिक एसिडमा ध्यान दिनुहोस्',
    'reminders.trimester2': 'दोस्रो तिमाही',
    'reminders.trimester2Sub': 'फलाम, क्याल्सियम, ओमेगा-३, र हल्का व्यायाममा ध्यान दिनुहोस्',
    'reminders.trimester3': 'तेस्रो तिमाही',
    'reminders.trimester3Sub': 'लात गन्ती, आराम, र जन्मको तयारीमा ध्यान दिनुहोस्',
    'reminders.dailyEssentials': 'दैनिक आवश्यकताहरू',
    'reminders.dailyEssentialsSub': 'यी कोमल सम्झाउनीहरू गर्भावस्थाभर तपाईंसँग रहन्छन्',
    'reminders.footer': 'गर्भावस्था बढ्दै जाँदा सम्झाउनीहरू स्वचालित रूपमा अपडेट हुन्छन्।\nयी कोमल सुझावहरू हुन्, चिकित्सा निर्देशनहरू होइनन्।',

    // Tabs
    'tab.nourish': 'पोषण',

    // Nourish screen
    'nourish.title': 'पोषण र चलन',
    'nourish.trimester1': 'पहिलो तिमाही आवश्यकताहरू',
    'nourish.trimester2': 'दोस्रो तिमाही इन्धन',
    'nourish.trimester3': 'तेस्रो तिमाही शक्ति',
    'nourish.food': 'खाना',
    'nourish.yoga': 'योग',
    'nourish.foodIntro': 'तपाईंको बच्चालाई अहिले के चाहिन्छ त्यसअनुसारको खाना र नास्ता',
    'nourish.yogaIntro': 'यो चरणमा तपाईंको शरीरको लागि सुरक्षित, कोमल मुद्राहरू',
    'nourish.recipe': 'कसरी बनाउने',
    'nourish.safety': 'सुरक्षा नोट',
    'nourish.yogaDisclaimer': 'गर्भावस्थामा कुनै पनि व्यायाम सुरु गर्नुभन्दा पहिले सधैं आफ्नो स्वास्थ्य सेवा प्रदायकसँग परामर्श गर्नुहोस्। दुखाइ वा असुविधा हुने कुनै पनि मुद्रा रोक्नुहोस्।',

    // Nutrition spotlight
    'nutrition.didYouKnow': 'के तपाईंलाई थाहा छ?',
    'nutrition.tryToday': 'आज खानुहोस्',
    'nutrition.source': 'स्रोत',

    // Scan gallery
    'gallery.title': 'स्क्यान ग्यालेरी',
    'gallery.add': 'स्क्यान थप्नुहोस्',
    'gallery.empty': 'अहिलेसम्म कुनै स्क्यान छैन — पहिलो अल्ट्रासाउन्ड फोटो थप्न + थिच्नुहोस्',
    'gallery.addNote': 'नोट थप्नुहोस् (ऐच्छिक)',
    'gallery.noteHint': 'जस्तै: २०-हप्ता एनाटोमी स्क्यान',
    'gallery.save': 'सुरक्षित गर्नुहोस्',
    'gallery.cancel': 'रद्द गर्नुहोस्',
    'gallery.delete': 'हटाउनुहोस्',
    'gallery.deleteConfirm': 'यो स्क्यान फोटो हटाउने?',
    'gallery.week': 'हप्ता',

    // Login
    'login.google': 'Google बाट जारी राख्नुहोस्',
    'login.facebook': 'Facebook बाट जारी राख्नुहोस्',
    'login.tiktok': 'TikTok बाट जारी राख्नुहोस्',
    'login.skip': 'साइन इन बिना जारी राख्नुहोस्',
    'login.guest': 'अतिथिको रूपमा जारी राख्नुहोस्',
    'login.signedInAs': 'साइन इन भएको',
    'login.signOut': 'साइन आउट',

    // Research
    'research.label': 'अनुसन्धान अन्तरदृष्टि',
    'research.foodTip': 'के खाने',
    'research.source': 'स्रोत',
    'research.tapExpand': 'खाना सुझाव र स्रोतको लागि ट्याप गर्नुहोस्',
    'research.tapCollapse': 'बन्द गर्न ट्याप गर्नुहोस्',

    // Onboarding
    'onboarding.appName': 'ब्लुम',
    'onboarding.tagline': 'कोमलसँग बढौं, सँगै',
    'onboarding.welcome': 'तपाईंको गर्भावस्थालाई हप्ता हप्ता पछ्याउन एउटा शान्त, न्यानो ठाउँ।\nभ्रम छैन — आज जे महत्त्वपूर्ण छ त्यो मात्र।',
    'onboarding.disclaimer': 'यो एपले सामान्य मार्गदर्शन मात्र प्रदान गर्छ र चिकित्सा सल्लाह होइन।\nसधैं आफ्नो स्वास्थ्य सेवा प्रदायकसँग कुरा गर्नुहोस्।',
    'onboarding.begin': 'सुरु गरौं',
    'onboarding.dueDateTitle': 'कहिले आउने अपेक्षा छ?',
    'onboarding.dueDateSub': 'यसले तपाईंको बच्चाको वृद्धि देखाउन\nर दैनिक अन्तरदृष्टि व्यक्तिगत बनाउन मद्दत गर्छ।',
    'onboarding.ready': 'म तयार छु',
    'onboarding.roleTitle': 'तपाईं को हुनुहुन्छ?',
    'onboarding.roleSub': 'यसले तपाईंको अनुभव व्यक्तिगत बनाउन मद्दत गर्छ',
    'onboarding.mama': 'आमा',
    'onboarding.papa': 'बुबा',

    'welcome.mama': 'स्वागत छ, आमा',
    'welcome.papa': 'स्वागत छ, बुबा',
    'welcome.mamaName': 'स्वागत छ, आमा {name}',
    'welcome.papaName': 'स्वागत छ, बुबा {name}',
    'welcome.default': 'स्वागत छ',

    // Settings
    'settings.title': 'सेटिङ',
    'settings.pregnancy': 'गर्भावस्था',
    'settings.dueDate': 'सम्भावित ��िति',
    'settings.notSet': 'सेट गरिएको छैन',
    'settings.currentWeek': 'हालको हप्ता',
    'settings.preferences': 'प्राथमिकताहरू',
    'settings.units': 'एकाइ',
    'settings.metric': 'मेट्रिक (ग्रा/से.मि.)',
    'settings.imperial': 'इम्पेरियल (औंस/इन्च)',
    'settings.about': 'बारेमा',
    'settings.disclaimerFull': 'यो एपले शैक्षिक उद्देश्यका लागि मात्र सामान्य गर्भावस्था जानकारी प्रदान गर्छ। यो चिकित्सा सल्लाह होइन। गर्भावस्थाको बारेमा प्रश्नहरूको लागि सधैं आफ्नो स्वास्थ्य सेवा प्रदायकसँग परामर्श गर्नुहोस्।',
    'settings.version': 'ब्लुम v1.0.0',
    'settings.done': 'सकियो',
    'feedback.title': 'प्रतिक्रिया पठाउनुहोस्',
    'feedback.mood': 'ब्लुमको बारेमा तपाईंलाई कस्तो लाग्छ?',
    'feedback.placeholder': 'तपाईंलाई के मन पर्छ, के सुधार गर्न सकिन्छ, वा कुनै सुझाव...',
    'feedback.send': 'पठाउनुहोस्',
    'feedback.cancel': 'रद्द गर्नुहोस्',
    'feedback.thanks': 'धन्यवाद!',
    'feedback.thanksBody': 'तपाईंको इमेल एप तपाईंको प्रतिक्रियासँग खुल्नेछ। बस पठाउनुहोस्!',
    'feedback.button': 'प्रतिक्रिया पठाउनुहोस्',
    'feedback.noEmail': 'यो उपकरणमा इमेल उपलब्ध छैन। कृपया hello@aama.app मा प्रतिक्रिया पठाउनुहोस्।',
    'settings.scanAge': 'अल्ट्रासाउन्ड उमेर',
    'settings.optional': 'ऐच्छिक',
    'settings.scanHint': 'तपाईंको अल्ट्रासाउन्ड वा स्क्यान रिपोर्टबाट मिति र गर्भकालीन उमेर प्रविष्ट गर्नुहोस्।',
    'settings.scanDateLabel': 'स्क्यान मिति',
    'settings.scanAgeLabel': 'स्क्यानमा उमेर',
    'settings.weeks': 'हप्ता',
    'settings.days': 'दिन',
    'settings.clear': 'हटाउनुहोस्',
    'settings.scanWeeksError': 'कृपया १ देखि ४२ बीचको हप्ता प्रविष्ट गर्नुहोस्।',
    'settings.scanDateError': 'कृपया मान्य स्क्यान मिति प्रविष्ट गर्नुहोस्।',

    'settings.role': 'म हुँ',

    // Days
    'day.1': 'आइतबार',
    'day.2': 'सोमबार',
    'day.3': 'मंगलबार',
    'day.4': 'बुधबार',
    'day.5': 'बिहीबार',
    'day.6': 'शुक्रबार',
    'day.7': 'शनिबार',

    // Categories
    'cat.hydration': 'पानी',
    'cat.nutrition': 'पोषण',
    'cat.wellness': 'कल्याण',
    'cat.medical': 'चिकित्सा',
    'cat.movement': 'चलन',
  },
};

export function t(key: string, lang: Language, params?: Record<string, string | number>): string {
  let text = translations[lang][key] || translations['en'][key] || key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}
