import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, User, MapPin, Calendar, Edit } from "lucide-react";

export default function ClassCard({ classData, onEdit }) {
  const subjectColors = {
    "English": "from-blue-500 to-blue-600",
    "Mathematics": "from-purple-500 to-purple-600",
    "Science": "from-green-500 to-green-600",
    "History": "from-orange-500 to-orange-600",
    "Geography": "from-teal-500 to-teal-600",
    "PDHPE": "from-red-500 to-red-600",
    "Creative Arts": "from-pink-500 to-pink-600",
    "Technology": "from-indigo-500 to-indigo-600",
    "Languages": "from-yellow-500 to-yellow-600",
    "General": "from-gray-500 to-gray-600",
  };

  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-none shadow-lg group overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${subjectColors[classData.subject] || 'from-gray-500 to-gray-600'}`} />
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 bg-gradient-to-br ${subjectColors[classData.subject]} rounded-xl flex items-center justify-center text-white shadow-lg`}>
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">{classData.class_name}</h3>
              <p className="text-sm text-slate-500">{classData.subject}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onEdit}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-3">
          <Badge className="bg-slate-100 text-slate-700 border-slate-200">
            {classData.year_level}
          </Badge>
          <Badge className="bg-blue-100 text-blue-700 border-blue-200">
            {classData.term} {classData.year}
          </Badge>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <User className="w-4 h-4" />
            <span>{classData.teacher_name}</span>
          </div>
          {classData.room_number && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4" />
              <span>Room {classData.room_number}</span>
            </div>
          )}
          {classData.student_ids && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <User className="w-4 h-4" />
              <span>{classData.student_ids.length} students enrolled</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}