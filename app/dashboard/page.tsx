// app/dashboard/page.tsx

import { cookies } from "next/headers";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    return (
      <div>No token found! (This should not happen due to middleware)</div>
    );
  }

  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}
