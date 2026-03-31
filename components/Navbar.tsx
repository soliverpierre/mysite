"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex gap-6 p-4 bg-gray-800 text-white">
      <Link href="/" className="hover:text-gray-300">Home</Link>
      <Link href="/about" className="hover:text-gray-300">About</Link>
      <Link href="/contact" className="hover:text-gray-300">Contact</Link>
    </nav>
  );
}