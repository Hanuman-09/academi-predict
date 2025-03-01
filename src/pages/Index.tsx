
import { Button } from "@/components/ui/button";
import { ArrowRight, Book, CheckCircle, Clock, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container max-w-4xl mx-auto text-center space-y-6 animate-fade-up">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4 mr-1" />
            <span>Machine Learning for Education</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Predict Student Performance with AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our advanced prediction system analyzes student data to forecast academic
            performance and identify areas for improvement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-lg transition-transform hover:scale-105"
            >
              <Link to="/predict">
                Get Your Prediction
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg"
            >
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="container">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Our system uses machine learning to analyze various factors affecting
              student performance and provides accurate predictions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            <FeatureCard
              icon={<Book className="h-8 w-8 text-primary" />}
              title="Data-Driven Insights"
              description="Combines multiple factors that influence academic performance to provide a comprehensive prediction."
              delay={100}
            />
            <FeatureCard
              icon={<Clock className="h-8 w-8 text-primary" />}
              title="Real-time Predictions"
              description="Get instant performance forecasts based on current habits and academic behaviors."
              delay={200}
            />
            <FeatureCard
              icon={<CheckCircle className="h-8 w-8 text-primary" />}
              title="Actionable Recommendations"
              description="Receive personalized suggestions on how to improve your academic performance."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="container max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold">Ready to See Your Prediction?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fill out our simple form with your academic habits and get an instant
            prediction of your potential performance.
          </p>
          <Button
            asChild
            size="lg"
            className="px-8 py-6 text-lg mt-4 transition-all hover:scale-105"
          >
            <Link to="/predict">
              Start Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard = ({ icon, title, description, delay }: FeatureCardProps) => {
  return (
    <div
      className="flex flex-col items-center text-center animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="bg-white p-4 rounded-full shadow-sm mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default Index;
