import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { careersApi, interestsApi, weaknessesApi, roadmapsApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, GripVertical, ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Career, Interest, Weakness } from "@/types";

interface MilestoneInput {
  id: string;
  title: string;
  description: string;
  tasks: string;
  resources: string;
}

const RoadmapBuilder: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("beginner");
  const [selectedCareers, setSelectedCareers] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedWeaknesses, setSelectedWeaknesses] = useState<string[]>([]);
  const [milestones, setMilestones] = useState<MilestoneInput[]>([
    { id: "1", title: "", description: "", tasks: "", resources: "" },
  ]);
  const [submitting, setSubmitting] = useState(false);

  const [careers, setCareers] = useState<Career[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [weaknesses, setWeaknesses] = useState<Weakness[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([careersApi.getAll(), interestsApi.getAll(), weaknessesApi.getAll()])
      .then(([c, i, w]) => { setCareers(c); setInterests(i); setWeaknesses(w); })
      .finally(() => setLoading(false));
  }, []);

  const toggleItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const addMilestone = () => {
    setMilestones([...milestones, { id: Date.now().toString(), title: "", description: "", tasks: "", resources: "" }]);
  };

  const removeMilestone = (id: string) => {
    if (milestones.length <= 1) return;
    setMilestones(milestones.filter((m) => m.id !== id));
  };

  const updateMilestone = (id: string, field: keyof MilestoneInput, value: string) => {
    setMilestones(milestones.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { toast.error("Please enter a roadmap title"); return; }
    if (selectedCareers.length === 0) { toast.error("Please select at least one career"); return; }
    setSubmitting(true);
    try {
      await roadmapsApi.create({
        title,
        description,
        difficulty,
        careers: selectedCareers,
        interests: selectedInterests,
        weaknesses: selectedWeaknesses,
        isCustom: true,
        milestones: milestones.map((m, i) => ({
          title: m.title,
          description: m.description,
          tasks: m.tasks.split(",").map((t) => t.trim()).filter(Boolean),
          resources: m.resources.split(",").map((r) => r.trim()).filter(Boolean),
          order: i + 1,
        })),
      });
      toast.success("Custom roadmap created!");
      navigate("/roadmaps");
    } catch (err: any) {
      toast.error(err.message || "Failed to create roadmap");
    }
    setSubmitting(false);
  };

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
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <h1 className="font-heading text-3xl font-bold mb-2">Create Custom Roadmap</h1>
        <p className="text-muted-foreground mb-8">Build your own personalized learning path</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <div>
              <Label htmlFor="title">Roadmap Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Full Stack JavaScript Mastery" />
            </div>
            <div>
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What will learners achieve?" rows={3} />
            </div>
            <div>
              <Label>Difficulty Level</Label>
              <div className="flex gap-2 mt-1">
                {["beginner", "intermediate", "advanced"].map((level) => (
                  <button key={level} type="button" onClick={() => setDifficulty(level)} className={`rounded-lg border px-4 py-2 text-sm capitalize transition-all ${difficulty === level ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <Label className="text-base font-semibold mb-3 block">Careers</Label>
            <div className="flex flex-wrap gap-2">
              {careers.map((c) => (
                <button key={c._id} type="button" onClick={() => toggleItem(selectedCareers, setSelectedCareers, c.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedCareers.includes(c.name) ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:border-primary/30"}`}>
                  {selectedCareers.includes(c.name) && <Check className="mr-1 inline h-3 w-3" />}{c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <Label className="text-base font-semibold mb-3 block">Interests</Label>
            <div className="flex flex-wrap gap-2">
              {interests.map((i) => (
                <button key={i._id} type="button" onClick={() => toggleItem(selectedInterests, setSelectedInterests, i.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedInterests.includes(i.name) ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:border-primary/30"}`}>
                  {selectedInterests.includes(i.name) && <Check className="mr-1 inline h-3 w-3" />}{i.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <Label className="text-base font-semibold mb-3 block">Weaknesses</Label>
            <div className="flex flex-wrap gap-2">
              {weaknesses.map((w) => (
                <button key={w._id} type="button" onClick={() => toggleItem(selectedWeaknesses, setSelectedWeaknesses, w.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedWeaknesses.includes(w.name) ? "border-destructive bg-destructive/10 text-destructive" : "border-border bg-background text-muted-foreground hover:border-destructive/30"}`}>
                  {selectedWeaknesses.includes(w.name) && <Check className="mr-1 inline h-3 w-3" />}{w.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl font-semibold">Milestones</h2>
              <Button type="button" variant="outline" size="sm" onClick={addMilestone}>
                <Plus className="mr-1 h-3 w-3" /> Add Milestone
              </Button>
            </div>
            <div className="space-y-4">
              {milestones.map((m, index) => (
                <div key={m.id} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GripVertical className="h-4 w-4 text-muted-foreground" />
                      <span className="font-heading text-sm font-semibold text-muted-foreground">Milestone {index + 1}</span>
                    </div>
                    <button type="button" onClick={() => removeMilestone(m.id)} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    <Input value={m.title} onChange={(e) => updateMilestone(m.id, "title", e.target.value)} placeholder="Milestone title" />
                    <Textarea value={m.description} onChange={(e) => updateMilestone(m.id, "description", e.target.value)} placeholder="What will be learned?" rows={2} />
                    <Input value={m.tasks} onChange={(e) => updateMilestone(m.id, "tasks", e.target.value)} placeholder="Tasks (comma-separated)" />
                    <Input value={m.resources} onChange={(e) => updateMilestone(m.id, "resources", e.target.value)} placeholder="Resources (comma-separated)" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" size="lg" disabled={submitting} className="w-full gradient-primary border-0 text-primary-foreground hover:opacity-90">
            {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Create Roadmap <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default RoadmapBuilder;
