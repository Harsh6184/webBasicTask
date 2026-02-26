type UserRole = "admin" | "editor" | "viewer";

type User = {
  name: string;
  role: UserRole;
};

function getPermissions(user: User): string[] {
  switch (user.role) {
    case "admin":
      return ["create", "read", "update", "delete"];
    case "editor":
      return ["read", "update"];
    case "viewer":
      return ["read"];
    default:
      return [];
  }
}

const user1: User = { name: "Ali", role: "admin" };
console.log(getPermissions(user1));