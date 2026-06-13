import { Send, Instagram, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";

export function Contact() {
  const { t } = useLanguage();

  return (
    <div id="contact" className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-green-600 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-white space-y-8"
        >
          <h2 className="text-4xl">{t("letsConnect")}</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {t("contactText")}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                variant="secondary"
                className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white hover:bg-white/20 rounded-full px-8 py-6"
              >
                <a href="https://t.me/labXploree" target="_blank" rel="noopener noreferrer">
                  <Send className="w-5 h-5 mr-2" />
                  Telegram
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                variant="secondary"
                className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white hover:bg-white/20 rounded-full px-8 py-6"
              >
                <a href="mailto:labxploreuz@gmail.com">
                  <Mail className="w-5 h-5 mr-2" />
                  Email
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                variant="secondary"
                className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white hover:bg-white/20 rounded-full px-8 py-6"
              >
                <a href="https://www.instagram.com/labxplore_?igsh=MTU5c3VlYjFvOTZ4cA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5 mr-2" />
                  Instagram
                </a>
              </Button>
            </motion.div>

            <Popover>
              <PopoverTrigger asChild>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="secondary"
                    className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white hover:bg-white/20 rounded-full px-8 py-6"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Centre
                  </Button>
                </motion.div>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-4 bg-white/95 backdrop-blur-md border-2 border-blue-200">
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 mb-3">Select a number to call:</p>
                  <a
                    href="tel:+998509005456"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-900">+998-50-900-54-56</span>
                  </a>
                  <a
                    href="tel:+998992170434"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-900">+998-99-217-04-34</span>
                  </a>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="pt-8">
            <p className="text-blue-100">
              Join our growing community of young scientists making a difference! 🚀
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
