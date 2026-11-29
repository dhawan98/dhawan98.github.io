import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Github } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import {
  ATLAS_DESCRIPTION,
  ATLAS_REPO_URL,
  ATLAS_URL,
  SURVEY_SLUG,
  atlasStats,
} from '@/lib/survey';

const stats = [
  { value: atlasStats.papers, label: 'papers' },
  { value: atlasStats.surveyed, label: 'discussed in the survey' },
  { value: atlasStats.additional, label: 'additional reading' },
  { value: atlasStats.threads, label: 'research threads' },
  { value: atlasStats.researchQuestions, label: 'research questions' },
];

const FeaturedResearch: React.FC = () => {
  return (
    <AnimatedSection id="atlas" title="Featured Research Resource">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-3 space-y-6">
          <h3 className="text-2xl font-medium">
            <a href={ATLAS_URL} className="transition-colors hover:text-primary">
              Neural Planning Atlas
            </a>
          </h3>
          <p className="leading-relaxed text-muted-foreground">{ATLAS_DESCRIPTION}</p>
          <p className="leading-relaxed text-muted-foreground">
            It is the companion resource to my survey,{' '}
            <Link to={`/papers/${SURVEY_SLUG}`} className="text-foreground font-medium hover-underline">
              Neural Planning Beyond Next-Token Prediction
            </Link>
            , and indexes every paper the survey discusses together with additional reading, with
            pages for each research thread, research question, benchmark, and the timeline.
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border border-border/40 bg-card px-4 py-3">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-2xl font-medium text-foreground">{s.value}</span>
                  <span className="block text-sm text-muted-foreground">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={ATLAS_URL}
              className="group inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            >
              <span>Explore the atlas</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              to={`/papers/${SURVEY_SLUG}`}
              className="inline-flex items-center gap-1 text-sm hover-underline"
            >
              <FileText size={16} />
              <span>Read the survey</span>
            </Link>
            <a
              href={ATLAS_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm hover-underline"
            >
              <Github size={16} />
              <span>GitHub resources</span>
            </a>
          </div>
        </div>

        <a
          href={ATLAS_URL}
          className="lg:col-span-2 block overflow-hidden rounded-xl border border-border/40 bg-white p-4 transition-shadow hover:shadow-md"
        >
          <img
            src={`/papers/${SURVEY_SLUG}/taxonomy.svg`}
            alt="Diagram of the four research threads in the Neural Planning Atlas: autoregressive prediction and multi-step alternatives, trajectory-level generative decision making, world models and search, and grounding and closed-loop planning."
            loading="lazy"
            width={500}
            height={197}
            className="block w-full h-auto"
          />
        </a>
      </div>
    </AnimatedSection>
  );
};

export default FeaturedResearch;
