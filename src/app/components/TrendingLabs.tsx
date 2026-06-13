import { Play, Eye, ThumbsUp } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";

interface TrendingLabsProps {
  onViewAll: () => void;
  onLabClick: (labId: string) => void;
}

export function TrendingLabs({ onViewAll, onLabClick }: TrendingLabsProps) {
  const { t } = useLanguage();

  const labs = [
    {
      id: 1,
      labId: "colorful-chemical-reactions",
      title: "Colorful Chemical Reactions",
      subject: "chemistry",
      thumbnail: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBleHBlcmltZW50JTIwZmxhc2t8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Sarah_Chen",
      country: "🇸🇬",
      views: 1243,
      likes: 156,
      color: "bg-purple-500",
    },
    {
      id: 2,
      labId: "newtons-laws-in-action",
      title: "Physics: Newton's Laws in Action",
      subject: "physics",
      thumbnail: "https://images.unsplash.com/photo-1720540010412-343f3f81b91f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwZXhwZXJpbWVudCUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Ali_Rahman",
      country: "🇺🇿",
      views: 2101,
      likes: 287,
      color: "bg-blue-500",
    },
    {
      id: 3,
      labId: "cell-division-microscope",
      title: "Biology: Cell Division Under Microscope",
      subject: "biology",
      thumbnail: "https://images.unsplash.com/photo-1676313414325-2a877a95dd10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9sb2d5JTIwbWljcm9zY29wZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDcwNzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Maria_Lopez",
      country: "🇪🇸",
      views: 1876,
      likes: 234,
      color: "bg-green-500",
    },
    {
      id: 4,
      labId: "dna-extraction",
      title: "Exploring DNA Extraction",
      subject: "biology",
      thumbnail: "https://images.unsplash.com/photo-1676293107432-1b6753581201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MTQ3NjAzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Kim_Park",
      country: "🇰🇷",
      views: 1532,
      likes: 198,
      color: "bg-green-500",
    },
    {
      id: 5,
      labId: "electric-circuit-basics",
      title: "Electric Circuit Basics",
      subject: "physics",
      thumbnail: "https://images.unsplash.com/photo-1761078739233-629de9252840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNjaWVuY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTQ3NjAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "James_Okonkwo",
      country: "🇳🇬",
      views: 1987,
      likes: 267,
      color: "bg-blue-500",
    },
    {
      id: 6,
      labId: "acid-base-indicators",
      title: "Acid-Base Indicators",
      subject: "chemistry",
      thumbnail: "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnklMjBleHBlcmltZW50JTIwZmxhc2t8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Priya_Sharma",
      country: "🇮🇳",
      views: 2234,
      likes: 312,
      color: "bg-purple-500",
    },
  ];

  return (
    <div id="trending" className="py-20 bg-gradient-to-b from-muted/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("trendingLabs")}
            </span>
          </h2>
          <p className="text-foreground/60 text-xl">
            {t("trendingSubtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-border/50 group cursor-pointer"
              onClick={() => onLabClick(lab.labId)}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={lab.thumbnail}
                  alt={lab.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-blue-600 ml-1" />
                  </div>
                </div>
                <Badge className={`absolute top-3 left-3 ${lab.color} text-white border-0`}>
                  {t(lab.subject)}
                </Badge>
              </div>

              <div className="p-5 space-y-4">
                <h3 className="text-foreground line-clamp-2">{lab.title}</h3>

                <div className="flex items-center justify-between text-foreground/60">
                  <div className="flex items-center gap-1">
                    <span>{lab.country}</span>
                    <span className="truncate">{lab.username}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{lab.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{lab.likes}</span>
                    </div>
                  </div>

                  <Button 
                    size="sm" 
                    className="bg-blue-600 hover:bg-blue-700 rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onLabClick(lab.labId);
                    }}
                  >
                    {t("view")}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            onClick={onViewAll}
            variant="outline" 
            className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-full px-8"
          >
            {t("viewAll")}
          </Button>
        </div>
      </div>
    </div>
  );
}
