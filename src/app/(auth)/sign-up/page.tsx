
"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import logo from "@/app/assets/logo.png";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const roleValue = formData.get("role");
  const role = roleValue === "recruiter" ? "recruiter" : "seeker";

  // Check form data
  console.log("Signup Data:", {
    name,
    email,
    role,
    passwordLength: password.length,
  });

  try {
    const { data, error } = await authClient.signUp.email({
      name,
      email,
      password,
      role,
      callbackURL: "/sign-in",
    });

    if (error) {
      console.log("Signup Error:", error);
      console.log("Error Message:", error.message);
      console.log("Error Code:", error.code);
      return;
    }

    console.log("Signup Successful:", data);

  } catch (err) {
    console.error("Unexpected Signup Error:", err);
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
              ✨ YOUR CAREER STARTS HERE
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Discover Your
              <span className="block text-amber-300">
                Next Opportunity.
              </span>
            </h1>

            <p className="mt-6 text-sm leading-7 text-indigo-100 md:text-base">
              Whether you're looking for your dream job or searching
              for talented people, HireLoop brings opportunities
              and people together.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 grid grid-cols-2 gap-3">

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <span className="text-2xl">💼</span>
                <h3 className="mt-3 text-sm font-semibold">
                  Find Jobs
                </h3>
                <p className="mt-1 text-xs leading-5 text-indigo-100">
                  Explore career opportunities.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <span className="text-2xl">🤝</span>
                <h3 className="mt-3 text-sm font-semibold">
                  Hire Talent
                </h3>
                <p className="mt-1 text-xs leading-5 text-indigo-100">
                  Connect with skilled people.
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

            <div className="mb-8">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                👋
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Create Account
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Join HireLoop and start your journey today.
              </p>
            </div>

            <Card className="border-0 bg-transparent shadow-none">
              <CardContent className="p-0">

                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Full Name
                    </Label>

                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 focus-visible:border-indigo-500 focus-visible:ring-indigo-500"
                    />
                  </div>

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
      placeholder="Minimum 8 characters"
      autoComplete="new-password"
      minLength={8}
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

  <p className="text-xs text-slate-400">
    Use at least 8 characters.
  </p>
</div>

                  {/* Role */}
                  <div className="space-y-3">
                    <Label>
                      Choose your account type
                    </Label>

                    <RadioGroup
                      name="role"
                      defaultValue="seeker"
                      className="grid grid-cols-2 gap-3"
                    >

                      <Label
                        htmlFor="role-seeker"
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-400 hover:bg-indigo-50 has-[[data-state=checked]]:border-indigo-500 has-[[data-state=checked]]:bg-indigo-50"
                      >
                        <RadioGroupItem
                          id="role-seeker"
                          value="seeker"
                        />
                        <div>
                          <span className="text-xl">👨‍💻</span>
                          <p className="mt-1 text-sm font-semibold text-slate-800">
                            Job Seeker
                          </p>
                          <p className="text-xs text-slate-500">
                            Find jobs
                          </p>
                        </div>
                      </Label>

                      <Label
                        htmlFor="role-recruiter"
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-400 hover:bg-indigo-50 has-[[data-state=checked]]:border-indigo-500 has-[[data-state=checked]]:bg-indigo-50"
                      >
                        <RadioGroupItem
                          id="role-recruiter"
                          value="recruiter"
                        />
                        <div>
                          <span className="text-xl">💼</span>
                          <p className="mt-1 text-sm font-semibold text-slate-800">
                            Recruiter
                          </p>
                          <p className="text-xs text-slate-500">
                            Hire people
                          </p>
                        </div>
                      </Label>

                    </RadioGroup>
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    className="mt-2 h-12 w-full rounded-xl bg-indigo-600 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-indigo-300"
                  >
                    Create Account →
                  </Button>

                </form>

              </CardContent>
            </Card>

            {/* Sign In */}
            <div className="mt-7 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/sign-in"
                  className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
