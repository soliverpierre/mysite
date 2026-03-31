import NavBar from "../../components/Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-pink-100 text-black">
      <NavBar />
      <div className="p-6">
        <h1 className="text-3xl font-bold">About Page</h1>
        <p className="mt-2">This page contains information about my website.</p>
      </div>
    </div>
  );
}