import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import RoadmapCard from "@/components/RoadmapCard";
import { roadmapsApi, progressApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Target, BookOpen, Award, ArrowRight, Loader2 } from "lucide-react";
import type { Roadmap } from "@/types";

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [userRoadmaps, setUserRoadmaps] = useState<Roadmap[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const all = await roadmapsApi.getAll();
        // Show first few as user's roadmaps (in real app, filter by enrolled)
        const mine = all.slice(0, 3);
        setUserRoadmaps(mine);
        // Calculate progress
        let total = 0;
        for (const r of mine) {
          try {
            const p = await progressApi.get(r._id);
            total += p.progressPercentage || 0;
          } catch { /* no progress yet */ }
        }
        setOverallProgress(mine.length ? Math.round(total / mine.length) : 0);
      } catch { /* api error */ }
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold">
            Welcome back, <span className="text-gradient">{user?.name?.split(" ")[0] || "Student"}</span>
          </h1>
          <p className="text-muted-foreground mt-1">Track your progress and continue learning</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          {[
            { icon: BookOpen, label: "Active Roadmaps", value: userRoadmaps.length, color: "text-primary" },
            { icon: Target, label: "Overall Progress", value: `${overallProgress}%`, color: "text-secondary" },
            { icon: Award, label: "Endorsements", value: "—", color: "text-accent" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <s.icon className={`h-5 w-5 ${s.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="font-heading text-xl font-bold">{s.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 mb-8">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-heading font-semibold">Overall Learning Progress</h3>
            <span className="text-sm font-medium text-primary">{overallProgress}%</span>
          </div>
          <Progress value={overallProgress} className="h-3" />
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-bold">Your Roadmaps</h2>
          <Link to="/roadmaps">
            <Button variant="ghost" size="sm">
              Browse more <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          {userRoadmaps.map((r) => (
            <RoadmapCard key={r._id} roadmap={r} showProgress />
          ))}
          {userRoadmaps.length === 0 && (
            <p className="text-muted-foreground col-span-2 text-center py-8">No roadmaps yet. Start by finding your path!</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link to="/goal" className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow group">
            <h3 className="font-heading font-semibold mb-1 group-hover:text-primary transition-colors">Find My Path</h3>
            <p className="text-sm text-muted-foreground">Get personalized roadmap recommendations based on your goals</p>
          </Link>
          <Link to="/roadmap-builder" className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow group">
            <h3 className="font-heading font-semibold mb-1 group-hover:text-primary transition-colors">Create Custom Roadmap</h3>
            <p className="text-sm text-muted-foreground">Build your own roadmap with custom milestones and resources</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
