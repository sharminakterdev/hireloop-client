"use client"

import { useEffect, useMemo, useState } from "react"
import { Briefcase, Building2, CalendarDays, MapPin, MoreHorizontal, Pencil, Plus, Search, Trash2, Wifi } from "lucide-react"
import { toast } from "sonner"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { deleteJob } from "@/lib/actions/jobs"
import { getJobs } from "@/lib/api/jobs"
import type { JobFormData } from "./new/page"
import { JobFormContent } from "./new/page"

type JobListing = JobFormData & {
    _id?: string
    id?: string
    jobId?: string
    status?: string
    isActive?: boolean
}

const JOB_TYPE_FILTERS = ["all", "full-time", "part-time", "contract", "internship"] as const
type JobTypeFilter = (typeof JOB_TYPE_FILTERS)[number]

const getJobId = (job: JobListing) => job._id ?? job.id ?? job.jobId

const getJobStatus = (job: JobListing) =>
    job.status || (job.isActive === false ? "Closed" : "Active")

const getStatusClassName = (status: string) => {
    switch (status.toLowerCase()) {
        case "active":
            return "bg-emerald-50 text-emerald-700"
        case "closed":
            return "bg-slate-100 text-slate-600"
        default:
            return "bg-amber-50 text-amber-700"
    }
}

const isJobTypeFilter = (value: string): value is JobTypeFilter =>
    JOB_TYPE_FILTERS.some((jobType) => jobType === value)

const formatSalary = (value: string) => {
    const salary = Number(value)
    return Number.isFinite(salary)
        ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(salary)
        : value
}

const formatDeadline = (value: string) => {
    if (!value) return "No deadline"

    const date = new Date(`${value}T00:00:00`)
    if (Number.isNaN(date.getTime())) return value

    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(date)
}

const getLocation = (job: JobFormData) =>
    job.location.trim() || (job.isRemote ? "Remote — worldwide" : "Location not set")

const getSalaryRange = (job: JobFormData) =>
    `${formatSalary(job.minSalary)} – ${formatSalary(job.maxSalary)} / ${job.salaryFrequency}`

function JobActions({
    job,
    isDeleting,
    onDelete,
    onEdit,
}: {
    job: JobListing
    isDeleting: boolean
    onDelete: () => void
    onEdit: () => void
}) {
    const jobId = getJobId(job)

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={`Actions for ${job.title}`}
                disabled={isDeleting}
                className="inline-flex size-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C53FE] disabled:opacity-50"
            >
                <MoreHorizontal aria-hidden className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem disabled={!jobId} onClick={onEdit}>
                    <Pencil aria-hidden />
                    Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                    variant="destructive"
                    disabled={!jobId || isDeleting}
                    onClick={onDelete}
                >
                    <Trash2 aria-hidden />
                    Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default function ManageJobsPage() {
    const [jobs, setJobs] = useState<JobListing[]>([])
    const [search, setSearch] = useState("")
    const [jobTypeFilter, setJobTypeFilter] = useState<JobTypeFilter>("all")
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [actionError, setActionError] = useState("")
    const [deletingJobId, setDeletingJobId] = useState<string | null>(null)
    const [retry, setRetry] = useState(0)
    const [showForm, setShowForm] = useState(false)
    const [editingJobId, setEditingJobId] = useState<string | null>(null)

    useEffect(() => {
        let isCurrent = true

        getJobs()
            .then((result: JobListing[]) => {
                if (isCurrent) setJobs(result)
            })
            .catch((cause: unknown) => {
                if (isCurrent) {
                    setError(cause instanceof Error ? cause.message : "Could not load job listings.")
                }
            })
            .finally(() => {
                if (isCurrent) setLoading(false)
            })

        return () => {
            isCurrent = false
        }
    }, [retry])

    const filteredJobs = useMemo(() => {
        const query = search.trim().toLowerCase()

        return jobs.filter((job) => {
            const matchesType = jobTypeFilter === "all" || job.jobType === jobTypeFilter
            const matchesSearch =
                !query ||
                [job.title, job.companyName, job.category, job.location]
                    .some((value) => value.toLowerCase().includes(query))

            return matchesType && matchesSearch
        })
    }, [jobs, search, jobTypeFilter])

    const remoteJobCount = jobs.filter((job) => job.isRemote).length

    const handleDelete = async (job: JobListing) => {
        const jobId = getJobId(job)
        if (!jobId) {
            const message = "This job listing does not have an ID and cannot be deleted."
            setActionError(message)
            toast.error("Could not delete job", { description: message })
            return
        }
        if (!window.confirm(`Delete "${job.title}"? This action cannot be undone.`)) return

        setDeletingJobId(jobId)
        setActionError("")
        try {
            await deleteJob(jobId)
            setJobs((currentJobs) =>
                currentJobs.filter((currentJob) => getJobId(currentJob) !== jobId)
            )
            toast.success("Job deleted", {
                description: `"${job.title}" has been removed successfully.`,
            })
        } catch (cause) {
            const message = cause instanceof Error ? cause.message : "Could not delete this job listing."
            setActionError(message)
            toast.error("Could not delete job", { description: message })
        } finally {
            setDeletingJobId(null)
        }
    }

    const handleRetry = () => {
        setError("")
        setLoading(true)
        setRetry((current) => current + 1)
    }

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-8 text-slate-900 sm:px-6 sm:py-10 lg:px-8">
            <header className="mb-8 flex flex-col items-center gap-5 text-center">
                <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#5C53FE] uppercase">
                        Recruiter workspace
                    </p>
                    <h1 className="font-heading text-3xl font-bold tracking-[-0.03em] text-slate-950">
                        Manage jobs
                    </h1>
                    <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600">
                        Keep your listings up to date and find the right role at a glance.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => {
                        setEditingJobId(null)
                        setShowForm(true)
                    }}
                    className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-lg bg-[#5C53FE] px-5 text-sm font-semibold text-white shadow-sm shadow-[#5C53FE]/20 transition-colors hover:bg-[#4940E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C53FE]"
                >
                    <Plus aria-hidden className="size-4" />
                    Post a job
                </button>
            </header>

            {showForm && (
                <section className="mb-8 mx-auto w-full max-w-3xl rounded-2xl border border-slate-200/80 bg-slate-50/40 p-3 sm:p-5">
                    <div className="mb-4 flex items-center justify-between px-2">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.16em] text-[#5C53FE] uppercase">
                                {editingJobId ? "Edit listing" : "Create listing"}
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-slate-950">
                                {editingJobId ? "Edit job" : "Post a new job"}
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        >
                            Cancel
                        </button>
                    </div>
                    <JobFormContent
                        editingJobId={editingJobId}
                        onCancel={() => setShowForm(false)}
                        onSaved={() => {
                            setShowForm(false)
                            setEditingJobId(null)
                            setRetry((current) => current + 1)
                        }}
                    />
                </section>
            )}

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <section className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[#5C53FE]/10 text-[#5C53FE]">
                        <Briefcase aria-hidden className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm text-slate-500">Total listings</p>
                        <p className="text-2xl font-semibold tracking-tight text-slate-900">
                            {jobs.length}
                        </p>
                    </div>
                </section>
                <section className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                        <Wifi aria-hidden className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm text-slate-500">Remote-friendly</p>
                        <p className="text-2xl font-semibold tracking-tight text-slate-900">
                            {remoteJobCount}
                        </p>
                    </div>
                </section>
            </div>

            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="font-semibold text-slate-900">Your listings</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"}
                            {search || jobTypeFilter !== "all" ? " found" : " posted"}
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row md:w-auto">
                        <div className="relative sm:min-w-64">
                            <Search
                                aria-hidden
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                            />
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search title, company, location..."
                                aria-label="Search job listings"
                                className="h-10 border-slate-200 bg-white pl-9 text-slate-900 placeholder:text-slate-400 focus-visible:border-[#5C53FE]/60 focus-visible:ring-[#5C53FE]/20"
                            />
                        </div>
                        <Select
                            value={jobTypeFilter}
                            onValueChange={(value) => {
                                if (value && isJobTypeFilter(value)) setJobTypeFilter(value)
                            }}
                        >
                            <SelectTrigger
                                aria-label="Filter by job type"
                                className="h-10 w-full border-slate-200 bg-white text-slate-700 sm:w-44"
                            >
                                <SelectValue placeholder="All job types" />
                            </SelectTrigger>
                            <SelectContent>
                                {JOB_TYPE_FILTERS.map((jobType) => (
                                    <SelectItem key={jobType} value={jobType}>
                                        {jobType === "all"
                                            ? "All job types"
                                            : jobType.replace("-", " ")}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {actionError && (
                    <p role="alert" className="border-b border-rose-100 bg-rose-50 px-5 py-3 text-sm text-rose-700">
                        {actionError}
                    </p>
                )}

                {loading ? (
                    <div className="flex min-h-56 items-center justify-center px-6 text-sm text-slate-500">
                        Loading job listings...
                    </div>
                ) : error ? (
                    <div className="flex min-h-56 flex-col items-center justify-center gap-3 px-6 text-center">
                        <p role="alert" className="text-sm text-rose-700">{error}</p>
                        <button
                            type="button"
                            onClick={handleRetry}
                            className="text-sm font-semibold text-[#5148E5] hover:underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : filteredJobs.length === 0 ? (
                    <div className="flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
                        <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                            {jobs.length === 0 ? (
                                <Briefcase aria-hidden className="size-5" />
                            ) : (
                                <Search aria-hidden className="size-5" />
                            )}
                        </span>
                        <h3 className="font-semibold text-slate-900">
                            {jobs.length === 0 ? "No jobs posted yet" : "No matching jobs"}
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-slate-500">
                            {jobs.length === 0
                                ? "Publish your first listing to start reaching qualified candidates."
                                : "Try changing your search or job type filter."}
                        </p>
                        {jobs.length === 0 ? (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingJobId(null)
                                    setShowForm(true)
                                }}
                                className="mt-4 text-sm font-semibold text-[#5148E5] hover:underline"
                            >
                                Create your first job
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("")
                                    setJobTypeFilter("all")
                                }}
                                className="mt-4 text-sm font-semibold text-[#5148E5] hover:underline"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full min-w-[940px] text-left text-sm">
                                <thead className="bg-slate-50/80 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                    <tr>
                                        <th scope="col" className="px-5 py-3.5">Job</th>
                                        <th scope="col" className="px-5 py-3.5">Type / category</th>
                                        <th scope="col" className="px-5 py-3.5">Location</th>
                                        <th scope="col" className="px-5 py-3.5">Salary range</th>
                                        <th scope="col" className="px-5 py-3.5">Deadline</th>
                                        <th scope="col" className="px-5 py-3.5">Status</th>
                                        <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredJobs.map((job, index) => (
                                        <tr
                                            key={getJobId(job) ?? `${job.title}-${job.companyName}-${index}`}
                                            className="transition-colors hover:bg-slate-50/70"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-slate-900">{job.title}</p>
                                                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                                    <Building2 aria-hidden className="size-3.5" />
                                                    {job.companyName}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="font-medium capitalize text-slate-700">
                                                    {job.jobType.replace("-", " ")}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-500">
                                                    {job.category || "Uncategorized"}
                                                </p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="flex items-center gap-1.5 text-slate-700">
                                                    {job.isRemote && !job.location ? (
                                                        <Wifi aria-hidden className="size-3.5 shrink-0 text-emerald-600" />
                                                    ) : (
                                                        <MapPin aria-hidden className="size-3.5 shrink-0 text-slate-400" />
                                                    )}
                                                    {getLocation(job)}
                                                </p>
                                                {job.isRemote && job.location && (
                                                    <p className="mt-1 text-xs text-emerald-700">Remote-friendly</p>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                                                {getSalaryRange(job)}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <p className="flex items-center gap-1.5 text-slate-700">
                                                    <CalendarDays aria-hidden className="size-3.5 text-slate-400" />
                                                    {formatDeadline(job.deadline)}
                                                </p>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClassName(getJobStatus(job))}`}>
                                                    {getJobStatus(job)}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3 text-right">
                                                <JobActions
                                                    job={job}
                                                    isDeleting={deletingJobId === getJobId(job)}
                                                    onDelete={() => void handleDelete(job)}
                                                    onEdit={() => {
                                                        const jobId = getJobId(job)
                                                        if (jobId) {
                                                            setEditingJobId(jobId)
                                                            setShowForm(true)
                                                        }
                                                    }}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="divide-y divide-slate-100 md:hidden">
                            {filteredJobs.map((job, index) => (
                                <article
                                    key={getJobId(job) ?? `${job.title}-${job.companyName}-${index}`}
                                    className="space-y-4 p-4 sm:p-5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-semibold text-slate-900">{job.title}</h3>
                                            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                                                <Building2 aria-hidden className="size-3.5" />
                                                {job.companyName}
                                            </p>
                                        </div>
                                        <JobActions
                                            job={job}
                                            isDeleting={deletingJobId === getJobId(job)}
                                            onDelete={() => void handleDelete(job)}
                                            onEdit={() => {
                                                const jobId = getJobId(job)
                                                if (jobId) {
                                                    setEditingJobId(jobId)
                                                    setShowForm(true)
                                                }
                                            }}
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClassName(getJobStatus(job))}`}>
                                            {getJobStatus(job)}
                                        </span>
                                        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium capitalize text-violet-700">
                                            {job.jobType.replace("-", " ")}
                                        </span>
                                        {job.category && (
                                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                {job.category}
                                            </span>
                                        )}
                                        {job.isRemote && (
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                Remote
                                            </span>
                                        )}
                                    </div>
                                    <dl className="grid grid-cols-2 gap-3 text-xs">
                                        <div>
                                            <dt className="text-slate-500">Location</dt>
                                            <dd className="mt-1 flex items-center gap-1 text-slate-700">
                                                <MapPin aria-hidden className="size-3.5 shrink-0 text-slate-400" />
                                                <span className="truncate">{getLocation(job)}</span>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-slate-500">Salary range</dt>
                                            <dd className="mt-1 font-medium text-slate-700">
                                                {getSalaryRange(job)}
                                            </dd>
                                        </div>
                                        <div className="col-span-2">
                                            <dt className="text-slate-500">Application deadline</dt>
                                            <dd className="mt-1 flex items-center gap-1 text-slate-700">
                                                <CalendarDays aria-hidden className="size-3.5 text-slate-400" />
                                                {formatDeadline(job.deadline)}
                                            </dd>
                                        </div>
                                    </dl>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </section>
        </div>
    )
}
