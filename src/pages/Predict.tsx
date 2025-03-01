
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PredictionForm from "@/components/PredictionForm";
import { toast } from "sonner";

const Predict = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if the model has been trained
    const modelTrained = localStorage.getItem("modelTrained");
    
    if (!modelTrained) {
      toast.info("Please upload a dataset and train the model first");
      navigate("/dataset-upload");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="container mx-auto max-w-4xl animate-fade-up">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Predict Your Performance</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Adjust the sliders below to input your academic habits and activities.
            Our AI model will predict your expected performance.
          </p>
        </div>

        <Card className="border shadow-sm">
          <CardHeader className="text-center border-b bg-muted/30">
            <CardTitle>Student Input Form</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 px-6">
            <PredictionForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Predict;
