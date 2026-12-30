import type { CSSProperties, ReactNode } from "react";

/**
 * Styled data tables (from CanEdu_Data_Tables.html): dark gradient header with
 * coloured underlines, a colour band per row, zebra stripes and bold highlights.
 * Real HTML tables, so they are readable by screen readers and search engines.
 */
const fmt = (n: number) => n.toLocaleString("en-US");
const UNDERLINES = ["#a07cf0", "#3cc9e6", "#2fd6b4", "#e8c25a"];

export function DataTable({
  title,
  headers,
  rows,
  note,
  label,
  mobile,
  mobileLabels,
}: {
  /** Optional; omit for a table that sits under its own section heading */
  title?: string;
  headers: string[];
  rows: { color: string; cells: ReactNode[]; bold: boolean[]; numeric: boolean[] }[];
  note?: string;
  /** Accessible name when there is no visible title */
  label?: string;
  /** Phone layout (under 640px): "stack" turns each row into a labelled card, "fit" drops the sideways scroll. Default: scroll sideways. */
  mobile?: "stack" | "stack-grid" | "fit";
  /** Shorter column names on phones: card labels in stack modes, column headings in "fit" mode; defaults to headers */
  mobileLabels?: string[];
}) {
  return (
    <figure className="not-prose my-10">
      {title && <h4 className="mb-5 text-center text-xl leading-snug font-bold text-ink sm:text-3xl">{title}</h4>}
      <div className={mobile ? `data-table-wrap data-table-wrap--${mobile === "stack-grid" ? "stack" : mobile}` : "data-table-wrap"} tabIndex={mobile ? undefined : 0}>
        <table className={mobile === "stack-grid" ? "data-table data-table--stack data-table--grid" : mobile ? `data-table data-table--${mobile}` : "data-table"}>
          {(title || label) && <caption className="sr-only">{title || label}</caption>}
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={h} scope="col" style={{ "--u": UNDERLINES[i] } as CSSProperties}>
                  {mobile === "fit" && mobileLabels?.[i] && mobileLabels[i] !== h ? (
                    <>
                      <span aria-hidden="true" className="sm:hidden">
                        {mobileLabels[i]}
                      </span>
                      <span className="sr-only sm:not-sr-only">{h}</span>
                    </>
                  ) : (
                    h
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} style={{ "--c": r.color } as CSSProperties}>
                <th scope="row">{r.cells[0]}</th>
                {r.cells.slice(1).map((cell, j) => (
                  <td key={j} data-label={(mobileLabels ?? headers)[j + 1]} className={[r.numeric[j + 1] ? "n" : "", r.bold[j + 1] ? "b" : ""].join(" ").trim() || undefined}>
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
      title="International Student Enrollment by University"
      mobile="fit"
      headers={["University", "Province", "Enrolments"]}
      mobileLabels={["University", "Prov.", "Enrolments"]}
      note={note}
      rows={UNIVERSITIES.map(([name, prov, n, code, bold]) => ({
        color: P[code],
        // Phones show the province code so university names have room; screen readers get the full name
        cells: [
          name,
          <span key="p">
            <span aria-hidden="true" className="font-semibold sm:hidden">
              {code}
            </span>
            <span className="sr-only sm:not-sr-only">{prov}</span>
          </span>,
          fmt(n),
        ],
        bold: [false, false, !!bold],
        numeric: [false, false, true],
      }))}
    />
  );
}

export function FieldsTable({ note }: { note?: string }) {
  return (
    <DataTable
      title="International Graduates by Field of Study"
      mobile="fit"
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

const ROW_COLORS = ["#B8387F", "#8DB63C", "#3B7DDD", "#F5A02E", "#1AA08C", "#1A9DB8", "#F28C3C", "#E6B800", "#6C84CC"];
const CITIZENSHIP: [string, number][] = [
  ["India", 51900],
  ["China", 33970],
  ["Nigeria", 16770],
  ["Philippines", 11470],
  ["Ukraine", 9910],
  ["South Korea", 7390],
  ["Vietnam", 7065],
  ["Iran", 5705],
  ["Bangladesh", 4110],
  ["Algeria", 3950],
  ["Morocco", 3365],
  ["Ghana", 2995],
  ["Pakistan", 2715],
  ["Nepal", 2385],
  ["United Arab Emirates", 130],
];

/** Two-column table (from Study_Permit_Holders_by_Citizenship.html). */
export function CitizenshipTable({ note }: { note?: string }) {
  return (
    <DataTable
      title="Study permit holders by citizenship"
      mobile="fit"
      headers={["Country of citizenship", "Study permit holders"]}
      note={note}
      rows={CITIZENSHIP.map(([name, n], i) => ({
        color: ROW_COLORS[i % ROW_COLORS.length],
        cells: [name, fmt(n)],
        bold: [false, i < 2],
        numeric: [false, true],
      }))}
    />
  );
}
