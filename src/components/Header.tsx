import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex items-center gap-3">
        {/* Logo */}
        <div className="w-10 h-10 relative">
          <Image
            src="/logo.jfif" // logo file ko public folder me rakho: /public/logo.png
            alt="Logo"
            fill
            className="object-contain"
          />
        </div>

        {/* Website Title */}
        <h1 className="text-xl font-semibold">My Website</h1>
      </div>
    </header>
  );
}
