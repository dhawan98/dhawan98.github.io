// src/lib/survey.ts
// Single source of truth for the neural planning survey and its companion atlas.
// The atlas itself lives in the separate awesome-neural-planning repository and is
// served by GitHub Pages at /awesome-neural-planning/; this site only links to it.

/**
 * arXiv identifier of the survey, e.g. "2612.01234". Leave empty until the arXiv
 * listing is public: scripts/prerender.mjs refuses to build a deployable site while
 * it is empty, so the survey cannot go live with broken arXiv links.
 */
export const SURVEY_ARXIV_ID = "";

/** Primary arXiv category chosen at submission (used in the BibTeX entry). */
export const SURVEY_ARXIV_PRIMARY = "cs.AI";

export const SURVEY_SLUG = "neural-planning-survey";
export const SURVEY_TITLE =
  "Neural Planning Beyond Next-Token Prediction: A Survey of Learning Objectives, World Models, Search, and Closed-Loop Decision Making";

export const surveyArxivAbs = SURVEY_ARXIV_ID ? `https://arxiv.org/abs/${SURVEY_ARXIV_ID}` : undefined;
export const surveyArxivPdf = SURVEY_ARXIV_ID ? `https://arxiv.org/pdf/${SURVEY_ARXIV_ID}` : undefined;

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

// arXiv fields are emitted only once the identifier exists, so a preview never shows a broken reference.
const arxivFields = SURVEY_ARXIV_ID
  ? `,
  eprint        = {${SURVEY_ARXIV_ID}},
  archivePrefix = {arXiv},
  primaryClass  = {${SURVEY_ARXIV_PRIMARY}},
  url           = {https://arxiv.org/abs/${SURVEY_ARXIV_ID}}`
  : "";

export const surveyBibtex = `@misc{dhawan2026neuralplanning,
  title         = {${SURVEY_TITLE}},
  author        = {Dhawan, Aashish},
  year          = {2026}${arxivFields}
}`;
