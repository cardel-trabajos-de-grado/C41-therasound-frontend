import { headers } from "next/headers";

export async function getAuth() {
  const headersList = await headers();
  const authData = headersList.get("x-auth-data");
  return authData ? JSON.parse(authData) : null;
}
