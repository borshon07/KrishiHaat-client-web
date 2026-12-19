import { requireRole } from "@/lib/session";

export default async function PaymentLayout({ children }: { children: React.ReactNode }) {
  await requireRole("user");
  return <>{children}</>;
}