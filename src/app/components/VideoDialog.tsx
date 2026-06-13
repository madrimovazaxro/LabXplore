import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { useLanguage } from "../contexts/LanguageContext";
import { BookOpen, HelpCircle, Video } from "lucide-react";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";

interface VideoData {
  id: string;
  title: string;
  videoUrl: string;
  subject: string;
  explanation: {
    eng: string;
    uzb: string;
    rus: string;
  };
  quiz: Array<{
    question: {
      eng: string;
      uzb: string;
      rus: string;
    };
    options: Array<{
      eng: string;
      uzb: string;
      rus: string;
    }>;
    correctAnswer: number;
  }>;
}

interface VideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  video: VideoData | null;
}

export function VideoDialog({ open, onOpenChange, video }: VideoDialogProps) {
  const { t, language } = useLanguage();
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  if (!video) return null;

  const handleSubmitQuiz = () => {
    setShowResults(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setShowResults(false);
  };

  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  const correctAnswersCount = Object.entries(quizAnswers).filter(
    ([questionIndex, answerIndex]) => video.quiz[parseInt(questionIndex)].correctAnswer === answerIndex
  ).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Video className="w-5 h-5 text-blue-600" />
            {video.title}
          </DialogTitle>
          <DialogDescription>
            <Badge className="mt-2">{t(video.subject)}</Badge>
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="video" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="video">
              <Video className="w-4 h-4 mr-2" />
              Video
            </TabsTrigger>
            <TabsTrigger value="explanation">
              <BookOpen className="w-4 h-4 mr-2" />
              {t("explanation")}
            </TabsTrigger>
            <TabsTrigger value="quiz">
              <HelpCircle className="w-4 h-4 mr-2" />
              {t("quiz")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="video" className="mt-4">
            <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
              <iframe
                width="100%"
                height="100%"
                src={getYouTubeEmbedUrl(video.videoUrl)}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </TabsContent>

          <TabsContent value="explanation" className="mt-4">
            <div className="prose dark:prose-invert max-w-none">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  {t("experimentExplanation")}
                </h3>
                <p className="leading-relaxed whitespace-pre-line">
                  {video.explanation[language]}
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="quiz" className="mt-4">
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-4">
                <h3 className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
                  {t("testYourKnowledge")}
                </h3>
                <p className="text-muted-foreground mt-1">
                  {video.quiz.length} {t("questions")}
                </p>
              </div>

              {showResults && (
                <div className={`p-4 rounded-lg ${correctAnswersCount === video.quiz.length ? 'bg-green-50 dark:bg-green-950 border-2 border-green-500' : 'bg-orange-50 dark:bg-orange-950 border-2 border-orange-500'}`}>
                  <p className="text-center">
                    {t("yourScore")}: {correctAnswersCount} / {video.quiz.length}
                  </p>
                </div>
              )}

              {video.quiz.map((question, qIndex) => (
                <div key={qIndex} className="bg-muted/50 rounded-lg p-6">
                  <h4 className="mb-4">
                    {qIndex + 1}. {question.question[language]}
                  </h4>
                  <RadioGroup
                    value={quizAnswers[qIndex]?.toString()}
                    onValueChange={(value) => {
                      if (!showResults) {
                        setQuizAnswers({ ...quizAnswers, [qIndex]: parseInt(value) });
                      }
                    }}
                  >
                    {question.options.map((option, oIndex) => (
                      <div
                        key={oIndex}
                        className={`flex items-center space-x-2 p-3 rounded-lg border ${
                          showResults
                            ? oIndex === question.correctAnswer
                              ? 'bg-green-50 dark:bg-green-950 border-green-500'
                              : quizAnswers[qIndex] === oIndex
                              ? 'bg-red-50 dark:bg-red-950 border-red-500'
                              : 'border-border'
                            : 'border-border hover:bg-muted'
                        }`}
                      >
                        <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-o${oIndex}`} disabled={showResults} />
                        <Label htmlFor={`q${qIndex}-o${oIndex}`} className="flex-1 cursor-pointer">
                          {option[language]}
                        </Label>
                        {showResults && oIndex === question.correctAnswer && (
                          <span className="text-green-600">✓</span>
                        )}
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}

              <div className="flex gap-2">
                {!showResults ? (
                  <Button
                    onClick={handleSubmitQuiz}
                    className="flex-1"
                    disabled={Object.keys(quizAnswers).length !== video.quiz.length}
                  >
                    {t("submitQuiz")}
                  </Button>
                ) : (
                  <Button onClick={resetQuiz} variant="outline" className="flex-1">
                    {t("retakeQuiz")}
                  </Button>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
