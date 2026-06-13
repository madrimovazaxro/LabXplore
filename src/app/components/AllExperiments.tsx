import { Play, Eye, ThumbsUp, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";

interface AllExperimentsProps {
  onBack: () => void;
  onLabClick: (labId: string) => void;
}

export function AllExperiments({ onBack, onLabClick }: AllExperimentsProps) {
  const { t } = useLanguage();
  const [subjectFilter, setSubjectFilter] = useState<string>("all");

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
    {
      id: 7,
      labId: "colorful-chemical-reactions",
      title: "Volcano Eruption Simulation",
      subject: "chemistry",
      thumbnail: "https://images.unsplash.com/photo-1676293107432-1b6753581201?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MTQ3NjAzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Zarina_K",
      country: "🇺🇿",
      views: 1654,
      likes: 215,
      color: "bg-purple-500",
    },
    {
      id: 8,
      labId: "newtons-laws-in-action",
      title: "Magnetic Field Visualization",
      subject: "physics",
      thumbnail: "https://images.unsplash.com/photo-1720540010412-343f3f81b91f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwZXhwZXJpbWVudCUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDc2MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Ahmed_Ali",
      country: "🇪🇬",
      views: 2156,
      likes: 298,
      color: "bg-blue-500",
    },
    {
      id: 9,
      labId: "cell-division-microscope",
      title: "Plant Photosynthesis Study",
      subject: "biology",
      thumbnail: "https://images.unsplash.com/photo-1676313414325-2a877a95dd10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9sb2d5JTIwbWljcm9zY29wZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzYxNDcwNzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "Elena_Petrova",
      country: "🇷🇺",
      views: 1789,
      likes: 234,
      color: "bg-green-500",
    },
  ];

  const filteredLabs = subjectFilter === "all" 
    ? labs 
    : labs.filter(lab => lab.subject === subjectFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/50 to-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl lg:text-5xl mb-2">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
                  {t("allExperiments")}
                </span>
              </h1>
              <p className="text-foreground/60 text-xl">
                {t("exploreAllExperiments")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">{t("searchBySubject")}</span>
              <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("allSubjects")}</SelectItem>
                  <SelectItem value="chemistry">{t("chemistry")}</SelectItem>
                  <SelectItem value="physics">{t("physics")}</SelectItem>
                  <SelectItem value="biology">{t("biology")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <p className="text-muted-foreground mb-8">
            {filteredLabs.length} {t("experimentsFound")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLabs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: index * 0.05 }}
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
      </div>
    </div>
  );
}
