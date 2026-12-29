"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { setDemoUser } from "../../../_lib/demo-session";
import { AuthButton, authButtonClass } from "../../_components/auth-button";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { TextField } from "../../_components/text-field";
import { LoginSchema } from "../_schemas/login.schema";

const resolver = classValidatorResolver(LoginSchema);
const DEMO_EMAIL = "demo@cinebook.com";
const DEMO_PASSWORD = "Demo@1234";

export function LoginForm() {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver,
    defaultValues: { email: DEMO_EMAIL, password: DEMO_PASSWORD },
  });

  const onSubmit = handleSubmit(async (data) => {
    // Demo mode: any valid credentials sign in; the demo account is pre-filled.
    setDemoUser(data.email);
    setStatus("Logged in");
    router.push("/book/the-batman");
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="rounded-md border border-line bg-surface px-3 py-2 text-xs leading-4 text-muted">
        Demo login pre-filled: <span className="text-ink">{DEMO_EMAIL}</span> /{" "}
        <span className="text-ink">{DEMO_PASSWORD}</span>
      </p>

      {status && <FormStatus>{status}</FormStatus>}

      <TextField
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="flex justify-end">
        <Link
          href="/forget-password"
          className="text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <AuthButton type="submit" disabled={isSubmitting} className="h-11">
        {isSubmitting ? "Logging in…" : "Log in"}
      </AuthButton>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[13px] font-medium text-muted">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <Link
        href="/book/the-batman"
        className={authButtonClass("secondary", "h-11")}
      >
        Continue as guest
      </Link>
    </form>
  );
}
