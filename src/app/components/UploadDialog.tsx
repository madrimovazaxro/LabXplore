import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";
import { Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface UploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UploadDialog({ open, onOpenChange }: UploadDialogProps) {
  const { t } = useLanguage();
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    videoUrl: "",
  });
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);

  const addQuestion = () => {
    setQuizQuestions([
      ...quizQuestions,
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    setQuizQuestions(quizQuestions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof QuizQuestion, value: any) => {
    const updated = [...quizQuestions];
    updated[index] = { ...updated[index], [field]: value };
    setQuizQuestions(updated);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...quizQuestions];
    updated[qIndex].options[oIndex] = value;
    setQuizQuestions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.subject || !formData.videoUrl) {
      toast.error("Please fill all required fields");
      return;
    }

    if (quizQuestions.length === 0) {
      toast.error("Please add at least one quiz question");
      return;
    }

    // Check if all questions are filled
    const allQuestionsValid = quizQuestions.every(
      (q) => q.question && q.options.every((o) => o)
    );

    if (!allQuestionsValid) {
      toast.error("Please complete all quiz questions");
      return;
    }

    // Update user stats and add video to profile
    if (user) {
      const newVideo = {
        id: Math.random().toString(36).substring(7),
        title: formData.title,
        subject: formData.subject,
        thumbnail: formData.videoUrl || "https://images.unsplash.com/photo-1616458964840-5108e4d3adb3?w=200",
        uploadDate: new Date().toISOString(),
      };
      
      updateUser({
        labsPosted: user.labsPosted + 1,
        points: user.points + 10,
        uploadedVideos: [...user.uploadedVideos, newVideo],
      });
    }

    toast.success("Experiment published successfully! +10 points");

    // Reset form
    setFormData({
      title: "",
      description: "",
      subject: "",
      videoUrl: "",
    });
    setQuizQuestions([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t("uploadYourExperiment")}</DialogTitle>
          <DialogDescription>
            Share your real experiment video recorded on your phone! Upload your footage and create quiz questions to test others' understanding.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">{t("experimentTitle")} *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter your experiment title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">{t("description")} *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your experiment"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">{t("subject")} *</Label>
                <Select
                  value={formData.subject}
                  onValueChange={(value) => setFormData({ ...formData, subject: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chemistry">{t("chemistry")}</SelectItem>
                    <SelectItem value="physics">{t("physics")}</SelectItem>
                    <SelectItem value="biology">{t("biology")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="videoUrl">{t("videoUrl")} *</Label>
                <Input
                  id="videoUrl"
                  type="file"
                  accept="video/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      // In a real app, this would upload to a server
                      // For now, we'll use a mock URL
                      setFormData({ ...formData, videoUrl: URL.createObjectURL(file) });
                    }
                  }}
                  className="cursor-pointer"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Upload your experiment video (MP4, MOV, etc.) from your phone or camera
                </p>
              </div>
            </div>
          </div>

          {/* Quiz Questions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg">{t("addQuiz")} *</h3>
              <Button type="button" onClick={addQuestion} size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                {t("addQuestion")}
              </Button>
            </div>

            {quizQuestions.map((quiz, qIndex) => (
              <div key={qIndex} className="p-4 border rounded-lg space-y-4 bg-muted/30">
                <div className="flex items-start justify-between">
                  <Label>{t("question")} {qIndex + 1}</Label>
                  <Button
                    type="button"
                    onClick={() => removeQuestion(qIndex)}
                    size="sm"
                    variant="ghost"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>

                <Input
                  value={quiz.question}
                  onChange={(e) => updateQuestion(qIndex, "question", e.target.value)}
                  placeholder="Enter your question"
                />

                <div className="space-y-2">
                  <Label>Options</Label>
                  {quiz.options.map((option, oIndex) => (
                    <div key={oIndex} className="flex items-center gap-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                        placeholder={`${t("option")} ${oIndex + 1}`}
                      />
                      <input
                        type="radio"
                        name={`correct-${qIndex}`}
                        checked={quiz.correctAnswer === oIndex}
                        onChange={() => updateQuestion(qIndex, "correctAnswer", oIndex)}
                        className="w-5 h-5"
                      />
                    </div>
                  ))}
                  <p className="text-sm text-muted-foreground">
                    Select the radio button for the correct answer
                  </p>
                </div>
              </div>
            ))}

            {quizQuestions.length === 0 && (
              <div className="text-center py-8 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">
                  No quiz questions added yet. Click "Add Question" to start.
                </p>
              </div>
            )}
          </div>

          <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-green-600">
            <Upload className="w-4 h-4 mr-2" />
            {t("publish")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
