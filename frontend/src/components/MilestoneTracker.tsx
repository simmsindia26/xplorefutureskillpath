import React from "react";
import type { Milestone } from "@/types";
import { CheckCircle2, Circle, FileText, Link2 } from "lucide-react";

interface MilestoneTrackerProps {
  milestones: Milestone[];
  onToggle?: (id: string) => void;
}

const MilestoneTracker: React.FC<MilestoneTrackerProps> = ({ milestones, onToggle }) => {
  return (
    <div className="relative">
      {milestones.map((milestone, index) => (
        <div key={milestone._id} className="relative flex gap-4 pb-8 last:pb-0">
          {/* Vertical line */}
          {index < milestones.length - 1 && (
            <div className={`absolute left-[15px] top-8 h-full w-0.5 ${milestone.completed ? "bg-primary" : "bg-border"}`} />
          )}

          {/* Icon */}
          <button
            onClick={() => onToggle?.(milestone._id)}
            className="relative z-10 mt-0.5 flex-shrink-0"
          >
            {milestone.completed ? (
              <CheckCircle2 className="h-8 w-8 text-primary" />
            ) : (
              <Circle className="h-8 w-8 text-muted-foreground/40" />
            )}
          </button>

          {/* Content */}
          <div className={`flex-1 rounded-xl border p-4 transition-all ${
            milestone.completed
              ? "border-primary/20 bg-primary/5"
              : "border-border bg-card"
          }`}>
            <h4 className={`font-heading font-semibold mb-1 ${milestone.completed ? "text-primary" : ""}`}>
              {milestone.title}
            </h4>
            <p className="text-sm text-muted-foreground mb-3">{milestone.description}</p>

            {milestone.tasks.length > 0 && (
              <div className="mb-3">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Tasks</span>
                <ul className="mt-1 space-y-1">
                  {milestone.tasks.map((task, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <FileText className="h-3 w-3 text-muted-foreground" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {milestone.resources.length > 0 && (
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Resources</span>
                <div className="mt-1 flex flex-wrap gap-2">
                  {milestone.resources.map((res, i) => (
                    <span key={i} className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs">
                      <Link2 className="h-3 w-3" /> {res}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MilestoneTracker;
