import Link from "next/link";

const page = () => {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
            About / Me
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            A quick look at who I am
          </h1>

          <p className="mt-4 text-base leading-7 text-gray-600">
            This demo profile page lives at{" "}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-gray-800">
              /about/me
            </code>
            . You can add your bio, skills, current stack, or recent work here.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <p className="text-sm font-semibold text-gray-900">Role</p>
            <p className="mt-1 text-sm text-gray-600">
              Full-stack / Next.js Developer
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <p className="text-sm font-semibold text-gray-900">Focus</p>
            <p className="mt-1 text-sm text-gray-600">
              Clean UI, App Router, and maintainable code
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/about"
            className="rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            Back to About
          </Link>

          <Link
            href="/contact"
            className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-800"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
};

export default page;
