import NavBar from "../components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-blue-100 text-black">
      <NavBar />
      <div className="p-6">
        <h1 className="text-3xl font-bold">Home Page</h1>
        <p className="mt-2">Welcome to my website!</p>
      </div>
    </div>
  );
}