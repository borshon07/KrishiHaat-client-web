import AddBatchForm from "@/components/dashboard/AddBatchForm";
import { requireRole } from "@/lib/session";

export default async function AddBatchPage() {
  const user = await requireRole("operator");

  if (!user.isVerified) {
    return (
      <p className="rounded-lg border border-amber-400 bg-amber-50 p-4 text-amber-900">
        Your account is waiting for admin verification. You can create batches after you are verified.
      </p>
    );
  }

  return <AddBatchForm name={user.name} email={user.email} farmName={user.farmName ?? ""} />;
}