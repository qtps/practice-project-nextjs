import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold text-gray-900">
          Brand
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <li>
            <Link href="/about" className="hover:text-gray-950">
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-gray-950">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
