import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Mock posts until backend is ready
    setPosts([
      { id: 1, title: "First Post", content: "Welcome to SocialFi 🚀" },
      { id: 2, title: "AI Recommendations", content: "Coming soon..." },
    ]);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Feed</h1>
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
