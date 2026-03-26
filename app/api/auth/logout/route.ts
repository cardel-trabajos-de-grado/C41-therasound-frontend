import { env } from "@/lib/env";
import { logOut } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const res = NextResponse.redirect(`${env.NEXT_PUBLIC_APP_URL}/`);
  logOut(res);

  return res;
}
