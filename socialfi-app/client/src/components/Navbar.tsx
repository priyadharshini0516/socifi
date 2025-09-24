import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-purple-600">SocialFi</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-purple-500">Home</Link>
        <Link to="/search" className="hover:text-purple-500">Search</Link>
        <Link to="/messages" className="hover:text-purple-500">Messages</Link>
        <Link to="/profile" className="hover:text-purple-500">Profile</Link>
        <Link to="/login" className="hover:text-purple-500">Login</Link>
      </div>
    </nav>
  );
}
