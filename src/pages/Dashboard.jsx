import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Users, BookOpen, FileText, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: () => base44.entities.Student.list(),
  });

  const { data: classes = [] } = useQuery({
    queryKey: ['classes'],
    queryFn: () => base44.entities.Class.list(),
  });

  const { data: reports = [] } = useQuery({
    queryKey: ['reports'],
    queryFn: () => base44.entities.Report.list(),
  });

  const { data: assessments = [] } = useQuery({
    queryKey: ['assessments'],
    queryFn: () => base44.entities.Assessment.list(),
  });

  const activeStudents = students.filter(s => s.status === 'active').length;
  const pendingReports = reports.filter(r => r.status === 'draft').length;
  const recentAssessments = assessments.slice(0, 5);

  const yearLevelDistribution = students.reduce((acc, student) => {
    acc[student.year_level] = (acc[student.year_level] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-4 md:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-slate-600">Here's an overview of your school's performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium opacity-90">Active Students</CardTitle>
                <Users className="w-5 h-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{activeStudents}</div>
              <p className="text-sm opacity-80 mt-1">Total enrolled</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium opacity-90">Classes</CardTitle>
                <BookOpen className="w-5 h-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{classes.length}</div>
              <p className="text-sm opacity-80 mt-1">Active classes</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium opacity-90">Pending Reports</CardTitle>
                <AlertCircle className="w-5 h-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{pendingReports}</div>
              <p className="text-sm opacity-80 mt-1">Drafts to complete</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium opacity-90">Assessments</CardTitle>
                <TrendingUp className="w-5 h-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{assessments.length}</div>
              <p className="text-sm opacity-80 mt-1">Total recorded</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Assessments */}
          <Card className="lg:col-span-2 shadow-lg border-none">
            <CardHeader className="border-b border-slate-100">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl font-bold text-slate-900">Recent Assessments</CardTitle>
                <Link to={createPageUrl("Assessments")}>
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {recentAssessments.length > 0 ? (
                <div className="space-y-4">
                  {recentAssessments.map((assessment) => (
                    <div key={assessment.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900">{assessment.assessment_name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="text-xs">{assessment.subject}</Badge>
                          <span className="text-sm text-slate-500">{assessment.assessment_type}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${
                          assessment.grade === 'A' ? 'text-green-600' :
                          assessment.grade === 'B' ? 'text-blue-600' :
                          assessment.grade === 'C' ? 'text-yellow-600' :
                          'text-orange-600'
                        }`}>
                          {assessment.grade}
                        </div>
                        {assessment.score && (
                          <p className="text-sm text-slate-500">{assessment.score}/{assessment.max_score}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No assessments recorded yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Year Level Distribution */}
          <Card className="shadow-lg border-none">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="text-xl font-bold text-slate-900">Year Levels</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {Object.entries(yearLevelDistribution)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([yearLevel, count]) => (
                    <div key={yearLevel} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">{yearLevel}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                            style={{ width: `${(count / activeStudents) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-slate-900 w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-6 shadow-lg border-none">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="text-xl font-bold text-slate-900">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <Link to={createPageUrl("Students")}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Students
                </Button>
              </Link>
              <Link to={createPageUrl("Assessments")}>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700" size="lg">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Add Assessment
                </Button>
              </Link>
              <Link to={createPageUrl("Reports")}>
                <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </Link>
              <Link to={createPageUrl("Classes")}>
                <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg">
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Classes
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}