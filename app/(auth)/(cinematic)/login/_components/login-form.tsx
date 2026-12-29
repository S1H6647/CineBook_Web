"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { setDemoUser } from "../../../../_lib/demo-session";
import { AuthButton, authFocusRing, authInlineLink } from "../../_components/auth-button";
import { AuthFormContainer } from "../../_components/auth-form-container";
import { AuthInput } from "../../_components/auth-input";
import { LoginSchema } from "../_schemas/login.schema";

const resolver = classValidatorResolver(LoginSchema);
const DEMO_EMAIL = "demo@cinebook.com";
const DEMO_PASSWORD = "Demo@1234";

export function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver,
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    // Demo mode: any valid credentials sign in locally, then continue to booking.
    setDemoUser(data.email);
    router.push("/book/the-batman");
  });

  function fillDemo() {
    setValue("email", DEMO_EMAIL, { shouldValidate: true, shouldDirty: true });
    setValue("password", DEMO_PASSWORD, { shouldValidate: true, shouldDirty: true });
  }

  return (
    <AuthFormContainer
      title="Welcome back"
      subtitle="Sign in to book seats and manage your tickets."
      footer={
        <>
          New to CineBook?{" "}
          <Link href="/register" className={authInlineLink}>
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="mt-5 flex flex-col gap-[18px] lg:mt-8 lg:gap-5">
        <AuthInput
          label="Email"
          icon="email"
          type="email"
          inputMode="email"
          placeholder="you@example.com"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          error={errors.email?.message}
          {...register("email")}
        />

        <AuthInput
          label="Password"
          icon="lock"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          labelAction={
            <Link
              href="/forget-password"
              className={`rounded-sm text-sm leading-5 text-[#A1A8B8] underline-offset-4 transition-colors duration-200 hover:text-[#F5F7FA] hover:underline ${authFocusRing}`}
            >
              Forgot password?
            </Link>
          }
          {...register("password")}
        />

        <AuthButton type="submit" loading={isSubmitting} loadingLabel="Signing in…">
          Sign in
        </AuthButton>
      </form>

      <div className="mt-4 flex items-center gap-3 lg:mt-5" aria-hidden>
        <span className="h-px flex-1 bg-white/[0.08]" />
        <span className="text-[13px] leading-none text-[#A1A8B8]">or</span>
        <span className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <Link
        href="/book/the-batman"
        className={`mt-4 inline-flex h-[52px] w-full items-center justify-center rounded-xl border border-white/[0.16] bg-white/[0.02] px-5 text-[16px] font-medium text-[#F5F7FA] transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-white/[0.05] ${authFocusRing}`}
      >
        Continue as guest
      </Link>

      <div className="mt-3 text-center lg:mt-4">
        <button
          type="button"
          onClick={fillDemo}
          className={`rounded-sm text-[13px] leading-5 text-[#8C96AA] underline-offset-4 transition-colors duration-200 hover:text-[#C9D0DD] hover:underline ${authFocusRing}`}
        >
          Fill demo details
        </button>
      </div>
    </AuthFormContainer>
  );
}
