import {
  Target,
  Lightbulb,
  Users,
  Award,
  Sparkles,
  Rocket,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";

export function About() {
  const { t } = useLanguage();

  const features = [
    {
      icon: (
        <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
      ),
      titleKey: "aboutMission",
      descKey: "aboutMissionDesc",
      gradient: "from-blue-500/20 to-blue-600/20",
    },
    {
      icon: (
        <Lightbulb className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
      ),
      titleKey: "aboutInnovation",
      descKey: "aboutInnovationDesc",
      gradient: "from-yellow-500/20 to-yellow-600/20",
    },
    {
      icon: (
        <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
      ),
      titleKey: "aboutCommunity",
      descKey: "aboutCommunityDesc",
      gradient: "from-green-500/20 to-green-600/20",
    },
    {
      icon: (
        <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
      ),
      titleKey: "aboutEmpowerment",
      descKey: "aboutEmpowermentDesc",
      gradient: "from-purple-500/20 to-purple-600/20",
    },
  ];

  return (
    <div
      id="about"
      className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 dark:from-gray-900 dark:via-blue-950 dark:to-green-950 relative overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 right-20 w-64 h-64 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 left-20 w-72 h-72 bg-green-300/20 dark:bg-green-500/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-blue-700 dark:text-blue-300">
              {t("competition2025")}
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("aboutTitle")}
            </span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            {t("aboutSubtitle")}
          </p>
        </motion.div>

        {/* Vision Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`relative p-8 rounded-2xl bg-gradient-to-br ${feature.gradient} backdrop-blur-sm border border-border/50 overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div className="relative z-10">
                <div className="w-16 h-16 bg-background/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-3">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {t(feature.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-3xl p-10 mb-12 border border-border/50"
        >
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-full">
              <UserCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300">
                {t("ourTeam")}
              </span>
            </div>
            <h3 className="text-2xl lg:text-3xl">
              {t("ourTeam")}
            </h3>
            <p className="text-muted-foreground text-lg">
              {t("teamDescription")}
            </p>

            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg min-w-[200px]">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                  M
                </div>
                <h4 className="mb-1">Madrimova Zaxro</h4>
                <p className="text-sm text-muted-foreground">
                  INHA University in Tashkent
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg min-w-[200px]">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                  K
                </div>
                <h4 className="mb-1">Karimova Madina</h4>
                <p className="text-sm text-muted-foreground">
                  INHA University in Tashkent
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Competition Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-10 rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 text-white overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute inset-0 bg-white/10 backdrop-blur-sm"
          />

          <div className="relative z-10 text-center space-y-6">
            <Rocket className="w-16 h-16 mx-auto" />
            <h3 className="text-3xl lg:text-4xl">
              {t("competitionTitle")}
            </h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              {t("competitionDesc")}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <div className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full">
                <span className="text-lg">
                  🎯 {t("problemSolving")}
                </span>
              </div>
              <div className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full">
                <span className="text-lg">
                  💡 {t("innovation")}
                </span>
              </div>
              <div className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full">
                <span className="text-lg">
                  🌍 {t("globalImpact")}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}