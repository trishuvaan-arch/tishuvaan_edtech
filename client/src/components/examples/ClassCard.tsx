import { ClassCard } from "../ClassCard";

export default function ClassCardExample() {
  return (
    <div className="max-w-md">
      <ClassCard
        id="1"
        title="Introduction to React Hooks"
        course="Web Development"
        startTime="2025-12-04T10:00:00"
        endTime="2025-12-04T11:30:00"
        meetLink="https://meet.google.com/abc-defg-hij"
        isUpcoming={true}
      />
    </div>
  );
}
