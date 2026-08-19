const API_URL = "https://himalayas.app/jobs/api";

export async function getJobs() {
  try {
    const response = await fetch(
      `${API_URL}?limit=20&offset=0`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    return data.jobs || [];
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    return [];
  }
}

export function formatJob(job, index) {
  const locations =
    job.locationRestrictions
      ?.map((location) => location.name)
      .join(", ") || "Remote";

  const categories =
    job.categories?.length
      ? job.categories.join(", ")
      : "Technology";

  let salary = "Salary not specified";

  if (job.minSalary && job.maxSalary) {
    salary = `${job.currency || ""} ${job.minSalary.toLocaleString()} – ${job.maxSalary.toLocaleString()}`;
  }

  return {
    id: String(index + 1),

    originalId:
      job.guid ||
      job.id ||
      String(index + 1),

    company:
      job.companyName || "Unknown Company",

    title:
      job.title || "Untitled Job",

    location:
      locations,

    type:
      job.employmentType || "Full Time",

    salary,

    category:
      categories,

    description:
      job.description ||
      job.excerpt ||
      "No description available.",

    applicationLink:
      job.applicationLink || "",

    logo:
      job.companyLogo || ""
  };
}