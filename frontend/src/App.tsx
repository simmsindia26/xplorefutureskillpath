import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {  Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProfileSetup from "./pages/ProfileSetup";
import Dashboard from "./pages/Dashboard";
import Roadmaps from "./pages/Roadmaps";
import RoadmapDetail from "./pages/RoadmapDetail";
import RoadmapBuilder from "./pages/RoadmapBuilder";
import GoalGeneration from "./pages/GoalGeneration";
import Community from "./pages/Community";
import Profile from "./pages/Profile";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageCareers from "./pages/admin/ManageCareers";
import ManageInterests from "./pages/admin/ManageInterests";
import ManageWeaknesses from "./pages/admin/ManageWeaknesses";
import ManageRoadmaps from "./pages/admin/ManageRoadmaps";
import CareerGuidance from "./pages/CareerGuidance";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile-setup" element={<ProfileSetup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/roadmaps" element={<Roadmaps />} />
            <Route path="/roadmaps/:id" element={<RoadmapDetail />} />
            <Route path="/roadmap-builder" element={<RoadmapBuilder />} />
            <Route path="/goal" element={<GoalGeneration />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<Profile />} />
                          <Route path="/careerguide" element={<CareerGuidance />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="careers" element={<ManageCareers />} />
              <Route path="interests" element={<ManageInterests />} />
              <Route path="weaknesses" element={<ManageWeaknesses />} />
              <Route path="roadmaps" element={<ManageRoadmaps />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
