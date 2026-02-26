"use strict";
function getPermissions(user) {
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
const user1 = { name: "Ali", role: "admin" };
console.log(getPermissions(user1));
