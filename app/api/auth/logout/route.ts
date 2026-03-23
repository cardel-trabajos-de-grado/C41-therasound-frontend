import { logOut } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const res = NextResponse.redirect("/login");
  logOut(res);

  return res;
}
