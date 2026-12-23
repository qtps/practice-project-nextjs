import Link from "next/link";

const About = () => {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
            About Us
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Focused on simple, reliable Next.js applications
          </h1>

          <p className="mt-4 text-base leading-7 text-gray-600">
            This demo about section outlines what your project stands for. Keep
            components modular, fast to load, and easy to maintain as your app
            grows.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <p className="text-2xl font-bold text-gray-900">Fast</p>
            <p className="mt-2 text-sm text-gray-600">
              Server-first rendering and minimal client overhead.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <p className="text-2xl font-bold text-gray-900">Clean</p>
            <p className="mt-2 text-sm text-gray-600">
              Consistent UI blocks built with Tailwind CSS.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <p className="text-2xl font-bold text-gray-900">Scalable</p>
            <p className="mt-2 text-sm text-gray-600">
              Ready to expand with new routes, forms, and APIs.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/about/me"
            className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800"
          >
            About Me
          </Link>

          <Link
            href="/contact"
            className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            Contact Us
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
