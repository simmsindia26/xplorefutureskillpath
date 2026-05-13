import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import MilestoneTracker from "@/components/MilestoneTracker";
import { roadmapsApi,communityApi, progressApi, enrollmentApi } from "@/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Award, Share2, BookOpen, Loader2, UserPlus, UserMinus } from "lucide-react";
import { toast } from "sonner";
import type { Roadmap, Milestone, Career, Interest } from "@/types";

const RoadmapDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [enrolled, setEnrolled] = useState(false);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const r = await roadmapsApi.getOne(id);
        setRoadmap({
          ...r,
          careers: (r.careers || []).map((c: any) => typeof c === "string" ? c : c.name),
          interests: (r.interests || []).map((i: any) => typeof i === "string" ? i : i.name),
          weaknesses: (r.weaknesses || []).map((w: any) => typeof w === "string" ? w : w.name),
        });
        setMilestones(r.milestones || []);

        if (user) {
          try {
            const status = await enrollmentApi.checkStatus(id);
            setEnrolled(status.enrolled);
          } catch { /* not logged in */ }
          try {
            const p = await progressApi.get(id);
            setCompletedIds(p.completedMilestones || []);
          } catch { /* no progress yet */ }
        }
      } catch { /* not found */ }
      setLoading(false);
    };
    load();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!id) return;
    setEnrollLoading(true);
    try {
      await enrollmentApi.enroll(id);
      setEnrolled(true);
      toast.success("Enrolled successfully! Start tracking your progress.");
    } catch (e: any) {
      toast.error(e.message || "Failed to enroll");
    }
    setEnrollLoading(false);
  };

  const handleUnenroll = async () => {
    if (!id) return;
    setEnrollLoading(true);
    try {
      await enrollmentApi.unenroll(id);
      setEnrolled(false);
      setCompletedIds([]);
      toast.success("Unenrolled from roadmap");
    } catch (e: any) {
      toast.error(e.message || "Failed to unenroll");
    }
    setEnrollLoading(false);
  };

  // Handle the Share Progress action
 const handleShareProgress = async () => {
  if (!roadmap || !user) return;

  // Get last completed milestone
  const milestoneId = completedIds[completedIds.length - 1];

  if (!milestoneId) {
    toast.error("Complete a milestone before sharing!");
    return;
  }

  try {
    const result = await communityApi.shareMilestone({
      roadmapId: roadmap._id, // ✅ REQUIRED
      milestoneId,            // ✅ REQUIRED
      message: "I just completed a milestone!" // optional
    });

    toast.success("Milestone shared to the community!");
    console.log("Shared post:", result);
  } catch (error: any) {
    console.error("Share error:", error.response?.data || error.message);
    toast.error(error.response?.data?.message || "Error sharing milestone.");
  }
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

  if (!roadmap) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">Roadmap not found.</div>
      </div>
    );
  }

  const milestonesWithStatus = milestones.map((m) => ({
    ...m,
    completed: completedIds.includes(m._id),
  }));

  const completedCount = completedIds.length;
  const progress = milestones.length ? Math.round((completedCount / milestones.length) * 100) : 0;

  const handleToggle = async (milestoneId: string) => {
    if (!enrolled) {
      toast.error("Enroll in this roadmap to track progress");
      return;
    }
    try {
      const result = await progressApi.toggleMilestone(roadmap._id, milestoneId);
      setCompletedIds(result.completedMilestones || []);
      toast.success("Milestone updated!");
    } catch {
      toast.error("Failed to update milestone");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="outline" className="capitalize">{roadmap.difficulty}</Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Award className="h-4 w-4" /> {roadmap.endorsements} endorsements
            </div>
          </div>
          <h1 className="font-heading text-3xl font-bold mb-2">{roadmap.title}</h1>
          <p className="text-muted-foreground">{roadmap.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {roadmap.careers.map((career: Career) => (
              <span key={career._id} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                {career.name}
              </span>
            ))}

            {roadmap.interests.map((interest: Interest) => (
              <span key={interest._id} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                {interest.name}
              </span>
            ))}
          </div>

          {/* Enroll / Unenroll button */}
          {user && (
            <div className="mt-6">
              {enrolled ? (
                <Button variant="outline" onClick={handleUnenroll} disabled={enrollLoading}>
                  {enrollLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserMinus className="mr-2 h-4 w-4" />}
                  Unenroll
                </Button>
              ) : (
                <Button onClick={handleEnroll} disabled={enrollLoading}>
                  {enrollLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
                  Enroll in Roadmap
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Progress section — only visible when enrolled */}
        {enrolled && (
          <div className="rounded-xl border border-border bg-card p-5 mb-8">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="font-heading text-sm font-semibold">
                  {completedCount} of {milestones.length} milestones
                </span>
              </div>
              <span className="text-sm font-medium text-primary">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2.5" />
            <div className="flex gap-2 mt-4">
              <Button size="sm" variant="outline" onClick={handleShareProgress}>
                <Share2 className="mr-1 h-3 w-3" /> Share Progress
              </Button>
            </div>
          </div>
        )}

        <h2 className="font-heading text-xl font-bold mb-4">Milestones</h2>
        <MilestoneTracker milestones={milestonesWithStatus} onToggle={enrolled ? handleToggle : undefined} />
      </div>
    </div>
  );
};

export default RoadmapDetail;