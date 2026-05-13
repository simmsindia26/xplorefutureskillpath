import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { careersApi, interestsApi, weaknessesApi } from "@/services/api";
import { Check, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import type { Career, Interest, Weakness } from "@/types";

const ProfileSetup: React.FC = () => {
  const { updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selectedCareers, setSelectedCareers] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedWeaknesses, setSelectedWeaknesses] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState("");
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

  const handleFinish = async () => {
    await updateProfile({ careers: selectedCareers, interests: selectedInterests, weaknesses: selectedWeaknesses, experienceLevel: experienceLevel as any });
    navigate("/dashboard");
  };

  if (loading) return <div className="min-h-screen bg-background"><Navbar /><div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div></div>;

  const steps = [
    { title: "What career path interests you?", subtitle: "Select one or more career paths", content: (<div className="grid gap-3 sm:grid-cols-2">{careers.map((c) => (<button key={c._id} onClick={() => toggleItem(selectedCareers, setSelectedCareers, c.name)} className={`rounded-xl border p-4 text-left transition-all ${selectedCareers.includes(c.name) ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-card hover:border-primary/30"}`}><div className="flex items-center justify-between"><span className="font-heading font-semibold text-sm">{c.name}</span>{selectedCareers.includes(c.name) && <Check className="h-4 w-4 text-primary" />}</div><p className="text-xs text-muted-foreground mt-1">{c.description}</p></button>))}</div>) },
    { title: "What are your interests?", subtitle: "Select topics you're passionate about", content: (<div className="flex flex-wrap gap-2">{interests.map((i) => (<button key={i._id} onClick={() => toggleItem(selectedInterests, setSelectedInterests, i.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedInterests.includes(i.name) ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/30"}`}>{selectedInterests.includes(i.name) && <Check className="mr-1 inline h-3 w-3" />}{i.name}</button>))}</div>) },
    { title: "Where do you need improvement?", subtitle: "Select your areas of weakness", content: (<div className="flex flex-wrap gap-2">{weaknesses.map((w) => (<button key={w._id} onClick={() => toggleItem(selectedWeaknesses, setSelectedWeaknesses, w.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${selectedWeaknesses.includes(w.name) ? "border-destructive bg-destructive/10 text-destructive" : "border-border bg-card text-muted-foreground hover:border-destructive/30"}`}>{selectedWeaknesses.includes(w.name) && <Check className="mr-1 inline h-3 w-3" />}{w.name}</button>))}</div>) },
    { title: "What's your experience level?", subtitle: "This helps us recommend the right difficulty", content: (<div className="grid gap-3 sm:grid-cols-3">{["beginner", "intermediate", "advanced"].map((level) => (<button key={level} onClick={() => setExperienceLevel(level)} className={`rounded-xl border p-6 text-center transition-all ${experienceLevel === level ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-card hover:border-primary/30"}`}><span className="font-heading font-semibold capitalize">{level}</span></button>))}</div>) },
  ];

  return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <div className="mb-8 flex gap-2">{steps.map((_, i) => (<div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "gradient-primary" : "bg-muted"}`} />))}</div>
        <div className="mb-8"><h1 className="font-heading text-2xl font-bold">{steps[step].title}</h1><p className="text-muted-foreground text-sm mt-1">{steps[step].subtitle}</p></div>
        <div className="mb-8">{steps[step].content}</div>
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => setStep((s) => s - 1)} disabled={step === 0}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
          {step < steps.length - 1 ? (<Button onClick={() => setStep((s) => s + 1)}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>) : (<Button onClick={handleFinish} className="gradient-primary border-0 text-primary-foreground hover:opacity-90">Complete Setup <ArrowRight className="ml-2 h-4 w-4" /></Button>)}
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
