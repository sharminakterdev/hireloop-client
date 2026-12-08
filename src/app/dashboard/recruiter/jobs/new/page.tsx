"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Briefcase, Calendar, MapPin } from "lucide-react"
import { createJob, updateJob } from "@/lib/actions/jobs"
import { getJobs } from "@/lib/api/jobs"

type JobType = "full-time" | "part-time" | "contract" | "internship"

// Flat form data, keys mirror the Figma layer names (isRemote, deadline, minSalary…).
export type JobFormData = {
    title: string
    companyName: string
    category: string
    jobType: JobType
    isRemote: boolean
    location: string
    deadline: string
    minSalary: string
    maxSalary: string
    salaryFrequency: string
    responsibilities: string
    requirements: string
}

type JobListing = JobFormData & {
    _id?: string
    id?: string
    jobId?: string
}

const getJobId = (job: JobListing) => job._id ?? job.id ?? job.jobId

const EMPTY_FORM: JobFormData = {
    title: "",
    companyName: "",
    category: "",
    jobType: "full-time",
    isRemote: false,
    location: "",
    deadline: "",
    minSalary: "",
    maxSalary: "",
    salaryFrequency: "per hour",
    responsibilities: "",
    requirements: "",
}

const JOB_CATEGORIES = [
    "Engineering & Tech",
    "Design",
    "Product",
    "Marketing",
    "Infrastructure",
    "Quality",
]

const JOB_TYPES: JobType[] = ["full-time", "part-time", "contract", "internship"]

const SALARY_FREQUENCIES = ["per hour", "per day", "per week", "per month", "per year"]

const inputClass =
    "h-11 border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:border-[#5C53FE]/60 focus-visible:ring-[#5C53FE]/20 aria-invalid:border-destructive/60"
const sectionClass =
    "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7"
const sectionHeadingClass =
    "mb-6 flex items-center gap-3 font-heading text-lg font-semibold tracking-[-0.02em] text-slate-900"
const sectionBulletClass =
    "flex size-8 items-center justify-center rounded-xl bg-[#5C53FE]/10 text-sm font-semibold text-[#5C53FE]"

export default function NewJobPage() {
    return (
        <Suspense fallback={<p className="py-12 text-center text-sm text-slate-500">Loading job form...</p>}>
            <JobFormContent />
        </Suspense>
    )
}

export function JobFormContent({
    editingJobId: editingJobIdProp,
    onSaved,
    onCancel,
}: {
    editingJobId?: string | null
    onSaved?: () => void
    onCancel?: () => void
} = {}) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const editingJobId = editingJobIdProp === undefined
        ? searchParams.get("id")
        : editingJobIdProp
    const [form, setForm] = useState<JobFormData>(EMPTY_FORM)
    const [loadingJob, setLoadingJob] = useState(Boolean(editingJobId))
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (!editingJobId) return
        getJobs()
            .then((jobs: JobListing[]) => {
                const job = jobs.find((listing) => getJobId(listing) === editingJobId)
                if (!job) throw new Error("Could not find this job listing.")
                setForm({ ...EMPTY_FORM, ...job })
            })
            .catch((cause: unknown) => {
                setError(cause instanceof Error ? cause.message : "Could not load this job listing.")
            })
            .finally(() => setLoadingJob(false))
    }, [editingJobId])

    // Generic flat setter so every field is just setField("key")(value).
    const set =
        <K extends keyof JobFormData>(key: K) =>
            (value: JobFormData[K]) =>
                setForm((prev) => ({ ...prev, [key]: value }))

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setSaving(true)
        setError("")
        try {
            if (editingJobId) {
                await updateJob(editingJobId, form)
                toast.success("Job updated", {
                    description: `"${form.title}" has been updated successfully.`,
                })
            } else {
                await createJob(form)
                toast.success("Job posted", {
                    description: `"${form.title}" has been published successfully.`,
                })
            }
            if (onSaved) {
                onSaved()
            } else {
                router.push("/dashboard/recruiter/jobs")
            }
        } catch (cause) {
            const message = cause instanceof Error ? cause.message : "Could not save this job listing."
            setError(message)
            toast.error(editingJobId ? "Could not update job" : "Could not post job", {
                description: message,
            })
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-8 text-slate-900 sm:py-10">
            <header className="mb-8 flex flex-col items-center gap-4 text-center">
                <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#5C53FE] uppercase">
                        {editingJobId ? "Edit Listing" : "Create New Listing"}
                    </p>
                    <h1 className="font-heading text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                        {editingJobId ? "Edit Job Listing" : "Post a New Job"}
                    </h1>
                    <p className="mx-auto max-w-xl text-sm leading-6 text-slate-600">
                        Fill in the position specifications to attract qualified talent across
                        our network.
                    </p>
                </div>

            </header>

            {loadingJob ? (
                <p className="py-12 text-center text-sm text-slate-500">Loading job listing...</p>
            ) : error && editingJobId ? (
                <p role="alert" className="py-12 text-center text-sm text-rose-700">{error}</p>
            ) : (
            <form id="new-job-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* 1. Basic Information */}
                <section className={sectionClass}>
                    <h2 className={sectionHeadingClass}>
                        <span className={sectionBulletClass}>1</span>
                        Basic Information
                    </h2>

                    <div className="flex flex-col gap-5">
                        {/* Job Title */}
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="title">Job title</Label>
                            <Input
                                id="title"
                                name="title"
                                required
                                minLength={3}
                                maxLength={80}
                                value={form.title}
                                onChange={(e) => set("title")(e.target.value)}
                                placeholder="e.g. Senior Product Designer"
                                className={inputClass}
                            />
                        </div>

                        {/* Company Name & Job Category */}
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="companyName">Company name</Label>
                                <div className="relative">
                                    <Briefcase
                                        aria-hidden
                                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                                    />
                                    <Input
                                        id="companyName"
                                        name="companyName"
                                        required
                                        value={form.companyName}
                                        onChange={(e) => set("companyName")(e.target.value)}
                                        placeholder="Acme Inc."
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="category">Job category</Label>
                                <Select
                                    value={form.category || ''}
                                    onValueChange={(value) => set("category")(value ?? "")}
                                >
                                    <SelectTrigger id="category" className={`${inputClass} w-full`}>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {JOB_CATEGORIES.map((category) => (
                                            <SelectItem key={category} value={category}>
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Job Type */}
                        <fieldset className="flex flex-col gap-2">
                            <legend className="text-sm font-medium text-slate-700">Job type</legend>
                            <RadioGroup
                                value={form.jobType}
                                onValueChange={(value) => set("jobType")(value as JobType)}
                                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                            >
                                {JOB_TYPES.map((type) => {
                                    const selected = form.jobType === type

                                    return (
                                        <Label
                                            key={type}
                                            htmlFor={`job-type-${type}`}
                                            className={
                                                "flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm capitalize transition-colors has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-[#5C53FE]/60 " +
                                                (selected
                                                    ? "border-[#5C53FE] bg-[#5C53FE]/10 text-[#4338CA]"
                                                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900")
                                            }
                                        >
                                            <RadioGroupItem
                                                value={type}
                                                id={`job-type-${type}`}
                                                className="sr-only"
                                            />
                                            {type}
                                        </Label>
                                    )
                                })}
                            </RadioGroup>
                        </fieldset>
                    </div>
                </section>

                {/* 2. Location, Compensation & Timeline */}
                <section className={sectionClass}>
                    <h2 className={sectionHeadingClass}>
                        <span className={sectionBulletClass}>2</span>
                        Location, Compensation &amp; Timeline
                    </h2>

                    <div className="flex flex-col gap-5">
                        {/* Remote Work Allowed (isRemote) */}
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                            <div className="flex flex-col gap-1">
                                <Label htmlFor="isRemote" className="text-slate-800">
                                    Remote work allowed
                                </Label>
                                <p className="text-xs text-slate-500">
                                    Enable worldwide or distributed candidate applications
                                </p>
                            </div>
                            <Switch
                                id="isRemote"
                                checked={form.isRemote}
                                onCheckedChange={(checked) => set("isRemote")(checked)}
                            />
                        </div>

                        {/* Job Location & Application Deadline */}
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="location">
                                    Job location <span className="text-destructive/70">*</span>
                                </Label>
                                <div className="relative">
                                    <MapPin
                                        aria-hidden
                                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                                    />
                                    <Input
                                        id="location"
                                        name="location"
                                        required={!form.isRemote}
                                        value={form.location}
                                        onChange={(e) => set("location")(e.target.value)}
                                        placeholder="e.g. New York, USA"
                                        className={`${inputClass} pl-9`}
                                    />
                                </div>
                                <p className="text-xs text-slate-500">Required</p>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="deadline">Application deadline</Label>
                                <div className="relative">
                                    <Calendar
                                        aria-hidden
                                        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
                                    />
                                    <Input
                                        id="deadline"
                                        name="deadline"
                                        type="date"
                                        value={form.deadline}
                                        onChange={(e) => set("deadline")(e.target.value)}
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Salary Range (minSalary & maxSalary) */}
                        <div className="grid gap-5 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="minSalary">Min salary / rate</Label>
                                <Input
                                    id="minSalary"
                                    name="minSalary"
                                    type="number"
                                    min={0}
                                    required
                                    placeholder="25"
                                    value={form.minSalary}
                                    onChange={(e) => set("minSalary")(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="maxSalary">Max salary / rate</Label>
                                <Input
                                    id="maxSalary"
                                    name="maxSalary"
                                    type="number"
                                    min={0}
                                    required
                                    placeholder="40"
                                    value={form.maxSalary}
                                    onChange={(e) => set("maxSalary")(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="salaryFrequency">Frequency</Label>
                                <Select
                                    value={form.salaryFrequency}
                                    onValueChange={(value) => set("salaryFrequency")(value ?? "")}
                                >
                                    <SelectTrigger id="salaryFrequency" className={`${inputClass} w-full`}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {SALARY_FREQUENCIES.map((frequency) => (
                                            <SelectItem key={frequency} value={frequency}>
                                                {frequency}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Responsibilities & Requirements */}
                <section className={sectionClass}>
                    <h2 className={sectionHeadingClass}>
                        <span className={sectionBulletClass}>3</span>
                        Responsibilities &amp; Requirements
                    </h2>

                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="responsibilities">Key responsibilities</Label>
                            <Textarea
                                id="responsibilities"
                                name="responsibilities"
                                required
                                rows={5}
                                maxLength={2000}
                                placeholder="Describe the key responsibilities of the role…"
                                value={form.responsibilities}
                                onChange={(e) => set("responsibilities")(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="requirements">Qualifications &amp; requirements</Label>
                            <Textarea
                                id="requirements"
                                name="requirements"
                                required
                                rows={5}
                                maxLength={2000}
                                placeholder={"• 3+ years of experience with…\n• Solid understanding of…"}
                                value={form.requirements}
                                onChange={(e) => set("requirements")(e.target.value)}
                                className={inputClass}
                            />
                        </div>
                    </div>
                </section>
                {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
                <section className="flex justify-center gap-3 pb-2">
                    {onCancel && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onCancel}
                            className="h-11 px-5"
                        >
                            Cancel
                        </Button>
                    )}
                    <Button type="submit" form="new-job-form" disabled={saving} className="h-11 bg-[#5C53FE] px-6 text-white shadow-sm shadow-[#5C53FE]/20 hover:bg-[#4940E8]">
                        <Briefcase aria-hidden />
                        {saving ? "Saving..." : editingJobId ? "Save Changes" : "Publish Job"}
                    </Button>
                </section>
            </form>
            )}
        </div>
    )
}