import { Switch, Route, useLocation } from "wouter";
import { lazy, Suspense, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import HelpBot from "@/components/features/HelpBot";
import { ThemeProvider } from "@/context/ThemeContext";

const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/Home"));
const MyTech = lazy(() => import("@/pages/MyTech"));
const Services = lazy(() => import("@/pages/Services"));
const Contact = lazy(() => import("@/pages/Contact"));
const Book = lazy(() => import("@/pages/Book"));
const ServiceAgreement = lazy(() => import("@/pages/ServiceAgreement"));
const KnowledgeBase = lazy(() => import("@/pages/KnowledgeBase"));
const Demos = lazy(() => import("@/pages/Demos"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const CompareDevices = lazy(() => import("@/pages/CompareDevices"));
const TrackTicket = lazy(() => import("@/pages/TrackTicket"));
const AdminTickets = lazy(() => import("@/pages/AdminTickets"));
const ClientForms = lazy(() => import("@/pages/ClientForms"));

function RedirectTo({ to }: { to: string }) {
  const [, setLocation] = useLocation();
  useEffect(() => { setLocation(to); }, [to]);
  return null;
}

/** New page: start at the top, or at the #section once the page has loaded. */
function useScrollOnNavigate() {
  const [path] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      if (el || ++tries > 30) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [path]);
}

function Router() {
  useScrollOnNavigate();
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/my-tech" component={MyTech} />
        <Route path="/contact" component={Contact} />
        <Route path="/book" component={Book} />
        <Route path="/knowledge-base" component={KnowledgeBase} />
        <Route path="/knowledge-base/compare" component={CompareDevices} />
        <Route path="/knowledge-base/:slug" component={KnowledgeBase} />
        <Route path="/demos" component={Demos} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/service-agreement" component={ServiceAgreement} />
        <Route path="/track/:token" component={TrackTicket} />
        <Route path="/admin/tickets" component={AdminTickets} />
        <Route path="/client-forms" component={ClientForms} />

        <Route path="/it-support"><RedirectTo to="/services" /></Route>
        <Route path="/on-site-services"><RedirectTo to="/services" /></Route>
        <Route path="/device-setup"><RedirectTo to="/services" /></Route>
        <Route path="/software-fixes"><RedirectTo to="/services" /></Route>
        <Route path="/business-it"><RedirectTo to="/services" /></Route>
        <Route path="/book-consultation"><RedirectTo to="/book" /></Route>
        <Route path="/buy-ready-computer"><RedirectTo to="/my-tech" /></Route>
        <Route path="/build-pc"><RedirectTo to="/my-tech" /></Route>
        <Route path="/my-tech/build-pc"><RedirectTo to="/my-tech" /></Route>
        <Route path="/shop"><RedirectTo to="/my-tech" /></Route>
        <Route path="/rentals"><RedirectTo to="/my-tech" /></Route>
        <Route path="/trade-in"><RedirectTo to="/my-tech" /></Route>

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col bg-black text-green-200 antialiased overflow-x-hidden">
            <ScrollProgress />
            <Header />
            <main
              id="main-content"
              className="flex-1 min-w-0 focus:outline-none"
              tabIndex={-1}
              aria-label="Main content"
            >
              <Router />
            </main>
            <Footer />
            <Toaster />
            <HelpBot />
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
