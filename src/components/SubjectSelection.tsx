
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const AVAILABLE_SUBJECTS = [
  { id: "ds", name: "Data Structures" },
  { id: "csa", name: "Computer Systems and Architecture" },
  { id: "cn", name: "Computer Networks" },
  { id: "dbms", name: "Database Management Systems" },
  { id: "daa", name: "Design and Analysis of Algorithms" },
  { id: "dm", name: "Discrete Mathematics" },
  { id: "oops", name: "Object Oriented Programming using Java" },
  { id: "cprog", name: "C Programming" },
  { id: "flat", name: "Formal Language and Automata Theory" },
  { id: "se", name: "Software Engineering" },
  { id: "py", name: "Python Programming" },
  { id: "cd", name: "Compiler Design" },
  { id: "os", name: "Operating Systems" }
];

interface SubjectSelectionProps {
  onComplete: (subjects: string[]) => void;
}

const SubjectSelection = ({ onComplete }: SubjectSelectionProps) => {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const toggleSubject = (subjectId: string) => {
    if (selectedSubjects.includes(subjectId)) {
      setSelectedSubjects(selectedSubjects.filter(id => id !== subjectId));
    } else {
      setSelectedSubjects([...selectedSubjects, subjectId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSubjects.length === 0) {
      toast.error("Please select at least one subject");
      return;
    }
    
    // Store selected subjects in localStorage
    localStorage.setItem("selectedSubjects", JSON.stringify(selectedSubjects));
    
    toast.success("Subjects selected successfully!");
    onComplete(selectedSubjects);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="p-6">
        <CardContent className="p-0 space-y-4">
          <div className="space-y-2">
            <Label className="text-base font-semibold">Select Your Current Semester Subjects</Label>
            <p className="text-sm text-muted-foreground mb-4">
              Choose the subjects you are currently studying this semester
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {AVAILABLE_SUBJECTS.map(subject => (
                <div key={subject.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={subject.id} 
                    checked={selectedSubjects.includes(subject.id)}
                    onCheckedChange={() => toggleSubject(subject.id)}
                  />
                  <Label htmlFor={subject.id} className="text-base cursor-pointer">
                    {subject.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button 
          type="submit" 
          className="px-6 flex items-center gap-2"
          disabled={selectedSubjects.length === 0}
        >
          Continue to Quiz
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
};

export default SubjectSelection;
