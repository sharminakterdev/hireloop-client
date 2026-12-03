

"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import logo from "@/app/assets/logo.png";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignInPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.get("email") as string,
        password: formData.get("password") as string,
        callbackURL: "/",
      });

      if (error) {
        console.log("Signin Error:", error);
        setErrorMessage(error.message || "Invalid email or password.");
        return;
      }

      console.log("Signin Successful:", data);

      router.push("/");
      router.refresh();

    } catch (err) {
      console.error("Unexpected Signin Error:", err);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white p-3 md:p-6">

      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-6xl overflow-hidden rounded-3xl border border-slate-100 shadow-xl lg:grid-cols-2">

        {/* LEFT SIDE */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800 p-8 text-white md:p-12">

          {/* Decorative Circles */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />

          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />

          {/* Logo */}
          <Link href="/" className="relative z-10">
            <Image
              src={logo}
              alt="HireLoop"
              width={140}
              height={45}
              className="h-10 w-auto brightness-0 invert"
              priority
            />
          </Link>

          {/* Main Content */}
          <div className="relative z-10 my-12 max-w-md">

            <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-indigo-100">
              ✨ WELCOME BACK
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Your Next
              <span className="block text-amber-300">
                Opportunity Awaits.
              </span>
            </h1>

            <p className="mt-6 text-sm leading-7 text-indigo-100 md:text-base">
              Welcome back to HireLoop! Sign in to explore new
              opportunities, connect with talented people, and
              take the next step in your career.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 grid grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <span className="text-2xl">💼</span>
                <h3 className="mt-3 text-sm font-semibold">
                  Find Opportunities
                </h3>
                <p className="mt-1 text-xs leading-5 text-indigo-100">
                  Discover jobs that match your skills.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <span className="text-2xl">🤝</span>
                <h3 className="mt-3 text-sm font-semibold">
                  Connect & Grow
                </h3>
                <p className="mt-1 text-xs leading-5 text-indigo-100">
                  Build connections and grow your career.
                </p>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 border-t border-white/20 pt-5">
            <p className="text-xs text-indigo-100">
              © 2026 HireLoop. Building better career connections.
            </p>
          </div>

        </section>

        {/* RIGHT SIDE */}
        <section className="flex items-center justify-center bg-white px-5 py-10 md:px-12 lg:px-14">

          <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8">

              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                👋
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Welcome Back!
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to continue your HireLoop journey.
              </p>

            </div>

            {/* Sign In Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >

              {/* Email */}
              <div className="space-y-2">

                <Label htmlFor="email">
                  Email Address
                </Label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:border-indigo-500 focus-visible:ring-indigo-500"
                />

              </div>

              {/* Password */}
              <div className="space-y-2">

                <Label htmlFor="password">
                  Password
                </Label>

                <div className="relative">

                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 pr-12 focus-visible:border-indigo-500 focus-visible:ring-indigo-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-indigo-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                  {errorMessage}
                </p>
              )}

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="mt-2 h-12 w-full rounded-xl bg-indigo-600 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-indigo-300 disabled:opacity-60"
              >
                {isLoading ? "Signing in..." : "Sign In →"}
              </Button>

            </form>

            {/* Sign Up Link */}
            <div className="mt-7 text-center">
              <p className="text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>

          </div>

        </section>

      </div>
    </main>
  );
}
