import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ArrowLeft, BookOpen, Users, FlaskConical, Activity, Eye, CheckCircle, Clock, Award, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lesson, Question } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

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

export default function LessonDetail() {
  const [match, params] = useRoute("/lesson/:id");
  const lessonId = params?.id ? parseInt(params.id) : 0;
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [timeSpent, setTimeSpent] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);

  const storedUserRaw = typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const storedUser = storedUserRaw ? JSON.parse(storedUserRaw) : undefined as any;
  const currentUserId: number | undefined = storedUser?.id;

  const { data: lesson, isLoading: lessonLoading } = useQuery<Lesson>({
    queryKey: [`/api/lessons/${lessonId}`],
    enabled: !!lessonId,
  });

  const { data: questions } = useQuery<Question[]>({
    queryKey: [`/api/lessons/${lessonId}/questions`],
    enabled: !!lessonId,
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && startTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now.getTime() - startTime.getTime()) / 1000 / 60); // minutes
        setTimeSpent(diff);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, startTime]);

  const startTimer = () => {
    setIsActive(true);
    setStartTime(new Date());
  };

  const pauseTimer = () => {
    setIsActive(false);
  };

  const lessonProgressMutation = useMutation({
    mutationFn: async (payload: { lessonId: number; completed?: boolean; score?: number; timeSpent?: number }) => {
      if (!currentUserId) {
        throw new Error("Not logged in");
      }
      const res = await apiRequest("POST", "/api/lesson-progress", {
        userId: currentUserId,
        lessonId: payload.lessonId,
        completed: payload.completed ?? false,
        score: payload.score ?? 0,
        timeSpent: payload.timeSpent ?? 0,
      });
      return await res.json();
    },
    onSuccess: () => {
      toast({ title: "Progress saved!", description: "Your lesson progress has been recorded." });
      queryClient.invalidateQueries({ queryKey: [`/api/lessons/${lessonId}`] });
    },
    onError: () => {
      toast({ title: "Please log in", description: "Log in to track lesson progress.", variant: "destructive" });
      window.location.href = "/";
    }
  });

  const markComplete = () => {
    if (!lesson) return;
    
    lessonProgressMutation.mutate({
      lessonId: lesson.id,
      completed: true,
      score: 100, // Full score for completion
      timeSpent: timeSpent || 1,
    });
  };

  if (lessonLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Lesson not found</h2>
          <p className="text-gray-600">The requested lesson could not be loaded.</p>
        </div>
      </div>
    );
  }

  const IconComponent = getLessonIcon(lesson.type);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => {
              // Get the module ID from the lesson and go back to the module page
              if (lesson) {
                window.location.href = `/module/${lesson.moduleId}`;
              } else {
                window.history.back();
              }
            }}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{lesson.title}</h1>
              <div className="flex items-center space-x-2">
                <Badge className={getTypeColor(lesson.type)}>
                  <IconComponent className="w-3 h-3 mr-1" />
                  {getTypeLabel(lesson.type)}
                </Badge>
                <span className="text-slate-600">• {lesson.estimatedTime} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Lesson Content */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-xl">Lesson Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Timer Controls */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-slate-900">Learning Timer</h3>
                      <div className="flex items-center space-x-2">
                        {!isActive ? (
                          <Button onClick={startTimer} size="sm" className="bg-green-600 hover:bg-green-700">
                            <Play className="w-4 h-4 mr-1" />
                            Start
                          </Button>
                        ) : (
                          <Button onClick={pauseTimer} size="sm" variant="outline">
                            <Pause className="w-4 h-4 mr-1" />
                            Pause
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-600">Time spent: {timeSpent} min</span>
                      <span className="text-slate-600">Estimated: {lesson.estimatedTime} min</span>
                    </div>
                  </div>

                  {/* Content based on lesson type */}
                  {lesson.type === "theory" && (
                    <div className="prose max-w-none">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3">Theory Content</h3>
                      {lesson.content && typeof lesson.content === 'object' && 'sections' in lesson.content ? (
                        <div className="space-y-4">
                          {(lesson.content as any).sections?.map((section: any, index: number) => (
                            <div key={index} className="border-l-4 border-blue-500 pl-4">
                              <h4 className="font-semibold text-slate-800 mb-2">{section.title}</h4>
                              <p className="text-slate-700 mb-3">{section.content}</p>
                              {section.equations && Array.isArray(section.equations) && (
                                <div className="bg-slate-100 p-3 rounded-lg">
                                  <p className="font-mono text-sm text-slate-800">
                                    {(section.equations as string[]).join(', ')}
                                  </p>
                                </div>
                              )}
                              {section.diagrams && Array.isArray(section.diagrams) && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                                  {(section.diagrams as string[]).map((diagram: string, dIndex: number) => (
                                    <img
                                      key={dIndex}
                                      src={diagram}
                                      alt={`Diagram ${dIndex + 1}`}
                                      className="w-full h-48 object-cover rounded-lg"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-700">Theory content will be displayed here.</p>
                      )}
                    </div>
                  )}

                  {lesson.type === "case_study" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Case Study</h3>
                      {lesson.content && typeof lesson.content === 'object' && 'scenario' in lesson.content ? (
                        <div className="space-y-4">
                          <div className="bg-purple-50 rounded-lg p-4">
                            <h4 className="font-semibold text-purple-800 mb-2">Scenario</h4>
                            <p className="text-purple-700">{(lesson.content as any).scenario}</p>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-4">
                            <h4 className="font-semibold text-blue-800 mb-2">Background</h4>
                            <p className="text-blue-700">{(lesson.content as any).background}</p>
                          </div>
                          {(lesson.content as any).data && (
                            <div className="bg-green-50 rounded-lg p-4">
                              <h4 className="font-semibold text-green-800 mb-2">Key Data</h4>
                              <div className="grid grid-cols-2 gap-4">
                                {Object.entries((lesson.content as any).data).map(([key, value]) => (
                                  <div key={key}>
                                    <span className="font-medium text-green-700">{key.replace(/_/g, ' ').toUpperCase()}:</span>
                                    <span className="text-green-600 ml-2">{value as string}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {(lesson.content as any).challenges && (
                            <div className="bg-orange-50 rounded-lg p-4">
                              <h4 className="font-semibold text-orange-800 mb-2">Challenges</h4>
                              <ul className="list-disc list-inside space-y-1">
                                {(lesson.content as any).challenges.map((challenge: string, index: number) => (
                                  <li key={index} className="text-orange-700">{challenge}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-slate-700">Case study content will be displayed here.</p>
                      )}
                    </div>
                  )}

                  {lesson.type === "experiment" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Experiment</h3>
                      {lesson.content && typeof lesson.content === 'object' && 'objective' in lesson.content ? (
                        <div className="space-y-4">
                          <div className="bg-green-50 rounded-lg p-4">
                            <h4 className="font-semibold text-green-800 mb-2">Objective</h4>
                            <p className="text-green-700">{(lesson.content as any).objective}</p>
                          </div>
                          {(lesson.content as any).materials && (
                            <div className="bg-blue-50 rounded-lg p-4">
                              <h4 className="font-semibold text-blue-800 mb-2">Materials Required</h4>
                              <ul className="list-disc list-inside space-y-1">
                                {(lesson.content as any).materials.map((material: string, index: number) => (
                                  <li key={index} className="text-blue-700">{material}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {(lesson.content as any).procedure && (
                            <div className="bg-purple-50 rounded-lg p-4">
                              <h4 className="font-semibold text-purple-800 mb-2">Procedure</h4>
                              <ol className="list-decimal list-inside space-y-1">
                                {(lesson.content as any).procedure.map((step: string, index: number) => (
                                  <li key={index} className="text-purple-700">{step}</li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-slate-700">Experiment content will be displayed here.</p>
                      )}
                    </div>
                  )}

                  {lesson.type === "diagram" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Interactive Diagram</h3>
                      {lesson.content && typeof lesson.content === 'object' && 'mainDiagram' in lesson.content ? (
                        <div className="space-y-4">
                          <div className="bg-orange-50 rounded-lg p-4">
                            <img
                              src={(lesson.content as any).mainDiagram}
                              alt="Main Diagram"
                              className="w-full h-64 object-contain rounded-lg mb-4"
                            />
                            {(lesson.content as any).components && (
                              <div className="space-y-2">
                                <h4 className="font-semibold text-orange-800">Components</h4>
                                {(lesson.content as any).components.map((component: any, index: number) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <span className="font-medium text-orange-700">{component.name}:</span>
                                    <span className="text-orange-600">{component.function}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-slate-700">Diagram content will be displayed here.</p>
                      )}
                    </div>
                  )}

                  {lesson.type === "simulation" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-slate-900">Simulation</h3>
                      {lesson.content && typeof lesson.content === 'object' && 'simulationType' in lesson.content ? (
                        <div className="space-y-4">
                          <div className="bg-red-50 rounded-lg p-4">
                            <h4 className="font-semibold text-red-800 mb-2">Simulation Type</h4>
                            <p className="text-red-700">{(lesson.content as any).simulationType}</p>
                          </div>
                          {(lesson.content as any).parameters && (
                            <div className="bg-blue-50 rounded-lg p-4">
                              <h4 className="font-semibold text-blue-800 mb-2">Parameters</h4>
                              <div className="space-y-2">
                                {(lesson.content as any).parameters.map((param: any, index: number) => (
                                  <div key={index} className="border-b border-blue-200 pb-2">
                                    <div className="font-medium text-blue-700">{param.name}</div>
                                    <div className="text-sm text-blue-600">Range: {param.range}</div>
                                    <div className="text-sm text-blue-600">Effect: {param.effect}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-slate-700">Simulation content will be displayed here.</p>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Questions Section */}
            {questions && questions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Practice Questions</CardTitle>
                  <p className="text-slate-600">Test your understanding with these questions</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {questions.map((question, index) => (
                      <div key={question.id} className="border rounded-lg p-4">
                        <div className="flex items-start space-x-2 mb-3">
                          <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </span>
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-900 mb-2">{question.question}</h4>
                            {question.type === "multiple_choice" && question.options && (
                              <div className="space-y-2">
                                {question.options.map((option: string, optIndex: number) => (
                                  <label key={optIndex} className="flex items-center space-x-2 cursor-pointer">
                                    <input type="radio" name={`question-${question.id}`} value={option} />
                                    <span className="text-slate-700">{option}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-500">
                          <span>Type: {question.type.replace(/_/g, ' ')}</span>
                          <span>Points: {question.points}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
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
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Time Spent</span>
                    <span className="font-semibold">{timeSpent} min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Estimated Time</span>
                    <span className="font-semibold">{lesson.estimatedTime} min</span>
                  </div>
                  <Progress 
                    value={Math.min((timeSpent / lesson.estimatedTime) * 100, 100)} 
                    className="h-2" 
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-primary text-white"
                    onClick={markComplete}
                    disabled={lessonProgressMutation.isPending}
                  >
                    {lessonProgressMutation.isPending ? (
                      "Saving..."
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Complete
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="w-full">
                    Take Quiz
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
