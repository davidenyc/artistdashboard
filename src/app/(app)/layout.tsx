import { AppShell } from "@/components/app-shell";
import { requireAdminSession } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminSession();

  return <AppShell>{children}</AppShell>;
}
