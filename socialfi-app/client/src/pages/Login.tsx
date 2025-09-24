export default function Login() {
  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow rounded">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <form>
        <input type="email" placeholder="Email" className="border p-2 w-full mb-2 rounded"/>
        <input type="password" placeholder="Password" className="border p-2 w-full mb-2 rounded"/>
        <button className="bg-purple-600 text-white px-4 py-2 rounded w-full">
          Login
        </button>
      </form>
    </div>
  );
}
