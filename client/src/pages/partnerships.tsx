import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, GraduationCap, MapPin, Calendar, Users, Star, Globe, BookOpen } from "lucide-react";

export default function Partnerships() {
  const universities = [
    {
      name: "Technical University of Munich (TUM)",
      location: "Munich, Bavaria",
      established: "1868",
      ranking: "#1 in Germany",
      specialties: ["Renewable Energy Systems", "Power Engineering", "Sustainable Technology"],
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Logo_of_the_Technical_University_of_Munich.svg",
      color: "from-blue-600 to-blue-800",
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
      description: "Leading European technical university renowned for excellence in engineering and renewable energy research.",
      certifications: ["Renewable Energy Certificate", "Sustainable Engineering Diploma", "Green Technology Specialization"],
      students: "45,000+",
      researchProjects: "280+"
    },
    {
      name: "RWTH Aachen University",
      location: "Aachen, North Rhine-Westphalia",
      established: "1870",
      ranking: "#2 in Germany",
      specialties: ["Energy Engineering", "Process Engineering", "Environmental Technology"],
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/RWTH_Aachen_University_Logo.svg",
      color: "from-red-600 to-red-800",
      bgColor: "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900",
      description: "Premier institution for engineering education with cutting-edge research in energy systems and sustainability.",
      certifications: ["Energy Systems Certificate", "Environmental Engineering Diploma", "Clean Technology Program"],
      students: "47,000+",
      researchProjects: "320+"
    },
    {
      name: "Karlsruhe Institute of Technology (KIT)",
      location: "Karlsruhe, Baden-Württemberg",
      established: "2009",
      ranking: "#3 in Germany",
      specialties: ["Energy Technology", "Climate & Environment", "Mobility Systems"],
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6c/KIT_logo.svg",
      color: "from-green-600 to-green-800",
      bgColor: "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900",
      description: "Research university combining university tradition with national laboratory excellence in energy research.",
      certifications: ["Climate Technology Certificate", "Energy Innovation Diploma", "Sustainable Mobility Program"],
      students: "25,000+",
      researchProjects: "200+"
    },
    {
      name: "Technical University of Berlin (TU Berlin)",
      location: "Berlin",
      established: "1879",
      ranking: "#4 in Germany",
      specialties: ["Renewable Energy", "Energy Economics", "Smart Grid Technology"],
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/TU_Berlin_Logo.svg",
      color: "from-purple-600 to-purple-800",
      bgColor: "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
      description: "Innovation-focused university at the heart of Europe, leading research in renewable energy and smart systems.",
      certifications: ["Smart Energy Certificate", "Renewable Systems Diploma", "Energy Economics Specialization"],
      students: "35,000+",
      researchProjects: "250+"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <GraduationCap className="w-12 h-12 text-emerald-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              University Partnerships
            </h1>
          </div>
          
          {/* Certification Notice */}
          <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white p-6 rounded-2xl shadow-xl mb-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Award className="w-8 h-8" />
              <h2 className="text-2xl font-bold">Certified Learning Experience</h2>
            </div>
            <p className="text-xl font-medium opacity-95">
              You get to receive certifications from our partners in this app.
            </p>
          </div>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            SCIENTIA has partnered with Germany's most prestigious technical universities to provide 
            world-class renewable energy education and internationally recognized certifications.
          </p>
          
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span>Global Recognition</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span>Official Certificates</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              <span>Academic Excellence</span>
            </div>
          </div>
        </div>

        {/* Universities Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {universities.map((university, index) => (
            <Card key={university.name} className={`relative overflow-hidden ${university.bgColor} border-2 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-gray-200 dark:border-gray-700`}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${university.color} flex items-center justify-center shadow-lg`}>
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 font-semibold">
                    {university.ranking}
                  </Badge>
                </div>
                
                <CardTitle className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                  {university.name}
                </CardTitle>
                
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{university.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Est. {university.established}</span>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {university.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Specialties */}
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    Specializations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {university.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="outline" className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Available Certifications */}
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-500" />
                    Available Certifications
                  </h4>
                  <div className="space-y-2">
                    {university.certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Students</span>
                    </div>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{university.students}</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <BookOpen className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Research</span>
                    </div>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{university.researchProjects}</span>
                  </div>
                </div>

                <Button 
                  className={`w-full bg-gradient-to-r ${university.color} hover:opacity-90 text-white font-semibold py-3 text-lg transition-all duration-300 transform hover:scale-105`}
                >
                  Explore Programs
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Partnership Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
            Partnership Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900 dark:to-emerald-800 rounded-xl">
              <Award className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Official Certifications</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Receive internationally recognized certificates from top German universities</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl">
              <GraduationCap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Academic Excellence</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Learn from world-class faculty and cutting-edge research programs</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-xl">
              <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Global Recognition</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Certificates recognized worldwide for university admissions and career advancement</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 rounded-xl">
              <BookOpen className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Advanced Learning</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Access to specialized courses in renewable energy and sustainable technology</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-blue-600 text-white p-12 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Start Your Certification Journey</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students earning prestigious certifications from Germany's top technical universities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-emerald-600 hover:bg-gray-100 border-white font-semibold px-8">
              Browse Certificates
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-emerald-600 font-semibold px-8">
              Contact Universities
            </Button>
          </div>
          <p className="text-sm mt-6 opacity-75">
            Unlock your potential with world-class renewable energy education
          </p>
        </div>
      </div>
    </div>
  );
}