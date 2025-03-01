
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

interface StudentInfoFormProps {
  onComplete: (data: { name: string; department: string }) => void;
}

const StudentInfoForm = ({ onComplete }: StudentInfoFormProps) => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("CSE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    
    // Store student info in localStorage
    localStorage.setItem("studentInfo", JSON.stringify({ name, department }));
    
    toast.success("Student information saved!");
    onComplete({ name, department });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="p-6">
        <CardContent className="p-0 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">Student Name</Label>
            <Input 
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-base">Department</Label>
            <RadioGroup defaultValue="CSE" value={department} onValueChange={setDepartment}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="CSE" id="cse" />
                <Label htmlFor="cse">Computer Science and Engineering</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button type="submit" className="px-6 flex items-center gap-2">
          Continue to Subject Selection
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
};

export default StudentInfoForm;
