
import EnhancedResultsChart from "@/components/EnhancedResultsChart";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BarChart2, RotateCcw, BookOpen } from "lucide-react";
import { quizData } from "@/data/quizData";

type ResultDataType = {
  score: string;
  inputData: {
    attendance: number;
    studyHours: number;
    previousGrade: number;
    assignmentsCompleted: number;
    classParticipation: number;
    sleepHours: number;
    extracurricular: number;
    screenTime: number;
  };
  quizData: Record<string, number>;
  timestamp: string;
};

const EnhancedResults = () => {
  const [resultData, setResultData] = useState<ResultDataType | null>(null);
  const [studentInfo, setStudentInfo] = useState<{ name: string; department: string } | null>(null);

  useEffect(() => {
    // In a real app, we'd get this from a state management solution or API
    const savedResult = localStorage.getItem("predictionResult");
    const savedStudentInfo = localStorage.getItem("studentInfo");
    
    if (savedResult) {
      setResultData(JSON.parse(savedResult));
    }
    
    if (savedStudentInfo) {
      setStudentInfo(JSON.parse(savedStudentInfo));
    }
  }, []);

  const score = resultData ? parseFloat(resultData.score) : 0;

  // Get recommendation based on score and quiz results
  const getRecommendation = (score: number, quizResults: Record<string, number> | undefined) => {
    if (!quizResults) return "";

    // Find weakest subject (lowest quiz score)
    let weakestSubject = "";
    let lowestScore = Infinity;
    
    Object.entries(quizResults).forEach(([subjectId, score]) => {
      if (score < lowestScore) {
        lowestScore = score;
        weakestSubject = quizData[subjectId]?.name || subjectId;
      }
    });

    if (score >= 90) {
      return `You're on track for excellent performance! Continue your current study habits. Consider mentoring other students, especially in ${weakestSubject} if you can improve there.`;
    } else if (score >= 80) {
      return `You're doing well! Focus on maintaining consistency and consider increasing your class participation. Your ${weakestSubject} skills could use some improvement to boost your overall performance.`;
    } else if (score >= 70) {
      return `You're on the right track. Consider increasing your study hours for ${weakestSubject} and improving assignment completion rate to move up to the next grade level.`;
    } else if (score >= 60) {
      return `You have room for improvement. Focus on attending more classes and dedicating more time to studying, particularly ${weakestSubject} which needs the most attention.`;
    } else {
      return `Your current approach needs significant changes. Consider seeking academic support, especially for ${weakestSubject}. Increase attendance, create a structured study plan, and reduce screen time.`;
    }
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="container mx-auto max-w-4xl animate-fade-up">
        {studentInfo && (
          <div className="text-center mb-4">
            <h2 className="text-xl text-muted-foreground">
              Performance Analysis for <span className="font-medium text-foreground">{studentInfo.name}</span> - {studentInfo.department}
            </h2>
          </div>
        )}
      
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Your Prediction Results</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Based on your quiz performance and input data, our model has generated a prediction of your 
            expected academic performance.
          </p>
        </div>

        <EnhancedResultsChart />

        {resultData && (
          <div className="mt-10 max-w-3xl mx-auto px-4">
            <h2 className="text-2xl font-semibold mb-4">Personalized Recommendation</h2>
            <p className="text-lg mb-6 px-4 py-3 bg-secondary rounded-lg">
              {getRecommendation(score, resultData.quizData)}
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-medium mb-3">Subject-by-Subject Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(resultData.quizData).map(([subjectId, score]) => {
                  const subjectName = quizData[subjectId]?.name || subjectId;
                  const percentage = (score / 10) * 100;
                  let color = "";
                  let advice = "";
                  
                  if (percentage >= 80) {
                    color = "bg-green-500";
                    advice = "Excellent performance!";
                  } else if (percentage >= 70) {
                    color = "bg-blue-500";
                    advice = "Good performance, but room for improvement.";
                  } else if (percentage >= 60) {
                    color = "bg-yellow-500";
                    advice = "Average performance. Consider more study time.";
                  } else {
                    color = "bg-red-500";
                    advice = "Needs significant improvement. Focus your study here.";
                  }
                  
                  return (
                    <div key={subjectId} className="bg-card rounded-lg p-4 border">
                      <h4 className="font-medium">{subjectName}</h4>
                      <div className="flex items-center mt-2">
                        <div className="flex-1 bg-secondary h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${color}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="ml-2 font-medium">{percentage}%</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{advice}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Button
                asChild
                variant="outline"
                className="flex items-center gap-2"
              >
                <Link to="/predict">
                  <RotateCcw className="h-4 w-4" />
                  Try Another Prediction
                </Link>
              </Button>
              <Button
                asChild
                className="flex items-center gap-2"
              >
                <Link to="/about">
                  <BarChart2 className="h-4 w-4" />
                  Learn About the Features
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedResults;
