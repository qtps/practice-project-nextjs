import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-600 sm:flex-row">
        <p>© {year} Brand. All rights reserved.</p>

        <ul className="flex items-center gap-6 font-medium text-gray-700">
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
    </footer>
  );
};

export default Footer;