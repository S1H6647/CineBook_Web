"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { setDemoUser } from "../../../_lib/demo-session";
import { AuthButton } from "../../_components/auth-button";
import { FormStatus } from "../../_components/form-status";
import { PasswordField } from "../../_components/password-field";
import { TextField } from "../../_components/text-field";
import { RegisterSchema } from "../_schemas/register.schema";

const resolver = classValidatorResolver(RegisterSchema);

export function RegisterForm() {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver,
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    // Demo mode: account is stored locally and the user is sent to booking.
    setDemoUser(data.email);
    setStatus("Account created");
    router.push("/book/the-batman");
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {status && <FormStatus>{status}</FormStatus>}

      <TextField
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register("fullName")}
      />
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
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordField
        label="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <p className="text-xs leading-4 text-muted">
        Use at least 8 characters with a number, an uppercase letter and a symbol.
      </p>

      <AuthButton type="submit" disabled={isSubmitting} className="h-11">
        {isSubmitting ? "Creating account…" : "Create account"}
      </AuthButton>
    </form>
  );
}
