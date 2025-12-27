
"use client";

import { useEffect, useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("/api/posts");
        if (res.ok) {
          const data = await res.json();
          setPosts(data);
        }
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading feed...</div>;
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-10">
        <h3 className="text-lg font-semibold">No posts yet</h3>
        <p className="text-muted-foreground">Follow people or create a post to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div key={post.id} className="bg-card border rounded-md shadow-sm overflow-hidden">
          <div className="p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
              {post.author?.name?.[0] || "u"}
            </div>
            <span className="font-semibold text-sm">{post.author?.name || "Unknown"}</span>
          </div>

          <div className="relative aspect-square w-full bg-muted">
            {/* Use standard img for now to avoid Next.js Image config domain issues with external URLs */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="object-cover w-full h-full"
            />
          </div>

          <div className="p-3 space-y-2">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover:text-red-500"><Heart className="h-6 w-6" /></Button>
              <Button variant="ghost" size="icon" className="hover:text-blue-500"><MessageCircle className="h-6 w-6" /></Button>
            </div>
            {post.likes.length > 0 && (
              <p className="font-semibold text-sm">{post.likes.length} likes</p>
            )}
            <div>
              <span className="font-bold text-sm mr-2">{post.author?.name}</span>
              <span className="text-sm">{post.caption}</span>
            </div>
            {post.comments.length > 0 && (
              <p className="text-muted-foreground text-xs cursor-pointer">View all {post.comments.length} comments</p>
            )}
            <p className="text-xs text-muted-foreground uppercase">{new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

