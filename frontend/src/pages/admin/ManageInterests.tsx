import React, { useState, useEffect } from "react";
import { adminApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Interest } from "@/types";

const ManageInterests: React.FC = () => {
  const [items, setItems] = useState<Interest[]>([]);
  const [editing, setEditing] = useState<Interest | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => { adminApi.getInterests().then(setItems).catch(() => {}).finally(() => setLoading(false)); }, []);

  const resetForm = () => { setName(""); setCategory(""); setEditing(null); setShowForm(false); };

  const handleSave = async () => {
    if (!name.trim()) { toast.error("Name is required"); return; }
    try {
      if (editing) {
        const updated = await adminApi.updateInterest(editing._id, { name, category });
        setItems(items.map((i) => (i._id === editing._id ? updated : i)));
        toast.success("Interest updated");
      } else {
        const created = await adminApi.createInterest({ name, category });
        setItems([...items, created]);
        toast.success("Interest added");
      }
      resetForm();
    } catch { toast.error("Failed to save"); }
  };

  const handleEdit = (item: Interest) => { setEditing(item); setName(item.name); setCategory(item.category); setShowForm(true); };
  const handleDelete = async (id: string) => { try { await adminApi.deleteInterest(id); setItems(items.filter((i) => i._id !== id)); toast.success("Interest deleted"); } catch { toast.error("Failed to delete"); } };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="font-heading text-2xl font-bold">Manage Interests</h1><Button size="sm" onClick={() => { resetForm(); setShowForm(true); }}><Plus className="mr-1 h-3 w-3" /> Add Interest</Button></div>
      {showForm && (<div className="rounded-xl border border-border bg-card p-5 mb-6 space-y-3"><div><Label>Interest Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Blockchain" /></div><div><Label>Category</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Emerging Tech" /></div><div className="flex gap-2"><Button size="sm" onClick={handleSave}>{editing ? "Update" : "Add"}</Button><Button size="sm" variant="outline" onClick={resetForm}>Cancel</Button></div></div>)}
      <div className="space-y-2">{items.map((item) => (<div key={item._id} className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3"><div><span className="font-medium text-sm">{item.name}</span><span className="ml-2 text-xs text-muted-foreground">({item.category})</span></div><div className="flex gap-1"><Button variant="ghost" size="icon" onClick={() => handleEdit(item)}><Pencil className="h-4 w-4" /></Button><Button variant="ghost" size="icon" onClick={() => handleDelete(item._id)}><Trash2 className="h-4 w-4 text-destructive" /></Button></div></div>))}</div>
    </div>
  );
};

export default ManageInterests;
