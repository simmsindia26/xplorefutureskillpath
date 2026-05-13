import React, { useState, useEffect } from "react";
import { adminApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, Ban, Loader2 } from "lucide-react";
import { toast } from "sonner";

const ManageUsers: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getUsers().then(setUsers).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const toggleRole = async (id: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "student" : "admin";
    try {
      await adminApi.updateUserRole(id, newRole);
      setUsers(users.map((u) => u._id === id ? { ...u, role: newRole } : u));
      toast.success("Role updated");
    } catch { toast.error("Failed to update role"); }
  };

  const deleteUser = async (id: string) => {
    try {
      await adminApi.deleteUser(id);
      setUsers(users.filter((u) => u._id !== id));
      toast.success("User deleted");
    } catch { toast.error("Failed to delete user"); }
  };

  const filtered = users.filter((u) => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold mb-6">Manage Users</h1>
      <div className="relative mb-4"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="pl-10" /></div>
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50"><tr><th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th><th className="px-4 py-3 text-left font-medium text-muted-foreground">Email</th><th className="px-4 py-3 text-left font-medium text-muted-foreground">Role</th><th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th></tr></thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user._id} className="border-t border-border hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-3"><Badge variant="outline" className={user.role === "admin" ? "bg-primary/10 text-primary" : ""}>{user.role}</Badge></td>
                <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" title="Toggle role" onClick={() => toggleRole(user._id, user.role)}><Shield className="h-4 w-4" /></Button><Button variant="ghost" size="icon" title="Delete user" onClick={() => deleteUser(user._id)}><Ban className="h-4 w-4 text-destructive" /></Button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
