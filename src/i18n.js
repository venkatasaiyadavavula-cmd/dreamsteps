// UI translations for DreamSteps.
// Content (lessons) lives in /content and falls back to English separately.

const dict = {
  en: {
    'brand.tagline': 'Every dream starts with a step.',
    'nav.home': 'Journey',
    'nav.progress': 'Progress',
    'nav.skills': 'Sunday Skills',
    'nav.games': 'Games',
    'nav.goals': 'Goals',

    'game.title': 'Games Zone',
    'game.sub': 'Learn like a champion — revise while you play.',
    'game.ladder': 'Knowledge Ladder',
    'game.ladderDesc':
      'Climb five levels by answering your own lesson quizzes. Three lives — reach the top!',
    'game.start': 'Start climbing',
    'game.playAgain': 'Play again',
    'game.level': 'Level',
    'game.lives': 'Lives',
    'game.win': 'You reached the top! 🏆',
    'game.winSub': 'True kotiswarudu of knowledge — your lesson quiz conquered.',
    'game.lose': 'Out of lives — climb again!',
    'game.loseSub': 'Every attempt teaches you something. Revise a lesson and retry.',
    'game.best': 'Best',
    'game.needQuestions':
      'Complete a few lessons first — your quiz questions become the ladder!',
    'game.locked': 'Complete lessons to unlock',

    'game.choose': 'Choose a game',
    'game.memory': 'Memory Match',
    'game.memoryDesc':
      'Flip cards and match each word with its meaning. Fewer moves = sharper memory!',
    'game.moves': 'Moves',
    'game.change': 'Choose another game',
    'game.flipTwo': 'Flip two cards to find a pair.',
    'game.perfect': 'What a memory! 🧠',
    'game.noPairs': 'No match data for this course yet — try Knowledge Ladder!',

    'onboard.welcome': 'Welcome to DreamSteps',
    'onboard.welcomeSub':
      'Pick your dream, and we will walk with you — one small step every day.',
    'onboard.start': 'Get started',
    'onboard.continue': 'Continue my journey',
    'onboard.step': 'Step',
    'onboard.of': 'of',

    'step.language': 'Which language do you prefer?',
    'step.languageSub': 'You can change it any time from the top bar.',
    'step.age': 'Which group are you in?',
    'step.goal': 'What is your dream goal?',
    'step.goalSub': 'Every goal in India can find its path here.',
    'step.time': 'How much time can you give daily?',
    'step.timeSub': 'A short, regular step beats a long, rare one.',
    'step.finish': 'Show my roadmap',

    'lang.en': 'English',
    'lang.te': 'తెలుగు',
    'lang.hi': 'हिन्दी',
    'lang.soon': 'coming soon',

    'age.school': 'School student',
    'age.schoolDesc': 'Classes 6 to 10 — curiosity years',
    'age.youth': 'Youth',
    'age.youthDesc': 'College & 16–25 — building foundations',
    'age.adults': 'Adult',
    'age.adultsDesc': '26+ — career growth & fresh starts',

    'time.label': 'minutes a day',
    'time.recommend': 'Recommended',

    'goal.search': 'Search goals…',
    'goal.notSure': "I'm not sure yet",
    'goal.comingSoon': 'Coming soon',
    'goal.interested': "I'm interested — notify me",
    'goal.interestedDone': "You're on the list for this goal ✓",
    'goal.noCourseTitle': 'This path is being written',
    'goal.noCourseSub':
      'Great ambition! Lessons for this goal are on the way. Meanwhile you can explore another goal or check back soon.',
    'goal.suggested': 'Available right now',

    'home.greeting.morning': 'Good morning',
    'home.greeting.afternoon': 'Good afternoon',
    'home.greeting.evening': 'Good evening',
    'home.todaysStep': "Today's step",
    'home.startDay': 'Start day',
    'home.continueDay': 'Continue day',
    'home.revision': 'Revise this day',
    'home.day': 'Day',
    'home.of': 'of',
    'home.min': 'min',
    'home.stage': 'Stage',
    'home.roadmap': 'Your 365-day roadmap',
    'home.week': 'This week',
    'home.done': 'Done',
    'home.upNext': 'Up next',
    'home.upcoming': 'Upcoming',
    'home.pilotTitle': 'Pilot weeks complete! 🎉',
    'home.pilotSub':
      "You've finished every lesson written so far. New days are being added — until then, revise a day or try a Sunday skill.",
    'home.switchGoal': 'Switch goal',
    'home.viewProgress': 'View progress',
    'home.courseBanner':
      'Translation not ready yet — showing the English version.',

    'lesson.step': 'Lesson',
    'lesson.exit': 'Exit lesson',
    'lesson.habit': 'Good habit',
    'lesson.thought': 'Thought of the day',
    'lesson.movement': 'Move a little',
    'lesson.lesson': "Today's lesson",
    'lesson.activity': 'Your activity',
    'lesson.quiz': 'Quiz time',
    'lesson.closing': 'Before you go',
    'lesson.complete': 'Day complete!',
    'lesson.completeSub': 'You took another step toward your dream.',
    'lesson.backHome': 'Back to my journey',
    'lesson.next': 'Next',
    'lesson.begin': 'Begin',
    'lesson.retake': 'Take the quiz again',
    'lesson.score': 'Quiz score',

    'quiz.of': 'Question',
    'quiz.correct': 'Correct! 🎉',
    'quiz.wrong': 'Not quite — here is the right one.',
    'quiz.why': 'Why?',
    'quiz.seeResult': 'See my result',
    'quiz.perfect': 'Perfect score! You are a star ⭐',
    'quiz.good': 'Well done! Keep stepping forward.',
    'quiz.keep': 'Good effort — revise and try again anytime.',

    'progress.title': 'Your progress',
    'progress.daysDone': 'Days completed',
    'progress.bestQuiz': 'Best quiz',
    'progress.stageNow': 'Current stage',
    'progress.map': 'Journey map',
    'progress.badges': 'Badges',
    'progress.noPressure':
      'Missed a few days? No problem at all — your journey continues from where you stopped. Learning is never a punishment.',
    'progress.reset': 'Reset all data',
    'progress.resetConfirm':
      'This will erase your progress on this device. Are you sure?',
    'progress.badge.first': 'First Step',
    'progress.badge.week': 'One Week Walker',
    'progress.badge.fortnight': 'Fortnight Explorer',
    'progress.badge.month': 'Month Climber',
    'progress.badge.hundred': 'Hundred Club',

    'skills.title': 'Sunday Skills',
    'skills.sub':
      'Every Sunday, one small skill. Five Sundays make one skill — then we move to the next.',
    'skills.sundays': 'Sundays',
    'skills.markDone': 'Mark this Sunday done',
    'skills.done': 'Done',
    'skills.activity': 'Activity',
    'skills.tip': 'Tip',
    'skills.allDone': 'Skill complete! 🏆 Pick the next one when you are ready.',
    'skills.none': 'No skills yet.',

    'goals.title': 'All goals',
    'goals.sub': 'Every ambition deserves a path. Pick one to begin.',
    'goals.current': 'Current',

    'common.back': 'Back',
    'common.next': 'Next',
    'common.close': 'Close',
    'common.minutes': 'min',
    'common.loading': 'Loading…'
  },

  te: {
    'brand.tagline': 'ప్రతి కల ఒక్క అడుగుతో మొదలవుతుంది.',
    'nav.home': 'ప్రయాణం',
    'nav.progress': 'పురోగతి',
    'nav.skills': 'ఆదివారం స్కిల్స్',
    'nav.games': 'ఆటలు',
    'nav.goals': 'గోల్స్',

    'game.title': 'ఆటల ప్రాంతం',
    'game.sub': 'ఛాంపియన్‌లా నేర్చుకోండి — ఆడుతూనే రివైజ్ చేయండి.',
    'game.ladder': 'జ్ఞాన మెట్లు',
    'game.ladderDesc':
      'మీ పాఠాల క్విజ్ ప్రశ్నలతో ఐదు స్థాయిలు ఎక్కండి. మూడు ప్రాణాలు — పైకి చేరండి!',
    'game.start': 'ఎక్కడం మొదలుపెట్టండి',
    'game.playAgain': 'మళ్లీ ఆడండి',
    'game.level': 'స్థాయి',
    'game.lives': 'ప్రాణాలు',
    'game.win': 'మీరు పైకి చేరారు! 🏆',
    'game.winSub': 'జ్ఞానపు నిజమైన కోటీశ్వరుడు — మీ పాఠాల క్విజ్ గెలిచింది.',
    'game.lose': 'ప్రాణాలు అయిపోయాయి — మళ్లీ ఎక్కండి!',
    'game.loseSub': 'ప్రతి ప్రయత్నం ఏదో నేర్పుతుంది. ఒక పాఠం రివైజ్ చేసి మళ్లీ ప్రయత్నించండి.',
    'game.best': 'ఉత్తమం',
    'game.needQuestions':
      'ముందుగా కొన్ని పాఠాలు పూర్తిచేయండి — మీ క్విజ్ ప్రశ్నలే మెట్లు అవుతాయి!',
    'game.locked': 'అన్లాక్ చేయడానికి పాఠాలు పూర్తిచేయండి',

    'game.choose': 'ఆట ఎంచుకోండి',
    'game.memory': 'జ్ఞాపకం మ్యాచ్',
    'game.memoryDesc':
      'కార్డులు తిప్పి ప్రతి పదాన్ని దాని అర్థంతో కలపండి. తక్కువ కదలికలు = పదునైన జ్ఞాపకం!',
    'game.moves': 'కదలికలు',
    'game.change': 'ఇంకో ఆట ఎంచుకోండి',
    'game.flipTwo': 'జత కనుగొనడానికి రెండు కార్డులు తిప్పండి.',
    'game.perfect': 'ఎంత గొప్ప జ్ఞాపకం! 🧠',
    'game.noPairs': 'ఈ కోర్స్‌కు ఇంకా match data లేదు — జ్ఞాన మెట్లు ప్రయత్నించండి!',

    'onboard.welcome': 'DreamSteps కి స్వాగతం',
    'onboard.welcomeSub':
      'మీ కలను ఎంచుకోండి — ప్రతిరోజూ ఒక చిన్న అడుగుతో మేము మీతో నడుస్తాం.',
    'onboard.start': 'మొదలుపెట్టండి',
    'onboard.continue': 'నా ప్రయాణం కొనసాగించండి',
    'onboard.step': 'స్టెప్',
    'onboard.of': 'లో',

    'step.language': 'మీకు ఏ భాష ఇష్టం?',
    'step.languageSub': 'పైన ఉన్న బార్ నుంచి ఎప్పుడైనా మార్చుకోవచ్చు.',
    'step.age': 'మీరు ఏ వర్గానికి చెందినవారు?',
    'step.goal': 'మీ డ్రీమ్ గోల్ ఏంటి?',
    'step.goalSub': 'భారతదేశంలోని ప్రతి గోల్‌కూ ఇక్కడ ఒక దారి ఉంటుంది.',
    'step.time': 'రోజుకు ఎంత సమయం ఇవ్వగలరు?',
    'step.timeSub': 'తక్కువ సేపైనా క్రమంగా ఇవ్వడం మంచిది.',
    'step.finish': 'నా రోడ్‌మ్యాప్ చూపించు',

    'lang.en': 'English',
    'lang.te': 'తెలుగు',
    'lang.hi': 'हिन्दी',
    'lang.soon': 'త్వరలో',

    'age.school': 'స్కూల్ విద్యార్థి',
    'age.schoolDesc': '6 నుంచి 10 తరగతులు — ఆసక్తుల వయసు',
    'age.youth': 'యువత',
    'age.youthDesc': 'కాలేజ్ & 16–25 — పునాదులు వేసే సమయం',
    'age.adults': 'పెద్దవారు',
    'age.adultsDesc': '26+ — కెరీర్ గ్రోత్ & కొత్త మొదలు',

    'time.label': 'నిమిషాలు రోజుకు',
    'time.recommend': 'సిఫారసు',

    'goal.search': 'గోల్స్ వెతకండి…',
    'goal.notSure': 'ఇంకా తెలియదు',
    'goal.comingSoon': 'త్వరలో వస్తుంది',
    'goal.interested': 'నాకు ఆసక్తి ఉంది — చెప్పండి',
    'goal.interestedDone': 'ఈ గోల్ జాబితాలో మీరు ఉన్నారు ✓',
    'goal.noCourseTitle': 'ఈ దారి రాయబడుతోంది',
    'goal.noCourseSub':
      'గొప్ప లక్ష్యం! ఈ గోల్ పాఠాలు త్వరలో అందుబాటులోకి వస్తాయి. లోపల ఇంకో గోల్ చూడండి లేదా త్వరలో మళ్లీ రండి.',
    'goal.suggested': 'ఇప్పుడే అందుబాటులో',

    'home.greeting.morning': 'శుభోదయం',
    'home.greeting.afternoon': 'శుభ మధ్యాహ్నం',
    'home.greeting.evening': 'శుభ సాయంత్రం',
    'home.todaysStep': 'ఈ రోజు అడుగు',
    'home.startDay': 'డే స్టార్ట్',
    'home.continueDay': 'కొనసాగించండి',
    'home.revision': 'ఈ రోజును రివైజ్ చేయండి',
    'home.day': 'డే',
    'home.of': 'లో',
    'home.min': 'నిమి',
    'home.stage': 'స్టేజ్',
    'home.roadmap': 'మీ 365-రోజుల రోడ్‌మ్యాప్',
    'home.week': 'ఈ వారం',
    'home.done': 'పూర్తి',
    'home.upNext': 'తర్వాత',
    'home.upcoming': 'రాబోయేవి',
    'home.pilotTitle': 'పైలట్ వారాలు పూర్తయ్యాయి! 🎉',
    'home.pilotSub':
      'ఇప్పటివరకు రాసిన పాఠాలన్నీ మీరు పూర్తిచేశారు. కొత్త రోజులు చేర్చబడుతున్నాయి — అప్పటివరకు ఒక రోజును రివైజ్ చేయండి లేదా ఆదివారం స్కిల్ ప్రయత్నించండి.',
    'home.switchGoal': 'గోల్ మార్చండి',
    'home.viewProgress': 'పురోగతి చూడండి',
    'home.courseBanner': 'అనువాదం సిద్ధంగా లేదు — English వెర్షన్ చూపిస్తున్నాం.',

    'lesson.step': 'పాఠం',
    'lesson.exit': 'పాఠం నుంచి నిష్క్రమించండి',
    'lesson.habit': 'మంచి అలవాటు',
    'lesson.thought': 'ఈ రోజు ఆలోచన',
    'lesson.movement': 'కొంచెం కదలండి',
    'lesson.lesson': 'ఈ రోజు పాఠం',
    'lesson.activity': 'మీ కార్యకలాపం',
    'lesson.quiz': 'క్విజ్ సమయం',
    'lesson.closing': 'వెళ్లే ముందు',
    'lesson.complete': 'రోజు పూర్తి!',
    'lesson.completeSub': 'మీ కల వైపు మరొక అడుగు వేశారు.',
    'lesson.backHome': 'నా ప్రయాణానికి తిరిగి',
    'lesson.next': 'తర్వాత',
    'lesson.begin': 'మొదలుపెట్టండి',
    'lesson.retake': 'క్విజ్ మళ్లీ తీసుకోండి',
    'lesson.score': 'క్విజ్ స్కోర్',

    'quiz.of': 'ప్రశ్న',
    'quiz.correct': 'సరైనది! 🎉',
    'quiz.wrong': 'అది కాదు — సరైనది ఇది.',
    'quiz.why': 'ఎందుకు?',
    'quiz.seeResult': 'నా ఫలితం చూడండి',
    'quiz.perfect': 'పర్ఫెక్ట్ స్కోర్! మీరు స్టార్ ⭐',
    'quiz.good': 'బాగా చేశారు! ముందుకు సాగండి.',
    'quiz.keep': 'మంచి ప్రయత్నం — ఎప్పుడైనా రివైజ్ చేసి మళ్లీ ప్రయత్నించండి.',

    'progress.title': 'మీ పురోగతి',
    'progress.daysDone': 'పూర్తయిన రోజులు',
    'progress.bestQuiz': 'మెరుగైన క్విజ్',
    'progress.stageNow': 'ప్రస్తుత స్టేజ్',
    'progress.map': 'ప్రయాణ మ్యాప్',
    'progress.badges': 'బ్యాడ్జీలు',
    'progress.noPressure':
      'కొన్ని రోజులు వదిలేశారా? అసలు సమస్య లేదు — ఆపిన చోట నుంచే మీ ప్రయాణం కొనసాగుతుంది. నేర్చుకోవడం శిక్ష కాదు.',
    'progress.reset': 'అన్నీ రీసెట్ చేయండి',
    'progress.resetConfirm':
      'ఈ పరికరంలోని మీ పురోగతి అంతా పోతుంది. ఖచ్చితంగానా?',
    'progress.badge.first': 'మొదటి అడుగు',
    'progress.badge.week': 'వారం నడకగాడు',
    'progress.badge.fortnight': 'పద్దెనిమిది రోజుల అన్వేషకుడు',
    'progress.badge.month': 'నెల ఎక్కువవాడు',
    'progress.badge.hundred': 'వందల క్లబ్',

    'skills.title': 'ఆదివారం స్కిల్స్',
    'skills.sub':
      'ప్రతి ఆదివారం — ఒక చిన్న స్కిల్. ఐదు ఆదివారాలకు ఒక స్కిల్ పూర్తి — తర్వాత తదుపరిదానికి.',
    'skills.sundays': 'ఆదివారాలు',
    'skills.markDone': 'ఈ ఆదివారం పూర్తిగా గుర్తించండి',
    'skills.done': 'పూర్తి',
    'skills.activity': 'కార్యకలాపం',
    'skills.tip': 'చిట్కా',
    'skills.allDone': 'స్కిల్ పూర్తి! 🏆 సిద్ధమైనప్పుడు తదుపరిదాన్ని ఎంచుకోండి.',
    'skills.none': 'స్కిల్స్ లేవు.',

    'goals.title': 'అన్ని గోల్స్',
    'goals.sub': 'ప్రతి లక్ష్యానికి ఒక దారి ఉండాలి. ఒకటి ఎంచుకుని మొదలుపెట్టండి.',
    'goals.current': 'ప్రస్తుతం',

    'common.back': 'వెనక్కి',
    'common.next': 'తర్వాత',
    'common.close': 'మూసివేయండి',
    'common.minutes': 'నిమి',
    'common.loading': 'లోడ్ అవుతోంది…'
  },

  hi: {
    'brand.tagline': 'हर सपना एक कदम से शुरू होता है।',
    'nav.home': 'यात्रा',
    'nav.progress': 'प्रगति',
    'nav.skills': 'रविवार कौशल',
    'nav.games': 'खेल',
    'nav.goals': 'लक्ष्य',

    'game.title': 'खेल क्षेत्र',
    'game.sub': 'चैंपियन की तरह सीखें — खेलते हुए दोहराएँ।',
    'game.ladder': 'ज्ञान सीढ़ी',
    'game.ladderDesc':
      'अपने पाठों के प्रश्नों से पाँच स्तर चढ़ें। तीन जीवन — शीर्ष तक पहुँचें!',
    'game.start': 'चढ़ना शुरू करें',
    'game.playAgain': 'फिर खेलें',
    'game.level': 'स्तर',
    'game.lives': 'जीवन',
    'game.win': 'आप शीर्ष पर पहुँचे! 🏆',
    'game.winSub': 'ज्ञान के असली कोटिश्वर — आपकी पाठ प्रश्नोत्तरी जीत गई।',
    'game.lose': 'जीवन समाप्त — फिर चढ़ें!',
    'game.loseSub': 'हर कोशिश कुछ सिखाती है। एक पाठ दोहराएँ और फिर कोशिश करें।',
    'game.best': 'सर्वश्रेष्ठ',
    'game.needQuestions':
      'पहले कुछ पाठ पूरे करें — आपके प्रश्न ही सीढ़ी बनेंगे!',
    'game.locked': 'अनलॉक करने के लिए पाठ पूरे करें',

    'game.choose': 'खेल चुनें',
    'game.memory': 'स्मृति मैच',
    'game.memoryDesc':
      'कार्ड पलटें और हर शब्द को उसके अर्थ से मिलाएँ। कम चालें = तेज़ स्मृति!',
    'game.moves': 'चालें',
    'game.change': 'दूसरा खेल चुनें',
    'game.flipTwo': 'जोड़ी खोजने के लिए दो कार्ड पलटें।',
    'game.perfect': 'क्या स्मृति है! 🧠',
    'game.noPairs': 'इस कोर्स का मैच डेटा अभी नहीं — ज्ञान सीढ़ी आज़माएँ!',

    'onboard.welcome': 'DreamSteps में आपका स्वागत है',
    'onboard.welcomeSub':
      'अपना सपना चुनें — हम हर दिन एक छोटे कदम के साथ आपके साथ चलेंगे।',
    'onboard.start': 'शुरू करें',
    'onboard.continue': 'मेरी यात्रा जारी रखें',
    'onboard.step': 'चरण',
    'onboard.of': 'में से',

    'step.language': 'आपको कौन सी भाषा पसंद है?',
    'step.languageSub': 'आप ऊपर की पट्टी से कभी भी बदल सकते हैं।',
    'step.age': 'आप किस समूह से हैं?',
    'step.goal': 'आपका सपना लक्ष्य क्या है?',
    'step.goalSub': 'भारत के हर लक्ष्य का यहाँ एक रास्ता है।',
    'step.time': 'आप रोज़ कितना समय दे सकते हैं?',
    'step.timeSub': 'छोटा पर नियमित कदम, लंबा पर कभी-कभार कदम से बेहतर है।',
    'step.finish': 'मेरा रोडमैप दिखाएं',

    'lang.en': 'English',
    'lang.te': 'తెలుగు',
    'lang.hi': 'हिन्दी',
    'lang.soon': 'जल्द आ रहा है',

    'age.school': 'स्कूल छात्र',
    'age.schoolDesc': 'कक्षा 6 से 10 — जिज्ञासा के वर्ष',
    'age.youth': 'युवा',
    'age.youthDesc': 'कॉलेज और 16–25 — नींव बनाने का समय',
    'age.adults': 'वयस्क',
    'age.adultsDesc': '26+ — करियर वृद्धि और नई शुरुआत',

    'time.label': 'मिनट रोज़',
    'time.recommend': 'सुझाव',

    'goal.search': 'लक्ष्य खोजें…',
    'goal.notSure': 'अभी पता नहीं',
    'goal.comingSoon': 'जल्द आ रहा है',
    'goal.interested': 'मुझे रुचि है — बताएं',
    'goal.interestedDone': 'इस लक्ष्य की सूची में आप हैं ✓',
    'goal.noCourseTitle': 'यह रास्ता लिखा जा रहा है',
    'goal.noCourseSub':
      'बढ़िया लक्ष्य! इस लक्ष्य के पाठ जल्द आ रहे हैं। तब तक कोई दूसरा लक्ष्य देखें या जल्द फिर आएं।',
    'goal.suggested': 'अभी उपलब्ध',

    'home.greeting.morning': 'सुप्रभात',
    'home.greeting.afternoon': 'नमस्कार',
    'home.greeting.evening': 'शुभ संध्या',
    'home.todaysStep': 'आज का कदम',
    'home.startDay': 'दिन शुरू करें',
    'home.continueDay': 'जारी रखें',
    'home.revision': 'इस दिन को दोहराएं',
    'home.day': 'दिन',
    'home.of': 'में से',
    'home.min': 'मिन',
    'home.stage': 'चरण',
    'home.roadmap': 'आपका 365-दिन का रोडमैप',
    'home.week': 'इस हफ़्ते',
    'home.done': 'पूरा',
    'home.upNext': 'आगे',
    'home.upcoming': 'आने वाले',
    'home.pilotTitle': 'पायलट हफ़्ते पूरे! 🎉',
    'home.pilotSub':
      'अब तक लिखे सभी पाठ आपने पूरे कर लिए। नए दिन जोड़े जा रहे हैं — तब तक कोई दिन दोहराएं या रविवार कौशल आज़माएं।',
    'home.switchGoal': 'लक्ष्य बदलें',
    'home.viewProgress': 'प्रगति देखें',
    'home.courseBanner': 'अनुवाद तैयार नहीं — English संस्करण दिखा रहे हैं।',

    'lesson.step': 'पाठ',
    'lesson.exit': 'पाठ से बाहर',
    'lesson.habit': 'अच्छी आदत',
    'lesson.thought': 'आज की सोच',
    'lesson.movement': 'थोड़ा हिलें',
    'lesson.lesson': 'आज का पाठ',
    'lesson.activity': 'आपकी गतिविधि',
    'lesson.quiz': 'प्रश्नोत्तरी समय',
    'lesson.closing': 'जाने से पहले',
    'lesson.complete': 'दिन पूरा!',
    'lesson.completeSub': 'आपने सपने की ओर एक और कदम बढ़ाया।',
    'lesson.backHome': 'मेरी यात्रा पर लौटें',
    'lesson.next': 'आगे',
    'lesson.begin': 'शुरू करें',
    'lesson.retake': 'प्रश्नोत्तरी फिर दें',
    'lesson.score': 'प्रश्नोत्तरी अंक',

    'quiz.of': 'प्रश्न',
    'quiz.correct': 'सही! 🎉',
    'quiz.wrong': 'सही नहीं — सही उत्तर यह है।',
    'quiz.why': 'क्यों?',
    'quiz.seeResult': 'मेरा परिणाम देखें',
    'quiz.perfect': 'परफ़ेक्ट अंक! आप स्टार हैं ⭐',
    'quiz.good': 'बढ़िया! आगे बढ़ते रहें।',
    'quiz.keep': 'अच्छा प्रयास — कभी भी दोहराकर फिर कोशिश करें।',

    'progress.title': 'आपकी प्रगति',
    'progress.daysDone': 'पूरे दिन',
    'progress.bestQuiz': 'सर्वश्रेष्ठ प्रश्नोत्तरी',
    'progress.stageNow': 'वर्तमान चरण',
    'progress.map': 'यात्रा मानचित्र',
    'progress.badges': 'बैज',
    'progress.noPressure':
      'कुछ दिन छूट गए? कोई बात नहीं — जहाँ रुके थे वहीं से यात्रा जारी है। सीखना कभी सज़ा नहीं होती।',
    'progress.reset': 'सब रीसेट करें',
    'progress.resetConfirm':
      'इस डिवाइस की आपकी प्रगति मिट जाएगी। क्या आप निश्चित हैं?',
    'progress.badge.first': 'पहला कदम',
    'progress.badge.week': 'एक हफ़्ते का चालक',
    'progress.badge.fortnight': 'पंद्रह दिन का खोजी',
    'progress.badge.month': 'महीने का चढ़ने वाला',
    'progress.badge.hundred': 'सैकड़ा क्लब',

    'skills.title': 'रविवार कौशल',
    'skills.sub':
      'हर रविवार, एक छोटा कौशल। पाँच रविवारों में एक कौशल — फिर अगले पर चलें।',
    'skills.sundays': 'रविवार',
    'skills.markDone': 'इस रविवार को पूरा मानें',
    'skills.done': 'पूरा',
    'skills.activity': 'गतिविधि',
    'skills.tip': 'सुझाव',
    'skills.allDone': 'कौशल पूरा! 🏆 तैयार हों तो अगला चुनें।',
    'skills.none': 'कोई कौशल नहीं।',

    'goals.title': 'सभी लक्ष्य',
    'goals.sub': 'हर इरादे का एक रास्ता होना चाहिए। एक चुनकर शुरू करें।',
    'goals.current': 'वर्तमान',

    'common.back': 'पीछे',
    'common.next': 'आगे',
    'common.close': 'बंद करें',
    'common.minutes': 'मिन',
    'common.loading': 'लोड हो रहा है…'
  }
}

export const LANGS = ['en', 'te', 'hi']

export const EXTRA_LANGS = [
  { code: 'ta', name: 'தமிழ்' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'mr', name: 'मराठी' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'മലയാളം' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ' },
  { code: 'or', name: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'অসমীয়া' }
]

export function t(lang, key) {
  const table = dict[lang] || dict.en
  if (table[key] != null) return table[key]
  if (dict.en[key] != null) return dict.en[key]
  return key
}

export function greetKey(hour) {
  if (hour < 12) return 'home.greeting.morning'
  if (hour < 17) return 'home.greeting.afternoon'
  return 'home.greeting.evening'
}
