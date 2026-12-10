
import { notFound } from "next/navigation";
import Link from "next/link";
import { getJobById } from "@/lib/api/jobs";

type Job = {
  _id: string;
  title: string;
  companyName: string;
  jobType: string;
  category: string;
  location: string;
  isRemote: boolean;
  minSalary: number;
  maxSalary: number;
  salaryFrequency: string;
  deadline: string;
  responsibilities: string;
  requirements: string;
};

const JobDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const job: Job | null = await getJobById(id);

  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#09090b] py-10 text-white">
      <div className="mx-auto max-w-7xl px-4">

        {/* Back Navigation */}
        <Link
          href="/browse-jobs"
          className="mb-7 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          ← Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="mb-6 rounded-xl border border-[#27272a] bg-[#141416] p-6 md:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

            {/* Company Logo */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#27272a] text-3xl font-bold">
              {job.companyName?.charAt(0)?.toUpperCase()}
            </div>

            <div className="flex-1">

              <h1 className="text-2xl font-bold md:text-3xl">
                {job.title}
              </h1>

              <p className="mt-2 text-gray-400">
                {job.companyName}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">

                <span className="rounded-md border border-[#303036] bg-[#202024] px-3 py-1.5 text-xs text-gray-300">
                  {job.jobType}
                </span>

                <span className="rounded-md border border-[#303036] bg-[#202024] px-3 py-1.5 text-xs text-gray-300">
                  {job.category}
                </span>

                <span className="rounded-md border border-[#303036] bg-[#202024] px-3 py-1.5 text-xs text-gray-300">
                  {job.location}
                </span>

                <span
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    job.isRemote
                      ? "bg-green-950 text-green-400"
                      : "bg-[#202024] text-gray-400"
                  }`}
                >
                  {job.isRemote ? "Remote" : "On-site"}
                </span>

              </div>
            </div>

          </div>

          {/* Salary */}
          <div className="mt-7 border-t border-[#303036] pt-6">
            <p className="mb-2 text-sm text-gray-400">
              Salary Range
            </p>

            <h2 className="text-2xl font-bold">
              ৳{Number(job.minSalary).toLocaleString("en-BD")}
              {" - "}
              ৳{Number(job.maxSalary).toLocaleString("en-BD")}

              <span className="ml-2 text-sm font-normal text-gray-500">
                / {job.salaryFrequency}
              </span>
            </h2>
          </div>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Job Description */}
          <section className="space-y-7 rounded-xl border border-[#27272a] bg-[#141416] p-6 md:col-span-2 md:p-8">

            {/* Responsibilities */}
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                Job Description
              </h2>

              <div className="whitespace-pre-line text-sm leading-7 text-gray-400">
                {job.responsibilities || "No job description provided."}
              </div>
            </div>

            <div className="border-t border-[#303036]" />

            {/* Requirements */}
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                Requirements
              </h2>

              <div className="whitespace-pre-line text-sm leading-7 text-gray-400">
                {job.requirements || "No requirements provided."}
              </div>
            </div>

          </section>

          {/* Job Overview Sidebar */}
          <aside className="h-fit rounded-xl border border-[#27272a] bg-[#141416] p-6">

            <h2 className="mb-6 text-xl font-semibold">
              Job Overview
            </h2>

            <div className="space-y-5">

              {/* Category */}
              <div>
                <p className="text-xs text-gray-500">
                  Category
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {job.category}
                </p>
              </div>

              {/* Job Type */}
              <div>
                <p className="text-xs text-gray-500">
                  Job Type
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {job.jobType}
                </p>
              </div>

              {/* Workplace */}
              <div>
                <p className="text-xs text-gray-500">
                  Workplace
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {job.isRemote ? "Remote" : "On-site"}
                </p>
              </div>

              {/* Location */}
              <div>
                <p className="text-xs text-gray-500">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {job.location}
                </p>
              </div>

              {/* Deadline */}
              <div>
                <p className="text-xs text-gray-500">
                  Application Deadline
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  {job.deadline}
                </p>
              </div>

              {/* Salary */}
              <div>
                <p className="text-xs text-gray-500">
                  Salary
                </p>
                <p className="mt-1 text-sm font-medium text-gray-200">
                  ৳{Number(job.minSalary).toLocaleString("en-BD")}
                  {" - "}
                  ৳{Number(job.maxSalary).toLocaleString("en-BD")}
                </p>
              </div>

            </div>

            {/* Apply Button */}
            <button
              disabled
              className="mt-8 w-full cursor-not-allowed rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black opacity-60"
            >
              Apply Now (Coming Soon)
            </button>

            <p className="mt-3 text-center text-xs text-gray-500">
              Application feature will be available soon.
            </p>

          </aside>

        </div>

        {/* Bottom Navigation */}
        <div className="mt-8">
          <Link
            href="/browse-jobs"
            className="inline-flex items-center rounded-lg border border-[#303036] px-5 py-3 text-sm text-gray-300 transition hover:bg-[#202024] hover:text-white"
          >
            ← Explore More Jobs
          </Link>
        </div>

      </div>
    </main>
  );
};

export default JobDetailsPage;