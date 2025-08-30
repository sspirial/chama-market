import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 px-4 py-3 flex flex-col md:flex-row justify-between items-center shadow-sm">
      <div className="font-bold text-2xl text-blue-700 mb-2 md:mb-0">Chama Chain</div>
      <div className="flex gap-4 md:gap-6">
        <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
        <Link href="/about" className="hover:text-blue-700 transition-colors">About</Link>
        <Link href="/contact" className="hover:text-blue-700 transition-colors">Contact</Link>
        <Link href="/policy" className="hover:text-blue-700 transition-colors">Policy</Link>
      </div>
    </nav>
  );
}
