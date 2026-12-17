import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Props = {
  head: string[];
  rows?: { key: string; cells: React.ReactNode[] }[];
  error?: string;
  empty: string;
};

export default function DataTable({ head, rows, error, empty }: Props) {
  if (error) return <p className="rounded-lg border p-6 text-center text-red-600">{error}</p>;
  if (!rows) return <div className="h-40 animate-pulse rounded-lg bg-muted" />;
  if (!rows.length) {
    return <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>{head.map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.key}>
              {r.cells.map((cell, i) => <TableCell key={head[i]}>{cell}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}