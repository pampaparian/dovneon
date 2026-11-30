import type { Work } from "@/content/works";

export function Credits({ work }: { work: Work }) {
  const rows = [
    ...(work.client ? [{ role: "Client", name: work.client }] : []),
    ...(work.year ? [{ role: "Year", name: work.year }] : []),
    ...(work.roles.length ? [{ role: "Role", name: work.roles.join(", ") }] : []),
    ...work.credits,
  ];
  if (!rows.length) return null;
  return (
    <dl className="credits">
      {rows.map((row) => (
        <div key={`${row.role}-${row.name}`} className="credit">
          <dt className="label">{row.role}</dt>
          <dd>{row.name}</dd>
        </div>
      ))}
    </dl>
  );
}
