// src/components/Publications.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, ArrowRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { cn } from '@/lib/utils';
import {
  ATLAS_REPO_URL,
  ATLAS_URL,
  SURVEY_SLUG,
  SURVEY_TITLE,
  surveyArxivAbs,
  surveyCanonicalUrl,
  surveyDoiUrl,
  surveyPdfUrl,
  surveyProviderLabel,
  surveyVenue,
  surveyYear,
} from '@/lib/survey';

interface PublicationLink {
  label: string;
  href: string;
  /** internal route rendered with react-router <Link> */
  internal?: boolean;
}

interface PublicationProps {
  title: string;
  authors: string;
  conference: string;
  year: string;
  abstract?: string;
  paperUrl?: string;
  articleUrl?: string;
  codeUrl?: string;
  image?: string;
  /** when set, the publication links to an internal project page at /papers/:slug */
  pageSlug?: string;
  /** additional labelled links (arXiv, PDF, BibTeX, resources) */
  extraLinks?: PublicationLink[];
  className?: string;
}

const Publication: React.FC<PublicationProps> = ({
  title,
  authors,
  conference,
  year,
  abstract,
  paperUrl,
  articleUrl,
  codeUrl,
  pageSlug,
  extraLinks,
  className
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div
      className={cn(
        "border-b border-border/40 py-8 transition-all duration-300 hover:bg-secondary/20 rounded-lg p-6 -mx-6",
        className
      )}
    >
      <h3 className="text-xl font-medium text-foreground mb-2">
        {pageSlug ? (
          <Link
            to={`/papers/${pageSlug}`}
            className="transition-colors hover:text-primary"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="text-muted-foreground mb-4">{authors}</p>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-medium text-foreground">{conference}</span>
        <span className="text-muted-foreground">{year}</span>
      </div>

      {abstract && (
        <div className="relative">
          <p
            className={cn(
              "text-muted-foreground transition-all duration-300",
              isExpanded ? "" : "line-clamp-2"
            )}
          >
            {abstract}
          </p>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-primary text-sm mt-2 hover-underline"
          >
            {isExpanded ? "Show less" : "Read more"}
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4 mt-4">
        {pageSlug ? (
          <Link
            to={`/papers/${pageSlug}`}
            className="group inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            aria-label={`View project page: ${title}`}
          >
            <span>View project page</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          paperUrl && (
            <a
              href={paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm hover-underline"
              aria-label={`Read paper: ${title}`}
            >
              <FileText size={16} />
              <span>Read Paper</span>
            </a>
          )
        )}

        {articleUrl && (
          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm hover-underline"
            aria-label={`Read article: ${title}`}
          >
            <FileText size={16} />
            <span>Read Article</span>
          </a>
        )}

        {extraLinks?.map((l) =>
          l.internal ? (
            <Link
              key={l.label}
              to={l.href}
              className="inline-flex items-center gap-1 text-sm hover-underline"
            >
              <FileText size={16} />
              <span>{l.label}</span>
            </Link>
          ) : (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm hover-underline"
            >
              <ExternalLink size={16} />
              <span>{l.label}</span>
            </a>
          )
        )}

        {!pageSlug && codeUrl && (
          <a
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm hover-underline"
            aria-label={`View code for: ${title}`}
          >
            <ExternalLink size={16} />
            <span>Code</span>
          </a>
        )}
      </div>
    </div>
  );
};

const researchPublications: PublicationProps[] = [
  {
    title: SURVEY_TITLE,
    authors: "Aashish Dhawan",
    conference: surveyVenue,
    year: surveyYear,
    abstract: "A survey of neural planning beyond next-token prediction. It compares four threads of work (autoregressive prediction and multi-step alternatives, trajectory-level generative decision making, world models and search, and grounding and closed-loop planning) through the future information each exposes during learning, organized by five research questions on long-horizon generalization, shortcut learning, compounding error, partial observability, and recovery after execution failure.",
    pageSlug: SURVEY_SLUG,
    extraLinks: [
      ...(surveyCanonicalUrl ? [{ label: surveyProviderLabel || "Preprint", href: surveyCanonicalUrl }] : []),
      ...(surveyArxivAbs ? [{ label: "arXiv", href: surveyArxivAbs }] : []),
      ...(surveyPdfUrl ? [{ label: "PDF", href: surveyPdfUrl }] : []),
      ...(surveyDoiUrl ? [{ label: "DOI", href: surveyDoiUrl }] : []),
      { label: "BibTeX", href: `/papers/${SURVEY_SLUG}#bibtex`, internal: true },
      { label: "Neural Planning Atlas", href: ATLAS_URL },
      { label: "GitHub resources", href: ATLAS_REPO_URL },
    ],
  },
  {
    title: "FlyHack: Stress-Testing Mechanistic Claims in a Connectome-Constrained Visual Model",
    authors: "Aashish Dhawan",
    conference: "arXiv preprint (q-bio.NC, cs.CV)",
    year: "2026",
    abstract: "Connectome-constrained networks make biological components directly accessible to intervention, but their mechanistic conclusions can still depend on the comparison model, intervention, circuit representation and trained solution. This paper stress-tests those dependencies in flyvis, a Drosophila motion-vision model, using its 50-model ensemble, task-matched causal CNN controls and replicated interventions, and argues that such claims must be scoped to the model family, intervention, representation and trained solution.",
    paperUrl: "https://arxiv.org/abs/2610.13018",
    extraLinks: [
      { label: "PDF", href: "https://arxiv.org/pdf/2610.13018" },
      { label: "DOI", href: "https://doi.org/10.48550/arXiv.2610.13018" },
    ],
  },
  {
    title: "BM25-Augmented Many-Shot Translation for Low-Resource North-Eastern Indian Languages",
    authors: "Aashish Dhawan, Christopher Driggers-Ellis, Dzmitry Kasinets, Christan Grant, Daisy Zhe Wang",
    conference: "WMT26 @ EMNLP 2026, Budapest",
    year: "2026",
    abstract: "Presented at EMNLP 2026 in Budapest, this WMT26 shared-task system adapts a retrieval-augmented many-shot translation pipeline for English and eleven North-Eastern Indian languages, finishing #1 in 10 directions and #2 in 8 more across the primary leaderboards.",
    paperUrl: "https://arxiv.org/abs/2608.13722",
    pageSlug: "wmt26-northeastern-indian-translation"
  },
  {
    title: "Retrieval-Augmented Long-Context Translation for Cultural Image Captioning: Gators submission for AmericasNLP 2026 shared task",
    authors: "Aashish Dhawan, Christopher Driggers-Ellis, Dzmitry Kasinets, Daisy Zhe Wang, Christan Grant",
    conference: "6th Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP) @ ACL 2026",
    year: "2026",
    abstract: "We present the University of Florida Gators submission to the AmericasNLP 2026 shared task on cultural image captioning for Indigenous languages. Our system uses a two-stage pipeline that generates Spanish intermediate captions with Qwen2.5-VL, then produces target-language captions using retrieval-augmented many-shot prompting with Gemini 2.5 Flash. The submission was the overall winner of the shared task.",
    paperUrl: "https://arxiv.org/abs/2605.20626",
    codeUrl: "https://github.com/dhawan98/AmericasNLP2026-Gators-Submission",
    pageSlug: "americasnlp-2026"
  },
  {
    title: "Improving Indigenous Language Machine Translation with Synthetic Data and Language-Specific Preprocessing",
    authors: "Aashish Dhawan, Christopher Driggers-Ellis, Christan Grant, Daisy Zhe Wang",
    conference: "9th Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT) @ EACL 2026",
    year: "2026",
    abstract: "We improve low-resource Indigenous MT via synthetic parallel data augmentation, language-specific normalization, and multilingual mBART fine-tuning measured by chrF++.",
    paperUrl: "https://arxiv.org/abs/2601.03135",
    codeUrl: "https://github.com/dhawan98/mBART50-extended",
    pageSlug: "indigenous-mt-synthetic"
  },
  {
    title: "MultiScript30k: Leveraging Multilingual Embeddings to Extend Cross Script Parallel Data",
    authors: "Christopher Driggers-Ellis, Detravious Brinkley, Ray Chen, Aashish Dhawan, Daisy Zhe Wang, Christan Grant",
    conference: "arXiv preprint. Under review in ACL Rolling Review (ARR).",
    year: "2025",
    abstract: "Generated a dataset of 30,000 parallel sentences in 10 languages using multilingual embeddings.",
    paperUrl: "https://arxiv.org/abs/2512.11074",
    codeUrl: "https://github.com/ufdatastudio/multi30k-extension/",
  },
  {
    title: "Post Processing of Image Segmentation using Conditional Random Fields",
    authors: "Aashish Dhawan; Pankaj Bodani; Vishal Garg",
    conference: "INDIACom",
    year: "2019",
    abstract: "Evaluated various CRFs to enhance segmentation clarity on satellite imagery.",
    paperUrl: "https://arxiv.org/abs/2510.09833",
    codeUrl: "https://github.com/dhawan98/Post-Processing-of-Image-Segmentation-using-CRF",
    pageSlug: "crf-segmentation"
  },
  {
    title: "A Review on Domain Adaptation and Generative Adversarial Networks",
    authors: "Aashish Dhawan; Divyanshu Mudgal; Vishal Garg; Tajinder Kumar",
    conference: "NCFSTM-2020, India",
    year: "2020",
    abstract: "This review examines challenges and opportunities in domain adaptation using GANs."
  }
];

const articlePublications: PublicationProps[] = [
  {
    title: "Building an AI Chatbot with User-Uploaded Knowledge Using LangChain and RAG",
    authors: "Aashish Dhawan",
    conference: "Medium.com",
    year: "2024",
    abstract: "A guide detailing the creation of an AI chatbot using LangChain, RAG, and modern data indexing techniques to harness user-uploaded knowledge.",
    articleUrl: "https://medium.com/@aashishdhawan_2946/building-an-ai-chatbot-with-user-uploaded-knowledge-using-langchain-and-rag-b648251de2b2",
    codeUrl: "https://github.com/dhawan98/QueryBot",
    image: "/image.jpg"
  },
  {
    title: "Getting Started with LangChain: A Beginner’s Guide to Building LLM-Powered Apps",
    authors: "Aashish Dhawan",
    conference: "Medium.com",
    year: "2025",
    abstract: "An introductory guide to building intelligent applications with LangChain.",
    articleUrl: "https://medium.com/@aashishdhawan_2946/getting-started-with-langchain-a-beginners-guide-to-building-llm-powered-apps-00a97257d2b5",
    image: "/langchain.jpg"
  },
  {
    title: "Some Things Should Stay Human: The Quiet Risks of AI Therapists",
    authors: "Aashish Dhawan",
    conference: "Medium.com",
    year: "2025",
    abstract: "My experience building a therapist powered by AI",
    articleUrl: "https://medium.com/@aashishdhawan_2946/some-things-should-stay-human-the-quiet-risks-of-ai-therapists-582137347604",
    image: "/langchain.jpg"
  },
  {
    title: "Neurosymbolic AI: The What, Why, and How of Hybrid Intelligence",
    authors: "Aashish Dhawan",
    conference: "Medium.com",
    year: "2025",
    abstract: "Do we actually understand AI? How does it make its decisions?",
    articleUrl: "https://medium.com/@aashishdhawan_2946/neurosymbolic-ai-the-what-why-and-how-of-hybrid-intelligence-55234dd5adf1",
    image: "/langchain.jpg"
  },
  {
    title: "Build Your Own AI Agent in 20 Minutes — No Coding Required!",
    authors: "Aashish Dhawan",
    conference: "Medium.com",
    year: "2025",
    abstract: "A guide demonstrating a no-code approach to rapidly set up an AI agent using modern frameworks.",
    articleUrl: "https://medium.com/@aashishdhawan_2946/build-your-own-ai-agent-in-20-minutes-no-coding-required-16bbb9a0da8f",
    image: "/agent_history.gif"
  }
];

const ResearchPublications: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-semibold text-blue-500 mb-4">Research Publications</h3>
      {researchPublications.map((pub, index) => (
        <Publication key={index} {...pub} />
      ))}
    </div>
  );
};

const ArticleTile: React.FC<PublicationProps> = ({
  title,
  abstract,
  conference,
  year,
  articleUrl,
  codeUrl,
  image,
  className
}) => {
  return (
    <a
      href={articleUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div
        className={cn(
          "bg-card border border-border/40 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md group",
          className
        )}
      >
        <div className="relative h-40">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full bg-gray-200 flex items-center justify-center">
              <FileText size={40} className="text-gray-500" />
            </div>
          )}
        </div>
        <div className="p-6">
          <h4 className="text-xl font-medium mb-2 text-foreground">{title}</h4>
          <p className="text-muted-foreground mb-4">{abstract}</p>
          <div className="flex items-center gap-2 my-2">
            <span className="font-medium text-foreground">{conference}</span>
            <span className="text-muted-foreground">{year}</span>
          </div>
          {codeUrl && (
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 text-sm hover:underline">
                <ExternalLink size={16} />
                <span>View Code</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </a>
  );
};

const ArticlesAndBlogs: React.FC = () => {
  return (
    <div className="space-y-8 mt-8">
      <h3 className="text-2xl font-semibold text-orange-500 mb-4">Articles & Blogs</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articlePublications.map((pub, index) => (
          <ArticleTile key={index} {...pub} />
        ))}
      </div>
    </div>
  );
};

const Publications: React.FC = () => {
  return (
    <AnimatedSection id="publications" title="Published Works">
      <div className="space-y-8">
        <ResearchPublications />
        <ArticlesAndBlogs />
      </div>
    </AnimatedSection>
  );
};

export default Publications;
