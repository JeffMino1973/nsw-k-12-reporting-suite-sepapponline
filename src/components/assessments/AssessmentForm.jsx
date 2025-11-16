import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SUBJECTS = ["English", "Mathematics", "Science", "History", "Geography", "PDHPE", "Creative Arts", "Technology", "Languages", "General"];
const GRADES = ["A", "B", "C", "D", "E"];
const ASSESSMENT_TYPES = ["Test", "Assignment", "Project", "Presentation", "Practical", "Exam"];
const TERMS = ["Term 1", "Term 2", "Term 3", "Term 4"];

export default function AssessmentForm({ assessment, students, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(assessment || {
    student_id: "",
    assessment_name: "",
    subject: "English",
    grade: "A",
    score: "",
    max_score: "",
    assessment_type: "Test",
    date: new Date().toISOString().split('T')[0],
    term: "Term 1",
    teacher_comments: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      score: formData.score ? parseFloat(formData.score) : undefined,
      max_score: formData.max_score ? parseFloat(formData.max_score) : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="student_id">Student *</Label>
        <Select value={formData.student_id} onValueChange={(value) => setFormData({...formData, student_id: value})}>
          <SelectTrigger>
            <SelectValue placeholder="Select a student" />
          </SelectTrigger>
          <SelectContent>
            {students.map(student => (
              <SelectItem key={student.id} value={student.id}>
                {student.first_name} {student.last_name} ({student.student_id})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="assessment_name">Assessment Name *</Label>
          <Input
            id="assessment_name"
            value={formData.assessment_name}
            onChange={(e) => setFormData({...formData, assessment_name: e.target.value})}
            placeholder="e.g., Mid-term Exam"
            required
          />
        </div>
        <div>
          <Label htmlFor="assessment_type">Type *</Label>
          <Select value={formData.assessment_type} onValueChange={(value) => setFormData({...formData, assessment_type: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ASSESSMENT_TYPES.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="subject">Subject *</Label>
          <Select value={formData.subject} onValueChange={(value) => setFormData({...formData, subject: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SUBJECTS.map(subject => (
                <SelectItem key={subject} value={subject}>{subject}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="grade">Grade *</Label>
          <Select value={formData.grade} onValueChange={(value) => setFormData({...formData, grade: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {GRADES.map(grade => (
                <SelectItem key={grade} value={grade}>{grade}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="score">Score</Label>
          <Input
            id="score"
            type="number"
            step="0.1"
            value={formData.score}
            onChange={(e) => setFormData({...formData, score: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="max_score">Max Score</Label>
          <Input
            id="max_score"
            type="number"
            step="0.1"
            value={formData.max_score}
            onChange={(e) => setFormData({...formData, max_score: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="term">Term *</Label>
          <Select value={formData.term} onValueChange={(value) => setFormData({...formData, term: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TERMS.map(term => (
                <SelectItem key={term} value={term}>{term}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="date">Date *</Label>
        <Input
          id="date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          required
        />
      </div>

      <div>
        <Label htmlFor="teacher_comments">Teacher Comments</Label>
        <Textarea
          id="teacher_comments"
          value={formData.teacher_comments}
          onChange={(e) => setFormData({...formData, teacher_comments: e.target.value})}
          placeholder="Add feedback for the student..."
          rows={4}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          {assessment ? 'Update Assessment' : 'Add Assessment'}
        </Button>
      </div>
    </form>
  );
}