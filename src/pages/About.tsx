
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FeatureExplanation from "@/components/FeatureExplanation";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BrainCircuit, Lightbulb, School } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen py-24 px-4">
      <div className="container mx-auto max-w-4xl animate-fade-up">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            About the Prediction System
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn how our AI-powered system works to predict student performance
            and what factors influence academic success.
          </p>
        </div>

        <div className="space-y-12">
          {/* How it Works Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-6 w-6 text-primary" />
                How the Model Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Our prediction system uses a Machine Learning algorithm called
                Multi-Layer Perceptron (MLP) Regressor. This neural network model
                analyzes patterns in student data to make accurate predictions
                about academic performance.
              </p>
              <p>
                The model is trained on historical student data, considering
                factors like attendance, study habits, previous grades, and other
                behavioral patterns that have been shown to correlate with
                academic success.
              </p>
              <div className="pt-4">
                <h4 className="font-semibold mb-2">The prediction process:</h4>
                <ol className="list-decimal list-inside space-y-2 pl-4">
                  <li>
                    <span className="font-medium">Data Collection:</span> Student
                    inputs factors related to their academic habits and behaviors.
                  </li>
                  <li>
                    <span className="font-medium">Preprocessing:</span> Data is
                    normalized and prepared for the model.
                  </li>
                  <li>
                    <span className="font-medium">Prediction:</span> The model
                    analyzes the data and generates a performance prediction.
                  </li>
                  <li>
                    <span className="font-medium">Interpretation:</span> Results
                    are displayed with visualizations and recommendations.
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Factors Section */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-semibold">Influential Factors</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Our model considers these key factors that research has shown to
              influence academic performance. Each factor is weighted differently
              based on its predictive importance.
            </p>
            <FeatureExplanation />
          </div>

          {/* CTA Section */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="flex flex-col md:flex-row items-center justify-between p-8 gap-6">
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold">Ready to try it out?</h3>
                <p>
                  Get your personalized academic performance prediction now.
                </p>
              </div>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="whitespace-nowrap"
              >
                <Link to="/predict">
                  Go to Prediction
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Future Improvements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <School className="h-6 w-6 text-primary" />
                Future Enhancements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                We're continuously improving our prediction system. Future
                enhancements will include:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-4">
                <li>
                  Integration with learning management systems for real-time data
                </li>
                <li>
                  Additional factors like sleep patterns and mental health metrics
                </li>
                <li>
                  More sophisticated models including ensemble methods and deep
                  learning
                </li>
                <li>
                  Personalized learning path recommendations based on prediction
                  results
                </li>
                <li>
                  Historical tracking to show improvement over time
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
