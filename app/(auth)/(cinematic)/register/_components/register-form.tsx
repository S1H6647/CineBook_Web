"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { setDemoUser } from "../../../../_lib/demo-session";
import { AuthButton, authInlineLink } from "../../_components/auth-button";
import { AuthFormContainer } from "../../_components/auth-form-container";
import { AuthInput } from "../../_components/auth-input";
import { RegisterSchema } from "../_schemas/register.schema";

const resolver = classValidatorResolver(RegisterSchema);

export function RegisterForm() {
  const router = useRouter();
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
    router.push("/book/the-batman");
  });

  return (
    <AuthFormContainer
      title="Create your account"
      subtitle="Book seats in seconds and keep every ticket in one place."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className={authInlineLink}>
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="mt-5 flex flex-col gap-[18px] lg:mt-7 lg:gap-[18px]">
        <AuthInput
          label="Full name"
          icon="name"
          type="text"
          placeholder="Your full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName")}
        />

        <AuthInput
          label="Email"
          icon="email"
          type="email"
          inputMode="email"
          placeholder="you@example.com"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          error={errors.email?.message}
          {...register("email")}
        />

        <AuthInput
          label="Password"
          icon="lock"
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          hint="Use at least 8 characters with a number, an uppercase letter and a symbol."
          error={errors.password?.message}
          {...register("password")}
        />

        <AuthInput
          label="Confirm password"
          icon="lock"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <AuthButton type="submit" loading={isSubmitting} loadingLabel="Creating account…">
          Create account
        </AuthButton>
      </form>
    </AuthFormContainer>
  );
}
