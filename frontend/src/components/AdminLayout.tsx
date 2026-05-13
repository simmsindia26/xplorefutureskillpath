import React, { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Users, Map, Briefcase, Heart, AlertTriangle, LayoutDashboard } from "lucide-react";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/careers", label: "Careers", icon: Briefcase },
  { to: "/admin/interests", label: "Interests", icon: Heart },
  { to: "/admin/weaknesses", label: "Weaknesses", icon: AlertTriangle },
  { to: "/admin/roadmaps", label: "Roadmaps", icon: Map },
];

const AdminLayout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-60 shrink-0 border-r border-border bg-card md:block">
          <div className="p-4">
            <h2 className="font-heading text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Admin Panel</h2>
            <nav className="space-y-1">
              {adminLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                    location.pathname === link.to
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile tabs */}
        <div className="flex overflow-x-auto border-b border-border bg-card md:hidden">
          {adminLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-1 whitespace-nowrap px-4 py-3 text-xs ${
                location.pathname === link.to
                  ? "border-b-2 border-primary text-primary font-medium"
                  : "text-muted-foreground"
              }`}
            >
              <link.icon className="h-3 w-3" />
              {link.label}
            </Link>
          ))}
        </div>

        {/* Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
