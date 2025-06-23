import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Zap, Globe, Users, Award, BookOpen } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Globe,
      title: "Climate Action",
      description: "Join the fight against climate change with practical renewable energy knowledge"
    },
    {
      icon: Zap,
      title: "Green Hydrogen Focus",
      description: "Master India's most promising clean fuel technology for the future"
    },
    {
      icon: BookOpen,
      title: "Interactive Learning",
      description: "Engaging quizzes, videos, and real-world projects that make learning exciting"
    },
    {
      icon: Users,
      title: "Industry Partnerships",
      description: "Earn internships with top companies like Siemens and thyssenkrupp Nucera"
    },
    {
      icon: Award,
      title: "Competitive Edge",
      description: "Compete with peers and showcase your renewable energy expertise"
    },
    {
      icon: Leaf,
      title: "Sustainable Future",
      description: "Develop solutions for India's energy independence and environmental goals"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Welcome to <span className="text-primary">SCIENTIA</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            India's Premier Renewable Energy Learning Ecosystem
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-12 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-green-800 mb-8 text-center">Our Mission</h2>
              
              {/* Crisis & Opportunity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                  <h3 className="text-lg font-bold text-red-800 mb-3 flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    The Challenge
                  </h3>
                  <p className="text-slate-700 mb-3">
                    India faces a critical moment in its energy future. With climate change accelerating and our nation's energy demands soaring, we urgently need a new generation of sustainability leaders who understand clean technology.
                  </p>
                  <p className="text-slate-700">
                    As the world's third-largest energy consumer, India must transition rapidly to sustainable energy sources while meeting the growing needs of 1.4 billion people. This transformation requires young minds equipped with cutting-edge renewable energy knowledge.
                  </p>
                </div>
                
                <div className="bg-green-100 p-6 rounded-lg border-l-4 border-green-500">
                  <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center">
                    <Zap className="w-5 h-5 mr-2" />
                    The Solution
                  </h3>
                  <p className="text-slate-700 mb-3">
                    SCIENTIA was born from this challenge – combining cutting-edge education with India's most promising renewable technology: <strong>Green Hydrogen</strong>. India has announced ambitious plans to become a global green hydrogen hub, creating millions of jobs and positioning our nation as a clean energy superpower.
                  </p>
                  <p className="text-slate-700">
                    Through competitive learning, interactive challenges, and real-world industry partnerships, we're empowering high school students to master renewable energy technologies and become the sustainability leaders India needs.
                  </p>
                </div>
              </div>

              {/* SCIENTIA's Approach */}
              <div className="bg-white p-6 rounded-lg mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-4 text-center">How SCIENTIA Makes a Difference</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Interactive Learning</h4>
                    <p className="text-sm text-slate-600">Competitive challenges and real-world projects that make complex STEM concepts engaging</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Industry Partnerships</h4>
                    <p className="text-sm text-slate-600">Direct connections with leading companies like Siemens and thyssenkrupp Nucera</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6 text-orange-600" />
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">Real Impact</h4>
                    <p className="text-sm text-slate-600">Solve actual energy problems while competing with peers across India</p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-3">Join India's Renewable Energy Revolution</h3>
                <p className="text-lg mb-4 opacity-90">
                  Your generation will lead the transition to sustainable energy
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">✓ Master Green Hydrogen</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">✓ Earn Industry Internships</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full">✓ Shape India's Future</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Card className="bg-gradient-to-r from-primary to-green-600 text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Shape India's Energy Future?</h3>
                <p className="text-lg mb-6 opacity-90">
                  Join thousands of students already learning renewable energy technologies and building tomorrow's sustainable India.
                </p>
                <div className="space-y-2 text-sm opacity-80">
                  <p>✓ Master green hydrogen and renewable energy systems</p>
                  <p>✓ Compete in national renewable energy olympiads</p>
                  <p>✓ Earn internships with industry leaders like Siemens</p>
                  <p>✓ Connect with India's future sustainability leaders</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}