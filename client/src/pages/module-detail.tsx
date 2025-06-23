import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ArrowLeft, Clock, Users, Award, BookOpen, FlaskConical, Activity, Calculator, Eye, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Module, Lesson, Question } from "@shared/schema";

interface ModuleDetailData extends Module {
  learningObjectives: string[];
  realWorldApplications: string[];
}

const getLessonIcon = (type: string) => {
  switch (type) {
    case "theory": return BookOpen;
    case "case_study": return Users;
    case "experiment": return FlaskConical;
    case "diagram": return Eye;
    case "simulation": return Activity;
    default: return BookOpen;
  }
};

const getQuestionIcon = (type: string) => {
  switch (type) {
    case "multiple_choice": return Award;
    case "case_analysis": return Users;
    case "calculation": return Calculator;
    case "diagram_label": return Eye;
    default: return Award;
  }
};

export default function ModuleDetail() {
  const [match, params] = useRoute("/module/:id");
  const moduleId = params?.id ? parseInt(params.id) : 0;

  const { data: module, isLoading: moduleLoading } = useQuery<ModuleDetailData>({
    queryKey: [`/api/modules/${moduleId}`],
    enabled: !!moduleId,
  });

  const { data: lessons, isLoading: lessonsLoading } = useQuery<Lesson[]>({
    queryKey: [`/api/modules/${moduleId}/lessons`],
    enabled: !!moduleId,
  });

  if (moduleLoading || lessonsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Module not found</h2>
          <p className="text-gray-600">The requested module could not be loaded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{module.title}</h1>
              <p className="text-slate-600">{module.category} • {module.difficulty}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Module Overview */}
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Module Overview</CardTitle>
                  <Badge className={
                    module.difficulty === "Beginner" ? "bg-green-100 text-green-800" :
                    module.difficulty === "Intermediate" ? "bg-yellow-100 text-yellow-800" :
                    "bg-red-100 text-red-800"
                  }>
                    {module.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <img 
                    src={module.imageUrl} 
                    alt={module.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <p className="text-slate-700 mb-4">{module.description}</p>
                </div>

                <Tabs defaultValue="objectives" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="objectives">Learning Objectives</TabsTrigger>
                    <TabsTrigger value="applications">Real-World Applications</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="objectives" className="mt-4">
                    <div className="space-y-3">
                      {module.learningObjectives?.map((objective, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-semibold text-primary">{index + 1}</span>
                          </div>
                          <p className="text-slate-700">{objective}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="applications" className="mt-4">
                    <div className="space-y-3">
                      {module.realWorldApplications?.map((application, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Activity className="w-3 h-3 text-secondary" />
                          </div>
                          <p className="text-slate-700">{application}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Lessons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Lessons & Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {lessons?.map((lesson, index) => {
                    const IconComponent = getLessonIcon(lesson.type);
                    
                    return (
                      <LessonCard 
                        key={lesson.id} 
                        lesson={lesson} 
                        index={index} 
                        IconComponent={IconComponent}
                      />
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-600">Completion</span>
                      <span className="text-sm font-semibold">65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <Clock className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-600">Time</span>
                      </div>
                      <p className="font-semibold">{module.estimatedTime} min</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <Award className="w-4 h-4 text-warning" />
                        <span className="text-sm text-slate-600">Points</span>
                      </div>
                      <p className="font-semibold text-warning">+{module.points}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button className="w-full bg-primary text-white">
                    Continue Learning
                  </Button>
                  <Button variant="outline" className="w-full">
                    Take Practice Quiz
                  </Button>
                  <Button variant="ghost" className="w-full">
                    Download Materials
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function LessonCard({ lesson, index, IconComponent }: { 
  lesson: Lesson; 
  index: number; 
  IconComponent: any;
}) {
  const { data: questions } = useQuery<Question[]>({
    queryKey: [`/api/lessons/${lesson.id}/questions`],
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "theory": return "bg-blue-100 text-blue-800";
      case "case_study": return "bg-purple-100 text-purple-800";
      case "experiment": return "bg-green-100 text-green-800";
      case "diagram": return "bg-orange-100 text-orange-800";
      case "simulation": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "case_study": return "Case Study";
      case "experiment": return "Experiment";
      case "diagram": return "Diagram";
      case "simulation": return "Simulation";
      default: return "Theory";
    }
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <IconComponent className="w-5 h-5 text-slate-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 mb-1">{lesson.title}</h3>
            <div className="flex items-center space-x-2 mb-2">
              <Badge className={getTypeColor(lesson.type)}>
                {getTypeLabel(lesson.type)}
              </Badge>
              <span className="text-sm text-slate-500">
                {lesson.estimatedTime} min
              </span>
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400" />
      </div>

      {/* Special content preview for different lesson types */}
      {lesson.type === "case_study" && (
        <div className="bg-purple-50 rounded-lg p-3 mb-3">
          <p className="text-sm text-purple-800 font-medium mb-1">Case Study Scenario:</p>
          <p className="text-sm text-purple-700">
            {(lesson.content as any)?.scenario || "Real-world application analysis"}
          </p>
        </div>
      )}

      {lesson.type === "experiment" && (
        <div className="bg-green-50 rounded-lg p-3 mb-3">
          <p className="text-sm text-green-800 font-medium mb-1">Experiment Objective:</p>
          <p className="text-sm text-green-700">
            {(lesson.content as any)?.objective || "Hands-on learning activity"}
          </p>
        </div>
      )}

      {questions && questions.length > 0 && (
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center space-x-4 text-sm text-slate-600">
            <span>{questions.length} questions</span>
            <span>
              {questions.reduce((sum, q) => sum + q.points, 0)} points total
            </span>
          </div>
          <div className="flex items-center space-x-1">
            {questions.slice(0, 3).map((question, qIndex) => {
              const QuestionIcon = getQuestionIcon(question.type);
              return (
                <div key={qIndex} className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center">
                  <QuestionIcon className="w-3 h-3 text-slate-600" />
                </div>
              );
            })}
            {questions.length > 3 && (
              <span className="text-xs text-slate-500 ml-1">+{questions.length - 3}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}