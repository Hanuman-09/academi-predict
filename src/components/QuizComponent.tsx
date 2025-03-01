
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { quizData } from "@/data/quizData";
import { Progress } from "@/components/ui/progress";

interface QuizComponentProps {
  subjects: string[];
  onComplete: (results: Record<string, number>) => void;
}

type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

const QuizComponent = ({ subjects, onComplete }: QuizComponentProps) => {
  const [currentSubjectIndex, setCurrentSubjectIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [subjectScores, setSubjectScores] = useState<Record<string, number>>({});
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  
  const currentSubjectId = subjects[currentSubjectIndex];
  const currentSubjectName = quizData[currentSubjectId]?.name || "Unknown Subject";
  const totalQuestions = currentQuestions.length;
  const currentQuestion = currentQuestions[currentQuestionIndex];
  
  useEffect(() => {
    if (currentSubjectId && quizData[currentSubjectId]) {
      setCurrentQuestions(quizData[currentSubjectId].questions);
      setCurrentQuestionIndex(0);
      setSelectedAnswer("");
    }
  }, [currentSubjectId]);

  const handleNextQuestion = () => {
    if (!selectedAnswer) {
      toast.error("Please select an answer");
      return;
    }
    
    // Update score if answer is correct
    if (selectedAnswer === currentQuestion.correctAnswer) {
      const currentScore = subjectScores[currentSubjectId] || 0;
      setSubjectScores({
        ...subjectScores,
        [currentSubjectId]: currentScore + 1
      });
    }
    
    if (currentQuestionIndex < totalQuestions - 1) {
      // Move to next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer("");
    } else if (currentSubjectIndex < subjects.length - 1) {
      // Move to next subject
      setCurrentSubjectIndex(currentSubjectIndex + 1);
      setCurrentQuestionIndex(0);
      setSelectedAnswer("");
      toast.info(`Moving to the next subject: ${quizData[subjects[currentSubjectIndex + 1]]?.name}`);
    } else {
      // Quiz completed
      toast.success("Quiz completed! Proceeding to performance prediction.");
      // Store quiz results in localStorage
      localStorage.setItem("quizResults", JSON.stringify(subjectScores));
      onComplete(subjectScores);
    }
  };

  if (!currentQuestion) {
    return <div className="text-center">Loading questions...</div>;
  }

  const progressPercentage = Math.round(
    ((currentSubjectIndex * totalQuestions) + currentQuestionIndex + 1) / 
    (subjects.length * totalQuestions) * 100
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            Subject {currentSubjectIndex + 1}/{subjects.length}: {currentSubjectName}
          </span>
          <span className="text-sm font-medium">
            Question {currentQuestionIndex + 1}/{totalQuestions}
          </span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>

      <Card className="p-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="text-base cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button 
          onClick={handleNextQuestion} 
          className="px-6 flex items-center gap-2"
          disabled={!selectedAnswer}
        >
          {currentQuestionIndex < totalQuestions - 1 ? "Next Question" : 
            currentSubjectIndex < subjects.length - 1 ? "Next Subject" : "Complete Quiz"}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default QuizComponent;
