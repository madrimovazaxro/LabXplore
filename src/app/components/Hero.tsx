import { useState } from "react";
import { Button } from "./ui/button";
import { Sparkles, Upload } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { SignInDialog } from "./SignInDialog";
import { UploadDialog } from "./UploadDialog";
import { motion } from "motion/react";

export function Hero() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [signInOpen, setSignInOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);

  return (
    <>
      <div className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-green-50 dark:from-gray-900 dark:via-blue-950 dark:to-green-950">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-20 left-10 w-72 h-72 bg-blue-300/30 dark:bg-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-green-300/30 dark:bg-green-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl"
          />

          {/* Floating particles and icons */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400/30 dark:bg-blue-300/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Science icons floating */}
          {["🧪", "🔬", "⚗️", "🧬", "🌡️", "⚡"].map((icon, i) => (
            <motion.div
              key={`icon-${i}`}
              className="absolute text-4xl opacity-10 dark:opacity-5"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              {icon}
            </motion.div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-lg shadow-blue-500/30"
              >
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-normal">Global Science Learning Platform • Digital Generation Girls 2025</span>
              </motion.div>

              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl lg:text-7xl leading-tight"
              >
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
                  LabXplore
                </span>
                <br />
                <span className="text-3xl lg:text-4xl text-foreground/80">
                  {t("heroTitle")}
                </span>
              </motion.h1>

              <p className="text-foreground/70 text-xl">
                {t("heroSubtitle")}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => {
                    document.getElementById("trending")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full px-8 py-6 shadow-lg shadow-green-500/30"
                >
                  {t("exploreExperiments")}
                </Button>
                <Button
                  onClick={() => {
                    if (user) {
                      setUploadOpen(true);
                    } else {
                      setSignInOpen(true);
                    }
                  }}
                  variant="outline"
                  className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-full px-8 py-6"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  {t("shareYourLab")}
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400 bg-clip-text text-transparent">
                    2,500+
                  </div>
                  <div className="text-foreground/60">{t("experiments")}</div>
                </div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400 bg-clip-text text-transparent">
                    50+
                  </div>
                  <div className="text-foreground/60">{t("countries")}</div>
                </div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400 bg-clip-text text-transparent">
                    10k+
                  </div>
                  <div className="text-foreground/60">{t("students")}</div>
                </div>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-3xl blur-2xl opacity-20" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1705727210721-961cc64a6895?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxhYm9yYXRvcnklMjB0b2dldGhlcnxlbnwxfHx8fDE3NjE1NjAxNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students doing laboratory work together"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>

      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
      <UploadDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </>
  );
}
