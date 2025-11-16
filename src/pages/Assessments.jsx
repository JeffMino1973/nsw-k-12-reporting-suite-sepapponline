import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, ClipboardCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AssessmentForm from "../components/assessments/AssessmentForm";
import AssessmentList from "../components/assessments/AssessmentList";

export default function Assessments() {
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const queryClient = useQueryClient();

  const { data: assessments = [], isLoading } = useQuery({
    queryKey: ['assessments'],
    queryFn: () => base44.entities.Assessment.list('-date'),
  });

  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: () => base44.entities.Student.list(),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Assessment.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments'] });
      setShowForm(false);
      setSelectedAssessment(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Assessment.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments'] });
      setShowForm(false);
      setSelectedAssessment(null);
    },
  });

  const handleSubmit = (data) => {
    if (selectedAssessment) {
      updateMutation.mutate({ id: selectedAssessment.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Assessments</h1>
            <p className="text-slate-600 mt-1">Track student assessments and grades</p>
          </div>
          <Dialog open={showForm} onOpenChange={setShowForm}>
            <DialogTrigger asChild>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => setSelectedAssessment(null)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Assessment
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{selectedAssessment ? 'Edit Assessment' : 'Add New Assessment'}</DialogTitle>
              </DialogHeader>
              <AssessmentForm
                assessment={selectedAssessment}
                students={students}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setSelectedAssessment(null);
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <Card className="shadow-lg border-none">
            <CardContent className="p-6">
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-slate-200 rounded animate-pulse" />
                ))}
              </div>
            </CardContent>
          </Card>
        ) : assessments.length > 0 ? (
          <AssessmentList
            assessments={assessments}
            students={students}
            onEdit={(assessment) => {
              setSelectedAssessment(assessment);
              setShowForm(true);
            }}
          />
        ) : (
          <Card className="shadow-lg border-none">
            <CardContent className="p-12 text-center">
              <ClipboardCheck className="w-16 h-16 mx-auto mb-4 text-slate-300" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No assessments found</h3>
              <p className="text-slate-600 mb-6">Start by adding your first assessment</p>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Assessment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}