import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const YEAR_LEVELS = ["Kindergarten", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12"];

export default function StudentForm({ student, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(student || {
    first_name: "",
    last_name: "",
    date_of_birth: "",
    year_level: "Year 1",
    student_id: "",
    parent_guardian_name: "",
    parent_guardian_email: "",
    parent_guardian_phone: "",
    enrollment_date: new Date().toISOString().split('T')[0],
    status: "active",
    medical_notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="first_name">First Name *</Label>
          <Input
            id="first_name"
            value={formData.first_name}
            onChange={(e) => setFormData({...formData, first_name: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="last_name">Last Name *</Label>
          <Input
            id="last_name"
            value={formData.last_name}
            onChange={(e) => setFormData({...formData, last_name: e.target.value})}
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="student_id">Student ID *</Label>
          <Input
            id="student_id"
            value={formData.student_id}
            onChange={(e) => setFormData({...formData, student_id: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="date_of_birth">Date of Birth</Label>
          <Input
            id="date_of_birth"
            type="date"
            value={formData.date_of_birth}
            onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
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
        <div>
          <Label htmlFor="enrollment_date">Enrollment Date</Label>
          <Input
            id="enrollment_date"
            type="date"
            value={formData.enrollment_date}
            onChange={(e) => setFormData({...formData, enrollment_date: e.target.value})}
          />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-4">
        <h3 className="font-semibold text-slate-900 mb-4">Parent/Guardian Information</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="parent_guardian_name">Name</Label>
            <Input
              id="parent_guardian_name"
              value={formData.parent_guardian_name}
              onChange={(e) => setFormData({...formData, parent_guardian_name: e.target.value})}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="parent_guardian_email">Email</Label>
              <Input
                id="parent_guardian_email"
                type="email"
                value={formData.parent_guardian_email}
                onChange={(e) => setFormData({...formData, parent_guardian_email: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="parent_guardian_phone">Phone</Label>
              <Input
                id="parent_guardian_phone"
                value={formData.parent_guardian_phone}
                onChange={(e) => setFormData({...formData, parent_guardian_phone: e.target.value})}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="medical_notes">Medical Notes</Label>
        <Textarea
          id="medical_notes"
          value={formData.medical_notes}
          onChange={(e) => setFormData({...formData, medical_notes: e.target.value})}
          placeholder="Any medical conditions or notes..."
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          {student ? 'Update Student' : 'Add Student'}
        </Button>
      </div>
    </form>
  );
}