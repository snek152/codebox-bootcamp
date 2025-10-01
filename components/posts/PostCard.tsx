"use client";

import { createClient } from "@/lib/supabase/client";
import { Heart, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type Post = {
  id: string;
  content: string;
  author_id: string;
  created_at: string;
  profiles: {
    id: string;
    username: string;
    full_name: string | null;
  };
  likes_count: number;
  is_liked: boolean;
};

interface PostCardProps {
  post: Post;
  onPostDeleted?: () => void;
}

export default function PostCard({ post, onPostDeleted }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.is_liked);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [showMenu, setShowMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLike = async () => {
    // Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    setLoading(true);

    if (isLiked) {
      // Unlike: Remove like from database
      const { error } = await supabase
        .from("likes")
        .delete()
        .eq("post_id", post.id)
        .eq("user_id", user.id);

      if (!error) {
        setIsLiked(false);
        setLikesCount((prev) => prev - 1);
      }
    } else {
      // Like: Add like to database
      const { error } = await supabase.from("likes").insert({
        post_id: post.id,
        user_id: user.id,
      });

      if (!error) {
        setIsLiked(true);
        setLikesCount((prev) => prev + 1);
      }
    }

    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    setLoading(true);

    const { error } = await supabase.from("posts").delete().eq("id", post.id);

    if (!error) {
      onPostDeleted?.();
    }

    setLoading(false);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <Link href={`/profile/${post.profiles.username}`}>
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              {post.profiles.avatar_url ? (
                <Image
                  src={post.profiles.avatar_url}
                  alt={post.profiles.username}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <span className="text-gray-600 font-medium">
                  {post.profiles.username.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </Link>
          <div>
            <Link
              href={`/profile/${post.profiles.username}`}
              className="font-medium text-gray-900 hover:underline"
            >
              {post.profiles.full_name || post.profiles.username}
            </Link>
            <p className="text-sm text-gray-500">
              @{post.profiles.username} · {formatTimeAgo(post.created_at)}
            </p>
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="p-1 hover:bg-gray-100 rounded-full text-gray-500 hover:text-red-600"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4">
        <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
      </div>

      <div className="mt-4 flex items-center space-x-6">
        <button
          onClick={handleLike}
          disabled={loading}
          className={`flex items-center space-x-2 ${
            isLiked ? "text-red-500" : "text-gray-500 hover:text-red-500"
          } transition-colors`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
          <span className="text-sm">{likesCount}</span>
        </button>
      </div>
    </div>
  );
}
