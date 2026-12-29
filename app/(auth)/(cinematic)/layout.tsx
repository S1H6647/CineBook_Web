import { AuthLayout } from "./_components/auth-layout";

export default function CinematicLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
