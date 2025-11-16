import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function AssessmentList({ assessments, students, onEdit }) {
  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.first_name} ${student.last_name}` : 'Unknown';
  };

  const gradeColors = {
    "A": "bg-green-100 text-green-700 border-green-200",
    "B": "bg-blue-100 text-blue-700 border-blue-200",
    "C": "bg-yellow-100 text-yellow-700 border-yellow-200",
    "D": "bg-orange-100 text-orange-700 border-orange-200",
    "E": "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <Card className="shadow-lg border-none">
      <CardContent className="p-6">
        <div className="space-y-4">
          {assessments.map((assessment) => (
            <div 
              key={assessment.id}
              className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors group"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-bold text-slate-900">{assessment.assessment_name}</h4>
                  <Badge className={gradeColors[assessment.grade]}>
                    Grade {assessment.grade}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">{assessment.subject}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-600">
                  <span className="font-medium">{getStudentName(assessment.student_id)}</span>
                  <span>•</span>
                  <span>{assessment.assessment_type}</span>
                  <span>•</span>
                  <span>{assessment.term}</span>
                  {assessment.score && assessment.max_score && (
                    <>
                      <span>•</span>
                      <span>{assessment.score}/{assessment.max_score}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(assessment.date), 'MMM d, yyyy')}
                </div>
                {assessment.teacher_comments && (
                  <p className="text-sm text-slate-600 mt-2 italic">
                    "{assessment.teacher_comments}"
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(assessment)}
                className="opacity-0 group-hover:opacity-100 transition-opacity ml-4"
              >
                <Edit className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}