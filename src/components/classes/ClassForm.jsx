import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SUBJECTS = ["English", "Mathematics", "Science", "History", "Geography", "PDHPE", "Creative Arts", "Technology", "Languages", "General"];
const YEAR_LEVELS = ["Kindergarten", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"];
const TERMS = ["Term 1", "Term 2", "Term 3", "Term 4"];

export default function ClassForm({ classData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(classData || {
    class_name: "",
    subject: "English",
    year_level: "Year 1",
    teacher_name: "",
    term: "Term 1",
    year: new Date().getFullYear(),
    room_number: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="class_name">Class Name *</Label>
          <Input
            id="class_name"
            value={formData.class_name}
            onChange={(e) => setFormData({...formData, class_name: e.target.value})}
            placeholder="e.g., 5A Mathematics"
            required
          />
        </div>
        <div>
          <Label htmlFor="teacher_name">Teacher Name *</Label>
          <Input
            id="teacher_name"
            value={formData.teacher_name}
            onChange={(e) => setFormData({...formData, teacher_name: e.target.value})}
            required
          />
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
          <Label htmlFor="year_level">Year Level *</Label>
          <Select value={formData.year_level} onValueChange={(value) => setFormData({...formData, year_level: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {YEAR_LEVELS.map(level => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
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
        <div>
          <Label htmlFor="year">Year *</Label>
          <Input
            id="year"
            type="number"
            value={formData.year}
            onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
            required
          />
        </div>
        <div>
          <Label htmlFor="room_number">Room Number</Label>
          <Input
            id="room_number"
            value={formData.room_number}
            onChange={(e) => setFormData({...formData, room_number: e.target.value})}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          {classData ? 'Update Class' : 'Add Class'}
        </Button>
      </div>
    </form>
  );
}