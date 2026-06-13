import { Languages, Globe2, Subtitles } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

export function MultilingualFeature() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/50 rounded-full">
              <Globe2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300">Breaking Language Barriers</span>
            </div>

            <h2 className="text-4xl">{t("learnInYourLanguage")}</h2>

            <p className="text-foreground/60 text-xl">
              {t("autoTranslated")}
            </p>

            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-xl"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Subtitles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-foreground mb-1">Auto-Translated Subtitles</h4>
                  <p className="text-foreground/60">
                    Every video comes with subtitles in all three languages
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-950 rounded-xl"
              >
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Languages className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-foreground mb-1">Multilingual Quizzes</h4>
                  <p className="text-foreground/60">
                    Test your knowledge in your preferred language
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-start gap-4 p-4 bg-purple-50 dark:bg-purple-950 rounded-xl"
              >
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-foreground mb-1">Global Community</h4>
                  <p className="text-foreground/60">
                    Connect with students from around the world
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-950 dark:to-green-950 rounded-3xl p-8">
              <div className="bg-card rounded-2xl p-6 shadow-lg mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full" />
                  <div className="flex-1">
                    <div className="h-3 bg-muted rounded mb-2 w-3/4" />
                    <div className="h-2 bg-muted/50 rounded w-1/2" />
                  </div>
                </div>
                <div className="aspect-video bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900 rounded-xl mb-4 flex items-center justify-center">
                  <Languages className="w-16 h-16 text-white" />
                </div>
                <div className="flex gap-2">
                  {[
                    { code: "uzb", label: "🇺🇿 O'zbek" },
                    { code: "eng", label: "🇬🇧 English" },
                    { code: "rus", label: "🇷🇺 Русский" },
                  ].map((lang) => (
                    <motion.button
                      key={lang.code}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setLanguage(lang.code as any)}
                      className={`flex-1 py-2 px-3 rounded-lg transition-colors ${
                        language === lang.code
                          ? "bg-blue-500 text-white"
                          : "bg-muted hover:bg-muted/70 text-foreground"
                      }`}
                    >
                      {lang.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card rounded-xl p-4 text-center shadow-md"
                >
                  <div className="text-2xl mb-1">🇺🇿</div>
                  <div className="text-foreground/60">Uzbek</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card rounded-xl p-4 text-center shadow-md"
                >
                  <div className="text-2xl mb-1">🇬🇧</div>
                  <div className="text-foreground/60">English</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-card rounded-xl p-4 text-center shadow-md"
                >
                  <div className="text-2xl mb-1">🇷🇺</div>
                  <div className="text-foreground/60">Russian</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
