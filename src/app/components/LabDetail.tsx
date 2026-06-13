import { ArrowLeft, Play, Clock, BookOpen, Award, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";
import { useState } from "react";

interface LabDetailProps {
  labId: string;
  onBack: () => void;
}

// Lab content database
const labContent: Record<string, any> = {
  "colorful-chemical-reactions": {
    title: {
      eng: "Colorful Chemical Reactions",
      uzb: "Rangli kimyoviy reaktsiyalar",
      rus: "Цветные химические реакции"
    },
    subject: "chemistry",
    thumbnail: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBleHBlcmltZW50JTIwZmxhc2t8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Discover the magic of chemistry through colorful reactions! Learn about pH indicators, acid-base reactions, and how different chemicals interact to create stunning visual displays.",
      uzb: "Rangli reaktsiyalar orqali kimyoning sehrini kashf eting! pH indikatorlari, kislota-asos reaktsiyalari va turli kimyoviy moddalarning ajoyib vizual namoyishlar yaratish uchun o'zaro ta'siri haqida bilib oling.",
      rus: "Откройте для себя магию химии через цветные реакции! Узнайте об индикаторах pH, кислотно-основных реакциях и о том, как различные химикаты взаимодействуют для создания потрясающих визуальных эффектов."
    },
    lessons: [
      {
        title: {
          eng: "Introduction to pH and Indicators",
          uzb: "pH va indikatоrlar kirish",
          rus: "Введение в pH и индикаторы"
        },
        duration: "12 min",
        content: {
          eng: "Learn about the pH scale, how it measures acidity and alkalinity, and how indicators change color based on pH levels.",
          uzb: "pH shkаlasi, kislotаlik vа ishqоriylikni qаndаy o'lchаshi vа indikаtоrlаrning pH dаrаjаsigа qаrаb rаngini o'zgаrtirishi hаqidа bilib оling.",
          rus: "Узнайте о шкале pH, как она измеряет кислотность и щелочность, и как индикаторы меняют цвет в зависимости от уровня pH."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Acid-Base Reactions",
          uzb: "Kislotа-аsоs reаktsiyalаri",
          rus: "Кислотно-основные реакции"
        },
        duration: "15 min",
        content: {
          eng: "Explore neutralization reactions, how acids and bases interact, and create your own colorful reactions at home.",
          uzb: "Neytrаllаshuv reаktsiyalаrini o'rgаning, kislotаlаr vа аsоslаr qаndаy o'zаrо tа'sir qilishini bilib оling vа uydа o'zingizning rаngli reаktsiyalаringizni yаrаting.",
          rus: "Изучите реакции нейтрализации, как кислоты и основания взаимодействуют, и создайте свои собственные цветные реакции дома."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Creating a Rainbow pH Experiment",
          uzb: "Kаmаlаk pH tаjribаsini yаrаtish",
          rus: "Создание радужного эксперимента с pH"
        },
        duration: "18 min",
        content: {
          eng: "Step-by-step guide to creating a rainbow of colors using different pH solutions and universal indicator.",
          uzb: "Turli xil pH eritmalаri vа universаl indikаtоr yordаmidа rаnglаr kаmаlаgini yаrаtishgа qаdаmlаb-qаdаmlа qo'llаnmа.",
          rus: "Пошаговое руководство по созданию радуги цветов с использованием различных растворов pH и универсального индикатора."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What does the pH scale measure?",
          uzb: "pH shkalasi nimani o'lchaydi?",
          rus: "Что измеряет шкала pH?"
        },
        options: [
          { eng: "Temperature", uzb: "Harorat", rus: "Температура" },
          { eng: "Acidity and alkalinity", uzb: "Kislotalik va ishqoriylik", rus: "Кислотность и щелочность" },
          { eng: "Weight", uzb: "Og'irlik", rus: "Вес" },
          { eng: "Speed", uzb: "Tezlik", rus: "Скорость" }
        ],
        correctAnswer: 1
      },
      {
        question: {
          eng: "What color does a universal indicator turn in acidic solution?",
          uzb: "Universal indikator kislotali eritmada qanday rangga aylanadi?",
          rus: "В какой цвет универсальный индикатор окрашивается в кислом растворе?"
        },
        options: [
          { eng: "Blue", uzb: "Ko'k", rus: "Синий" },
          { eng: "Red/Orange", uzb: "Qizil/To'q sariq", rus: "Красный/Оранжевый" },
          { eng: "Green", uzb: "Yashil", rus: "Зеленый" },
          { eng: "Purple", uzb: "Binafsha", rus: "Фиолетовый" }
        ],
        correctAnswer: 1
      }
    ]
  },
  "newtons-laws-in-action": {
    title: {
      eng: "Physics: Newton's Laws in Action",
      uzb: "Fizika: Nyuton qonunlari amalda",
      rus: "Физика: Законы Ньютона в действии"
    },
    subject: "physics",
    thumbnail: "https://images.unsplash.com/photo-1720540010412-343f3f81b91f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwZXhwZXJpbWVudCUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Explore Newton's three laws of motion through practical experiments. Understand force, mass, acceleration, and how objects move in the real world.",
      uzb: "Nyutonning uchta harakat qonunini amaliy tajribalar orqali o'rganing. Kuch, massa, tezlanish va jismlarning haqiqiy dunyoda qanday harakatlanishini tushunib oling.",
      rus: "Изучите три закона движения Ньютона через практические эксперименты. Поймите силу, массу, ускорение и то, как объекты движутся в реальном мире."
    },
    lessons: [
      {
        title: {
          eng: "Newton's First Law: Inertia",
          uzb: "Nyutonning birinchi qonuni: Inertsiya",
          rus: "Первый закон Ньютона: Инерция"
        },
        duration: "14 min",
        content: {
          eng: "Understand inertia - why objects at rest stay at rest and objects in motion stay in motion unless acted upon by a force.",
          uzb: "Inertsiyani tushunib oling - nima uchun tinch turgan jismlar tinch turadi va harakatdagi jismlar kuch ta'sir qilmasa harakat qilishda davom etadi.",
          rus: "Поймите инерцию - почему объекты в покое остаются в покое, а объекты в движении остаются в движении, если на них не действует сила."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Newton's Second Law: F=ma",
          uzb: "Nyutonning ikkinchi qonuni: F=ma",
          rus: "Второй закон Ньютона: F=ma"
        },
        duration: "16 min",
        content: {
          eng: "Learn how force, mass, and acceleration are related through the famous equation F=ma with practical demonstrations.",
          uzb: "Mashhur F=ma tenglamasi orqali kuch, massa va tezlanish qanday bog'liqligini amaliy namoyishlar bilan o'rganing.",
          rus: "Узнайте, как сила, масса и ускорение связаны через знаменитое уравнение F=ma с практическими демонстрациями."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Newton's Third Law: Action-Reaction",
          uzb: "Nyutonning uchinchi qonuni: Harakat-Reaktsiya",
          rus: "Третий закон Ньютона: Действие-Противодействие"
        },
        duration: "13 min",
        content: {
          eng: "Discover how every action has an equal and opposite reaction with exciting experiments like balloon rockets.",
          uzb: "Har bir harakatning teng va qarama-qarshi reaktsiyasi borligini sharsiz raketalar kabi qiziqarli tajribalar bilan kashf eting.",
          rus: "Откройте, как каждое действие имеет равное и противоположное противодействие с захватывающими экспериментами, такими как ракеты из воздушных шаров."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What is Newton's First Law of Motion?",
          uzb: "Nyutonning birinchi harakat qonuni nima?",
          rus: "Что такое Первый закон движения Ньютона?"
        },
        options: [
          { eng: "F=ma", uzb: "F=ma", rus: "F=ma" },
          { eng: "Law of Inertia", uzb: "Inertsiya qonuni", rus: "Закон инерции" },
          { eng: "Action-Reaction", uzb: "Harakat-Reaktsiya", rus: "Действие-Противодействие" },
          { eng: "Gravity", uzb: "Tortishish", rus: "Гравитация" }
        ],
        correctAnswer: 1
      },
      {
        question: {
          eng: "In F=ma, what does 'a' represent?",
          uzb: "F=ma da 'a' nimani bildiradi?",
          rus: "В F=ma что обозначает 'a'?"
        },
        options: [
          { eng: "Area", uzb: "Maydon", rus: "Площадь" },
          { eng: "Acceleration", uzb: "Tezlanish", rus: "Ускорение" },
          { eng: "Angle", uzb: "Burchak", rus: "Угол" },
          { eng: "Altitude", uzb: "Balandlik", rus: "Высота" }
        ],
        correctAnswer: 1
      }
    ]
  },
  "cell-division-microscope": {
    title: {
      eng: "Biology: Cell Division Under Microscope",
      uzb: "Biologiya: Hujayra bo'linishi mikroskop ostida",
      rus: "Биология: Деление клеток под микроскопом"
    },
    subject: "biology",
    thumbnail: "https://images.unsplash.com/photo-1676313414325-2a877a95dd10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9sb2d5JTIwbWljcm9zY29wZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDcwNzUyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Explore the fascinating world of cellular reproduction. Learn about mitosis, meiosis, and how cells divide to create new life.",
      uzb: "Hujayra ko'payishining qiziqarli dunyosini o'rganing. Mitoz, meyoz va hujayralar yangi hayot yaratish uchun qanday bo'linishi haqida bilib oling.",
      rus: "Исследуйте увлекательный мир клеточного размножения. Узнайте о митозе, мейозе и о том, как клетки делятся для создания новой жизни."
    },
    lessons: [
      {
        title: {
          eng: "Introduction to Cell Division",
          uzb: "Hujayra bo'linishiga kirish",
          rus: "Введение в деление клеток"
        },
        duration: "15 min",
        content: {
          eng: "Learn the basics of cell division, why cells divide, and the difference between mitosis and meiosis.",
          uzb: "Hujayra bo'linishining asoslarini, nima uchun hujayralar bo'linishini va mitoz va meyoz o'rtasidagi farqni o'rganing.",
          rus: "Изучите основы клеточного деления, почему клетки делятся, и разницу между митозом и мейозом."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Mitosis: The Process",
          uzb: "Mitoz: Jarayon",
          rus: "Митоз: Процесс"
        },
        duration: "20 min",
        content: {
          eng: "Detailed exploration of the phases of mitosis: prophase, metaphase, anaphase, and telophase.",
          uzb: "Mitozning fazalarini batafsil o'rganish: profaza, metafaza, anafaza va telofaza.",
          rus: "Детальное изучение фаз митоза: профаза, метафаза, анафаза и телофаза."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Observing Cell Division in the Lab",
          uzb: "Laboratoriyada hujayra bo'linishini kuzatish",
          rus: "Наблюдение за делением клеток в лаборатории"
        },
        duration: "17 min",
        content: {
          eng: "Learn how to prepare slides and observe cell division under a microscope using onion root tips.",
          uzb: "Piyoz ildiz uchlari yordamida slaydlarni qanday tayyorlash va mikroskop ostida hujayra bo'linishini kuzatishni o'rganing.",
          rus: "Узнайте, как готовить препараты и наблюдать за делением клеток под микроскопом с использованием кончиков корней лука."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What is mitosis?",
          uzb: "Mitoz nima?",
          rus: "Что такое митоз?"
        },
        options: [
          { eng: "Cell death", uzb: "Hujayra o'limi", rus: "Смерть клетки" },
          { eng: "Cell division that produces identical cells", uzb: "Bir xil hujayralar hosil qiluvchi hujayra bo'linishi", rus: "Деление клетки, которое производит идентичные клетки" },
          { eng: "Formation of gametes", uzb: "Gametalar shakllanishi", rus: "Образование гамет" },
          { eng: "Cell growth", uzb: "Hujayra o'sishi", rus: "Рост клетки" }
        ],
        correctAnswer: 1
      },
      {
        question: {
          eng: "How many phases are there in mitosis?",
          uzb: "Mitozda nechta faza bor?",
          rus: "Сколько фаз в митозе?"
        },
        options: [
          { eng: "2", uzb: "2", rus: "2" },
          { eng: "3", uzb: "3", rus: "3" },
          { eng: "4", uzb: "4", rus: "4" },
          { eng: "5", uzb: "5", rus: "5" }
        ],
        correctAnswer: 2
      }
    ]
  },
  "dna-extraction": {
    title: {
      eng: "Exploring DNA Extraction",
      uzb: "DNK ajratib olishni o'rganish",
      rus: "Изучение экстракции ДНК"
    },
    subject: "biology",
    thumbnail: "https://images.unsplash.com/photo-1676293107432-1b6753581201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MTQ3NjAzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Extract real DNA from fruits and vegetables at home! Learn about the structure of DNA, its importance in genetics, and how to visualize it.",
      uzb: "Uydа mevа vа sаbzаvоtlаrdаn hаqiqiy DNKni аjrаtib оling! DNK tuzilishi, uning genetikаdаgi аhаmiyati vа uni qаndаy vizuаllаshtirishni o'rgаning.",
      rus: "Извлеките настоящую ДНК из фруктов и овощей дома! Узнайте о структуре ДНК, ее значении в генетике и о том, как ее визуализировать."
    },
    lessons: [
      {
        title: {
          eng: "What is DNA?",
          uzb: "DNK nima?",
          rus: "Что такое ДНК?"
        },
        duration: "12 min",
        content: {
          eng: "Introduction to deoxyribonucleic acid, its double helix structure, and role in heredity and protein synthesis.",
          uzb: "Dezoksiribonuklein kislotаsi, uning qo'sh spirаl tuzilishi vа irsiyat vа oqsil sintezidаgi rоli hаqidа kirish.",
          rus: "Введение в дезоксирибонуклеиновую кислоту, ее двойную спиральную структуру и роль в наследственности и синтезе белка."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "DNA Extraction from Strawberries",
          uzb: "Qulupnaydan DNK ajratib olish",
          rus: "Экстракция ДНК из клубники"
        },
        duration: "18 min",
        content: {
          eng: "Step-by-step guide to extracting DNA from strawberries using simple household materials.",
          uzb: "Oddiy uydа mаvjud mаteriаllаr yordаmidа qulupnаydаn DNK аjrаtib оlish bo'yichа qаdаmlаb-qаdаm qo'llаnmа.",
          rus: "Пошаговое руководство по извлечению ДНК из клубники с использованием простых бытовых материалов."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Understanding Genetic Code",
          uzb: "Genetik kodni tushunish",
          rus: "Понимание генетического кода"
        },
        duration: "16 min",
        content: {
          eng: "Learn how DNA stores information and how genes determine our characteristics.",
          uzb: "DNK qаndаy mа'lumоt sаqlаshi vа genlаr bizning xususiyatlаrimizni qаndаy belgilаshini o'rgаning.",
          rus: "Узнайте, как ДНК хранит информацию и как гены определяют наши характеристики."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What does DNA stand for?",
          uzb: "DNK nima uchun turadigan qisqartma?",
          rus: "Что означает ДНК?"
        },
        options: [
          { eng: "Deoxyribonucleic Acid", uzb: "Dezoksiribonuklein kislota", rus: "Дезоксирибонуклеиновая кислота" },
          { eng: "Dual Nuclear Acid", uzb: "Ikki yadroli kislota", rus: "Двойная ядерная кислота" },
          { eng: "Dynamic Nucleic Agent", uzb: "Dinamik nukleik agent", rus: "Динамический нуклеиновый агент" },
          { eng: "Double Nitrogen Acid", uzb: "Qo'sh azot kislota", rus: "Двойная азотная кислота" }
        ],
        correctAnswer: 0
      },
      {
        question: {
          eng: "What shape is DNA?",
          uzb: "DNK qanday shaklda?",
          rus: "Какую форму имеет ДНК?"
        },
        options: [
          { eng: "Single strand", uzb: "Yagona zanjir", rus: "Одинарная нить" },
          { eng: "Double helix", uzb: "Qo'sh spiral", rus: "Двойная спираль" },
          { eng: "Triangle", uzb: "Uchburchak", rus: "Треугольник" },
          { eng: "Circle", uzb: "Doira", rus: "Круг" }
        ],
        correctAnswer: 1
      }
    ]
  },
  "electric-circuit-basics": {
    title: {
      eng: "Electric Circuit Basics",
      uzb: "Elektr zanjiri asoslari",
      rus: "Основы электрических цепей"
    },
    subject: "physics",
    thumbnail: "https://images.unsplash.com/photo-1761078739233-629de9252840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNjaWVuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTQ3NjAzN3ww&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Learn the fundamentals of electricity and circuits. Build simple circuits, understand voltage, current, and resistance, and see how electricity powers our world.",
      uzb: "Elektr va zanjirlarning asoslarini o'rganing. Oddiy zanjirlar quring, kuchlanish, tok va qarshilikni tushunib oling va elektr bizning dunyomizni qanday quvvatlashini ko'ring.",
      rus: "Изучите основы электричества и цепей. Создайте простые схемы, поймите напряжение, ток и сопротивление, и посмотрите, как электричество питает наш мир."
    },
    lessons: [
      {
        title: {
          eng: "Introduction to Electricity",
          uzb: "Elektr energiyasiga kirish",
          rus: "Введение в электричество"
        },
        duration: "14 min",
        content: {
          eng: "Learn about electrical charge, electrons, and the basics of electric current flow.",
          uzb: "Elektr zaryadi, elektronlar va elektr toki oqimining asoslari haqida bilib oling.",
          rus: "Узнайте об электрическом заряде, электронах и основах протекания электрического тока."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Building Your First Circuit",
          uzb: "Birinchi zanjiringizni qurish",
          rus: "Создание вашей первой схемы"
        },
        duration: "16 min",
        content: {
          eng: "Build a simple LED circuit using batteries, wires, and resistors. Learn about series and parallel connections.",
          uzb: "Batareyalar, simlar va rezistorlar yordamida oddiy LED zanjiri quring. Ketma-ket va parallel ulanishlar haqida bilib oling.",
          rus: "Создайте простую светодиодную схему, используя батареи, провода и резисторы. Узнайте о последовательных и параллельных соединениях."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Ohm's Law and Resistance",
          uzb: "Om qonuni va qarshilik",
          rus: "Закон Ома и сопротивление"
        },
        duration: "15 min",
        content: {
          eng: "Understand the relationship between voltage, current, and resistance using Ohm's Law (V=IR).",
          uzb: "Om qonuni (V=IR) yordamida kuchlanish, tok va qarshilik o'rtasidagi munosabatni tushunib oling.",
          rus: "Поймите взаимосвязь между напряжением, током и сопротивлением, используя закон Ома (V=IR)."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What is an electric circuit?",
          uzb: "Elektr zanjiri nima?",
          rus: "Что такое электрическая цепь?"
        },
        options: [
          { eng: "A path for water to flow", uzb: "Suv oqishi uchun yo'l", rus: "Путь для потока воды" },
          { eng: "A closed path for electric current", uzb: "Elektr toki uchun yopiq yo'l", rus: "Замкнутый путь для электрического тока" },
          { eng: "A type of battery", uzb: "Batareya turi", rus: "Тип батареи" },
          { eng: "A light bulb", uzb: "Lampochka", rus: "Лампочка" }
        ],
        correctAnswer: 1
      },
      {
        question: {
          eng: "What does Ohm's Law state?",
          uzb: "Om qonuni nimani bildiradi?",
          rus: "Что гласит закон Ома?"
        },
        options: [
          { eng: "V = I × R", uzb: "V = I × R", rus: "V = I × R" },
          { eng: "E = mc²", uzb: "E = mc²", rus: "E = mc²" },
          { eng: "F = ma", uzb: "F = ma", rus: "F = ma" },
          { eng: "P = F/A", uzb: "P = F/A", rus: "P = F/A" }
        ],
        correctAnswer: 0
      }
    ]
  },
  "acid-base-indicators": {
    title: {
      eng: "Acid-Base Indicators",
      uzb: "Kislota-asos indikatorlari",
      rus: "Кислотно-основные индикаторы"
    },
    subject: "chemistry",
    thumbnail: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBleHBlcmltZW50JTIwZmxhc2t8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    description: {
      eng: "Discover how to identify acids and bases using natural and synthetic indicators. Learn about pH testing and create your own indicators from plants.",
      uzb: "Tabiiy va sintetik indikatorlar yordamida kislotalar va asoslarni qanday aniqlashni kashf eting. pH testlash haqida bilib oling va o'simliklardan o'z indikatorlaringizni yarating.",
      rus: "Откройте, как определять кислоты и основания с помощью природных и синтетических индикаторов. Узнайте о тестировании pH и создайте свои собственные индикаторы из растений."
    },
    lessons: [
      {
        title: {
          eng: "Understanding Acids and Bases",
          uzb: "Kislotalar va asoslarni tushunish",
          rus: "Понимание кислот и оснований"
        },
        duration: "13 min",
        content: {
          eng: "Learn what makes a substance acidic or basic, and how to identify common acids and bases in everyday life.",
          uzb: "Moddani kislotali yoki asosli qiladigan narsani va kundalik hayotda umumiy kislotalar va asoslarni qanday aniqlashni o'rganing.",
          rus: "Узнайте, что делает вещество кислотным или основным, и как определять обычные кислоты и основания в повседневной жизни."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Making Natural Indicators",
          uzb: "Tabiiy indikatorlar yaratish",
          rus: "Создание природных индикаторов"
        },
        duration: "17 min",
        content: {
          eng: "Create pH indicators from red cabbage, turmeric, and other natural sources that change color with pH.",
          uzb: "pH bilan rangini o'zgartiradigan qizil karam, zerdeçöp va boshqa tabiiy manbalardan pH indikatorlarini yarating.",
          rus: "Создайте индикаторы pH из красной капусты, куркумы и других природных источников, которые меняют цвет в зависимости от pH."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      },
      {
        title: {
          eng: "Testing Household Substances",
          uzb: "Uy-ro'zg'or moddalarini sinash",
          rus: "Тестирование бытовых веществ"
        },
        duration: "15 min",
        content: {
          eng: "Use your indicators to test common household items like vinegar, baking soda, lemon juice, and soap.",
          uzb: "Sirka, soda, limon sharbati va sovun kabi oddiy uy-ro'zg'or mahsulotlarini sinash uchun indikatorlaringizdan foydalaning.",
          rus: "Используйте свои индикаторы для тестирования обычных бытовых предметов, таких как уксус, пищевая сода, лимонный сок и мыло."
        },
        videoUrl: "https://youtu.be/PTN0HFD7Utw"
      }
    ],
    quiz: [
      {
        question: {
          eng: "What is an indicator?",
          uzb: "Indikator nima?",
          rus: "Что такое индикатор?"
        },
        options: [
          { eng: "A substance that changes color based on pH", uzb: "pH ga qarab rangini o'zgartiradigan modda", rus: "Вещество, которое меняет цвет в зависимости от pH" },
          { eng: "A type of acid", uzb: "Kislota turi", rus: "Тип кислоты" },
          { eng: "A measuring tool", uzb: "O'lchov asbobi", rus: "Измерительный инструмент" },
          { eng: "A chemical reaction", uzb: "Kimyoviy reaktsiya", rus: "Химическая реакция" }
        ],
        correctAnswer: 0
      },
      {
        question: {
          eng: "Which vegetable can be used to make a natural pH indicator?",
          uzb: "Tabiiy pH indikatorini yaratish uchun qaysi sabzavotdan foydalanish mumkin?",
          rus: "Какой овощ можно использовать для создания природного индикатора pH?"
        },
        options: [
          { eng: "Potato", uzb: "Kartoshka", rus: "Картофель" },
          { eng: "Red cabbage", uzb: "Qizil karam", rus: "Красная капуста" },
          { eng: "Carrot", uzb: "Sabzi", rus: "Морковь" },
          { eng: "Cucumber", uzb: "Bodring", rus: "Огурец" }
        ],
        correctAnswer: 1
      }
    ]
  }
};

export function LabDetail({ labId, onBack }: LabDetailProps) {
  const { t, language } = useLanguage();
  const [selectedLesson, setSelectedLesson] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  
  const lab = labContent[labId];

  if (!lab) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-4">Lab not found</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  const handleQuizSubmit = () => {
    setShowResults(true);
    const score = quizAnswers.filter((answer, index) => answer === lab.quiz[index].correctAnswer).length;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setQuizAnswers([]);
    setShowResults(false);
  };

  const score = showResults ? quizAnswers.filter((answer, index) => answer === lab.quiz[index].correctAnswer).length : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("viewAll")}
        </Button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <Badge className={`mb-4 ${lab.subject === 'chemistry' ? 'bg-purple-500' : lab.subject === 'physics' ? 'bg-blue-500' : 'bg-green-500'} text-white border-0`}>
              {t(lab.subject)}
            </Badge>
            <h1 className="text-4xl lg:text-5xl mb-4">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
                {lab.title[language]}
              </span>
            </h1>
            <p className="text-foreground/70 text-lg mb-6">
              {lab.description[language]}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <BookOpen className="w-5 h-5" />
                <span>{lab.lessons.length} {t("lessons")}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="w-5 h-5" />
                <span>{lab.quiz.length} {t("quiz")} {t("questions")}</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src={lab.thumbnail}
              alt={lab.title[language]}
              className="w-full h-80 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>

        {/* Tabs for Lessons and Quiz */}
        <Tabs defaultValue="lessons" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="lessons">{t("lessons")}</TabsTrigger>
            <TabsTrigger value="quiz">{t("quiz")}</TabsTrigger>
          </TabsList>

          {/* Lessons Tab */}
          <TabsContent value="lessons">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Lessons List */}
              <div className="lg:col-span-1 space-y-3">
                {lab.lessons.map((lesson: any, index: number) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedLesson(index)}
                  >
                    <Card 
                      className={`p-4 cursor-pointer transition-all ${
                        selectedLesson === index 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950' 
                          : 'hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          selectedLesson === index ? 'bg-blue-600 text-white' : 'bg-muted'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-1">{lesson.title[language]}</h3>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">{lesson.duration}</span>
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 ${selectedLesson === index ? 'text-blue-600' : 'text-muted-foreground'}`} />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Lesson Content */}
              <div className="lg:col-span-2">
                <Card className="p-6">
                  <h2 className="text-3xl mb-4">{lab.lessons[selectedLesson].title[language]}</h2>
                  <div className="aspect-video bg-muted rounded-lg mb-6 flex items-center justify-center relative overflow-hidden group">
                    <ImageWithFallback
                      src={lab.thumbnail}
                      alt={lab.lessons[selectedLesson].title[language]}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-blue-600 ml-1" />
                      </div>
                    </div>
                  </div>
                  <p className="text-foreground/70 whitespace-pre-line">
                    {lab.lessons[selectedLesson].content[language]}
                  </p>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <Card className="p-6 lg:p-8">
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-xl text-center"
                >
                  <h3 className="text-2xl mb-2">{t("yourScore")}</h3>
                  <div className="text-5xl mb-2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {score}/{lab.quiz.length}
                    </span>
                  </div>
                  <p className="text-foreground/60">
                    {score === lab.quiz.length 
                      ? "Perfect score! 🎉" 
                      : score >= lab.quiz.length * 0.7 
                      ? "Great job! 👏" 
                      : "Keep practicing! 💪"}
                  </p>
                </motion.div>
              )}

              <h2 className="text-3xl mb-6">{t("testYourKnowledge")}</h2>
              
              <div className="space-y-6">
                {lab.quiz.map((q: any, qIndex: number) => (
                  <div key={qIndex} className="p-5 bg-muted/50 rounded-xl">
                    <h3 className="mb-4">
                      {qIndex + 1}. {q.question[language]}
                    </h3>
                    <div className="space-y-2">
                      {q.options.map((option: any, oIndex: number) => {
                        const isSelected = quizAnswers[qIndex] === oIndex;
                        const isCorrect = oIndex === q.correctAnswer;
                        const showFeedback = showResults;

                        return (
                          <Button
                            key={oIndex}
                            variant={isSelected ? "default" : "outline"}
                            className={`w-full justify-start text-left h-auto py-3 ${
                              showFeedback
                                ? isCorrect
                                  ? 'bg-green-500 hover:bg-green-600 text-white border-green-500'
                                  : isSelected
                                  ? 'bg-red-500 hover:bg-red-600 text-white border-red-500'
                                  : ''
                                : ''
                            }`}
                            onClick={() => {
                              if (!showResults) {
                                const newAnswers = [...quizAnswers];
                                newAnswers[qIndex] = oIndex;
                                setQuizAnswers(newAnswers);
                              }
                            }}
                            disabled={showResults}
                          >
                            {option[language]}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4 justify-center">
                {!showResults ? (
                  <Button
                    onClick={handleQuizSubmit}
                    disabled={quizAnswers.length !== lab.quiz.length}
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {t("submitQuiz")}
                  </Button>
                ) : (
                  <Button
                    onClick={resetQuiz}
                    size="lg"
                    variant="outline"
                  >
                    {t("retakeQuiz")}
                  </Button>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
