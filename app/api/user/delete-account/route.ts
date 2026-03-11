import { env } from "@/lib/env";
import { getUserToken, logOut } from "@/lib/session";
import { NextResponse } from "next/server";

export async function DELETE() {
  const token = await getUserToken();
  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return new NextResponse(errorData.message || "Error deleting account", {
        status: response.status,
      });
    }

    await logOut();
    return new NextResponse("Account deleted successfully", { status: 200 });
  } catch (error) {
    console.error("Error deleting account:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
