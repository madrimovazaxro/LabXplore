import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { User, Settings, LogOut, Moon, Sun, Trophy, Video, Eye, BookCheck, Play, Camera } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { VideoDialog } from "./VideoDialog";
import { videoDatabase } from "../data/videoData";
import { toast } from "sonner@2.0.3";

interface ProfileSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileSheet({ open, onOpenChange }: ProfileSheetProps) {
  const { t } = useLanguage();
  const { user, signOut, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<typeof videoDatabase[string] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editData, setEditData] = useState({
    fullName: user?.fullName || "",
    username: user?.username || "",
    grade: user?.grade || "",
    school: user?.school || "",
  });

  const handleVideoClick = (videoId: string) => {
    const videoData = videoDatabase[videoId];
    if (videoData) {
      setSelectedVideo(videoData);
      setVideoDialogOpen(true);
    }
  };

  // Update editData when user changes
  useEffect(() => {
    if (user) {
      setEditData({
        fullName: user.fullName,
        username: user.username,
        grade: user.grade,
        school: user.school,
      });
    }
  }, [user]);

  if (!user) return null;

  const handleSaveProfile = () => {
    updateUser(editData);
    setIsEditing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      // Create a local URL for the image
      const imageUrl = URL.createObjectURL(file);
      updateUser({ avatarUrl: imageUrl });
      toast.success('Profile picture updated!');
    }
  };

  const handleChangePhoto = () => {
    fileInputRef.current?.click();
  };

  const initials = user.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <>
      <VideoDialog
        open={videoDialogOpen}
        onOpenChange={setVideoDialogOpen}
        video={selectedVideo}
      />
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{t("profile")}</SheetTitle>
          <SheetDescription>
            Manage your profile, view your stats, and customize your settings
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Profile Header */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-primary/10">
                <AvatarImage src={user.avatarUrl} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-green-500 text-white text-xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                onClick={handleChangePhoto}
                className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1.5 shadow-lg hover:bg-primary/90 transition-colors"
                title={t("changeProfilePicture")}
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-xl">{user.fullName}</h3>
              <p className="text-muted-foreground">@{user.username}</p>
              <p className="text-muted-foreground">
                {user.grade} • {user.school}
              </p>
            </div>
          </div>

          <Separator />

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-950 rounded-xl p-4 text-center">
              <Video className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl">{user.labsPosted}</div>
              <div className="text-muted-foreground">{t("labsPosted")}</div>
            </div>
            <div className="bg-green-50 dark:bg-green-950 rounded-xl p-4 text-center">
              <Eye className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl">{user.labsWatched}</div>
              <div className="text-muted-foreground">{t("labsWatched")}</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-950 rounded-xl p-4 text-center">
              <BookCheck className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl">{user.quizzesSolved}</div>
              <div className="text-muted-foreground">{t("quizzesSolved")}</div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-950 rounded-xl p-4 text-center">
              <Trophy className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl">{user.awardsEarned}</div>
              <div className="text-muted-foreground">{t("awardsEarned")}</div>
            </div>
          </div>

          <Separator />

          {/* Tabs */}
          <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="info">
                <User className="w-4 h-4 mr-2" />
                {t("editProfile")}
              </TabsTrigger>
              <TabsTrigger value="videos">
                <Video className="w-4 h-4 mr-2" />
                Videos
              </TabsTrigger>
              <TabsTrigger value="settings">
                <Settings className="w-4 h-4 mr-2" />
                {t("settings")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="space-y-4 mt-4">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label>{t("fullName")}</Label>
                    <Input
                      value={editData.fullName}
                      onChange={(e) =>
                        setEditData({ ...editData, fullName: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("username")}</Label>
                    <Input
                      value={editData.username}
                      onChange={(e) =>
                        setEditData({ ...editData, username: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("grade")}</Label>
                    <Input
                      value={editData.grade}
                      onChange={(e) =>
                        setEditData({ ...editData, grade: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("school")}</Label>
                    <Input
                      value={editData.school}
                      onChange={(e) =>
                        setEditData({ ...editData, school: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSaveProfile} className="flex-1">
                      Save Changes
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Label className="text-muted-foreground">{t("email")}</Label>
                    <p>{user.email}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">{t("fullName")}</Label>
                    <p>{user.fullName}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">{t("username")}</Label>
                    <p>@{user.username}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">{t("grade")}</Label>
                    <p>{user.grade}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">{t("school")}</Label>
                    <p>{user.school}</p>
                  </div>
                  <Button onClick={() => setIsEditing(true)} className="w-full">
                    {t("editProfile")}
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="videos" className="space-y-4 mt-4">
              <div className="space-y-4">
                <h3 className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-blue-600" />
                  {t("myUploadedVideos")}
                </h3>
                
                {user.uploadedVideos.length > 0 ? (
                  <div className="grid gap-4">
                    {user.uploadedVideos.map((video) => (
                      <div
                        key={video.id}
                        onClick={() => handleVideoClick(video.id)}
                        className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div className="relative flex-shrink-0">
                          <ImageWithFallback
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-24 h-16 rounded object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded">
                            <Play className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="truncate mb-1">{video.title}</h4>
                          <div className="flex items-center gap-2">
                            <Badge className="text-xs">{t(video.subject)}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(video.uploadDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <Video className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      No videos uploaded yet
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Start sharing your experiments!
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4 mt-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                  <div>
                    <p>{t("darkMode")}</p>
                    <p className="text-sm text-muted-foreground">
                      {theme === "dark" ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
                <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
              </div>

              <Separator />

              <Button
                onClick={() => {
                  signOut();
                  onOpenChange(false);
                }}
                variant="destructive"
                className="w-full"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t("logout")}
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
    </>
  );
}
