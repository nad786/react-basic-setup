import { type MenuItem } from "../interfaces/Menu";

export const MENU: MenuItem[] = [
  {
    label: "Dashboard",
    path: "/",
    roles: ["admin", "user"],
  },
  {
    label: "Manage Users",
    path: "/admin/users",
    roles: ["admin"],
  },
  {
    label: "Profile",
    path: "/profile",
    roles: ["admin", "user"],
  },
];
