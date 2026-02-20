import clsx from "clsx";

export function StyledTable({
  children,
  className = "",
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table className={clsx("w-full border-collapse", className)} {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead className={clsx("border-b border-muted-foreground", className)} {...props}>
      <tr>{children}</tr>
    </thead>
  );
}

export function TableBody({
  children,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props}>{children}</tbody>;
}

interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: React.ReactNode;
  hoverable?: boolean;
}

export function TableRow({
  children,
  hoverable = true,
  className = "",
  ...props
}: TableRowProps) {
  return (
    <tr
      className={clsx(hoverable ? "cursor-pointer rounded hover:bg-card" : "", className)}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHeadCell({
  children,
  className = "",
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={clsx(
        "px-4 py-2 text-left text-sm font-semibold text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({
  children,
  className = "",
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={clsx("p-4", className)} {...props}>
      {children}
    </td>
  );
}
