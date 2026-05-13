import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import RoadmapCard from "@/components/RoadmapCard";
import {  Calendar,  Edit } from "lucide-react";
import type { Roadmap } from "@/types";
import { enrollmentApi } from "@/services/api";

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);

  useEffect(() => {
  const loadEnrolled = async () => {
    try {
      const data = await enrollmentApi.getMyEnrollments();

      // assuming API returns array of enrollments with roadmap populated
      const enrolledRoadmaps = data.map((e: any) => e.roadmapId);

      setRoadmaps(enrolledRoadmaps.slice(0, 3));
    } catch (error) {
      console.error("Failed to load enrolled roadmaps");
    }
  };

  loadEnrolled();
}, []);

  if (!user) return (<div className="min-h-screen bg-background"><Navbar /><div className="container mx-auto px-4 py-20 text-center text-muted-foreground">Please log in to view your profile.</div></div>);

  return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-xl border border-border bg-card p-6 mb-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20"><AvatarFallback className="gradient-primary text-primary-foreground text-2xl font-bold">{user.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
            <div className="flex-1">
              <div className="flex items-start justify-between"><div><h1 className="font-heading text-2xl font-bold">{user.name}</h1><p className="text-sm text-muted-foreground">{user.email}</p></div><Button variant="outline" size="sm"><Edit className="mr-1 h-3 w-3" /> Edit</Button></div>
              {user.bio && <p className="text-sm mt-2">{user.bio}</p>}
              <div className="flex flex-wrap gap-3 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                {user.experienceLevel && <Badge variant="outline" className="capitalize">{user.experienceLevel}</Badge>}
              </div>
            </div>
          </div>
        </div>

       

        <h2 className="font-heading text-xl font-bold mb-4">Active Roadmaps</h2>
        <div className="grid gap-4 md:grid-cols-2">{roadmaps.map((r) => (<RoadmapCard key={r._id} roadmap={r} showProgress />))}</div>
      </div>
    </div>
  );
};

export default Profile;
