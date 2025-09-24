import { useState } from "react";

export default function Search() {
  const [query, setQuery] = useState<string>("");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search creators, posts, tags..."
        className="border p-2 w-full rounded"
      />
      {query && <p className="mt-4">Searching for: {query}</p>}
    </div>
  );
}
