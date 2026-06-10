import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Montessori from "@/pages/Montessori";
import Programs from "@/pages/Programs";
import ProgramDetail from "@/pages/ProgramDetail";
import Team from "@/pages/Team";
import AnnouncementPage from "@/pages/Announcement";
import { Partnership } from "@/pages/Partnership";
import SchoolFee from "@/pages/SchoolFee";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/montessori" component={Montessori} />
      <Route path="/programs" component={Programs} />
      <Route path="/programs/:id" component={ProgramDetail} />
      <Route path="/team" component={Team} />
      <Route path="/announcement" component={AnnouncementPage} />
      <Route path="/partnership" component={Partnership} />
      <Route path="/school-fee" component={SchoolFee} />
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
