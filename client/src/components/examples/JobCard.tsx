import { JobCard } from "../JobCard";

export default function JobCardExample() {
  return (
    <div className="max-w-md">
      <JobCard
        id="1"
        title="Frontend Developer Internship"
        description="Looking for talented frontend developers with React experience. Great opportunity to work with a dynamic team on cutting-edge projects."

        createdAt="2025-12-01T10:00:00"
      />
    </div>
  );
}
