import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { careersApi, interestsApi, weaknessesApi, goalsApi } from "@/services/api";
import RoadmapCard from "@/components/RoadmapCard";
import { Button } from "@/components/ui/button";
import { Check, Target, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import type { Career, Interest, Weakness, Roadmap } from "@/types";

const GoalGeneration: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedCareer, setSelectedCareer] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedWeaknesses, setSelectedWeaknesses] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [matchedRoadmaps, setMatchedRoadmaps] = useState<Roadmap[]>([]);
  const [generating, setGenerating] = useState(false);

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

  const generateGoal = async () => {
    setGenerating(true);
    try {
      const result = await goalsApi.generate({
        career: selectedCareer,
        interests: selectedInterests,
        weaknesses: selectedWeaknesses,
        experienceLevel,
      });
      setMatchedRoadmaps(result.recommendedRoadmaps || []);
      setShowResults(true);
    } catch {
      // If API fails, show empty results
      setMatchedRoadmaps([]);
      setShowResults(true);
    }
    setGenerating(false);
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

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto max-w-3xl px-4 py-12">
          <div className="text-center mb-10">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full gradient-primary">
              <Sparkles className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="font-heading text-3xl font-bold mb-2">Your Goal & Recommended Roadmaps</h1>
            <p className="text-muted-foreground">
              Based on your career in <strong>{selectedCareer}</strong>, interests in{" "}
              <strong>{selectedInterests.join(", ")}</strong>, and{" "}
              <strong>{experienceLevel}</strong> experience level
            </p>
          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 mb-8">
            <h2 className="font-heading text-xl font-bold text-primary mb-2">
              <Target className="mr-2 inline h-5 w-5" />
              Your Goal
            </h2>
            <p className="text-sm">
              Become a proficient <strong>{selectedCareer}</strong> by mastering{" "}
              {selectedInterests.join(" and ")} while strengthening your knowledge in{" "}
              {selectedWeaknesses.join(" and ") || "core fundamentals"}. Start with{" "}
              {experienceLevel}-level roadmaps and progress systematically.
            </p>
          </div>

          <h3 className="font-heading text-lg font-semibold mb-4">Recommended Roadmaps ({matchedRoadmaps.length})</h3>
          {matchedRoadmaps.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {matchedRoadmaps.map((r) => (
                <RoadmapCard key={r._id} roadmap={r} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No matching roadmaps found. Try adjusting your selections.</p>
          )}

          <div className="mt-8 flex gap-3 justify-center">
            <Button variant="outline" onClick={() => { setShowResults(false); setStep(0); }}>
              Start Over
            </Button>
            <Button onClick={() => navigate("/roadmap-builder")} className="gradient-primary border-0 text-primary-foreground hover:opacity-90">
              Create Custom Roadmap
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    {
      title: "Choose your target career",
      content: (
        <div className="grid gap-3 sm:grid-cols-2">
          {careers.map((c) => (
            <button
              key={c._id}
              onClick={() => setSelectedCareer(c.name)}
              className={`rounded-xl border p-4 text-left transition-all ${
                selectedCareer === c.name
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-sm">{c.name}</span>
                {selectedCareer === c.name && <Check className="h-4 w-4 text-primary" />}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{c.description}</p>
            </button>
          ))}
        </div>
      ),
    },
    {
      title: "Select your interests",
      content: (
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <button
              key={i._id}
              onClick={() => toggleItem(selectedInterests, setSelectedInterests, i.name)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                selectedInterests.includes(i.name)
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30"
              }`}
            >
              {selectedInterests.includes(i.name) && <Check className="mr-1 inline h-3 w-3" />}
              {i.name}
            </button>
          ))}
        </div>
      ),
    },
    {
      title: "Identify your weaknesses",
      content: (
        <div className="flex flex-wrap gap-2">
          {weaknesses.map((w) => (
            <button
              key={w._id}
              onClick={() => toggleItem(selectedWeaknesses, setSelectedWeaknesses, w.name)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                selectedWeaknesses.includes(w.name)
                  ? "border-destructive bg-destructive/10 text-destructive"
                  : "border-border bg-card text-muted-foreground hover:border-destructive/30"
              }`}
            >
              {selectedWeaknesses.includes(w.name) && <Check className="mr-1 inline h-3 w-3" />}
              {w.name}
            </button>
          ))}
        </div>
      ),
    },
    {
      title: "What's your experience level?",
      content: (
        <div className="grid gap-3 sm:grid-cols-3">
          {["beginner", "intermediate", "advanced"].map((level) => (
            <button
              key={level}
              onClick={() => setExperienceLevel(level)}
              className={`rounded-xl border p-6 text-center transition-all ${
                experienceLevel === level
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <span className="font-heading font-semibold capitalize">{level}</span>
            </button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <div className="text-center mb-10">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full gradient-primary">
            <Target className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="font-heading text-3xl font-bold">Find Your Path</h1>
          <p className="text-muted-foreground mt-1">Tell us about yourself and we'll recommend the perfect roadmap</p>
        </div>

        <div className="mb-8 flex gap-2">
          {steps.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "gradient-primary" : "bg-muted"}`} />
          ))}
        </div>

        <h2 className="font-heading text-xl font-semibold mb-4">{steps[step].title}</h2>
        <div className="mb-8">{steps[step].content}</div>

        <div className="flex justify-between">
          <Button variant="outline" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={generateGoal} disabled={generating} className="gradient-primary border-0 text-primary-foreground hover:opacity-90">
              {generating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate My Goal
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoalGeneration;
