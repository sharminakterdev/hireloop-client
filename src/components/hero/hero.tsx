import Image from "next/image";
import Link from "next/link";
import { Manrope, Space_Mono } from "next/font/google";
import { Briefcase, MapPin, Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "cn";
import starfield from "@/app/assets/starfield.png";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const trendingPositions = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

export function Hero() {
  return (
    <section
      className={cn(
        "relative isolate w-full overflow-hidden bg-[#010103] pt-28 pb-32 md:pt-44 md:pb-48",
        manrope.className,
      )}
    >
      {/* Decorative background: purple glows + starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Top purple glow */}
        <div className="absolute -left-40 -right-40 -top-56 h-[640px] bg-[linear-gradient(180deg,#614DFB_0%,rgba(97,79,251,0.5)_45%,rgba(92,83,254,0)_100%)] opacity-55 blur-[90px]" />

        {/* Bottom purple halo */}
        <div className="absolute left-1/2 top-[450px] h-[900px] w-[1400px] max-w-[180vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(92,83,254,0.55),rgba(92,83,254,0.22)_55%,rgba(92,83,254,0)_100%)] blur-[70px]" />

        {/* Starfield */}
        <Image
          src={starfield}
          alt=""
          width={1180}
          height={731}
          priority
          className="absolute left-1/2 top-[450px] w-[1180px] max-w-none -translate-x-1/2"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[784px] flex-col items-center gap-12 px-4 text-center">
        {/* Badge + headline */}
        <div className="flex flex-col items-center gap-8">
          <div className="flex items-center">
            <span className="h-px w-16 bg-gradient-to-r from-[#010123] to-[#A8A8A8]" />

            <span
              className={cn(
                "inline-flex items-center gap-4 rounded-full border border-white/20 px-6 py-3",
                "bg-[linear-gradient(120deg,#474747_0%,#010102_100%)]",
                "shadow-[inset_0_0_6px_6px_rgba(0,0,0,0.1)]",
                spaceMono.className,
              )}
            >
              <Briefcase aria-hidden="true" className="size-6 shrink-0 text-[#F0A93C]" strokeWidth={1.5} />
              <span className="text-xl leading-[1.2] tracking-[0.02em] text-white uppercase">
                50,000+ new jobs this month
              </span>
            </span>

            <span className="h-px w-16 bg-gradient-to-r from-[#A8A8A8] to-[#010123]" />
          </div>

          <div className="flex flex-col items-center gap-4">
            <h1 className="text-[34px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-[44px] md:text-[56px]">
              Find Your Dream Job Today
            </h1>

            <p className="max-w-[784px] text-lg leading-[1.6] text-white/70 sm:text-xl">
              HireLoop connects top talent with world-class companies. Browse thousands of curated
              opportunities and land your next role — faster.
            </p>
          </div>
        </div>

        {/* Search + trending */}
        <div className="flex w-full flex-col items-center gap-6">
          <form
            action="/jobs"
            method="get"
            className="flex w-full max-w-[784px] flex-col gap-3 rounded-2xl border border-white/20 bg-[#101010] p-3 sm:h-16 sm:flex-row sm:items-center sm:gap-6 sm:py-2 sm:pr-2 sm:pl-6"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <Search aria-hidden="true" className="size-6 shrink-0 text-white" strokeWidth={1.5} />
              <Input
                type="search"
                name="q"
                aria-label="Job title, skill or company"
                placeholder="Job title, skill or company"
                className="h-auto min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 text-base text-white shadow-none outline-none placeholder:text-white/80 focus-visible:border-0 focus-visible:ring-0 md:text-base"
              />
            </div>

            <span
              aria-hidden="true"
              className="hidden h-[23px] w-px shrink-0 bg-white/20 sm:block"
            />

            <div className="flex min-w-0 flex-1 items-center gap-2">
              <MapPin aria-hidden="true" className="size-6 shrink-0 text-white" strokeWidth={1.5} />
              <Input
                type="search"
                name="location"
                aria-label="Location or Remote"
                placeholder="Location or Remote"
                className="h-auto min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 text-base text-white shadow-none outline-none placeholder:text-white/80 focus-visible:border-0 focus-visible:ring-0 md:text-base"
              />
            </div>

            <Button
              type="submit"
              aria-label="Search"
              className="h-12 w-full rounded-xl bg-[#5C53FE] px-4 text-white hover:bg-[#645BFF] sm:w-12"
            >
              <Search aria-hidden="true" className="size-6" strokeWidth={2} />
              <span className="sr-only">Search</span>
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <span className="text-base leading-[1.3] text-white/70">Trending Position</span>

            <ul className="flex flex-wrap items-center justify-center gap-2">
              {trendingPositions.map((position) => (
                <li key={position}>
                  <Link
                    href={`/jobs?q=${encodeURIComponent(position)}`}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-8 rounded-full border-white/10 bg-[#1A1A1A] px-3 text-sm text-white hover:border-white/25 hover:bg-[#232326] hover:text-white",
                    )}
                  >
                    {position}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
