import { AuthForm } from "@/components/auth/auth-form";
import { signInAction } from "@/app/(auth)/actions";

export default function SignInPage() {
  return (
    <AuthForm
      action={signInAction}
      description="Sign in to access your dashboard, invoice history, and client records."
      fields={[
        {
          autoComplete: "email",
          label: "Email address",
          name: "email",
          placeholder: "owner@shop.com",
          type: "email",
        },
        {
          autoComplete: "current-password",
          label: "Password",
          name: "password",
          placeholder: "Enter your password",
          type: "password",
        },
      ]}
      footerHref="/sign-up"
      footerLabel="Create account"
      footerText="New here?"
      pendingLabel="Signing in..."
      submitLabel="Sign in"
      title="Welcome back"
    />
  );
}
