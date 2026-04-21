import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";

        await signOut({
          redirectTo: "/sign-in",
        });
      }}
    >
      <Button className="h-10 rounded-full px-5" type="submit" variant="outline">
        Sign out
      </Button>
    </form>
  );
}
