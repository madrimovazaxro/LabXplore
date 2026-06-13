import { Video, Upload, Search, BookCheck, Award } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";

export function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: Video,
      title: t("record"),
      description: t("recordDesc"),
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Upload,
      title: t("upload"),
      description: t("uploadDesc"),
      color: "from-green-500 to-green-600",
    },
    {
      icon: Search,
      title: t("explore"),
      description: t("exploreDesc"),
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: BookCheck,
      title: t("quiz"),
      description: t("quizDesc"),
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Award,
      title: t("earnBadges"),
      description: t("earnBadgesDesc"),
      color: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("howItWorks")}
            </span>
          </h2>
          <p className="text-foreground/60 text-xl max-w-2xl mx-auto">
            {t("howItWorksSubtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-20 h-20 mx-auto bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg transform transition-transform`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-border to-transparent" />
                    )}
                  </div>
                  <h3 className="text-foreground">{step.title}</h3>
                  <p className="text-foreground/60">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
