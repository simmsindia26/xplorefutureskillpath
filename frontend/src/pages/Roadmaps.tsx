import React, { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/Navbar";
import RoadmapCard from "@/components/RoadmapCard";
import { roadmapsApi, careersApi, interestsApi } from "@/services/api";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import type { Roadmap, Career, Interest } from "@/types";

const Roadmaps: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [careers, setCareers] = useState<Career[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCareer, setFilterCareer] = useState<string>("");
  const [filterInterest, setFilterInterest] = useState<string>("");
  const [filterDifficulty, setFilterDifficulty] = useState<string>("");

  useEffect(() => {
    Promise.all([roadmapsApi.getAll(), careersApi.getAll(), interestsApi.getAll()])
      .then(([r, c, i]) => { setRoadmaps(r); setCareers(c); setInterests(i); })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return roadmaps.filter((r) => {
      // Filtering by title
      if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;

      // Filtering by career
      if (filterCareer && !r.careers.some((career: Career) => career.name.toLowerCase().includes(filterCareer.toLowerCase()))) {
        return false;
      }

      // Filtering by interest
      if (filterInterest && !r.interests.some((interest: Interest) => interest.name.toLowerCase().includes(filterInterest.toLowerCase()))) {
        return false;
      }

      // Filtering by difficulty
      if (filterDifficulty && r.difficulty !== filterDifficulty) return false;

      return true;
    });
  }, [roadmaps, search, filterCareer, filterInterest, filterDifficulty]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-heading text-3xl font-bold mb-2">Explore Roadmaps</h1>
        <p className="text-muted-foreground mb-8">Browse curated skill roadmaps for your career path</p>

        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search roadmaps..." className="pl-10" />
          </div>
          <select value={filterCareer} onChange={(e) => setFilterCareer(e.target.value)} className="rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">All Careers</option>
            {careers.map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
          </select>
          <select value={filterInterest} onChange={(e) => setFilterInterest(e.target.value)} className="rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">All Interests</option>
            {interests.map((i) => <option key={i._id} value={i.name}>{i.name}</option>)}
          </select>
          <select value={filterDifficulty} onChange={(e) => setFilterDifficulty(e.target.value)} className="rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => <RoadmapCard key={r._id} roadmap={r} />)}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground">No roadmaps found matching your filters.</div>
        )}
      </div>
    </div>
  );
};

export default Roadmaps;