import OperatorStats from "@/components/dashboard/OperatorStats";
import { requireRole } from "@/lib/session";

export default async function OperatorPage() {
  const user = await requireRole("operator");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Overview</h1>
      {!user.isVerified && (
        <p className="rounded-lg border border-amber-400 bg-amber-50 p-4 text-amber-900">
          Your account is waiting for admin verification. You can create batches after you are verified.
        </p>
      )}
      <OperatorStats />
    </div>
  );
}