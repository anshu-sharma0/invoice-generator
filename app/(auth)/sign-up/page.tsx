import { AuthForm } from "@/components/auth/auth-form";
import { signUpAction } from "@/app/(auth)/actions";

export default function SignUpPage() {
  return (
    <AuthForm
      action={signUpAction}
      description="Create your account to start managing jewellery invoices securely in the cloud."
      fields={[
        {
          autoComplete: "name",
          label: "Full name",
          name: "name",
          placeholder: "Amit Jewellers",
          type: "text",
        },
        {
          autoComplete: "tel",
          label: "Phone number",
          name: "phone",
          placeholder: "+91 9876543210",
          type: "tel",
        },
        {
          autoComplete: "email",
          label: "Email address",
          name: "email",
          placeholder: "owner@shop.com",
          type: "email",
        },
        {
          autoComplete: "new-password",
          label: "Password",
          name: "password",
          placeholder: "Minimum 8 characters",
          type: "password",
        },
      ]}
      footerHref="/sign-in"
      footerLabel="Sign in"
      footerText="Already have an account?"
      pendingLabel="Creating account..."
      submitLabel="Create account"
      title="Create your account"
    />
  );
}
