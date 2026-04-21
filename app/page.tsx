import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/auth/routes";

export default async function Page() {
  const session = await auth();

  if (!session?.user) {
    redirect("/sign-in");
  }

  redirect(DEFAULT_LOGIN_REDIRECT);
}
