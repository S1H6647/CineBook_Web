import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "../_components/auth-heading";
import { AuthShell } from "../_components/auth-shell";
import { RegisterForm } from "./_components/register-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function RegisterPage() {
  return (
    <AuthShell showPosters>
      <AuthHeading
        title="Create your account"
        subtitle="Book seats in seconds and keep every ticket in one place."
      />
      <RegisterForm />
      <p className="text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
