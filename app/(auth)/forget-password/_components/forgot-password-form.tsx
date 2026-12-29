"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthButton } from "../../_components/auth-button";
import { FormStatus } from "../../_components/form-status";
import { TextField } from "../../_components/text-field";
import { ForgotPasswordSchema } from "../_schemas/forgot-password.schema";

const resolver = classValidatorResolver(ForgotPasswordSchema);

export function ForgotPasswordForm() {
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordSchema>({
    resolver,
    defaultValues: { email: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    // TODO: replace with the reset-password API call. `data` is already trimmed/lowercased.
    console.log("forget-password", data);
    setStatus("Link sent. Check your inbox.");
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <TextField
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <AuthButton type="submit" disabled={isSubmitting} className="h-11">
        {isSubmitting ? "Sending…" : "Send reset link"}
      </AuthButton>

      {status && <FormStatus>{status}</FormStatus>}
    </form>
  );
}
