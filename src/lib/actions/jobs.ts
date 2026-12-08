import type { JobFormData } from "@/app/dashboard/recruiter/jobs/new/page";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const createJob = async (data: JobFormData) => {
    const res = await fetch(`${BASE_URL}/jobs`, {
        method: "POST",
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error(`Could not create job listing (${res.status}).`)
    }

    return res.json();
}

export const updateJob = async (jobId: string, data: JobFormData) => {
    const res = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(jobId)}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error(`Could not update job listing (${res.status}).`)
    }

    return res.json();
}

export const deleteJob = async (jobId: string) => {
    const res = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(jobId)}`, {
        method: "DELETE",
    })

    if (!res.ok) {
        throw new Error(`Could not delete job listing (${res.status}).`)
    }

    if (res.status === 204) return
    return res.json()
}