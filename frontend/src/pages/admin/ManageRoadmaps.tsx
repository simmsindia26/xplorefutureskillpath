import React, { useState, useEffect } from "react";
import { roadmapsApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Eye, Plus, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import type { Roadmap } from "@/types";

const ManageRoadmaps: React.FC = () => {
  const [items, setItems] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { roadmapsApi.getAll().then(setItems).catch(() => {}).finally(() => setLoading(false)); }, []);

  const handleDelete = async (id: string) => {
    try { await roadmapsApi.delete(id); setItems(items.filter((i) => i._id !== id)); toast.success("Roadmap deleted"); } catch { toast.error("Failed to delete"); }
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="font-heading text-2xl font-bold">Manage Roadmaps</h1><Link to="/roadmap-builder"><Button size="sm"><Plus className="mr-1 h-3 w-3" /> Create Roadmap</Button></Link></div>
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50"><tr><th className="px-4 py-3 text-left font-medium text-muted-foreground">Title</th><th className="px-4 py-3 text-left font-medium text-muted-foreground">Difficulty</th><th className="px-4 py-3 text-left font-medium text-muted-foreground">Milestones</th><th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th></tr></thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-t border-border hover:bg-muted/30">
                <td className="px-4 py-3"><span className="font-medium">{item.title}</span><div className="flex flex-wrap gap-1 mt-1">{item.careers.map((c: any) => { const label = typeof c === 'string' ? c : c.name; return <span key={label} className="inline-block rounded-full bg-primary/10 text-primary text-xs px-2 py-0.5">{label}</span>; })}{item.interests.map((i: any) => { const label = typeof i === 'string' ? i : i.name; return <span key={label} className="inline-block rounded-full bg-accent/10 text-accent-foreground text-xs px-2 py-0.5">{label}</span>; })}{item.weaknesses.map((w: any) => { const label = typeof w === 'string' ? w : w.name; return <span key={label} className="inline-block rounded-full bg-destructive/10 text-destructive text-xs px-2 py-0.5">{label}</span>; })}</div></td>
                <td className="px-4 py-3"><Badge variant="outline" className="capitalize">{item.difficulty}</Badge></td>
                <td className="px-4 py-3">{item.milestones.length}</td>
                <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1"><Link to={`/roadmap/${item._id}`}><Button variant="ghost" size="icon"><Eye className="h-4 w-4" /></Button></Link><Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" onClick={() => handleDelete(item._id)}><Trash2 className="h-4 w-4 text-destructive" /></Button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageRoadmaps;
