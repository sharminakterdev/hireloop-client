"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export function ApplyButton() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  function handleApply() {
    if (isPending) {
      return;
    }

    if (!session) {
      router.push("/sign-in");
      return;
    }

    toast.info("Application feature will be available soon.");
  }

  return (
    <>
      <button
        type="button"
        disabled={isPending}
        onClick={handleApply}
        className="mt-8 w-full rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Checking sign-in..." : "Apply Now"}
      </button>

      <p className="mt-3 text-center text-xs text-gray-500">
        {isPending
          ? "Checking your account..."
          : session
            ? "Application feature will be available soon."
            : "Sign in to continue with your application."}
      </p>
    </>
  );
}
