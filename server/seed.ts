import { db } from "./db";
import { users, classes, jobs } from "@shared/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  const adminPassword = await bcrypt.hash("admin123", 10);
  const studentPassword = await bcrypt.hash("student123", 10);

  await db.insert(users).values([
    {
      name: "Admin User",
      email: "admin@trishuvaan.com",
      password: adminPassword,
      role: "admin",
    },
    {
      name: "John Student",
      email: "student@trishuvaan.com",
      password: studentPassword,
      role: "student",
      courses: ["Web Development"],
    },
    {
      name: "Sarah Williams",
      email: "sarah@example.com",
      password: studentPassword,
      role: "student",
      courses: ["Data Science"],
    },
    {
      name: "Mike Johnson",
      email: "mike@example.com",
      password: studentPassword,
      role: "student",
      courses: ["Mobile Development"],
    },
  ]).onConflictDoNothing();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(14, 0, 0, 0);

  const twoDays = new Date();
  twoDays.setDate(twoDays.getDate() + 2);
  twoDays.setHours(11, 0, 0, 0);

  await db.insert(classes).values([
    {
      title: "Introduction to React",
      instructor: "Prof. Smith",
      date: tomorrow,
      duration: "2 hours",
      meetLink: "https://meet.google.com/abc-defg-hij",
      description: "Learn the fundamentals of React including components, props, and state management.",
      course: "Web Development",
    },
    {
      title: "Data Visualization with Python",
      instructor: "Dr. Johnson",
      date: twoDays,
      duration: "1.5 hours",
      meetLink: "https://meet.google.com/xyz-uvwx-rst",
      description: "Master data visualization techniques using matplotlib and seaborn.",
      course: "Data Science",
    },
    {
      title: "Mobile UI/UX Design Principles",
      instructor: "Prof. Davis",
      date: nextWeek,
      duration: "2 hours",
      meetLink: "https://meet.google.com/mob-uiux-123",
      description: "Learn essential design principles for creating intuitive mobile applications.",
      course: "Mobile Development",
    },
  ]).onConflictDoNothing();

  await db.insert(jobs).values([
    {
      title: "Junior React Developer",
      company: "TechCorp Inc.",
      location: "Remote",
      type: "Full-time",
      salary: "$60,000 - $80,000",
      description: "We are looking for a passionate React developer to join our growing team.",
      requirements: "1+ years of React experience, JavaScript proficiency, Git knowledge",
      applicationLink: "https://example.com/apply/react-dev",
      isNotice: false,
    },
    {
      title: "Data Science Intern",
      company: "Analytics Pro",
      location: "New York, NY",
      type: "Internship",
      salary: "$25/hour",
      description: "Join our data science team and work on real-world projects.",
      requirements: "Python, pandas, SQL basics, pursuing degree in CS or related field",
      applicationLink: "https://example.com/apply/ds-intern",
      isNotice: false,
    },
    {
      title: "Campus Placement Drive - Google",
      company: "Trishuvaan EdTech",
      location: "Campus",
      type: "Notice",
      description: "Google will be visiting our campus for recruitment. All final year students are eligible to participate.",
      requirements: "Minimum 7.0 CGPA, No active backlogs",
      isNotice: true,
    },
    {
      title: "Mobile App Development Workshop",
      company: "Trishuvaan EdTech",
      location: "Online",
      type: "Notice",
      description: "Free workshop on React Native development. Certificate will be provided upon completion.",
      isNotice: true,
    },
  ]).onConflictDoNothing();

  console.log("Database seeded successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
