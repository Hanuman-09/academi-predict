
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, BookOpen, Search } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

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
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredSubjects, setFilteredSubjects] = useState(AVAILABLE_SUBJECTS);
  
  // Check if there are saved subjects in localStorage
  useEffect(() => {
    const savedSubjects = localStorage.getItem("selectedSubjects");
    if (savedSubjects) {
      try {
        const parsedSubjects = JSON.parse(savedSubjects);
        if (Array.isArray(parsedSubjects)) {
          setSelectedSubjects(parsedSubjects);
        }
      } catch (error) {
        console.error("Error parsing saved subjects:", error);
      }
    }
  }, []);
  
  // Filter subjects based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredSubjects(AVAILABLE_SUBJECTS);
    } else {
      const filtered = AVAILABLE_SUBJECTS.filter(subject => 
        subject.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSubjects(filtered);
    }
  }, [searchTerm]);

  const toggleSubject = (subjectId: string) => {
    setSelectedSubjects(prev => {
      if (prev.includes(subjectId)) {
        return prev.filter(id => id !== subjectId);
      } else {
        return [...prev, subjectId];
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSubjects.length === 0) {
      toast.error("Please select at least one subject");
      return;
    }
    
    // Store selected subjects in localStorage
    localStorage.setItem("selectedSubjects", JSON.stringify(selectedSubjects));
    
    toast.success(`${selectedSubjects.length} subjects selected successfully!`);
    onComplete(selectedSubjects);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-primary/20 shadow-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent border-b">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Select Your Current Semester Subjects
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <p className="text-sm text-muted-foreground mb-4">
            Choose the subjects you are currently studying this semester. Your selection will be used
            to create a personalized assessment plan.
          </p>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <Input 
              className="pl-10"
              placeholder="Search subjects..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="bg-slate-50 p-3 rounded-lg">
            <div className="text-sm font-medium text-muted-foreground mb-3 flex justify-between">
              <span>Available subjects ({filteredSubjects.length})</span>
              <span>{selectedSubjects.length} selected</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-2">
              {filteredSubjects.length > 0 ? (
                filteredSubjects.map(subject => (
                  <div 
                    key={subject.id}
                    className={`flex items-center space-x-2 p-3 rounded-md transition-colors cursor-pointer hover:bg-primary/5 ${
                      selectedSubjects.includes(subject.id) ? 'bg-primary/10 border border-primary/20' : 'bg-white border border-slate-200'
                    }`}
                    onClick={() => toggleSubject(subject.id)}
                  >
                    <Checkbox 
                      id={`subject-${subject.id}`}
                      checked={selectedSubjects.includes(subject.id)}
                      // No onCheckedChange event to prevent infinite loop
                      // We're using the parent div onClick instead
                    />
                    <Label 
                      htmlFor={`subject-${subject.id}`} 
                      className="text-base cursor-pointer flex-1"
                      onClick={(e) => e.stopPropagation()} // Prevent double toggle when clicking label
                    >
                      {subject.name}
                    </Label>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-10 text-center text-muted-foreground">
                  No subjects match your search criteria
                </div>
              )}
            </div>
          </div>
          
          {selectedSubjects.length > 0 && (
            <div className="bg-primary/5 p-3 rounded-lg border border-primary/10">
              <div className="font-medium mb-2">Selected subjects:</div>
              <div className="flex flex-wrap gap-2">
                {selectedSubjects.map(subjectId => {
                  const subject = AVAILABLE_SUBJECTS.find(s => s.id === subjectId);
                  return subject ? (
                    <div 
                      key={subjectId}
                      className="bg-primary text-white text-sm py-1 px-3 rounded-full flex items-center gap-1"
                    >
                      {subject.name}
                      <button 
                        type="button" 
                        className="ml-1 hover:bg-white/20 rounded-full w-4 h-4 inline-flex items-center justify-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSubject(subjectId);
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button 
          type="submit" 
          className="px-6 flex items-center gap-2 shadow-md"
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
