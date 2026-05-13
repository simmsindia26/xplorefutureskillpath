import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import CommunityPost from "@/components/CommunityPost";
import { communityApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, TrendingUp, Award, MessageSquare, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { CommunityPost as CommunityPostType } from "@/types";

const Community: React.FC = () => {
  const [newPost, setNewPost] = useState("");
  const [postType, setPostType] = useState<"achievement" | "progress" | "skill">("skill");
  const [posts, setPosts] = useState<CommunityPostType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    communityApi.getFeed()
      .then((data) => {
        // Normalize API response to match our interface
        const normalized = data.map((p: any) => ({
          _id: p._id,
          userId: p.userId?._id || p.userId,
          userName: p.userId?.name || "Unknown",
          userAvatar: p.userId?.avatar,
          type: p.type,
          content: p.content,
          roadmapTitle: p.roadmapId?.title,
          milestoneTitle: p.milestoneTitle,
          likes: typeof p.likes === "number" ? p.likes : p.likes?.length || 0,
          comments: (p.comments || []).map((c: any) => ({
            _id: c._id,
            userId: c.userId?._id || c.userId,
            userName: c.userId?.name || "Unknown",
            content: c.content,
            createdAt: c.createdAt,
          })),
          createdAt: p.createdAt,
        }));
        setPosts(normalized);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handlePost = async () => {
    if (!newPost.trim()) return;
    try {
      const created = await communityApi.createPost({ type: postType, content: newPost });
      const normalized: CommunityPostType = {
        _id: created._id,
        userId: created.userId?._id || created.userId,
        userName: created.userId?.name || "You",
        type: created.type,
        content: created.content,
        likes: 0,
        comments: [],
        createdAt: created.createdAt,
      };
      setPosts([normalized, ...posts]);
      setNewPost("");
      toast.success("Post shared to community!");
    } catch {
      toast.error("Failed to create post");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <h1 className="font-heading text-3xl font-bold mb-2">Community</h1>
        <p className="text-muted-foreground mb-8">Share progress, get endorsed, and learn together</p>

        <div className="rounded-xl border border-border bg-card p-5 mb-8">
          <Textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Share your achievement, progress update, or a skill tip..." rows={3} />
          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-2">
              {(["achievement", "progress", "skill"] as const).map((type) => {
                const icons = { achievement: Award, progress: TrendingUp, skill: MessageSquare };
                const Icon = icons[type];
                return (
                  <button key={type} onClick={() => setPostType(type)} className={`flex items-center gap-1 rounded-full border px-3 py-1 text-xs capitalize transition-all ${postType === type ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                    <Icon className="h-3 w-3" /> {type}
                  </button>
                );
              })}
            </div>
            <Button size="sm" onClick={handlePost} disabled={!newPost.trim()}>
              <Send className="mr-1 h-3 w-3" /> Post
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => <CommunityPost key={post._id} post={post} />)}
            {posts.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No posts yet. Be the first to share!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;
