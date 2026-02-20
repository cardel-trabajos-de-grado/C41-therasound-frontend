import { logOut } from "@/lib/session";

export async function GET() {
  return logOut();
}
