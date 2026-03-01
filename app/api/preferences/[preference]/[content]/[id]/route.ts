import { env } from "@/lib/env";
import { getUserToken, invalidateUserCache } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

interface UpdatePreferencesContext {
  params: Promise<{
    preference: string;
    content: string;
    id: string;
  }>;
}
export async function PATCH(_: NextRequest, { params }: UpdatePreferencesContext) {
  const { preference, content, id } = await params;

  const validPreferences = ["likes", "dislikes"];
  const validContent = ["artists", "genres", "songs"];

  if (!validPreferences.includes(preference) || !validContent.includes(content)) {
    return new NextResponse("Invalid preference or content type", { status: 400 });
  }

  const token = await getUserToken();

  if (!token) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_API_URL}/user/preferences/${preference}/${content}/${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();
    invalidateUserCache();
    return NextResponse.json(data, { status: response.status });
  } catch (error: unknown) {
    console.error("Error updating preferences: ", error);
    return new NextResponse(
      error instanceof Error ? error.message : "Unknown error occurred",
      { status: 500 }
    );
  }
}
