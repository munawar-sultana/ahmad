export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white text-center p-4">
      © {year} My Website. All rights reserved.
    </footer>
  );
}
