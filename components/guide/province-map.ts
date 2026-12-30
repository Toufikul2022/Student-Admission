/** Tile map of Canada for ProvinceExplorer: two-letter code and [column, row] in an 8 × 3 grid. */
export const PROVINCE_MAP: Record<string, { code: string; at: [col: number, row: number] }> = {
  "british-columbia": { code: "BC", at: [1, 2] },
  alberta: { code: "AB", at: [2, 2] },
  saskatchewan: { code: "SK", at: [3, 2] },
  manitoba: { code: "MB", at: [4, 2] },
  ontario: { code: "ON", at: [5, 2] },
  quebec: { code: "QC", at: [6, 2] },
  "new-brunswick": { code: "NB", at: [7, 2] },
  "prince-edward-island": { code: "PE", at: [8, 2] },
  "nova-scotia": { code: "NS", at: [8, 3] },
  "newfoundland-and-labrador": { code: "NL", at: [8, 1] },
};
