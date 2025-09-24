interface Post {
  id: number;
  title: string;
  content: string;
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4">
      <h2 className="font-semibold">{post.title}</h2>
      <p className="text-gray-700">{post.content}</p>
    </div>
  );
}
