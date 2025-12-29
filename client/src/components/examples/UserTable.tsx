import { UserTable } from "../UserTable";

// todo: remove mock functionality
const mockUsers = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "student" as const, course: "Web Development" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "admin" as const },
  { id: "3", name: "Mike Johnson", email: "mike@example.com", role: "student" as const, course: "Data Science" },
];

export default function UserTableExample() {
  return (
    <UserTable 
      users={mockUsers} 
      onEdit={(user) => console.log("Edit user:", user)}
      onDelete={(user) => console.log("Delete user:", user)}
    />
  );
}
