import { Types } from "mongoose";
import { NextResponse } from "next/server";

import { auth } from "@/auth";

export async function getCurrentUserId() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId || !Types.ObjectId.isValid(userId)) {
    return null;
  }

  return userId;
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
