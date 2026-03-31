import NavBar from "../../components/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-green-100 text-black">
      <NavBar />
      <div className="p-6">
        <h1 className="text-3xl font-bold">Contact Page</h1>
        <p className="mt-2">Reach out to us via email or phone.</p>
      </div>
    </div>
  );
}