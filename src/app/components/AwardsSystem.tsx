import { Trophy, Star, Zap, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

export function AwardsSystem() {
  const { t } = useLanguage();

  const pointsActions = [
    { action: "Watch a lab video", points: "+2", icon: "👀" },
    { action: "Upload your experiment", points: "+10", icon: "🎬" },
    { action: "Complete a quiz", points: "+5", icon: "✅" },
    { action: "Create a quiz", points: "+7", icon: "📝" },
    { action: "Get 10 likes on your video", points: "+15", icon: "❤️" },
    { action: "Daily login streak (7 days)", points: "+20", icon: "🔥" },
  ];

  const badges = [
    {
      name: "Lab Starter",
      description: "Upload your first experiment",
      color: "from-blue-400 to-blue-600",
      icon: Star,
    },
    {
      name: "Science Voyager",
      description: "Watch 50 experiments",
      color: "from-green-400 to-green-600",
      icon: Sparkles,
    },
    {
      name: "Quiz Master",
      description: "Complete 25 quizzes",
      color: "from-purple-400 to-purple-600",
      icon: Trophy,
    },
    {
      name: "Global Explorer",
      description: "Watch labs from 10+ countries",
      color: "from-orange-400 to-orange-600",
      icon: Zap,
    },
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-pink-950 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 right-0 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -180, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-0 left-0 w-80 h-80 bg-pink-300/20 dark:bg-pink-500/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("awardsSystem")}
            </span>
          </h2>
          <p className="text-foreground/60 text-xl max-w-2xl mx-auto">
            {t("earnPoints")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Points Actions */}
          <div>
            <h3 className="text-2xl mb-6 text-center lg:text-left">{t("howToEarn")}</h3>
            <div className="space-y-4">
              {pointsActions.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{item.icon}</span>
                    <span className="text-foreground/80">{item.action}</span>
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400 bg-clip-text text-transparent">
                    {item.points}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div>
            <h3 className="text-2xl mb-6 text-center lg:text-left">{t("unlockBadges")}</h3>
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-2xl p-6 shadow-md text-center space-y-3"
                  >
                    <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${badge.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-foreground">{badge.name}</h4>
                    <p className="text-foreground/60 text-sm">{badge.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Leaderboard Teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-card rounded-3xl p-8 shadow-xl text-center"
        >
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-2xl mb-2">Climb the Leaderboard!</h3>
          <p className="text-foreground/60 mb-6">
            Top contributors get featured on our monthly Hall of Fame
          </p>
          <div className="flex justify-center gap-8">
            <div>
              <div className="text-3xl">🥇</div>
              <div className="text-foreground/60 mt-1">1st Place</div>
              <div className="text-foreground">500 pts</div>
            </div>
            <div>
              <div className="text-3xl">🥈</div>
              <div className="text-foreground/60 mt-1">2nd Place</div>
              <div className="text-foreground">300 pts</div>
            </div>
            <div>
              <div className="text-3xl">🥉</div>
              <div className="text-foreground/60 mt-1">3rd Place</div>
              <div className="text-foreground">200 pts</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
