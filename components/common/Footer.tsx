import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t ">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-4">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-3xl font-bold ">
              Prep<span className="">Lab</span>
            </h2>

            <p className="mt-2 text-sm font-mono font-semibold leading-5 ">
              Your complete preparation platform for DUET admission. Practice
              previous year question banks, take realistic mock tests, analyze
              your performance, and improve your ranking.
            </p>

            <div className="mt-3 flex gap-3">
              {[
                { icon: Mail, href: "#" },
                { icon: Mail, href: "#" },
                { icon: Mail, href: "#" },
                { icon: Mail, href: "mailto:info@preplab.com" },
              ].map(({ icon: Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  className="flex h-10 w-10 items-center  justify-center rounded-full border "
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold ">Features</h3>

            <ul className="space-y-3 text-sm">
              {[
                "Question Bank",
                "Mock Tests",
                "Performance Analytics",
                "Leaderboard",
                "Daily Practice",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/"
                    className="transition hover:text-orange-500 font-mono font-semibold"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold ">Resources</h3>

            <ul className="space-y-3 text-sm">
              {[
                "About",
                "FAQ",
                "Privacy Policy",
                "Terms & Conditions",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/"
                    className="transition hover:text-orange-500 font-mono font-semibold"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold ">Stay Updated</h3>

            <p className="mb-4 text-sm font-mono font-semibold ">
              Receive new mock tests, exam updates, and preparation tips.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-l-lg border  px-4 py-3 text-sm outline-none focus:border-orange-700"
              />

              <button className="flex items-center gap-2 rounded-r-lg bg-amber-600 px-4 transition cursor-pointer ">
                <ArrowRight size={18} />
              </button>
            </div>

            <p className="mt-3 text-xs font-mono font-semibold ">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t  pt-6 text-sm md:flex-row">
          <p className="font-sans">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold">PrepLab</span>. All rights reserved.
          </p>

          <div className="flex gap-6 font-mono font-semibold">
            <Link
              href="#faq"
              className=" hover:text-orange-500  transition-colors "
            >
              Privacy
            </Link>
            <Link href="#" className="transition hover:text-orange-500">
              Terms
            </Link>
            <Link href="#" className="transition hover:text-orange-500">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
