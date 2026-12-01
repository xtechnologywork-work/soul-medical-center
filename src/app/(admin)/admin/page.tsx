import { isAdmin } from "@/lib/auth";
import { listBookings } from "@/lib/db";
import { Dashboard } from "./Dashboard";
import { Login } from "./Login";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <Login />;
  return <Dashboard initial={listBookings()} />;
}
