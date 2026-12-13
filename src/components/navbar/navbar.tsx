
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import logo from "@/app/assets/logo.png";



export function Navbar() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

const navLinks = [
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: `/dashboard/${session?.user.role}` },
];
  const handleSignOut = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      console.error("Sign Out Error:", error.message);
      return;
    }

    router.push("/sign-in");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#09090f]/90 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-4 rounded-2xl px-3 sm:px-5">

        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center"
          aria-label="hireLoop home"
        >
          <Image
            src={logo}
            alt="hireLoop"
            width={120}
            height={40}
            priority
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 h-0.5 w-0 rounded-full bg-indigo-500 transition-all duration-300 group-hover:w-[calc(100%-2rem)]" />
                </Link>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-zinc-800 md:block"
          />

          {/* Authentication Section */}
          <div className="flex items-center gap-3 sm:gap-5">

            {isPending ? (
              <span className="text-sm text-zinc-400">
                Loading...
              </span>
            ) : user ? (
              <>
                <span className="hidden text-sm font-semibold text-zinc-200 sm:block">
                  {user.name}
                </span>

                <button
                  onClick={handleSignOut}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500 hover:text-white"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="hidden text-sm font-semibold text-zinc-300 transition-colors hover:text-indigo-400 sm:block"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-xl border-0 bg-gradient-to-r from-indigo-600 to-violet-600 px-5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/30"
                  )}
                >
                  Sign Up <span className="ml-1">→</span>
                </Link>
              </>
            )}

          </div>
        </div>
      </nav>
    </header>
  );
}
