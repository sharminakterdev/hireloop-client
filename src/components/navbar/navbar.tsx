import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import logo from "@/app/assets/logo.png";

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-zinc-950 px-4 py-3">
      <nav className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 rounded-xl px-5">
        <Link href="/" className="flex shrink-0 items-center" aria-label="hireLoop home">
          <Image
            src={logo}
            alt="hireLoop"
            width={120}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-zinc-100 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-zinc-700 md:block"
          />

          <div className="flex items-center gap-4">
            <Link
              href="/sign-in"
              className="hidden text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300 sm:block"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-indigo-600 text-white hover:bg-indigo-500"
              )}
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
