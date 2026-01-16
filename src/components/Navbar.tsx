import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-100">
      <ul className="container mx-auto flex gap-6 p-4 justify-center md:justify-start">
        <li>
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
