import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Pencil, Trash2, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student";
  courses?: string[];
}

interface UserTableProps {
  users: User[];
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-3" data-testid="user-table">
      <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 text-sm font-medium text-muted-foreground">
        <div className="col-span-4">User</div>
        <div className="col-span-3">Email</div>
        <div className="col-span-2">Role</div>
        <div className="col-span-2">Course</div>
        <div className="col-span-1">Actions</div>
      </div>

      {users.map((user) => (
        <Card key={user.id} className="p-4" data-testid={`user-row-${user.id}`}>
          <div className="md:grid md:grid-cols-12 gap-4 items-center">
            <div className="col-span-4 flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-sm">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium">{user.name}</span>
            </div>

            <div className="col-span-3 text-sm text-muted-foreground mt-2 md:mt-0">
              <span className="md:hidden font-medium text-foreground">Email: </span>
              {user.email}
            </div>

            <div className="col-span-2 mt-2 md:mt-0">
              <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                {user.role}
              </Badge>
            </div>

            <div className="col-span-2 text-sm text-muted-foreground mt-2 md:mt-0">
              {user.courses?.join(", ") || "-"}
            </div>

            <div className="col-span-1 flex justify-end mt-3 md:mt-0">
              <div className="hidden md:flex gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onEdit?.(user)}
                  data-testid={`button-edit-user-${user.id}`}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onDelete?.(user)}
                  data-testid={`button-delete-user-${user.id}`}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>

              <div className="md:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="ghost">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit?.(user)}>
                      <Pencil className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete?.(user)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
