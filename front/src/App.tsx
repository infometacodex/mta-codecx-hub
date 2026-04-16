import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Clients from "./pages/Clients";
import Portfolio from "./pages/Portfolio";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import ServicesManagement from "./pages/ServicesManagement";
import TestimonialsManagement from "./pages/TestimonialsManagement";
import PartnersManagement from "./pages/PartnersManagement";
import AboutManagement from "./pages/AboutManagement";
import PortfolioManagement from "./pages/PortfolioManagement";
import ProjectDetails from "./pages/ProjectDetails";
import CategoriesManagement from "./pages/CategoriesManagement";
import JobsManagement from "./pages/JobsManagement";
import ContactMessagesManagement from "./pages/ContactMessagesManagement";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/portfolio" element={<Portfolio />} />
<Route path="/portfolio/:id" element={<ProjectDetails />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/users"
              element={
                <ProtectedRoute>
                  <Users />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/services"
              element={
                <ProtectedRoute>
                  <ServicesManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/testimonials"
              element={
                <ProtectedRoute>
                  <TestimonialsManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/partners"
              element={
                <ProtectedRoute>
                  <PartnersManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/about"
              element={
                <ProtectedRoute>
                  <AboutManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/portfolio"
              element={
                <ProtectedRoute>
                  <PortfolioManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/categories"
              element={
                <ProtectedRoute>
                  <CategoriesManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/jobs"
              element={
                <ProtectedRoute>
                  <JobsManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/messages"
              element={
                <ProtectedRoute>
                  <ContactMessagesManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
