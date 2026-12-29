/**
 * "Study Permit Shares by Citizenship" 3D bar chart with flags.
 * Rendered as static SVG on the server (no JavaScript in the browser).
 * Bar heights include a fixed base so small values stay visible; compare using the labelled percentages.
 */
type Row = [name: string, value: number, color: string];

const DATA: Row[] = [
  ["India", 19.7, "#FF7F3F"],
  ["China", 12.9, "#F23A44"],
  ["Nigeria", 6.4, "#1E9966"],
  ["Philippines", 4.4, "#D32F40"],
  ["Ukraine", 3.8, "#FFD700"],
  ["South Korea", 2.8, "#F4F4F4"],
  ["Vietnam", 2.7, "#DA251D"],
  ["Iran", 2.2, "#D90000"],
  ["Bangladesh", 1.6, "#006A4E"],
  ["Algeria", 1.5, "#F8F8F8"],
  ["Morocco", 1.3, "#C1272D"],
  ["Ghana", 1.1, "#006B3F"],
  ["Pakistan", 1, "#01411C"],
  ["Nepal", 0.9, "#9B4B8E"],
  ["United Arab Emirates", 0.05, "#B22234"],
];

const T = (t: string, x: number, y: number, s: number, f: string, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${extra}>${t}</text>`;
const R = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const tri = (f: string, g: string, b: string) => R(0, 0, 60, 13.4, f) + R(0, 13.4, 60, 13.3, g) + R(0, 26.7, 60, 13.3, b);

const FLAGS: Record<string, string> = {
  India: tri("#FF9933", "#fff", "#138808") + '<circle cx="30" cy="20" r="5" fill="none" stroke="#000080" stroke-width="1.2"/>',
  China: R(0, 0, 60, 40, "#DE2910") + T("★", 11, 17, 15, "#FFDE00"),
  Nigeria: R(0, 0, 60, 40, "#008751") + R(20, 0, 20, 40, "#fff"),
  Philippines:
    R(0, 0, 60, 20, "#0038A8") + R(0, 20, 60, 20, "#CE1126") + '<polygon points="0,0 32,20 0,40" fill="#fff"/><circle cx="9" cy="20" r="4.5" fill="#FCD116"/>',
  Ukraine: R(0, 0, 60, 20, "#0057B7") + R(0, 20, 60, 20, "#FFD700"),
  "South Korea": R(0, 0, 60, 40, "#fff") + '<path d="M21 20a9 9 0 0 1 18 0z" fill="#CD2E3A"/><path d="M21 20a9 9 0 0 0 18 0z" fill="#0047A0"/>',
  Vietnam: R(0, 0, 60, 40, "#DA251D") + T("★", 30, 31, 28, "#FFFF00"),
  Iran: tri("#239F40", "#fff", "#DA0000"),
  Bangladesh: R(0, 0, 60, 40, "#006A4E") + '<circle cx="27" cy="20" r="11" fill="#F42A41"/>',
  Algeria:
    R(0, 0, 30, 40, "#006233") + R(30, 0, 30, 40, "#fff") + '<circle cx="30" cy="20" r="10" fill="#D21034"/><circle cx="33.5" cy="20" r="8.2" fill="#fff"/>' + T("★", 34, 25, 12, "#D21034"),
  Morocco: R(0, 0, 60, 40, "#C1272D") + T("☆", 30, 31, 28, "#006233", 'stroke="#006233" stroke-width="1"'),
  Ghana: tri("#CE1126", "#FCD116", "#006B3F") + T("★", 30, 25, 14, "#000"),
  Pakistan:
    R(0, 0, 15, 40, "#fff") + R(15, 0, 45, 40, "#01411C") + '<circle cx="38" cy="20" r="9" fill="#fff"/><circle cx="41" cy="18" r="8" fill="#01411C"/>' + T("★", 47, 17, 9, "#fff"),
  Nepal: R(0, 0, 60, 40, "#F4EAF2") + '<polygon points="10,2 46,22 26,22 44,38 10,38" fill="#DC143C" stroke="#003893" stroke-width="2.5"/>',
  "United Arab Emirates": R(0, 0, 60, 40, "#fff") + R(15, 0, 45, 13.4, "#00732F") + R(15, 26.7, 45, 13.3, "#000") + R(0, 0, 15, 40, "#EF3340"),
};

function buildSvg() {
  const base = 530, w = 52, dx = 11, dy = 7, step = 1120 / DATA.length;
  let s = `<line x1="30" x2="1170" y1="${base}" y2="${base}" stroke="#e3e8f0" stroke-width="2"/>`;
  DATA.forEach(([n, v, c], i) => {
    const x = 40 + i * step + (step - w - dx) / 2, h = 66 + v * 21, y = base - h;
    const top = `${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}`;
    const side = `${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${base - dy} ${x + w},${base}`;
    s += `<g><polygon points="${top}" fill="${c}"/><polygon points="${top}" fill="#fff" opacity=".28"/>`;
    s += `<polygon points="${side}" fill="${c}"/><polygon points="${side}" fill="#000" opacity=".28"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity=".06"/>`;
    s += `<svg x="${x}" y="${y}" width="${w}" height="36" viewBox="0 0 60 40" preserveAspectRatio="none">${FLAGS[n]}</svg>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-opacity=".12"/>`;
    s += `<text x="${x + (w + dx) / 2}" y="${y - dy - 8}" text-anchor="middle" font-size="15" font-weight="700" fill="#1b2a49">${Number.isInteger(v) ? v.toFixed(1) : v}%</text>`;
    const words = n === "United Arab Emirates" ? ["United Arab", "Emirates"] : [n];
    words.forEach((t, j) => {
      s += `<text x="${x + (w + dx) / 2}" y="${base + 24 + j * 15}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#5b6780">${t}</text>`;
    });
    s += "</g>";
  });
  return s;
}

/** Phone version: horizontal 3D bars that fit a 360px-wide screen without sideways scrolling. */
function buildMobileSvg() {
  const lx = 112, row = 34, h = 20, dx = 6, dy = 5, scale = 7.6, minLen = 30;
  let s = `<line x1="${lx}" x2="${lx}" y1="4" y2="${12 + DATA.length * row}" stroke="#e3e8f0" stroke-width="1.5"/>`;
  DATA.forEach(([n, v, c], i) => {
    const y = 12 + i * row, x = lx, L = minLen + v * scale;
    const top = `${x},${y} ${x + dx},${y - dy} ${x + L + dx},${y - dy} ${x + L},${y}`;
    const side = `${x + L},${y} ${x + L + dx},${y - dy} ${x + L + dx},${y + h - dy} ${x + L},${y + h}`;
    s += `<g><polygon points="${top}" fill="${c}"/><polygon points="${top}" fill="#fff" opacity=".28"/>`;
    s += `<polygon points="${side}" fill="${c}"/><polygon points="${side}" fill="#000" opacity=".28"/>`;
    s += `<rect x="${x}" y="${y}" width="${L}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${L}" height="${h}" fill="#000" opacity=".06"/>`;
    s += `<svg x="${x}" y="${y}" width="28" height="${h}" viewBox="0 0 60 40" preserveAspectRatio="none">${FLAGS[n]}</svg>`;
    s += `<rect x="${x}" y="${y}" width="${L}" height="${h}" fill="none" stroke="#000" stroke-opacity=".12"/>`;
    const label = n === "United Arab Emirates" ? "UAE" : n;
    s += `<text x="${lx - 8}" y="${y + h / 2 + 4.5}" text-anchor="end" font-size="13" font-weight="600" fill="#5b6780">${label}</text>`;
    s += `<text x="${x + L + dx + 6}" y="${y + h / 2 + 4.5}" font-size="13" font-weight="700" fill="#1b2a49">${Number.isInteger(v) ? v.toFixed(1) : v}%</text>`;
    s += "</g>";
  });
  return s;
}

const SVG = buildSvg();
const MOBILE_SVG = buildMobileSvg();
const MOBILE_H = 12 + DATA.length * 34;

const LABEL =
  "Bar chart of study permit shares by citizenship: India 19.7%, China 12.9%, Nigeria 6.4%, Philippines 4.4%, Ukraine 3.8%, South Korea 2.8%, Vietnam 2.7%, Iran 2.2%, Bangladesh 1.6%, Algeria 1.5%, Morocco 1.3%, Ghana 1.1%, Pakistan 1.0%, Nepal 0.9%, United Arab Emirates 0.05%.";

export function StudyPermitSharesChart({ caption }: { caption?: string }) {
  return (
    <figure className="not-prose my-10">
      <h4 className="text-center text-xl leading-snug font-bold text-ink sm:text-3xl">Study Permit Shares by Citizenship</h4>
      <p className="mt-1 text-center text-sm text-slate">Top 15 countries of citizenship, share of total study permits</p>
      <svg
        viewBox={`0 0 360 ${MOBILE_H}`}
        role="img"
        aria-label={LABEL}
        className="mx-auto mt-5 block h-auto w-full max-w-[420px] sm:hidden"
        dangerouslySetInnerHTML={{ __html: MOBILE_SVG }}
      />
      <div className="mt-4 hidden overflow-x-auto sm:block" tabIndex={0} aria-label="Bar chart (scroll sideways on small screens)">
        <svg
          viewBox="0 0 1200 600"
          role="img"
          aria-label={LABEL}
          className="block h-auto w-full min-w-[760px]"
          dangerouslySetInnerHTML={{ __html: SVG }}
        />
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-slate">{caption}</figcaption>}
      {/* TODO: add the data source and year (the provided chart had "Source: add source and year here") */}
    </figure>
  );
}
