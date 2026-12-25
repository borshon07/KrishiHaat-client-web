import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Props = {
  head: string[];
  rows?: { key: string; cells: React.ReactNode[] }[];
  error?: string;
  empty: React.ReactNode;
};

export default function DataTable({ head, rows, error, empty }: Props) {
  if (error) return <p className="rounded-xl border border-destructive/40 p-6 text-center text-destructive">{error}</p>;
  if (!rows) return <div className="h-40 animate-pulse rounded-xl bg-muted" />;
  if (!rows.length)
    return <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{empty}</div>;

  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-soft md:block">
        <Table>
          <TableHeader className="bg-secondary">
            <TableRow>
              {head.map((h) => <TableHead key={h} className="px-4 text-secondary-foreground">{h}</TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.key}>
                {r.cells.map((c, i) => <TableCell key={head[i]} className="px-4 py-3">{c}</TableCell>)}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="space-y-3 md:hidden">
        {rows.map((r) => (
          <dl key={r.key} className="space-y-2 rounded-xl border bg-card p-4 text-sm shadow-soft">
            {r.cells.map((c, i) => (
              <div key={head[i]} className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">{head[i]}</dt>
                <dd className="min-w-0 text-right break-words">{c}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </>
  );
}