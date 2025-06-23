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
              <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Our Mission</h2>
              <div className="prose prose-lg mx-auto text-slate-800">
                <p className="text-lg leading-relaxed">
                  India faces a critical moment in its energy future. With climate change accelerating and our nation's energy demands soaring, we urgently need a new generation of sustainability leaders who understand clean technology. 
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  SCIENTIA was born from this challenge – combining cutting-edge education with India's most promising renewable technology: <strong>Green Hydrogen</strong>. As the world's third-largest energy consumer, India has announced ambitious plans to become a global green hydrogen hub, creating millions of jobs and positioning our nation as a clean energy superpower.
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  Through competitive learning, interactive challenges, and real-world industry partnerships, we're empowering high school students like you to master renewable energy technologies. Our gamified platform transforms complex STEM concepts into engaging experiences, where you solve actual energy problems, compete with peers, and earn opportunities with leading companies.
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  Join SCIENTIA and become part of India's renewable energy revolution. Your generation will lead the transition to sustainable energy – and we're here to give you the knowledge, skills, and connections to make it happen.
                </p>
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