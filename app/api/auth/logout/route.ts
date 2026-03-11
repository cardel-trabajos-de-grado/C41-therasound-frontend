import { logOut } from "@/lib/session";
import { redirect } from "next/navigation";

export async function GET() {
  await logOut();
  redirect("/login");
}
