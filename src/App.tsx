import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Index from "./pages/Index.tsx";
import Services from "./pages/Services.tsx";
import CaregiverSupport from "./pages/CaregiverSupport.tsx";
import Subpage from "./pages/Subpage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/caregivers" element={<CaregiverSupport />} />
          
          {/* Services subpages */}
          <Route path="/services/:slug" element={<Subpage />} />
          
          {/* Caregivers subpages */}
          <Route path="/caregivers/:slug" element={<Subpage />} />
          
          {/* About Home Care subpages */}
          <Route path="/about-home-care/:slug" element={<Subpage />} />
          
          {/* Company Info subpages */}
          <Route path="/company/:slug" element={<Subpage />} />
          
          {/* Other pages */}
          <Route path="/locations" element={<Subpage pageKey="locations" />} />
          <Route path="/careers" element={<Subpage pageKey="careers" />} />
          <Route path="/contact" element={<Subpage pageKey="contact" />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
