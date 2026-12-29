import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "../_components/auth-heading";
import { AuthShell } from "../_components/auth-shell";
import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <AuthShell showPosters>
      <AuthHeading
        title="Welcome back"
        subtitle="Log in to book seats, track movies and plan with friends."
      />
      <LoginForm />
      <p className="text-sm text-muted">
        New to CineBook?{" "}
        <Link
          href="/register"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Register
        </Link>
      </p>
    </AuthShell>
  );
}
