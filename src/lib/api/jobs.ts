

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export const getJobs = async (query = "") => {
  const res = await fetch(`${BASE_URL}/jobs${query}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch jobs");
  }

  return res.json();
};

export const getJobById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/jobs/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  return res.json();
};
