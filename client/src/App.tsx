import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Welcome from "@/pages/welcome";
import Dashboard from "@/pages/dashboard";
import IndustryDashboard from "@/pages/industry-dashboard";
import About from "@/pages/about";
import Community from "@/pages/community";
import Chatbot from "@/pages/chatbot";
import ModuleDetail from "@/pages/module-detail";
import LessonDetail from "@/pages/lesson-detail";
import Workshops from "@/pages/workshops";
import TalentPool from "@/pages/talent-pool";
import SponsorshipPackages from "@/pages/sponsorship-packages";
import Partnerships from "@/pages/partnerships";
import CollegeAuth from "@/pages/college-auth";
import CollegeDashboard from "@/pages/college-dashboard";
import CodeRepository from "@/pages/code-repository";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/industry-dashboard" component={IndustryDashboard} />
      <Route path="/community" component={Community} />
      <Route path="/workshops" component={Workshops} />
      <Route path="/talent-pool" component={TalentPool} />
      <Route path="/sponsorship-packages" component={SponsorshipPackages} />
      <Route path="/partnerships" component={Partnerships} />
      <Route path="/college-auth" component={CollegeAuth} />
      <Route path="/college-dashboard" component={CollegeDashboard} />
      <Route path="/chatbot" component={Chatbot} />
      <Route path="/code-repository" component={CodeRepository} />
      <Route path="/about" component={About} />
      <Route path="/module/:id" component={ModuleDetail} />
      <Route path="/lesson/:id" component={LessonDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
