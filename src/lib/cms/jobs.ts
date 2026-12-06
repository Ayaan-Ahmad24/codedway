type JobApplicationState = {
  _status?: 'draft' | 'published' | null
  applicationDeadline?: string | null
  jobStatus?: 'closed' | 'open' | null
}

export function isJobAcceptingApplications(
  job: JobApplicationState,
  now: Date = new Date(),
) {
  if (job._status !== 'published' || job.jobStatus !== 'open') return false
  if (!job.applicationDeadline) return false

  const deadline = new Date(job.applicationDeadline).getTime()
  return Number.isFinite(deadline) && deadline >= now.getTime()
}
