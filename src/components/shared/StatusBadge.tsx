const colors: Record<string, string> = {
  open: "bg-green-100 text-green-800",
  confirmed: "bg-green-100 text-green-800",
  paid: "bg-green-100 text-green-800",
  valid: "bg-green-100 text-green-800",
  dispatched: "bg-blue-100 text-blue-800",
  delivered: "bg-purple-100 text-purple-800",
  cancelled: "bg-red-100 text-red-800",
  failed: "bg-red-100 text-red-800",
  refund_pending: "bg-amber-100 text-amber-800",
};

export default function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs capitalize ${
        colors[normalized] ?? "bg-gray-200 text-gray-700"
      }`}
    >
      {normalized.replace("_", " ")}
    </span>
  );
}
