import Link from "next/link";

function HeroSection() {
  return (
    <section className="w-full py-5 select-none">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center gap-4">
          <Link
            href="/questions-bank"
            className="rounded-lg bg-blue-600 px-6 py-2 text-white font-medium transition hover:bg-blue-700"
          >
            Question Bank
          </Link>

          <Link
            href="/mock-test"
            className="rounded-lg border border-blue-600 px-6 py-2 text-blue-600 font-medium transition "
          >
            Mock Test
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
