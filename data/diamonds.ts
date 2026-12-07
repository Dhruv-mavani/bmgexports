export type Shape = "Round" | "Oval" | "Pear" | "Heart" | "Radiant" | "Cushion" | "Princess" | "Moval";

/** Every stone is in exactly one of these. They are browsable categories, kept out of the stock number on purpose. */
export type Certification = "certified" | "non-certified";

export type Diamond = {
  /**
   * Permanent stock number: "bmg-" plus a four-digit running number, one counter for every stone whatever its
   * shape ("bmg-0001", "bmg-0002", ...). Shown upper-case ("BMG-0001") and lower-case in URLs.
   * It deliberately says nothing about the stone (no shape, certification or origin), so any of those can be
   * corrected later without the ID changing. Never reuse or renumber one: it may be on an invoice.
   */
  id: string;
  shape: Shape;
  carat: number;
  /** Colour grade. Optional: not every stone has one on record yet. */
  color?: string;
  clarity: string;
  /**
   * Set only when a stone is lab-grown, with how it was grown. Lab-grown stones are always labelled as such
   * on the site. Leave unset when the origin is not confirmed: the site then says nothing about origin.
   */
  labGrown?: "CVD" | "HPHT";
  /** Whether the stone is sold with a grading report. A stone can move category later without its ID changing. */
  certification: Certification;
  /** For certified stones: the lab and, when known, the report number. Shown on the stone's page. */
  certificate?: { lab: string; number?: string };
  /** Not yet supplied for these stones; shown only when present. */
  cut?: string;
  /** Cutting style, when it says more than the shape, e.g. "Cushion Modified Brilliant". */
  cutStyle?: string;
  polish?: string;
  symmetry?: string;
  /** Depth and table, as percentages. */
  depth?: number;
  table?: number;
  measurements?: string;
  /** The owner's own reference from the stock spreadsheet. Not shown on the site. */
  supplierRef?: string;
  /** Face-up photo used on cards. */
  image: string;
  /** Full multi-view sheet used on the detail page, for stones that have one. */
  sheet?: string;
  /** Turntable video shown on the detail page. */
  video?: string;
  featured?: boolean;
  /** Earlier IDs of this stone; their old URLs redirect to the current one. */
  legacyIds?: string[];
};

export const shapes: Shape[] = ["Round", "Oval", "Pear", "Heart", "Radiant", "Cushion", "Princess", "Moval"];

// Photos are real. All figures are the owner's. BMG-0005 onwards come from the owner's stock spreadsheet (bm.xlsx).
export const diamonds: Diamond[] = [
  { id: "bmg-0001", labGrown: "CVD", certification: "non-certified", legacyIds: ["bmg-rad-0001", "bmg-001", "bgm-001"], shape: "Radiant", carat: 1.324, color: "H", clarity: "VS1", image: "/images/radiant-face.jpg", sheet: "/images/radiant-sheet.jpg", featured: true },
  { id: "bmg-0002", labGrown: "CVD", certification: "non-certified", legacyIds: ["bmg-csh-0002", "bmg-002", "bgm-002"], shape: "Cushion", carat: 1.004, color: "J", clarity: "VS2", image: "/images/cushion-face.jpg", sheet: "/images/cushion-sheet.jpg", featured: true },
  { id: "bmg-0003", labGrown: "CVD", certification: "non-certified", legacyIds: ["bmg-ovl-0003", "bmg-003", "bgm-003"], shape: "Oval", carat: 1.563, color: "L", clarity: "VS1", image: "/images/oval-face.jpg", sheet: "/images/oval-sheet.jpg", featured: true },
  {
    id: "bmg-0004",
    legacyIds: ["bmg-prn-0004"],
    shape: "Princess",
    carat: 7,
    clarity: "VS1",
    labGrown: "CVD",
    certification: "non-certified",
    image: "/images/princess-face.jpg",
    sheet: "/images/princess-sheet.jpg",
  },
  { id: "bmg-0005", supplierRef: "S5-9", shape: "Round", carat: 3.06, color: "Fancy Intense Pink", clarity: "VS2", cut: "Ideal", polish: "Excellent", symmetry: "Excellent", depth: 61.4, table: 57, measurements: "9.28 – 9.35 × 5.73 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG741504996" }, image: "/diamonds/bmg-0005.jpg", video: "/diamonds/bmg-0005.mp4" },
  { id: "bmg-0006", supplierRef: "S5-6", shape: "Round", carat: 5.01, color: "Fancy Intense Pink", clarity: "VS1", cut: "Excellent", polish: "Excellent", symmetry: "Excellent", depth: 61.2, table: 58, measurements: "11.04 – 11.13 × 6.77 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG741505001" }, image: "/diamonds/bmg-0006.jpg", video: "/diamonds/bmg-0006.mp4" },
  { id: "bmg-0007", supplierRef: "S5-17", shape: "Round", carat: 3, color: "Fancy Intense Green", clarity: "VS1", cut: "Excellent", polish: "Excellent", symmetry: "Excellent", depth: 61.8, table: 56, measurements: "9.16 – 9.23 × 5.69 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG741524846" }, image: "/diamonds/bmg-0007.jpg", video: "/diamonds/bmg-0007.mp4", featured: true },
  { id: "bmg-0008", supplierRef: "A-11", shape: "Oval", carat: 5.01, color: "Fancy Intense Pink", clarity: "VS2", polish: "Excellent", symmetry: "Excellent", depth: 59.6, table: 62, measurements: "13.65 – 9.65 × 5.75 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG765618128" }, image: "/diamonds/bmg-0008.jpg", video: "/diamonds/bmg-0008.mp4", featured: true },
  { id: "bmg-0009", supplierRef: "S7-2", shape: "Heart", carat: 3.01, color: "Fancy Vivid Blue", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 59, table: 65, measurements: "9.08 – 9.85 × 5.81 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG769653945" }, image: "/diamonds/bmg-0009.jpg", video: "/diamonds/bmg-0009.mp4", featured: true },
  { id: "bmg-0010", supplierRef: "V-1-37", shape: "Round", carat: 3.03, color: "Fancy Vivid Blue", clarity: "VVS2", cut: "Ideal", polish: "Excellent", symmetry: "Excellent", depth: 60.1, table: 60, measurements: "9.33 – 9.36 × 5.62 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG769653946" }, image: "/diamonds/bmg-0010.jpg", video: "/diamonds/bmg-0010.mp4", featured: true },
  { id: "bmg-0011", supplierRef: "A-1-14", shape: "Oval", carat: 3.08, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 63.4, table: 59, measurements: "11.55 – 8.17 × 5.18 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG771625830" }, image: "/diamonds/bmg-0011.jpg", video: "/diamonds/bmg-0011.mp4" },
  { id: "bmg-0012", supplierRef: "A-16", shape: "Radiant", carat: 4.78, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 66.8, table: 63, measurements: "11.81 – 8.34 × 5.57 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG779646470" }, image: "/diamonds/bmg-0012.jpg", video: "/diamonds/bmg-0012.mp4" },
  { id: "bmg-0013", supplierRef: "S5-5", shape: "Round", carat: 3.01, color: "Fancy Intense Pink", clarity: "VS1", cut: "Ideal", polish: "Excellent", symmetry: "Excellent", depth: 62.5, table: 60, measurements: "9.16 – 9.24 × 5.75 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG741505002" }, image: "/diamonds/bmg-0013.jpg", video: "/diamonds/bmg-0013.mp4" },
  { id: "bmg-0014", supplierRef: "A-1A1", shape: "Radiant", carat: 3.21, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 66.5, table: 65, measurements: "10.85 – 7.14 × 4.75 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG840647505" }, image: "/diamonds/bmg-0014.jpg", video: "/diamonds/bmg-0014.mp4" },
  { id: "bmg-0015", supplierRef: "A-1B", shape: "Radiant", carat: 3.02, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 72.9, table: 70, measurements: "10.27 – 6.89 × 5.02 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG840647493" }, image: "/diamonds/bmg-0015.jpg", video: "/diamonds/bmg-0015.mp4" },
  { id: "bmg-0016", supplierRef: "A-2A", shape: "Heart", carat: 3.23, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 66.8, table: 56, measurements: "9.23 – 9.53 × 6.37 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG840644737" }, image: "/diamonds/bmg-0016.jpg", video: "/diamonds/bmg-0016.mp4" },
  { id: "bmg-0017", supplierRef: "A-13A", shape: "Pear", carat: 3.81, color: "Fancy Intense Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 65.5, table: 53, measurements: "12.68 – 8.14 × 5.33 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG837643430" }, image: "/diamonds/bmg-0017.jpg", video: "/diamonds/bmg-0017.mp4" },
  { id: "bmg-0018", supplierRef: "A-10A", shape: "Pear", carat: 3.02, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 69.5, table: 52, measurements: "11.58 – 7.37 × 5.12 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG837643431" }, image: "/diamonds/bmg-0018.jpg", video: "/diamonds/bmg-0018.mp4" },
  { id: "bmg-0019", supplierRef: "A-5A1", shape: "Pear", carat: 3.09, color: "Fancy Intense Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 64.6, table: 57, measurements: "11.46 – 7.69 × 4.97 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG837643434" }, image: "/diamonds/bmg-0019.jpg", video: "/diamonds/bmg-0019.mp4" },
  { id: "bmg-0020", supplierRef: "A-5B", shape: "Cushion", cutStyle: "Cushion Modified Brilliant", carat: 3.52, color: "Fancy Vivid Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 69.4, table: 70, measurements: "8.1 – 8.08 × 5.61 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG838614467" }, image: "/diamonds/bmg-0020.jpg", video: "/diamonds/bmg-0020.mp4" },
  { id: "bmg-0021", supplierRef: "A-11A", shape: "Pear", carat: 3.58, color: "Fancy Vivid Pink", clarity: "SI1", polish: "Excellent", symmetry: "Excellent", depth: 59.8, table: 58, measurements: "12.82 – 7.99 × 4.78 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG839639862" }, image: "/diamonds/bmg-0021.jpg", video: "/diamonds/bmg-0021.mp4" },
  { id: "bmg-0022", supplierRef: "A-8A", shape: "Pear", carat: 5.02, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 65.6, table: 57, measurements: "13.45 – 8.82 × 5.79 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG842628267" }, image: "/diamonds/bmg-0022.jpg", video: "/diamonds/bmg-0022.mp4", featured: true },
  { id: "bmg-0023", supplierRef: "A-9A", shape: "Pear", carat: 4.02, color: "Fancy Vivid Pink", clarity: "VS2", polish: "Excellent", symmetry: "Excellent", depth: 65.1, table: 50, measurements: "12.78 – 8.48 × 5.52 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG842628342" }, image: "/diamonds/bmg-0023.jpg", video: "/diamonds/bmg-0023.mp4" },
  { id: "bmg-0024", supplierRef: "A-2C", shape: "Pear", carat: 3.02, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 67.6, table: 55, measurements: "12.2 – 7.01 × 4.74 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG842628253" }, image: "/diamonds/bmg-0024.jpg", video: "/diamonds/bmg-0024.mp4" },
  { id: "bmg-0025", supplierRef: "A-15A2", shape: "Heart", carat: 3, color: "Fancy Intense Brownish Pink", clarity: "VVS2", polish: "Excellent", symmetry: "Excellent", depth: 63, table: 59, measurements: "8.47 – 9.65 × 6.08 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG842628226" }, image: "/diamonds/bmg-0025.jpg", video: "/diamonds/bmg-0025.mp4" },
  { id: "bmg-0026", supplierRef: "B-20A", shape: "Radiant", carat: 4.03, color: "Fancy Intense Yellow", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 63.6, table: 68, measurements: "11.29 – 7.58 × 4.82 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG842628228" }, image: "/diamonds/bmg-0026.jpg", video: "/diamonds/bmg-0026.mp4", featured: true },
  { id: "bmg-0027", supplierRef: "B-19", shape: "Radiant", carat: 3.59, color: "Fancy Intense Yellow", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 67.8, table: 62, measurements: "11.05 – 7.08 × 4.8 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG844648999" }, image: "/diamonds/bmg-0027.jpg", video: "/diamonds/bmg-0027.mp4" },
  { id: "bmg-0028", supplierRef: "B-21", shape: "Oval", carat: 3.05, color: "Fancy Intense Yellow", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 64.5, table: 62, measurements: "10.5 – 7.5 × 4.84 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846633466" }, image: "/diamonds/bmg-0028.jpg", video: "/diamonds/bmg-0028.mp4" },
  { id: "bmg-0029", supplierRef: "B-20", shape: "Radiant", carat: 3.14, color: "Fancy Intense Yellow", clarity: "VS2", polish: "Excellent", symmetry: "Excellent", depth: 57.3, table: 68, measurements: "10.51 – 7.4 × 4.24 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846633467" }, image: "/diamonds/bmg-0029.jpg", video: "/diamonds/bmg-0029.mp4" },
  { id: "bmg-0030", supplierRef: "A-16A", shape: "Cushion", cutStyle: "Cushion Modified Brilliant", carat: 4.36, color: "Fancy Vivid Yellow", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 65.7, table: 62, measurements: "10.57 – 8.6 × 5.65 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846633465" }, image: "/diamonds/bmg-0030.jpg", video: "/diamonds/bmg-0030.mp4" },
  { id: "bmg-0031", supplierRef: "A-15A", shape: "Pear", carat: 3.02, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 73, table: 57, measurements: "11.09 – 7.21 × 5.26 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846633457" }, image: "/diamonds/bmg-0031.jpg", video: "/diamonds/bmg-0031.mp4" },
  { id: "bmg-0032", supplierRef: "B-19A3", shape: "Radiant", carat: 3.51, color: "Fancy Yellow", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 54.6, table: 65, measurements: "10.39 – 7.66 × 4.18 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846633460" }, image: "/diamonds/bmg-0032.jpg", video: "/diamonds/bmg-0032.mp4" },
  { id: "bmg-0033", supplierRef: "B23A", shape: "Cushion", cutStyle: "Cushion Modified Brilliant", carat: 3.05, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 69.7, table: 61, measurements: "9.56 – 7.04 × 4.91 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG847609296" }, image: "/diamonds/bmg-0033.jpg", video: "/diamonds/bmg-0033.mp4" },
  { id: "bmg-0034", supplierRef: "A-5A", shape: "Cushion", cutStyle: "Cushion Modified Brilliant", carat: 3.02, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 65.1, table: 60, measurements: "8.1 – 8.1 × 5.27 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG846632820" }, image: "/diamonds/bmg-0034.jpg", video: "/diamonds/bmg-0034.mp4" },
  { id: "bmg-0035", supplierRef: "B-23", shape: "Cushion", cutStyle: "Cushion Modified Brilliant", carat: 3.2, color: "Fancy Vivid Pink", clarity: "VS1", polish: "Excellent", symmetry: "Excellent", depth: 63.3, table: 63, measurements: "9.71 – 7.61 × 4.82 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG847609297" }, image: "/diamonds/bmg-0035.jpg", video: "/diamonds/bmg-0035.mp4" },
  { id: "bmg-0036", supplierRef: "NV-5", shape: "Moval", carat: 4.03, color: "Fancy Yellow", clarity: "VS2", polish: "Excellent", symmetry: "Excellent", depth: 55.1, table: 57, measurements: "16.65 – 7.53 × 4.15 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG809642041" }, image: "/diamonds/bmg-0036.jpg", video: "/diamonds/bmg-0036.mp4" },
  { id: "bmg-0037", supplierRef: "NV-4", shape: "Moval", carat: 4, color: "Fancy Yellow", clarity: "VS2", polish: "Excellent", symmetry: "Excellent", depth: 57.7, table: 56, measurements: "16.72 – 7.61 × 4.39 mm", labGrown: "CVD", certification: "certified", certificate: { lab: "IGI", number: "LG809642045" }, image: "/diamonds/bmg-0037.jpg", video: "/diamonds/bmg-0037.mp4" },
];

/** Up to three decimals, never fewer than two: 1.324 → "1.324", 7 → "7.00", 1.5 → "1.50". */
export const fmtCarat = (n: number) => n.toFixed(3).replace(/0$/, "");
/** e.g. "1.324 ct Radiant" */
export const stoneName = (d: Diamond) => `${fmtCarat(d.carat)} ct ${d.shape}`;
/** "CVD lab-grown", or undefined when the origin is not recorded. */
export const originLabel = (d: Diamond) => (d.labGrown ? `${d.labGrown} lab-grown` : undefined);

/** "Non-certified", or "<lab> certified" / "Certified" for a certified stone. */
export const certificationLabel = (d: Diamond) =>
  d.certification === "non-certified" ? "Non-certified" : d.certificate?.lab ? `${d.certificate.lab} certified` : "Certified";

/** e.g. "H colour, VS1 clarity, CVD lab-grown, non-certified" (only what is recorded) */
export const stoneSummary = (d: Diamond) =>
  [d.color && `${d.color} colour`, `${d.clarity} clarity`, d.cut && `${d.cut} cut`, originLabel(d), certificationLabel(d).toLowerCase().replace(/^([a-z]{2,5}) certified$/i, (_, lab) => `${lab.toUpperCase()} certified`)]
    .filter(Boolean)
    .join(", ");

/**
 * The disclosure shown on collection, shape and stone pages, in the footer, the FAQ and llms.txt. It is built
 * from the data, so it stays true as stones are added: it says "all" only while that is actually the case.
 */
export const disclosureText = () => {
  const labGrown = diamonds.filter((d) => d.labGrown);
  const nonCert = diamonds.filter((d) => d.certification === "non-certified");
  const methods = [...new Set(labGrown.map((d) => d.labGrown))].join(" / ");
  const parts: string[] = [];
  if (labGrown.length === diamonds.length) parts.push(`All stones listed here are lab-grown diamonds (${methods}), not natural, mined diamonds.`);
  else if (labGrown.length) parts.push(`Stones marked lab-grown (${methods}) are not natural, mined diamonds.`);
  if (nonCert.length === diamonds.length) parts.push("They are sold non-certified, that is, without a grading report.");
  else if (nonCert.length) parts.push("Stones marked non-certified are sold without a grading report.");
  return parts.join(" ");
};

/** The stock number as shown to people, e.g. "BMG-0001". */
export const stoneCode = (d: Diamond) => d.id.toUpperCase();

export const shapeSlug = (s: Shape) => s.toLowerCase();
export const getShapeBySlug = (slug: string) => shapes.find((s) => shapeSlug(s) === slug.toLowerCase());
export const diamondsOfShape = (s: Shape) => diamonds.filter((d) => d.shape === s);

/** Canonical URLs: /collection, /collection/<shape>, /collection/<shape>/<stock number>. */
export const shapePath = (s: Shape) => `/collection/${shapeSlug(s)}`;
export const stonePath = (d: Diamond) => `${shapePath(d.shape)}/${d.id}`;

/** Case-insensitive, so "BMG-0001" and "bmg-0001" both resolve. */
export const getDiamond = (id: string) => diamonds.find((d) => d.id === id.toLowerCase());

/** Certification categories, in the order they are shown. */
export const certifications: Certification[] = ["certified", "non-certified"];
export const certificationTitle: Record<Certification, string> = { certified: "Certified", "non-certified": "Non-certified" };
export const getCertificationBySlug = (slug: string) => certifications.find((c) => c === slug.toLowerCase());
export const diamondsByCertification = (c: Certification) => diamonds.filter((d) => d.certification === c);
export const certificationPath = (c: Certification) => `/collection/${c}`;

// Fails the build on a data-entry mistake that would otherwise ship quietly.
(() => {
  const seen = new Map<string, string>();
  for (const d of diamonds) {
    for (const id of [d.id, ...(d.legacyIds ?? [])]) {
      if (id !== id.toLowerCase()) throw new Error(`Stock number must be lower-case in the data: ${id}`);
      if (id === d.id && !/^bmg-\d{4}$/.test(id)) throw new Error(`Stock number must look like "bmg-0001" (got "${id}")`);
      if (seen.has(id)) throw new Error(`Duplicate stock number "${id}" (${seen.get(id)} and ${d.id})`);
      seen.set(id, d.id);
    }
  }
})();
