// src/lib/survey.ts
// Single source of truth for the neural planning survey and its companion atlas.
// The atlas itself lives in the separate awesome-neural-planning repository and is
// served by GitHub Pages at /awesome-neural-planning/; this site only links to it.
//
// Publication metadata is provider-independent: the survey can be released through any
// approved scholarly repository (TechRxiv, Zenodo, arXiv, ...) that mints a DOI. An arXiv
// identifier is optional. Field names mirror "survey.publication" in the atlas's data/site.json.

export type SurveyPublicationStatus = "unreleased" | "preprint" | "published";

export interface SurveyPublication {
  status: SurveyPublicationStatus;
  /** Name of the preprint repository; must be a key of APPROVED_PREPRINT_PROVIDERS. */
  provider: string | null;
  /** Bare DOI of the public preprint, e.g. "10.36227/techrxiv.123". Not a doi.org URL. */
  doi: string | null;
  /** Canonical https landing page of the preprint on the provider's site. */
  url: string | null;
  /** Direct https link to the PDF on the provider's site (optional). */
  pdfUrl: string | null;
  /** Year of the cited version: the preprint year, or the journal year once status is "published". */
  year: number | null;
  /** License chosen for the preprint, e.g. "CC-BY-4.0". Required before release. */
  license: string | null;
  /** Optional arXiv identifier, e.g. "2612.01234". */
  arxivId: string | null;
  arxivPrimaryCategory: string | null;
  /** Optional journal reference once the survey is formally published. */
  journalRef: string | null;
  journalDoi: string | null;
}

/**
 * Release metadata. Keep status "unreleased" and every other field null until the preprint
 * is public: scripts/prerender.mjs refuses to build a deployable site until this passes
 * surveyPublicationProblems() and the DOI resolves to the provider.
 */
export const SURVEY_PUBLICATION: SurveyPublication = {
  status: "preprint",
  provider: "Zenodo",
  doi: "10.5281/zenodo.24671900",
  url: "https://zenodo.org/records/24671900",
  pdfUrl: "https://zenodo.org/records/24671900/files/Neural%20Planning.pdf?download=1",
  year: 2026,
  license: "CC-BY-4.0",
  arxivId: null,
  arxivPrimaryCategory: null,
  journalRef: null,
  journalDoi: null,
};

/** Approved scholarly repositories: DOI prefixes they mint and hosts they serve from. */
export const APPROVED_PREPRINT_PROVIDERS: Record<string, { doiPrefixes: string[]; hosts: string[] }> = {
  TechRxiv: { doiPrefixes: ["10.36227/"], hosts: ["techrxiv.org"] },
  Zenodo: { doiPrefixes: ["10.5281/"], hosts: ["zenodo.org"] },
  arXiv: { doiPrefixes: ["10.48550/"], hosts: ["arxiv.org"] },
  "OSF Preprints": { doiPrefixes: ["10.31219/", "10.31234/", "10.31235/", "10.31222/"], hosts: ["osf.io"] },
  "Preprints.org": { doiPrefixes: ["10.20944/"], hosts: ["preprints.org"] },
  "Research Square": { doiPrefixes: ["10.21203/"], hosts: ["researchsquare.com"] },
  SSRN: { doiPrefixes: ["10.2139/"], hosts: ["ssrn.com"] },
};

// DOI syntax allowed by the Citation File Format schema (minus backslash), ASCII only.
const DOI_RE = /^10\.[0-9]{4,9}\/[A-Za-z0-9:/_;.()[\]-]+$/;
// Plain https URL: printable ASCII, no whitespace, backslash, quotes, angle/square brackets, or parentheses.
const URL_RE = /^https:\/\/[A-Za-z0-9.-]+(?::(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5]))?(?:\/[A-Za-z0-9\-._~%!$&*+,;=:@/?#]*)?$/;
const ARXIV_RE = /^[0-9]{4}\.[0-9]{4,5}$/;
// A single SPDX license identifier (CFF 1.2.0 accepts identifiers, not expressions).
const SPDX_RE = /^[A-Za-z0-9][A-Za-z0-9.+-]*$/;
const PLAIN_TEXT_RE = /^[\p{L}\p{N}\p{M}_ .,:;()&'/+\-\u2013\u2014]+$/u;
// Control, format (zero-width, BOM, bidi) and line/paragraph separator characters.
const INVISIBLE_RE = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u;

/** Brackets and parentheses must balance (an unbalanced ")" would end a Markdown link early). */
const balanced = (s: string): boolean => {
  const depth: Record<string, number> = { "(": 0, "[": 0 };
  for (const c of s) {
    if (c === "(" || c === "[") depth[c] += 1;
    else if (c === ")" || c === "]") {
      const k = c === ")" ? "(" : "[";
      depth[k] -= 1;
      if (depth[k] < 0) return false;
    }
  }
  return depth["("] === 0 && depth["["] === 0;
};

export const hostMatches = (url: string, hosts: string[]): boolean => {
  let host = "";
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return false;
  }
  return hosts.some((h) => host === h || host.endsWith(`.${h}`));
};

/** Problems with the release metadata; an empty list means the record passes the publication gate. */
export const surveyPublicationProblems = (p: SurveyPublication): string[] => {
  const probs: string[] = [];
  const optional = [
    "provider", "doi", "url", "pdfUrl", "license", "arxivId", "arxivPrimaryCategory", "journalRef", "journalDoi",
  ] as const;
  for (const k of optional) {
    const v = p[k];
    if (v === null) continue;
    if (typeof v !== "string" || !v.trim() || v !== v.trim()) probs.push(`${k} is blank or padded; use null`);
    else if (INVISIBLE_RE.test(v)) probs.push(`${k} contains control or invisible characters`);
  }
  if (p.year !== null && (typeof p.year !== "number" || !Number.isInteger(p.year))) probs.push("year must be an integer");
  if (probs.length) return probs;
  if (!["unreleased", "preprint", "published"].includes(p.status)) return ["status must be unreleased, preprint, or published"];
  if (p.status === "unreleased") {
    const filled = [...optional, "year" as const].filter((k) => p[k] !== null);
    return filled.length ? [`status is unreleased but sets ${filled.join(", ")}; leave them null until release`] : [];
  }
  for (const k of ["provider", "doi", "url", "year", "license"] as const) {
    if (p[k] === null) probs.push(`${k} is required once the survey is public`);
  }
  if (probs.length) return probs;
  const prov = APPROVED_PREPRINT_PROVIDERS[p.provider as string];
  if (!prov) return [`provider "${p.provider}" is not an approved scholarly repository (${Object.keys(APPROVED_PREPRINT_PROVIDERS).join(", ")})`];
  const doi = p.doi as string;
  if (DOI_RE.test(doi) && !balanced(doi)) probs.push("doi has unbalanced brackets");
  if (!DOI_RE.test(doi)) probs.push("doi is malformed (expected 10.NNNN/suffix, no https://doi.org/)");
  else if (!prov.doiPrefixes.some((x) => doi.toLowerCase().startsWith(x))) probs.push(`doi prefix does not belong to ${p.provider}`);
  for (const k of ["url", "pdfUrl"] as const) {
    const u = p[k];
    if (u === null) continue;
    let userinfo = true;
    try {
      const parsed = new URL(u);
      userinfo = Boolean(parsed.username || parsed.password) || /@/.test(u.split("/")[2] ?? "");
    } catch {
      userinfo = true;
    }
    if (!URL_RE.test(u) || userinfo) probs.push(`${k} must be a plain https URL (ASCII, no credentials, quotes, brackets, or backslashes)`);
    else if (!hostMatches(u, prov.hosts)) probs.push(`${k} is not on ${p.provider} (${prov.hosts.join(", ")})`);
  }
  if (!SPDX_RE.test(p.license as string)) probs.push("license must be an SPDX identifier such as CC-BY-4.0");
  if ((p.year as number) < 2026 || (p.year as number) > 2100) probs.push("year is out of range");
  if (p.arxivId !== null && !ARXIV_RE.test(p.arxivId)) probs.push("arxivId is malformed");
  else if (p.provider === "arXiv") {
    if (p.arxivId === null) probs.push("arxivId is required when the provider is arXiv");
    else {
      if (doi.toLowerCase() !== `10.48550/arxiv.${p.arxivId}`) probs.push("doi does not match arxivId");
      const id = p.arxivId.replace(".", "\\.");
      for (const k of ["url", "pdfUrl"] as const) {
        const u = p[k];
        if (u && !new RegExp(`/${id}(?:v[0-9]+)?(?:\\.pdf)?/?$`).test(u)) probs.push(`${k} does not point to arXiv ${p.arxivId}`);
      }
    }
  }
  if (p.arxivPrimaryCategory !== null) {
    if (p.arxivId === null) probs.push("arxivPrimaryCategory needs arxivId");
    if (!/^[a-z-]+(?:\.[A-Za-z-]+)?$/.test(p.arxivPrimaryCategory)) probs.push("arxivPrimaryCategory is malformed");
  }
  if (p.journalRef !== null && (!PLAIN_TEXT_RE.test(p.journalRef) || /https?:|www\.|\/\//i.test(p.journalRef)))
    probs.push("journalRef must be plain text (no URLs, markup, or e-mail addresses)");
  if (p.journalDoi !== null) {
    if (!DOI_RE.test(p.journalDoi) || !balanced(p.journalDoi)) probs.push("journalDoi is malformed");
    else if (p.journalDoi.toLowerCase() === doi.toLowerCase()) probs.push("journalDoi repeats the preprint DOI");
  }
  if (p.status === "preprint" && (p.journalRef !== null || p.journalDoi !== null))
    probs.push("journalRef / journalDoi are only allowed when status is published");
  if (p.status === "published" && p.journalRef === null) probs.push("status is published but journalRef is missing");
  return probs;
};

export const SURVEY_SLUG = "neural-planning-survey";
export const SURVEY_TITLE =
  "Neural Planning Beyond Next-Token Prediction: A Survey of Learning Objectives, World Models, Search, and Closed-Loop Decision Making";

const P = SURVEY_PUBLICATION;
/** True once the release metadata passes the gate; links and citation fields render only then. */
export const surveyIsPublic = P.status !== "unreleased" && surveyPublicationProblems(P).length === 0;

/** Canonical landing page of the public preprint. */
export const surveyCanonicalUrl = surveyIsPublic ? (P.url as string) : undefined;
export const surveyDoi = surveyIsPublic ? (P.doi as string) : undefined;
export const surveyDoiUrl = surveyDoi ? `https://doi.org/${surveyDoi}` : undefined;
export const surveyPdfUrl = surveyIsPublic && P.pdfUrl ? P.pdfUrl : undefined;
/** Separate arXiv link, omitted when arXiv is itself the provider (the canonical link already points there). */
export const surveyArxivAbs =
  surveyIsPublic && P.arxivId && P.provider !== "arXiv" ? `https://arxiv.org/abs/${P.arxivId}` : undefined;
export const surveyJournalDoiUrl = surveyIsPublic && P.journalDoi ? `https://doi.org/${P.journalDoi}` : undefined;
/** Button label for the canonical link, e.g. "TechRxiv". */
export const surveyProviderLabel = surveyIsPublic ? (P.provider as string) : undefined;

/** Year shown on the site; the release year once public. */
export const surveyYear = surveyIsPublic ? String(P.year) : "2026";

/** Venue line, e.g. "TechRxiv preprint", or the journal reference once published. */
export const surveyVenue = !surveyIsPublic
  ? "Survey"
  : P.status === "published" && P.journalRef
    ? P.journalRef
    : `${P.provider} preprint`;

export const ATLAS_URL = "https://dhawan98.github.io/awesome-neural-planning/";
export const ATLAS_REPO_URL = "https://github.com/dhawan98/awesome-neural-planning";
export const ATLAS_DESCRIPTION =
  "An open research atlas of neural planning beyond next-token prediction, spanning learning objectives, trajectory generation, world models, search, and closed-loop decision making.";

/** Collection statistics, verified against the atlas's data/papers.json. */
export const atlasStats = {
  papers: 201,
  surveyed: 126,
  additional: 75,
  threads: 4,
  researchQuestions: 5,
};

// Identifier fields are emitted only once the preprint is public, so a preview never shows a broken reference.
const bibFields: [string, string][] = [
  ["title", SURVEY_TITLE],
  ["author", "Dhawan, Aashish"],
];
const surveyPublished = surveyIsPublic && P.status === "published";
if (surveyPublished) {
  bibFields.push(["journal", P.journalRef as string], ["year", surveyYear]);
  if (P.journalDoi)
    bibFields.push(["doi", P.journalDoi], ["url", `https://doi.org/${P.journalDoi}`], ["note", `${P.provider} preprint doi:${P.doi}`]);
  else bibFields.push(["doi", P.doi as string], ["url", P.url as string]);
} else {
  bibFields.push(["year", surveyYear]);
  if (surveyIsPublic) bibFields.push(["howpublished", `${P.provider} preprint`], ["doi", P.doi as string], ["url", P.url as string]);
}
if (surveyIsPublic && P.arxivId) {
  bibFields.push(["eprint", P.arxivId], ["archivePrefix", "arXiv"]);
  if (P.arxivPrimaryCategory) bibFields.push(["primaryClass", P.arxivPrimaryCategory]);
}

// LaTeX-escape free-text values; doi, url and eprint are verbatim fields.
const texEscape = (s: string) => s.replace(/([&%$#_])/g, "\\$1");
for (const f of bibFields) if (!["doi", "url", "eprint"].includes(f[0])) f[1] = texEscape(f[1]);

export const surveyBibtex = `@${surveyPublished ? "article" : "misc"}{dhawan${surveyYear}neuralplanning,
${bibFields.map(([k, v]) => `  ${k.padEnd(13)} = {${v}}`).join(",\n")}
}`;
