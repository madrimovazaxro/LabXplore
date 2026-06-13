import { Trophy, Video, Eye, BookCheck, Settings, Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useLanguage } from "../contexts/LanguageContext";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { VideoDialog } from "./VideoDialog";
import { videoDatabase } from "../data/videoData";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export function ProfilePreview() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<typeof videoDatabase[string] | null>(null);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);

  const featuredVideo = videoDatabase.volcano_experiment;
  
  if (!user) return null;

  const handleVideoClick = () => {
    setSelectedVideo(featuredVideo);
    setVideoDialogOpen(true);
  };

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 dark:from-blue-400 dark:via-purple-400 dark:to-green-400 bg-clip-text text-transparent">
              {t("personalProfile")}
            </span>
          </h2>
          <p className="text-foreground/60 text-xl">
            {t("trackProgress")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-xl border border-border"
        >
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <Avatar className="w-24 h-24 border-4 border-white dark:border-gray-700 shadow-lg">
              <AvatarImage src={user.avatarUrl} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-green-500 text-white text-2xl">
                {user.fullName.split(" ").map(n => n[0]).join("").toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h3 className="text-2xl text-foreground mb-1">{user.fullName}</h3>
              <p className="text-foreground/60 mb-2">@{user.username} • {user.grade} • {user.school}</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-blue-500 text-white border-0">Science Enthusiast</Badge>
                <Badge className="bg-green-500 text-white border-0">Quiz Master</Badge>
                <Badge className="bg-purple-500 text-white border-0">Top Contributor</Badge>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-xl p-4 text-center shadow-md"
            >
              <Video className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl text-foreground mb-1">{user.labsPosted}</div>
              <div className="text-foreground/60">{t("labsPosted")}</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-xl p-4 text-center shadow-md"
            >
              <Eye className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl text-foreground mb-1">{user.labsWatched}</div>
              <div className="text-foreground/60">{t("labsWatched")}</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-xl p-4 text-center shadow-md"
            >
              <BookCheck className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl text-foreground mb-1">{user.quizzesSolved}</div>
              <div className="text-foreground/60">{t("quizzesSolved")}</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-card rounded-xl p-4 text-center shadow-md"
            >
              <Trophy className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl text-foreground mb-1">{user.awardsEarned}</div>
              <div className="text-foreground/60">{t("awardsEarned")}</div>
            </motion.div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="labs" className="bg-card rounded-2xl p-6 shadow-md">
            <TabsList className="grid grid-cols-4 w-full mb-6">
              <TabsTrigger value="labs">{t("myLabs")}</TabsTrigger>
              <TabsTrigger value="quizzes">{t("myQuizzes")}</TabsTrigger>
              <TabsTrigger value="achievements">{t("achievements")}</TabsTrigger>
              <TabsTrigger value="settings">
                <Settings className="w-4 h-4" />
              </TabsTrigger>
            </TabsList>

            <TabsContent value="labs" className="space-y-4">
              {/* Featured Video */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                onClick={handleVideoClick}
                className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 rounded-xl p-4 border border-border cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="relative flex-shrink-0 w-32 h-20 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNzJTIwZXhwZXJpbWVudHxlbnwxfHx8fDE3NjE0MjY0Nzh8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral"
                      alt={featuredVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-2">{featuredVideo.title}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-500 text-white border-0">{t(featuredVideo.subject)}</Badge>
                      <Badge variant="outline">{t("featured")}</Badge>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {t("clickToWatch")}
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="text-center py-8 text-foreground/60">
                <Video className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p>Your other uploaded experiments will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="quizzes" className="space-y-4">
              <div className="text-center py-8 text-foreground/60">
                <BookCheck className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p>Your created and solved quizzes will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { name: "Lab Starter", points: 10, color: "bg-blue-500" },
                  { name: "Science Voyager", points: 50, color: "bg-green-500" },
                  { name: "Quiz Master", points: 100, color: "bg-purple-500" },
                  { name: "Global Explorer", points: 150, color: "bg-orange-500" },
                  { name: "Video Creator", points: 200, color: "bg-pink-500" },
                  { name: "Knowledge Seeker", points: 75, color: "bg-indigo-500" },
                ].map((badge, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors"
                  >
                    <div className={`w-16 h-16 ${badge.color} rounded-full mx-auto mb-2 flex items-center justify-center`}>
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-foreground">{badge.name}</div>
                    <div className="text-muted-foreground">{badge.points} pts</div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <div className="text-center py-8 text-foreground/60">
                <Settings className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p>Profile settings and preferences</p>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Video Dialog */}
      <VideoDialog
        open={videoDialogOpen}
        onOpenChange={setVideoDialogOpen}
        video={selectedVideo}
      />
    </div>
  );
}
