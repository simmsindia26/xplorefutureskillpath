import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import RoadmapCard from "@/components/RoadmapCard";
import { roadmapsApi } from "@/services/api";
import { ArrowRight, Target, Users, Award, Compass } from "lucide-react";
import type { Roadmap } from "@/types";

const Landing: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);

  useEffect(() => {
    roadmapsApi.getAll().then((r) => setRoadmaps(r.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-[0.03]" />
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary"><Compass className="mr-2 h-4 w-4" />Structured Skill Development Platform</div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight md:text-6xl mb-6">Chart Your Path to{" "}<span className="text-gradient">Career Success</span></h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Create personalized skill roadmaps, track your progress with milestones, and get endorsed by peers.</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link to="/register"><Button size="lg" className="w-full sm:w-auto gradient-primary border-0 text-primary-foreground hover:opacity-90">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link to="/roadmaps"><Button size="lg" variant="outline" className="w-full sm:w-auto">Browse Roadmaps</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-center mb-12">Everything you need to <span className="text-gradient">level up</span></h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[{ icon: Target, title: "Goal-Based Roadmaps", desc: "Choose your career, interests, and weaknesses. Get matched with the perfect learning roadmap." },{ icon: Award, title: "Track & Prove Skills", desc: "Complete milestones, upload evidence, and track progress with visual indicators." },{ icon: Users, title: "Community Endorsements", desc: "Share achievements, get peer endorsements, and build a validated skill profile." }].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6 hover:shadow-md transition-shadow"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg gradient-primary"><f.icon className="h-6 w-6 text-primary-foreground" /></div><h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3><p className="text-sm text-muted-foreground">{f.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      {roadmaps.length > 0 && (
        <section className="border-t border-border py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8"><h2 className="font-heading text-2xl font-bold">Featured Roadmaps</h2><Link to="/roadmaps" className="text-sm text-primary font-medium flex items-center gap-1 hover:underline">View all <ArrowRight className="h-3 w-3" /></Link></div>
            <div className="grid gap-6 md:grid-cols-3">{roadmaps.map((r) => <RoadmapCard key={r._id} roadmap={r} />)}</div>
          </div>
        </section>
      )}

      <section className="border-t border-border py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">Ready to start your journey?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Join thousands of students building structured paths to their dream careers.</p>
          <Link to="/goal"><Button size="lg" className="gradient-primary border-0 text-primary-foreground hover:opacity-90">Find My Path <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
        </div>
      </section>

      <footer className="border-t border-border py-8"><div className="container mx-auto px-4 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} XploreFuture SkillPath. All rights reserved.</div></footer>
    </div>
  );
};

export default Landing;
