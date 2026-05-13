import React, { useState } from "react";
import type { CommunityPost as PostType } from "@/types";
import { Heart, MessageCircle, Share2, Send } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface CommunityPostProps {
  post: PostType;
}

const CommunityPost: React.FC<CommunityPostProps> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const typeColors = {
    achievement: "bg-accent/10 text-accent border-accent/20",
    progress: "bg-secondary/10 text-secondary border-secondary/20",
    skill: "bg-primary/10 text-primary border-primary/20",
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleComment = () => {
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      {
        _id: `cm-${Date.now()}`,
        userId: "current",
        userName: "You",
        content: newComment,
        createdAt: new Date().toISOString(),
      },
    ]);
    setNewComment("");
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-start gap-3 mb-4">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="gradient-primary text-primary-foreground text-sm font-semibold">
            {post.userName.split(" ").map((n) => n[0]).join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-heading font-semibold text-sm">{post.userName}</span>
            <Badge variant="outline" className={typeColors[post.type]}>
              {post.type}
            </Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <p className="text-sm leading-relaxed mb-3">{post.content}</p>

      {post.roadmapTitle && (
        <div className="rounded-lg bg-muted/50 px-3 py-2 mb-4 text-sm">
          <span className="text-muted-foreground">Roadmap: </span>
          <span className="font-medium">{post.roadmapTitle}</span>
          {post.milestoneTitle && (
            <>
              <span className="text-muted-foreground"> → </span>
              <span className="font-medium">{post.milestoneTitle}</span>
            </>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 border-t border-border pt-3">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-sm transition-colors ${
            liked ? "text-destructive" : "text-muted-foreground hover:text-destructive"
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
          {likeCount}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          {comments.length}
        </button>
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <Share2 className="h-4 w-4" />
          Share
        </button>
      </div>

      {showComments && (
        <div className="mt-4 space-y-3 border-t border-border pt-4">
          {comments.map((comment) => (
            <div key={comment._id} className="flex gap-2">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-muted text-xs">
                  {comment.userName[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 rounded-lg bg-muted/50 px-3 py-2">
                <span className="text-xs font-medium">{comment.userName}</span>
                <p className="text-sm text-muted-foreground">{comment.content}</p>
              </div>
            </div>
          ))}
          <div className="flex gap-2">
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="text-sm"
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
            />
            <Button size="icon" variant="ghost" onClick={handleComment}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPost;
