import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "../_components/auth-heading";
import { AuthShell } from "../_components/auth-shell";
import { ForgotPasswordForm } from "./_components/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset password",
};

export default function ForgetPasswordPage() {
  return (
    <AuthShell>
      <AuthHeading
        title="Reset password"
        subtitle="Enter your email and we will send a reset link."
      />
      <ForgotPasswordForm />
      <p className="text-sm text-muted">
        <Link
          href="/login"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Back to log in
        </Link>
      </p>
    </AuthShell>
  );
}
