import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Trophy, Zap, Globe, Star, TrendingUp, Award, Building } from "lucide-react";

export default function SponsorshipPackages() {
  const packages = [
    {
      tier: "Bronze",
      price: "€20,000",
      title: "Regional Foundation – Early Access to Talent",
      icon: <Award className="w-8 h-8 text-amber-600" />,
      color: "from-amber-400 to-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
      features: [
        "Fully tax-deductible engagement opportunity",
        "Visibility at regional SCIENTIA live events",
        "Early access to highly motivated talent pool",
        "Students passionate about green energy & hydrogen technology",
        "Low-threshold entry into educational ecosystem",
        "ESG-compliant contact point for skilled worker recruitment",
        "Focus on scientific-technical talent acquisition"
      ],
      benefits: "Strategic entry point for regional talent development and educational innovation support"
    },
    {
      tier: "Silver",
      price: "€50,000",
      title: "Nationwide Visibility – ESG Impact with Substance",
      icon: <Trophy className="w-8 h-8 text-gray-500" />,
      color: "from-gray-400 to-gray-600",
      bgColor: "bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900",
      features: [
        "All Bronze sponsorship benefits included",
        "Logo integration on SCIENTIA app start screen",
        "Over 6 million annual brand impressions",
        "Brand presence in educational & climate campaigns",
        "Visibility at industry events & hydrogen exhibitions",
        "Leadership positioned as educational ambassadors",
        "Official sustainability seal for website & reports",
        "Enhanced ESG and CSR profile development"
      ],
      benefits: "Nationwide recognition combining talent retention, technology acceptance, and social responsibility"
    },
    {
      tier: "Gold",
      price: "€100,000",
      title: "Deep Integration – Game-Changer for Educational Future",
      icon: <Star className="w-8 h-8 text-yellow-500" />,
      color: "from-yellow-400 to-yellow-600",
      bgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900",
      features: [
        "All Silver sponsorship benefits included",
        "Custom quiz questions featuring your technologies",
        "Didactic integration of use cases & vision",
        "Students experience innovations as future missions",
        "Exclusive story in next book project (Germany, Europe, Middle East & India)",
        "Expert interview by professional media team",
        "Direct integration into SCIENTIA game platform",
        "Media impact through school project collaborations",
        "Exclusive gala invitation with industry leaders",
        "Cross-school knowledge competitions for talent acquisition"
      ],
      benefits: "Ultimate combination of employer branding, ESG communication, and product positioning through interactive education"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <Building className="w-12 h-12 text-emerald-600" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Sponsorship Packages
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Partner with SCIENTIA to shape the future of renewable energy education. 
            Our sponsorship packages offer strategic opportunities to engage with passionate students, 
            enhance your ESG profile, and access tomorrow's green technology talent pool.
          </p>
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>6M+ Annual Impressions</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span>Nationwide Reach</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span>ESG Compliance</span>
            </div>
          </div>
        </div>

        {/* Sponsorship Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <Card key={pkg.tier} className={`relative overflow-hidden ${pkg.bgColor} border-2 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${index === 1 ? 'lg:scale-105 border-emerald-400' : 'border-gray-200 dark:border-gray-700'}`}>
              {index === 1 && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-emerald-500 to-blue-500 text-white text-center py-2 text-sm font-semibold">
                  MOST POPULAR
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${pkg.color} flex items-center justify-center mb-4 shadow-lg`}>
                  {pkg.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  {pkg.tier} Sponsorship
                </CardTitle>
                <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {pkg.price}
                </div>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300 leading-tight">
                  {pkg.title}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="bg-gradient-to-r from-emerald-100 to-blue-100 dark:from-emerald-900 dark:to-blue-900 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      Strategic Benefits
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      {pkg.benefits}
                    </p>
                  </div>
                </div>

                <Button 
                  className={`w-full bg-gradient-to-r ${pkg.color} hover:opacity-90 text-white font-semibold py-3 text-lg transition-all duration-300 transform hover:scale-105`}
                >
                  Choose {pkg.tier}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
            Why Partner with SCIENTIA?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900 dark:to-emerald-800 rounded-xl">
              <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Talent Pipeline</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Access passionate students interested in green technology and sustainable innovation</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-xl">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">ESG Impact</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Strengthen your environmental, social, and governance profile through education</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-xl">
              <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Brand Visibility</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Reach millions through our educational platform and nationwide events</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 rounded-xl">
              <Building className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Innovation Platform</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Showcase your technologies through interactive educational content</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-blue-600 text-white p-12 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Shape the Future?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join us in building Germany's renewable energy workforce for the 21st century
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-emerald-600 hover:bg-gray-100 border-white font-semibold px-8">
              Contact Us Today
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-emerald-600 font-semibold px-8">
              Download Brochure
            </Button>
          </div>
          <p className="text-sm mt-6 opacity-75">
            Together, we can secure Germany's position as a leader in sustainable technology and education
          </p>
        </div>
      </div>
    </div>
  );
}