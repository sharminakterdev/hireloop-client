"use client"

import Link from "next/link"
import { type FormEvent } from "react"
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronDown,
  Euro,
  Globe2,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const fieldClassName =
  "h-11 rounded-xl border-slate-200 bg-slate-50/70 px-3 text-[13px] text-slate-800 shadow-none placeholder:text-slate-400 hover:border-slate-300 focus-visible:border-indigo-400 focus-visible:ring-indigo-400/20"

function FormField({
  id,
  label,
  required = false,
  children,
}: {
  id: string
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-xs font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-indigo-500">*</span>}
      </Label>
      {children}
    </div>
  )
}

function SelectField({
  id,
  name,
  children,
  defaultValue,
}: {
  id: string
  name: string
  children: React.ReactNode
  defaultValue: string
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        className={`${fieldClassName} w-full appearance-none pr-9`}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
      />
    </div>
  )
}

const NewJobPage = () => {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const submission = Object.fromEntries(formData.entries())

    console.log("New job form submission:", {
      ...submission,
      isRemote: formData.get("isRemote") === "on",
    })
  }

  return (
    <main className="relative isolate min-h-screen w-full overflow-hidden bg-[#f7f8fc] px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8rem] -z-10 size-[30rem] rounded-full bg-violet-200/40 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mb-7 flex flex-col gap-5 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="mb-3 text-[11px] font-medium text-slate-500">
              <Link
                href="/dashboard/recruiter/jobs"
                className="transition-colors hover:text-indigo-600"
              >
                Manage Jobs
              </Link>
              <span className="mx-1.5">›</span>
              <span className="text-indigo-600">Create New Listing</span>
            </nav>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-[30px]">
              Post a New Job
            </h1>
            <p className="mt-1.5 text-xs text-slate-500">
              Fill in the position specifications to attract qualified talent across our network.
            </p>
          </div>
          <Button
            type="submit"
            form="new-job-form"
            className="h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg"
          >
            Publish Job <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </header>

        <form id="new-job-form" className="space-y-5" onSubmit={handleSubmit}>
          <Card className="gap-0 rounded-2xl border border-slate-200/80 bg-white py-0 text-slate-900 shadow-sm shadow-slate-200/50 ring-0">
            <CardHeader className="px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
              <h2 className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-indigo-50 text-[10px] font-bold text-indigo-600 ring-1 ring-indigo-100">01</span>
                Basic Information
              </h2>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5 sm:px-5">
              <FormField id="job-title" label="Job Title" required>
                <Input
                  id="job-title"
                  name="title"
                  defaultValue="Frontend Developer"
                  required
                  className={fieldClassName}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="company-name" label="Company Name" required>
                  <div className="relative">
                    <Building2
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="company-name"
                      name="company"
                      defaultValue="HirePulse Network"
                      required
                      className={`${fieldClassName} pl-9`}
                    />
                  </div>
                </FormField>

                <FormField id="job-category" label="Job Category" required>
                  <SelectField id="job-category" name="category" defaultValue="engineering">
                    <option value="engineering">Engineering &amp; Tech</option>
                    <option value="design">Design &amp; Creative</option>
                    <option value="marketing">Marketing</option>
                    <option value="sales">Sales</option>
                    <option value="other">Other</option>
                  </SelectField>
                </FormField>
              </div>

              <fieldset className="space-y-2">
                <legend className="text-xs font-medium text-slate-700">
                  Job Type <span className="ml-1 text-indigo-500">*</span>
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {jobTypes.map((jobType, index) => (
                    <label key={jobType} className="cursor-pointer">
                      <input
                        type="radio"
                        name="jobType"
                        value={jobType.toLowerCase().replace("-", "_")}
                        defaultChecked={index === 0}
                        className="peer sr-only"
                      />
                      <span className="flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 transition-colors peer-checked:border-indigo-300 peer-checked:bg-indigo-50 peer-checked:text-indigo-700 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/30">
                        {jobType}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </CardContent>
          </Card>

          <Card className="gap-0 rounded-2xl border border-slate-200/80 bg-white py-0 text-slate-900 shadow-sm shadow-slate-200/50 ring-0">
            <CardHeader className="px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
              <h2 className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-violet-50 text-[10px] font-bold text-violet-600 ring-1 ring-violet-100">02</span>
                Location, Compensation &amp; Timeline
              </h2>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5 sm:px-5">
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50/80 to-violet-50/70 px-4 py-3.5">
                <span className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-indigo-100">
                    <Globe2 aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-slate-800">
                      Remote Work Allowed (isRemote)
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-500">
                      Enable worldwide or distributed candidate applications
                    </span>
                  </span>
                </span>
                <input
                  type="checkbox"
                  name="isRemote"
                  role="switch"
                  aria-label="Allow remote work"
                  className="peer sr-only"
                />
                <span className="relative h-5 w-10 shrink-0 rounded-full bg-slate-300 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-indigo-500 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/30" />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="job-location" label="Job Location (location)" required>
                  <div className="relative">
                    <MapPin
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="job-location"
                      name="location"
                      defaultValue="New York, USA"
                      required
                      className={`${fieldClassName} pl-9`}
                    />
                  </div>
                </FormField>

                <FormField id="application-deadline" label="Application Deadline (deadline)">
                  <div className="relative">
                    <CalendarDays
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="application-deadline"
                      name="deadline"
                      type="date"
                      defaultValue="2025-05-30"
                      className={`${fieldClassName} pl-9`}
                    />
                  </div>
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField id="min-salary" label="Min Salary / Rate">
                  <div className="relative">
                    <Euro
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="min-salary"
                      name="salaryMin"
                      type="number"
                      min="0"
                      defaultValue="25"
                      className={`${fieldClassName} pl-9`}
                    />
                  </div>
                </FormField>

                <FormField id="max-salary" label="Max Salary / Rate">
                  <div className="relative">
                    <Euro
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                    />
                    <Input
                      id="max-salary"
                      name="salaryMax"
                      type="number"
                      min="0"
                      defaultValue="40"
                      className={`${fieldClassName} pl-9`}
                    />
                  </div>
                </FormField>

                <FormField id="salary-frequency" label="Frequency">
                  <SelectField id="salary-frequency" name="salaryFrequency" defaultValue="hour">
                    <option value="hour">per hour</option>
                    <option value="month">per month</option>
                    <option value="year">per year</option>
                  </SelectField>
                </FormField>
              </div>
            </CardContent>
          </Card>

          <Card className="gap-0 rounded-2xl border border-slate-200/80 bg-white py-0 text-slate-900 shadow-sm shadow-slate-200/50 ring-0">
            <CardHeader className="px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
              <h2 className="flex items-center gap-3 text-sm font-semibold text-slate-800">
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-emerald-50 text-[10px] font-bold text-emerald-600 ring-1 ring-emerald-100">03</span>
                Responsibilities &amp; Requirements
              </h2>
            </CardHeader>
            <CardContent className="space-y-4 px-4 pb-5 sm:px-5">
              <FormField id="responsibilities" label="Key Responsibilities" required>
                <textarea
                  id="responsibilities"
                  name="responsibilities"
                  required
                  rows={4}
                  defaultValue="Showcase your commitment to delivering exceptional user interfaces and digital experiences. You will collaborate directly with systems designers and backend engineers to craft responsive, micro-interaction rich products."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-3 text-xs leading-relaxed text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus-visible:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400/20"
                />
              </FormField>

              <FormField id="qualifications" label="Qualifications &amp; Requirements" required>
                <textarea
                  id="qualifications"
                  name="qualifications"
                  required
                  rows={4}
                  defaultValue={"• 3+ years of experience with React, TypeScript, and modern state architectures\n• Solid understanding of DOM performance and component-driven designs\n• Experience partnering closely with product teams and UI/UX designers"}
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-3 text-xs leading-relaxed text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus-visible:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-400/20"
                />
              </FormField>
            </CardContent>
          </Card>
        </form>
      </div>
    </main>
  )
}

export default NewJobPage
