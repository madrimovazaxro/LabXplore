import { ArrowLeft, Check, Crown, School, Trophy, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";

interface PricingPageProps {
  onBack: () => void;
}

export function PricingPage({ onBack }: PricingPageProps) {
  const { t } = useLanguage();

  const plans = [
    {
      name: { eng: "Premium", uzb: "Premium", rus: "Премиум" },
      icon: Crown,
      price: { eng: "$9.99/month", uzb: "$9.99/oy", rus: "$9.99/месяц" },
      description: {
        eng: "Unlock advanced features for serious science students",
        uzb: "Jiddiy ilm talabalari uchun ilg'or funksiyalarni oching",
        rus: "Разблокируйте расширенные функции для серьезных учеников"
      },
      color: "from-blue-600 to-purple-600",
      borderColor: "border-blue-500",
      features: [
        {
          eng: "Detailed AI-powered feedback on experiments",
          uzb: "Tajribalarga AI tomonidan batafsil fikr-mulohaza",
          rus: "Подробная обратная связь на основе ИИ по экспериментам"
        },
        {
          eng: "Advanced progress tracking & analytics",
          uzb: "Kengaytirilgan taraqqiyot kuzatuvi va tahlil",
          rus: "Расширенное отслеживание прогресса и аналитика"
        },
        {
          eng: "Verified digital certificates for completed labs",
          uzb: "Yakunlangan laboratoriyalar uchun tasdiqlangan raqamli sertifikatlar",
          rus: "Проверенные цифровые сертификаты за завершенные лаборатории"
        },
        {
          eng: "Priority support & mentorship sessions",
          uzb: "Ustuvor yordam va murabbiylik mashg'ulotlari",
          rus: "Приоритетная поддержка и сессии наставничества"
        },
        {
          eng: "Access to premium experiment library",
          uzb: "Premium tajribalar kutubxonasiga kirish",
          rus: "Доступ к библиотеке премиум-экспериментов"
        },
        {
          eng: "Ad-free experience",
          uzb: "Reklаmasiz tajriba",
          rus: "Без рекламы"
        }
      ]
    },
    {
      name: { eng: "Institutional", uzb: "Institutlar", rus: "Институциональный" },
      icon: School,
      price: { eng: "Custom pricing", uzb: "Maxsus narx", rus: "Индивидуальная цена" },
      description: {
        eng: "Perfect for schools and educational institutions",
        uzb: "Maktablar va ta'lim muassasalari uchun ideal",
        rus: "Идеально для школ и образовательных учреждений"
      },
      color: "from-green-600 to-teal-600",
      borderColor: "border-green-500",
      popular: true,
      features: [
        {
          eng: "Private 'LabXplore Hub' for your school",
          uzb: "Maktabingiz uchun maxsus 'LabXplore Hub'",
          rus: "Частный 'LabXplore Hub' для вашей школы"
        },
        {
          eng: "Unlimited student accounts",
          uzb: "Cheklanmagan talaba hisoblariga kirish",
          rus: "Неограниченное количество учетных записей студентов"
        },
        {
          eng: "Teacher dashboard & classroom management",
          uzb: "O'qituvchi paneli va sinfni boshqarish",
          rus: "Панель учителя и управление классом"
        },
        {
          eng: "Custom curriculum integration",
          uzb: "Maxsus o'quv dasturi integratsiyasi",
          rus: "Интеграция индивидуальной учебной программы"
        },
        {
          eng: "Advanced analytics & reporting for educators",
          uzb: "Pedagoglаr uchun kengaytirilgan tahlil va hisobotlar",
          rus: "Расширенная аналитика и отчетность для преподавателей"
        },
        {
          eng: "White-label branding options",
          uzb: "Maxsus brending imkoniyatlari",
          rus: "Опции брендирования под собственной маркой"
        },
        {
          eng: "Dedicated training & onboarding support",
          uzb: "Maxsus trening va qo'llab-quvvatlash",
          rus: "Специальное обучение и поддержка внедрения"
        }
      ]
    },
    {
      name: { eng: "Sponsored Challenges", uzb: "Homiylik musobaqalari", rus: "Спонсируемые вызовы" },
      icon: Trophy,
      price: { eng: "$14.99/month", uzb: "$14.99/oy", rus: "$14.99/месяц" },
      description: {
        eng: "For sponsors and organizations creating science challenges",
        uzb: "Ilmiy musobaqalar yaratuvchi homiylar va tashkilotlar uchun",
        rus: "Для спонсоров и организаций, создающих научные конкурсы"
      },
      color: "from-orange-600 to-pink-600",
      borderColor: "border-orange-500",
      features: [
        {
          eng: "Create and host custom science challenges",
          uzb: "Maxsus ilmiy musobaqalarni yaratish va o'tkazish",
          rus: "Создание и проведение пользовательских научных конкурсов"
        },
        {
          eng: "Reach thousands of students globally",
          uzb: "Butun dunyo bo'ylab minglab talabalarga yetkazish",
          rus: "Охват тысяч студентов по всему миру"
        },
        {
          eng: "Set prize pools and scholarship funds",
          uzb: "Mukofot fondlari va stipendiya jamg'armasini belgilash",
          rus: "Установка призовых фондов и стипендиальных средств"
        },
        {
          eng: "Brand visibility and CSR impact reporting",
          uzb: "Brend ko'rinishi va KSJ ta'sir hisoboti",
          rus: "Видимость бренда и отчеты о влиянии КСО"
        },
        {
          eng: "Talent scouting and recruitment pipeline",
          uzb: "Iqtidorlarni qidirish va ish bilan ta'minlash",
          rus: "Поиск талантов и конвейер найма"
        },
        {
          eng: "Dedicated challenge dashboard & analytics",
          uzb: "Maxsus musobaqa paneli va tahlil",
          rus: "Специальная панель конкурса и аналитика"
        },
        {
          eng: "Co-marketing opportunities with LabXplore",
          uzb: "LabXplore bilan hamkorlikda marketing imkoniyatlari",
          rus: "Возможности совместного маркетинга с LabXplore"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/20 to-background">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-4 py-1">
            <Sparkles className="w-4 h-4 mr-2 inline" />
            {t("pricing") || "Business Model"}
          </Badge>
          <h1 className="text-4xl lg:text-6xl mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("choosePlan") || "Choose Your Plan"}
            </span>
          </h1>
          <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
            {t("pricingSubtitle") || "From individual learners to institutions and sponsored competitions - we have the perfect solution for everyone"}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`relative overflow-hidden border-2 ${plan.borderColor} ${plan.popular ? 'shadow-2xl scale-105' : 'shadow-lg'}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-1 text-sm transform rotate-45 translate-x-8 translate-y-4">
                      {t("popular") || "Popular"}
                    </div>
                  </div>
                )}
                
                <div className="p-8">
                  {/* Header */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center mb-4`}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl mb-2">{plan.name.eng}</h3>
                    <p className="text-foreground/60 mb-4">{plan.description.eng}</p>
                    <div className="text-3xl">
                      <span className={`bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                        {plan.price.eng}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-foreground/80">{feature.eng}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white rounded-full`}
                  >
                    {index === 0 && (t("getStarted") || "Get Started")}
                    {index === 1 && (t("contactUs") || "Contact Us")}
                    {index === 2 && (t("becomeaSponsor") || "Become a Sponsor")}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-green-600/10 rounded-3xl p-8 md:p-12 text-center border border-border"
        >
          <h2 className="text-3xl mb-4">
            {t("sustainableModel") || "A Sustainable Model for Quality Education"}
          </h2>
          <p className="text-foreground/70 max-w-3xl mx-auto mb-8 text-lg">
            {t("sustainableDesc") || "Our business model ensures LabXplore remains free for all students while providing premium features for those who want more, institutional support for schools, and exciting opportunities through sponsored challenges."}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-6 border border-border">
              <div className="text-3xl mb-2">🎓</div>
              <h3 className="mb-2">{t("freeForAll") || "Free for All"}</h3>
              <p className="text-foreground/60">
                {t("freeDesc") || "Core features remain accessible to every student worldwide"}
              </p>
            </div>
            <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-6 border border-border">
              <div className="text-3xl mb-2">🏫</div>
              <h3 className="mb-2">{t("schoolSupport") || "School Support"}</h3>
              <p className="text-foreground/60">
                {t("schoolDesc") || "Institutional plans fund platform development and expansion"}
              </p>
            </div>
            <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-6 border border-border">
              <div className="text-3xl mb-2">🌍</div>
              <h3 className="mb-2">{t("globalPartners") || "Global Partners"}</h3>
              <p className="text-foreground/60">
                {t("partnersDesc") || "Sponsors help fund prizes and create real-world opportunities"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl mb-8">
            {t("questions") || "Questions?"}
          </h2>
          <p className="text-foreground/60 mb-6">
            {t("pricingContact") || "Contact us at"} <a href="mailto:labxploreuz@gmail.com" className="text-blue-600 hover:underline">labxploreuz@gmail.com</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
