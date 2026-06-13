import { createContext, useContext, useState, ReactNode } from "react";

type Language = "eng" | "uzb" | "rus";

interface Translations {
  [key: string]: {
    eng: string;
    uzb: string;
    rus: string;
  };
}

const translations: Translations = {
  // Navigation
  exploreLabs: { eng: "Explore Labs", uzb: "Laboratoriyalarni o'rganing", rus: "Исследуйте лаборатории" },
  uploadExperiment: { eng: "Upload Experiment", uzb: "Tajriba yuklash", rus: "Загрузить эксперимент" },
  community: { eng: "Community", uzb: "Hamjamiyat", rus: "Сообщество" },
  signIn: { eng: "Sign In", uzb: "Kirish", rus: "Войти" },
  profile: { eng: "Profile", uzb: "Profil", rus: "Профиль" },
  
  // Hero
  heroTitle: { eng: "Explore, Create, and Share Science — Together", uzb: "Ilmni birgalikda o'rganing, yarating va baham ko'ring", rus: "Исследуйте, создавайте и делитесь наукой — вместе" },
  heroSubtitle: { eng: "Watch, learn, and share real experiments from students around the world. Join a global community passionate about science.", uzb: "Dunyo bo'ylab talabalarning haqiqiy tajribalarini tomosha qiling, o'rganing va baham ko'ring. Ilmga ishtiyoqli global hamjamiyatga qo'shiling.", rus: "Смотрите, учитесь и делитесь реальными экспериментами студентов со всего мира. Присоединяйтесь к глобальному научному сообществу." },
  exploreExperiments: { eng: "Explore Experiments", uzb: "Tajribalarni o'rganing", rus: "Исследуйте эксперименты" },
  shareYourLab: { eng: "Share Your Lab Video", uzb: "Laboratoriya videongizni ulashing", rus: "Поделитесь видео вашей лаборатории" },
  experiments: { eng: "Experiments", uzb: "Tajribalar", rus: "Эксперименты" },
  countries: { eng: "Countries", uzb: "Mamlakatlar", rus: "Страны" },
  students: { eng: "Students", uzb: "Talabalar", rus: "Студенты" },
  
  // How It Works
  howItWorks: { eng: "How It Works", uzb: "Qanday ishlaydi", rus: "Как это работает" },
  howItWorksSubtitle: { eng: "Join our community in just 5 simple steps", uzb: "Hamjamiyatga 5 ta oddiy qadam bilan qo'shiling", rus: "Присоединяйтесь к нашему сообществу всего за 5 простых шагов" },
  record: { eng: "Record", uzb: "Yozib olish", rus: "Запись" },
  recordDesc: { eng: "Film your science experiment", uzb: "Ilmiy tajribangizni suratga oling", rus: "Снимите свой научный эксперимент" },
  upload: { eng: "Upload", uzb: "Yuklash", rus: "Загрузить" },
  uploadDesc: { eng: "Share it with the world", uzb: "Dunyoga ulashing", rus: "Поделитесь с миром" },
  explore: { eng: "Explore", uzb: "O'rganish", rus: "Исследовать" },
  exploreDesc: { eng: "Watch experiments globally", uzb: "Global tajribalarni tomosha qiling", rus: "Смотрите эксперименты по всему миру" },
  quiz: { eng: "Quiz", uzb: "Viktorina", rus: "Викторина" },
  quizDesc: { eng: "Test your knowledge", uzb: "Bilimingizni sinab ko'ring", rus: "Проверьте свои знания" },
  earnBadges: { eng: "Earn Badges", uzb: "Nishonlar oling", rus: "Получайте значки" },
  earnBadgesDesc: { eng: "Collect achievements", uzb: "Yutuqlarni to'plang", rus: "Собирайте достижения" },
  
  // Trending Labs
  trendingLabs: { eng: "Trending Labs", uzb: "Mashhur laboratoriyalar", rus: "Популярные лаборатории" },
  trendingSubtitle: { eng: "Discover the most popular experiments from around the world", uzb: "Dunyo bo'ylab eng mashhur tajribalarni kashf eting", rus: "Откройте для себя самые популярные эксперименты со всего мира" },
  view: { eng: "View", uzb: "Ko'rish", rus: "Смотреть" },
  viewAll: { eng: "View All Experiments", uzb: "Barcha tajribalarni ko'rish", rus: "Посмотреть все эксперименты" },
  chemistry: { eng: "Chemistry", uzb: "Kimyo", rus: "Химия" },
  physics: { eng: "Physics", uzb: "Fizika", rus: "Физика" },
  biology: { eng: "Biology", uzb: "Biologiya", rus: "Биология" },
  
  // Profile
  personalProfile: { eng: "Your Personal Lab Profile", uzb: "Sizning shaxsiy laboratoriya profilingiz", rus: "Ваш личный профиль лаборатории" },
  trackProgress: { eng: "Track your progress, achievements, and contributions", uzb: "Taraqqiyotingiz, yutuqlaringiz va hissalaringizni kuzating", rus: "Отслеживайте свой прогресс, достижения и вклад" },
  labsPosted: { eng: "Labs Posted", uzb: "Yuklangan laboratoriyalar", rus: "Опубликовано лабораторий" },
  labsWatched: { eng: "Labs Watched", uzb: "Ko'rilgan laboratoriyalar", rus: "Просмотрено лабораторий" },
  quizzesSolved: { eng: "Quizzes Solved", uzb: "Yechilgan viktorinalar", rus: "Решено викторин" },
  awardsEarned: { eng: "Awards Earned", uzb: "Qo'lga kiritilgan mukofotlar", rus: "Заработано наград" },
  myLabs: { eng: "My Labs", uzb: "Mening laboratoriyalarim", rus: "Мои лаборатории" },
  myQuizzes: { eng: "My Quizzes", uzb: "Mening viktorinalarim", rus: "Мои викторины" },
  achievements: { eng: "Achievements", uzb: "Yutuqlar", rus: "Достижения" },
  settings: { eng: "Settings", uzb: "Sozlamalar", rus: "Настройки" },
  
  // Awards
  awardsSystem: { eng: "Awards & Points System", uzb: "Mukofotlar va ballar tizimi", rus: "Система наград и баллов" },
  earnPoints: { eng: "Earn points for your contributions and unlock exclusive badges", uzb: "Hissalaringiz uchun ballar to'plang va maxsus nishonlarni oching", rus: "Зарабатывайте баллы за свой вклад и получайте эксклюзивные значки" },
  howToEarn: { eng: "How to Earn Points", uzb: "Ballar qanday yig'iladi", rus: "Как заработать баллы" },
  unlockBadges: { eng: "Unlock Badges", uzb: "Nishonlarni ochish", rus: "Разблокировать значки" },
  
  // Multilingual
  learnInYourLanguage: { eng: "Learn Science in Your Language", uzb: "Ilmni o'z tilingizda o'rganing", rus: "Изучайте науку на своем языке" },
  autoTranslated: { eng: "All videos, explanations, and quizzes are automatically translated into Uzbek, English, and Russian. Science education should be accessible to everyone.", uzb: "Barcha videolar, tushuntirishlar va viktorinalar avtomatik ravishda o'zbek, ingliz va rus tillariga tarjima qilinadi. Ilmiy ta'lim hamma uchun ochiq bo'lishi kerak.", rus: "Все видео, объяснения и викторины автоматически переводятся на узбекский, английский и русский языки. Научное образование должно быть доступно всем." },
  
  // Contact
  letsConnect: { eng: "Let's Connect!", uzb: "Keling, bog'lanaylik!", rus: "Давайте свяжемся!" },
  contactText: { eng: "For partnerships or support, reach out anytime!", uzb: "Hamkorlik yoki yordam uchun istalgan vaqtda murojaat qiling!", rus: "Для партнерства или поддержки, обращайтесь в любое время!" },
  
  // Search
  searchPlaceholder: { eng: "Search experiments...", uzb: "Tajribalarni qidirish...", rus: "Поиск экспериментов..." },
  
  // Auth
  signInTitle: { eng: "Sign In to LabXplore", uzb: "LabXplore'ga kirish", rus: "Войти в LabXplore" },
  signInWithGoogle: { eng: "Sign in with Google", uzb: "Google orqali kirish", rus: "Войти через Google" },
  orContinueWith: { eng: "Or continue with", uzb: "Yoki davom eting", rus: "Или продолжите с" },
  email: { eng: "Email", uzb: "Elektron pochta", rus: "Электронная почта" },
  fullName: { eng: "Full Name", uzb: "To'liq ism", rus: "Полное имя" },
  username: { eng: "Username", uzb: "Foydalanuvchi nomi", rus: "Имя пользователя" },
  grade: { eng: "Grade/Class", uzb: "Sinf", rus: "Класс" },
  school: { eng: "School", uzb: "Maktab", rus: "Школа" },
  continue: { eng: "Continue", uzb: "Davom etish", rus: "Продолжить" },
  
  // Profile Settings
  editProfile: { eng: "Edit Profile", uzb: "Profilni tahrirlash", rus: "Редактировать профиль" },
  darkMode: { eng: "Dark Mode", uzb: "Qorong'i rejim", rus: "Темный режим" },
  logout: { eng: "Logout", uzb: "Chiqish", rus: "Выйти" },
  
  // Upload
  uploadYourExperiment: { eng: "Upload Your Experiment", uzb: "Tajribangizni yuklang", rus: "Загрузите свой эксперимент" },
  experimentTitle: { eng: "Experiment Title", uzb: "Tajriba sarlavhasi", rus: "Название эксперимента" },
  description: { eng: "Description", uzb: "Tavsif", rus: "Описание" },
  subject: { eng: "Subject", uzb: "Fan", rus: "Предмет" },
  videoUrl: { eng: "Video File", uzb: "Video fayl", rus: "Видео файл" },
  addQuiz: { eng: "Add Quiz Questions", uzb: "Viktorina savollarini qo'shish", rus: "Добавить вопросы викторины" },
  question: { eng: "Question", uzb: "Savol", rus: "Вопрос" },
  option: { eng: "Option", uzb: "Variant", rus: "Вариант" },
  correctAnswer: { eng: "Correct Answer", uzb: "To'g'ri javob", rus: "Правильный ответ" },
  addQuestion: { eng: "Add Question", uzb: "Savol qo'shish", rus: "Добавить вопрос" },
  publish: { eng: "Publish Experiment", uzb: "Tajribani e'lon qilish", rus: "Опубликовать эксперимент" },
  
  // About
  about: { eng: "About", uzb: "Biz haqimizda", rus: "О нас" },
  aboutPlatform: { eng: "Digital Generation Girls 2025", uzb: "Raqamli avlod qizlari 2025", rus: "Цифровое поколение девушек 2025" },
  aboutTitle: { eng: "Empowering Future Scientists", uzb: "Kelajak olimlarini qo'llab-quvvatlash", rus: "Расширение возможностей будущих ученых" },
  aboutSubtitle: { eng: "LabXplore is a revolutionary platform connecting students worldwide through hands-on science experiments, quizzes, and collaborative learning.", uzb: "LabXplore dunyo bo'ylab talabalarni amaliy ilmiy tajribalar, viktorinalar va hamkorlikda o'rganish orqali birlashtiruvchi inqilobiy platformadir.", rus: "LabXplore — это революционная платформа, объединяющая студентов по всему миру через практические научные эксперименты, викторины и совместное обучение." },
  aboutMission: { eng: "Our Mission", uzb: "Bizning missiyamiz", rus: "Наша миссия" },
  aboutMissionDesc: { eng: "To make science education accessible, engaging, and collaborative for all students worldwide, inspiring everyone to explore and innovate in STEM fields.", uzb: "Dunyo bo'ylab barcha talabalar uchun ilmiy ta'limni ochiq, qiziqarli va hamkorlikda amalga oshirish, hammani STEM sohalarida kashf qilish va innovatsiya qilishga ilhomlantirish.", rus: "Сделать научное образование доступным, увлекательным и совместным для всех студентов по всему миру, вдохновляя всех исследовать и вводить инновации в областях STEM." },
  aboutInnovation: { eng: "Innovation Focus", uzb: "Innovatsiya yo'nalishi", rus: "Фокус на инновации" },
  aboutInnovationDesc: { eng: "Students share real experiments recorded on their phones, creating authentic learning experiences that inspire creativity and problem-solving.", uzb: "Talabalar telefonlarida yozilgan haqiqiy tajribalarni baham ko'radilar, bu ijodkorlik va muammolarni hal qilishni ilhomlantiradigan haqiqiy ta'lim tajribasini yaratadi.", rus: "Студенты делятся реальными экспериментами, записанными на свои телефоны, создавая подлинный учебный опыт, который вдохновляет на творчество и решение проблем." },
  aboutCommunity: { eng: "Global Community", uzb: "Global hamjamiyat", rus: "Глобальное сообщество" },
  aboutCommunityDesc: { eng: "Connect with fellow science enthusiasts from 50+ countries, learn in your native language, and share knowledge across cultures.", uzb: "50+ mamlakatdan ilm ixlosmandlari bilan bog'laning, ona tilingizda o'rganing va madaniyatlar o'rtasida bilim almashing.", rus: "Общайтесь с энтузиастами науки из 50+ стран, учитесь на родном языке и делитесь знаниями между культурами." },
  aboutEmpowerment: { eng: "Youth Empowerment", uzb: "Yoshlarni qo'llab-quvvatlash", rus: "Расширение возможностей молодежи" },
  aboutEmpowermentDesc: { eng: "Earn badges, solve quizzes, and build your scientific portfolio while contributing to a global knowledge base.", uzb: "Nishonlar qo'lga kiriting, viktorinalarni yeching va global bilimlar bazasiga hissa qo'shib, o'z ilmiy portfolioingizni yarating.", rus: "Зарабатывайте значки, решайте викторины и создавайте свое научное портфолио, внося вклад в глобальную базу знаний." },
  competitionTitle: { eng: "Built for Digital Generation Girls 2025 Competition", uzb: "Digital Generation Girls 2025 musobaqasi uchun yaratilgan", rus: "Создано для конкурса Digital Generation Girls 2025" },
  competitionDesc: { eng: "This platform addresses the critical need for accessible STEM education and empowers all students globally to pursue science through an innovative, multilingual, and community-driven approach.", uzb: "Ushbu platforma STEM ta'limining muhim ehtiyojini qondiradi va innovatsion, ko'p tilli va hamjamiyat tomonidan boshqariladigan yondashuv orqali dunyo bo'ylab barcha talabalarni ilmni o'rganishga qo'llab-quvvatlaydi.", rus: "Эта платформа решает критическую потребность в доступном STEM-образовании и расширяет возможности всех студентов по всему миру для изучения науки через инновационный, многоязычный и управляемый сообществом подход." },
  problemSolving: { eng: "Problem-Solving", uzb: "Muammolarni hal qilish", rus: "Решение проблем" },
  innovation: { eng: "Innovation", uzb: "Innovatsiya", rus: "Инновация" },
  globalImpact: { eng: "Global Impact", uzb: "Global ta'sir", rus: "Глобальное влияние" },
  myUploadedVideos: { eng: "My Uploaded Videos", uzb: "Mening yuklagan videolarim", rus: "Мои загруженные видео" },
  searchBySubject: { eng: "Filter by Subject", uzb: "Fan bo'yicha filtr", rus: "Фильтр по предмету" },
  allSubjects: { eng: "All Subjects", uzb: "Barcha fanlar", rus: "Все предметы" },
  allExperiments: { eng: "All Experiments", uzb: "Barcha tajribalar", rus: "Все эксперименты" },
  exploreAllExperiments: { eng: "Explore all science experiments from students worldwide", uzb: "Dunyo bo'ylab talabalarning barcha ilmiy tajribalarini o'rganing", rus: "Исследуйте все научные эксперименты студентов со всего мира" },
  experimentsFound: { eng: "experiments found", uzb: "tajriba topildi", rus: "экспериментов найдено" },
  explanation: { eng: "Explanation", uzb: "Tushuntirish", rus: "Объяснение" },
  experimentExplanation: { eng: "Experiment Explanation", uzb: "Tajriba tushuntirilishi", rus: "Объяснение эксперимента" },
  testYourKnowledge: { eng: "Test Your Knowledge", uzb: "Bilimingizni sinab ko'ring", rus: "Проверьте свои знания" },
  questions: { eng: "questions", uzb: "savollar", rus: "вопросов" },
  yourScore: { eng: "Your Score", uzb: "Sizning natijangiz", rus: "Ваш результат" },
  submitQuiz: { eng: "Submit Quiz", uzb: "Viktorinani yuborish", rus: "Отправить викторину" },
  retakeQuiz: { eng: "Retake Quiz", uzb: "Viktorinani qayta topshirish", rus: "Пересдать викторину" },
  ourTeam: { eng: "Our Team", uzb: "Bizning jamoamiz", rus: "Наша команда" },
  teamDescription: { eng: "Created by students from INHA University in Tashkent", uzb: "Toshkentdagi INHA universiteti talabalari tomonidan yaratilgan", rus: "Создано студентами университета ИНХА в Ташкенте" },
  competition2025: { eng: "Digital Generation Girls 2025", uzb: "Raqamli avlod qizlari 2025", rus: "Цифровое поколение девушек 2025" },
  featured: { eng: "Featured", uzb: "Tanlangan", rus: "Избранное" },
  clickToWatch: { eng: "Click to watch this physics experiment and take the quiz!", uzb: "Bu fizika tajribasini tomosha qilish va viktorinani topshirish uchun bosing!", rus: "Нажмите, чтобы посмотреть этот физический эксперимент и пройти викторину!" },
  changeProfilePicture: { eng: "Change profile picture", uzb: "Profil rasmini o'zgartirish", rus: "Изменить фото профиля" },
  
  // Pricing
  pricing: { eng: "Pricing", uzb: "Narxlar", rus: "Цены" },
  choosePlan: { eng: "Choose Your Plan", uzb: "Rejangizni tanlang", rus: "Выберите свой план" },
  pricingSubtitle: { eng: "From individual learners to institutions and sponsored competitions - we have the perfect solution for everyone", uzb: "Yakka o'quvchilardan tortib ta'lim muassasalari va homiylik musobaqalarigacha - hammaga mos yechim", rus: "От индивидуальных учеников до учреждений и спонсируемых конкурсов - у нас есть идеальное решение для каждого" },
  popular: { eng: "Popular", uzb: "Mashhur", rus: "Популярный" },
  getStarted: { eng: "Get Started", uzb: "Boshlash", rus: "Начать" },
  contactUs: { eng: "Contact Us", uzb: "Biz bilan bog'laning", rus: "Свяжитесь с нами" },
  viewChallenges: { eng: "View Challenges", uzb: "Musobaqalarni ko'rish", rus: "Посмотреть вызовы" },
  sustainableModel: { eng: "A Sustainable Model for Quality Education", uzb: "Sifatli ta'lim uchun barqaror model", rus: "Устойчивая модель качественного образования" },
  sustainableDesc: { eng: "Our business model ensures LabXplore remains free for all students while providing premium features for those who want more, institutional support for schools, and exciting opportunities through sponsored challenges.", uzb: "Bizning biznes modelimiz LabXplore barcha talabalar uchun bepul bo'lishini ta'minlaydi, ko'proq xohlovchilar uchun premium funksiyalarni, maktablar uchun institutlar yordamini va homiylik musobaqalari orqali qiziqarli imkoniyatlarni taqdim etadi.", rus: "Наша бизнес-модель гарантирует, что LabXplore остается бесплатным для всех студентов, предоставляя премиум-функции для тех, кто хочет больше, институциональную поддержку для школ и захватывающие возможности через спонсируемые конкурсы." },
  freeForAll: { eng: "Free for All", uzb: "Hammaga bepul", rus: "Бесплатно для всех" },
  freeDesc: { eng: "Core features remain accessible to every student worldwide", uzb: "Asosiy funksiyalar dunyo bo'ylab har bir talaba uchun ochiq", rus: "Основные функции остаются доступными для каждого студента по всему миру" },
  schoolSupport: { eng: "School Support", uzb: "Maktablar yordami", rus: "Поддержка школ" },
  schoolDesc: { eng: "Institutional plans fund platform development and expansion", uzb: "Institut rejalari platforma rivojlanishi va kengayishini moliyalashtiradi", rus: "Институциональные планы финансируют развитие и расширение платформы" },
  globalPartners: { eng: "Global Partners", uzb: "Global hamkorlar", rus: "Глобальные партнеры" },
  partnersDesc: { eng: "Sponsors help fund prizes and create real-world opportunities", uzb: "Homiylar mukofotlarni moliyalashtiradi va real imkoniyatlar yaratadi", rus: "Спонсоры помогают финансировать призы и создавать реальные возможности" },
  pricingContact: { eng: "Contact us at", uzb: "Biz bilan bog'laning", rus: "Свяжитесь с нами по адресу" },
  becomeaSponsor: { eng: "Become a Sponsor", uzb: "Homiy bo'lish", rus: "Стать спонсором" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("eng");

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
