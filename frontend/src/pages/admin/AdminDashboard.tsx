import React, { useState, useEffect } from "react";
import { adminApi } from "@/services/api";
import { Users, Map, Briefcase, TrendingUp, Loader2 } from "lucide-react";

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({ userCount: 0, roadmapCount: 0, careerCount: 0, postCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStats().then(setStats).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cards = [
    { icon: Users, label: "Total Users", value: stats.userCount },
    { icon: Map, label: "Active Roadmaps", value: stats.roadmapCount },
    { icon: Briefcase, label: "Career Paths", value: stats.careerCount },
    { icon: TrendingUp, label: "Community Posts", value: stats.postCount },
  ];

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {cards.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-5">
            <s.icon className="h-5 w-5 text-primary mb-2" />
            <p className="font-heading text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
