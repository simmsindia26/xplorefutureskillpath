import React from "react";
import type { Roadmap, Career } from "@/types";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Award, ArrowRight } from "lucide-react";

interface RoadmapCardProps {
  roadmap: Roadmap;
  showProgress?: boolean;
}

const RoadmapCard: React.FC<RoadmapCardProps> = ({ roadmap, showProgress = false }) => {
  const difficultyColors = {
    beginner: "bg-accent/10 text-accent border-accent/20",
    intermediate: "bg-secondary/10 text-secondary border-secondary/20",
    advanced: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <Link to={`/roadmaps/${roadmap._id}`} className="group block">
      <div className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
        <div className="flex items-start justify-between mb-3">
          <Badge variant="outline" className={difficultyColors[roadmap.difficulty]}>
            {roadmap.difficulty}
          </Badge>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <Award className="h-4 w-4" />
            <span>{roadmap.endorsements}</span>
          </div>
        </div>

        <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
          {roadmap.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {roadmap.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {roadmap.careers.map((career: Career) => (
            <span key={career._id} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
              {career.name} {/* Assuming career is an object and you want to render the name */}
            </span>
          ))}
        </div>

        {showProgress && roadmap.progress !== undefined && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{roadmap.progress}%</span>
            </div>
            <Progress value={roadmap.progress} className="h-2" />
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {roadmap.milestones.length} milestones
          </span>
          <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default RoadmapCard;