
import Link from "next/link";
import { getJobs } from "@/lib/api/jobs";

type JobListing = {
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
};

type SearchParams = {
  search?: string | string[];
  jobType?: string | string[];
  isRemote?: string | string[];
};

const jobTypes = [
  { label: "Full-time", value: "full-time" },
  { label: "Part-time", value: "part-time" },
  { label: "Internship", value: "internship" },
  { label: "Contract", value: "contract" },
];

export default async function BrowseJobsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  // URL Search Parameters তৈরি
  const queryParams = new URLSearchParams();

  const search =
    typeof params.search === "string" ? params.search : "";

  const selectedJobTypes = Array.isArray(params.jobType)
    ? params.jobType
    : params.jobType
      ? [params.jobType]
      : [];

  const isRemote =
    typeof params.isRemote === "string" ? params.isRemote : "";

  if (search.trim()) {
    queryParams.set("search", search.trim());
  }

  selectedJobTypes.forEach((type) => {
    queryParams.append("jobType", type);
  });

  if (isRemote) {
    queryParams.set("isRemote", isRemote);
  }

  const query = queryParams.toString();

  // Backend থেকে filtered jobs আনা
  const jobs: JobListing[] = await getJobs(
    query ? `?${query}` : ""
  );

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Find Your Dream Job
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Explore opportunities and find the right career for you.
          </p>
        </div>

        <form action="/browse-jobs" method="GET">

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">

            {/* Sidebar Filters */}
            <aside className="h-fit rounded-xl border border-[#27272a] bg-[#141416] p-5">

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Filters
                </h2>

                <Link
                  href="/browse-jobs"
                  className="text-xs text-blue-400 hover:underline"
                >
                  Clear All
                </Link>
              </div>

              {/* Job Type */}
              <div>
                <h3 className="mb-4 text-sm font-semibold">
                  Job Type
                </h3>

                <div className="space-y-3">
                  {jobTypes.map((type) => (
                    <label
                      key={type.value}
                      className="flex cursor-pointer items-center gap-3 text-sm text-gray-400 hover:text-white"
                    >
                      <input
                        type="checkbox"
                        name="jobType"
                        value={type.value}
                        defaultChecked={selectedJobTypes.includes(
                          type.value
                        )}
                        className="h-4 w-4 accent-white"
                      />
                      {type.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Workplace Type */}
              <div className="mt-7 border-t border-[#303036] pt-6">
                <h3 className="mb-4 text-sm font-semibold">
                  Workplace Type
                </h3>

                <select
                  name="isRemote"
                  defaultValue={isRemote}
                  className="w-full rounded-lg border border-[#303036] bg-[#202024] px-3 py-3 text-sm text-white outline-none focus:border-gray-500"
                >
                  <option value="">All Workplaces</option>
                  <option value="true">Remote</option>
                  <option value="false">On-site</option>
                </select>
              </div>

              {/* Apply Button */}
              <button
                type="submit"
                className="mt-7 w-full rounded-lg bg-white py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                Apply Filters
              </button>

            </aside>

            {/* Main Job Section */}
            <section className="md:col-span-3">

              {/* Search Bar */}
              <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#27272a] bg-[#141416] p-4 sm:flex-row">

                <input
                  type="text"
                  name="search"
                  defaultValue={search}
                  placeholder="Search job title, company, location..."
                  className="min-w-0 flex-1 rounded-lg border border-[#303036] bg-[#202024] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-gray-500"
                />

                <button
                  type="submit"
                  className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
                >
                  Search Jobs
                </button>

              </div>

              {/* Results Heading */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">
                    Found {jobs.length} Professional Jobs
                  </h2>

                  {search && (
                    <p className="mt-1 text-xs text-gray-400">
                      Search results for: &quot;{search}&quot;
                    </p>
                  )}
                </div>

                <Link
                  href="/browse-jobs"
                  className="text-sm text-gray-400 hover:text-white"
                >
                  Reset Search
                </Link>
              </div>

              {/* Job Cards */}
              <div className="space-y-4">

                {jobs.map((job) => (
                  <Link
                    key={job._id}
                    href={`/browse-jobs/${job._id}`}
                    className="block rounded-xl border border-[#27272a] bg-[#141416] p-5 transition duration-300 hover:border-gray-500 hover:bg-[#19191d]"
                  >

                    <div className="flex items-start gap-4">

                      {/* Company Logo */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#27272a] text-xl font-bold">
                        {job.companyName?.charAt(0)?.toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1">

                        <h3 className="text-lg font-semibold text-white">
                          {job.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-400">
                          {job.companyName}
                        </p>

                        {/* Job Information */}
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

                        {/* Salary */}
                        <div className="mt-4">
                          <p className="font-semibold text-white">
                            ৳{Number(job.minSalary).toLocaleString("en-BD")}
                            {" - "}
                            ৳{Number(job.maxSalary).toLocaleString("en-BD")}

                            <span className="ml-1 text-xs font-normal text-gray-500">
                              / {job.salaryFrequency}
                            </span>
                          </p>
                        </div>

                        {/* Deadline */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#303036] pt-4">

                          <p className="text-xs text-gray-500">
                            Deadline: {job.deadline}
                          </p>

                          <span className="text-sm font-medium text-blue-400">
                            View Details →
                          </span>

                        </div>

                      </div>
                    </div>
                  </Link>
                ))}

                {/* Empty State */}
                {jobs.length === 0 && (
                  <div className="rounded-xl border border-[#27272a] bg-[#141416] py-16 text-center">

                    <h3 className="text-lg font-semibold">
                      No Jobs Found
                    </h3>

                    <p className="mt-2 text-sm text-gray-400">
                      Try another search or change your filters.
                    </p>

                    <Link
                      href="/browse-jobs"
                      className="mt-5 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black"
                    >
                      View All Jobs
                    </Link>

                  </div>
                )}

              </div>
            </section>
          </div>
        </form>
      </div>
    </main>
  );
}