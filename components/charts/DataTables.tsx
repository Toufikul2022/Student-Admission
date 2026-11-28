import type { CSSProperties, ReactNode } from "react";

/**
 * Styled data tables (from CanEdu_Data_Tables.html): dark gradient header with
 * coloured underlines, a colour band per row, zebra stripes and bold highlights.
 * Real HTML tables, so they are readable by screen readers and search engines.
 */
const fmt = (n: number) => n.toLocaleString("en-US");
const UNDERLINES = ["#a07cf0", "#3cc9e6", "#2fd6b4"];

function DataTable({
  title,
  headers,
  rows,
  note,
}: {
  title: string;
  headers: [string, string, string];
  rows: { color: string; cells: [ReactNode, ReactNode, ReactNode]; bold: [boolean, boolean, boolean]; numeric: [boolean, boolean, boolean] }[];
  note?: string;
}) {
  return (
    <figure className="not-prose my-10">
      <h4 className="mb-5 text-center text-2xl font-bold text-ink sm:text-3xl">{title}</h4>
      <div className="data-table-wrap" tabIndex={0}>
        <table className="data-table">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={h} scope="col" style={{ "--u": UNDERLINES[i] } as CSSProperties}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} style={{ "--c": r.color } as CSSProperties}>
                <th scope="row">{r.cells[0]}</th>
                {r.cells.slice(1).map((cell, j) => (
                  <td key={j} className={[r.numeric[j + 1] ? "n" : "", r.bold[j + 1] ? "b" : ""].join(" ").trim() || undefined}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <figcaption className="mt-3 text-center text-sm text-slate">{note}</figcaption>}
    </figure>
  );
}

const P = { ON: "#1AA08C", BC: "#B8387F", QC: "#7C6BC6", AB: "#8DB63C", MB: "#F5A02E" } as const;
const UNIVERSITIES: [string, string, number, keyof typeof P, boolean?][] = [
  ["University of Toronto", "Ontario", 29367, "ON", true],
  ["University of British Columbia*", "British Columbia", 14799, "BC", true],
  ["Université de Montréal", "Quebec", 12141, "QC", true],
  ["McGill University", "Quebec", 10929, "QC"],
  ["University of Ottawa", "Ontario", 9528, "ON"],
  ["York University", "Ontario", 8745, "ON"],
  ["University of Alberta", "Alberta", 8325, "AB"],
  ["University of Waterloo", "Ontario", 7626, "ON"],
  ["Concordia University", "Quebec", 7320, "QC"],
  ["Thompson Rivers University", "British Columbia", 7203, "BC"],
  ["University of Manitoba", "Manitoba", 6690, "MB"],
  ["University of Calgary", "Alberta", 6477, "AB"],
  ["McMaster University", "Ontario", 5937, "ON"],
  ["Université Laval", "Quebec", 5838, "QC"],
  ["Simon Fraser University", "British Columbia", 5826, "BC"],
];

// [field, men, women, colour, bold: 0 none, 1 men, 2 women, 3 both]
const FIELDS: [ReactNode, number, number, string, 0 | 1 | 2 | 3][] = [
  ["Business and administration", 58917, 54678, "#B8387F", 3],
  [<>Mathematics and computer<br />and information sciences</>, 23421, 12882, "#8DB63C", 0],
  ["Engineering and engineering technology", 20697, 7308, "#3B7DDD", 1],
  ["Social and behavioural sciences", 6189, 14364, "#F5A02E", 0],
  ["Health care", 5322, 14421, "#1AA08C", 2],
  [<>Trades, services, natural<br />resources and conservation</>, 9102, 7812, "#1A9DB8", 0],
  ["Arts and humanities", 5169, 6222, "#F28C3C", 0],
  ["Science and science technology", 4029, 5577, "#E6B800", 0],
  ["Education and teaching", 426, 1572, "#6C84CC", 0],
  ["Legal professions and studies", 561, 918, "#B8387F", 0],
];

export function UniversitiesTable({ note }: { note?: string }) {
  return (
    <DataTable
      title="Canada’s top universities by international enrolment"
      headers={["University", "Province", "Enrolments"]}
      note={note}
      rows={UNIVERSITIES.map(([name, prov, n, code, bold]) => ({
        color: P[code],
        cells: [name, prov, fmt(n)],
        bold: [false, false, !!bold],
        numeric: [false, false, true],
      }))}
    />
  );
}

export function FieldsTable({ note }: { note?: string }) {
  return (
    <DataTable
      title="International graduates by field"
      headers={["Field of study", "Men", "Women"]}
      note={note}
      rows={FIELDS.map(([name, men, women, color, b]) => ({
        color,
        cells: [name, fmt(men), fmt(women)],
        bold: [false, b === 1 || b === 3, b === 2 || b === 3],
        numeric: [false, true, true],
      }))}
    />
  );
}
