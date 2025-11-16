import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, Calendar, Edit } from "lucide-react";
import { format } from "date-fns";

export default function StudentCard({ student, onEdit }) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-none shadow-lg group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {student.first_name?.charAt(0)}{student.last_name?.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">
                {student.first_name} {student.last_name}
              </h3>
              <p className="text-sm text-slate-500">ID: {student.student_id}</p>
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

        <div className="space-y-3 mb-4">
          <Badge className="bg-blue-100 text-blue-700 border-blue-200">
            {student.year_level}
          </Badge>
          <Badge 
            className={
              student.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' :
              student.status === 'inactive' ? 'bg-gray-100 text-gray-700 border-gray-200' :
              'bg-purple-100 text-purple-700 border-purple-200'
            }
          >
            {student.status}
          </Badge>
        </div>

        {student.date_of_birth && (
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
            <Calendar className="w-4 h-4" />
            <span>Born {format(new Date(student.date_of_birth), 'MMM d, yyyy')}</span>
          </div>
        )}

        {student.parent_guardian_name && (
          <div className="border-t border-slate-100 pt-3 mt-3">
            <p className="text-xs text-slate-500 mb-2">Parent/Guardian</p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <User className="w-3 h-3" />
                <span>{student.parent_guardian_name}</span>
              </div>
              {student.parent_guardian_email && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Mail className="w-3 h-3" />
                  <span className="truncate">{student.parent_guardian_email}</span>
                </div>
              )}
              {student.parent_guardian_phone && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Phone className="w-3 h-3" />
                  <span>{student.parent_guardian_phone}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}