import { useState } from 'react';
import { ArrowUpRight, Check, MapPin, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type Lang,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  lang: Lang;
  onLoadProjectPreset: (project: PortfolioProject) => void;
}

const PORTFOLIO_FILTERS: Array<{
  id: ProjectCategory;
  labelEn: string;
  labelBn: string;
}> = [
  { id: 'all', labelEn: 'All Works', labelBn: 'সকল প্রজেক্ট' },
  { id: 'residential', labelEn: 'Residential', labelBn: 'আবাসিক ভবন' },
  { id: 'commercial', labelEn: 'Commercial', labelBn: 'কমার্শিয়াল' },
  { id: 'fabrication', labelEn: 'Industrial & Steel', labelBn: 'স্টিল ও ইন্ডাস্ট্রিয়াল' },
];

export function PortfolioSection({
  lang,
  onLoadProjectPreset,
}: PortfolioSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const isBn = lang === 'bn';

  const filtered =
    category === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === category);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-16 border-t border-slate-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-amber-800 tracking-wide">
            {isBn ? '০২. নির্বাচিত প্রজেক্ট ও কাজের প্রমাণ' : '02. Selected Works & Engineering Case Studies'}
          </p>
          <h2
            id="portfolio-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
          >
            {isBn
              ? 'উত্তরা, বসুন্ধরা ও গাজীপুরে বাস্তবায়িত মানসম্মত নির্মাণ'
              : 'Measured Execution Across Uttara, Bashundhara & Gazipur'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {isBn
              ? 'প্রতিটি প্রজেক্টের কারিগরি স্পেসিফিকেশন, স্কয়ার-ফিট আয়তন এবং ব্যবহৃত স্ট্রাকচারাল ও ফিনিশিং স্ট্যান্ডার্ড দেখতে কার্ডে ক্লিক করুন।'
              : 'Inspect structural specifications, floor area metrics, and finishing benchmarks from our recent residential, corporate, and industrial builds.'}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-end"
          role="tablist"
          aria-label="Filter portfolio projects"
        >
          {PORTFOLIO_FILTERS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={category === opt.id}
              onClick={() => setCategory(opt.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === opt.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isBn ? opt.labelBn : opt.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Editorial Case Study Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
          >
            <div>
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                <ResilientImage
                  src={project.image}
                  alt={isBn ? project.titleBn : project.titleEn}
                  fallbackTitle={project.titleEn}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {isBn ? project.locationBn : project.locationEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {project.areaSqft.toLocaleString('en-US')} sqft
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900">
                  {isBn ? project.titleBn : project.titleEn}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {isBn ? project.scopeSummaryBn : project.scopeSummaryEn}
                </p>

                {/* Quantified Metrics Row */}
                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <div className="text-slate-500">{isBn ? 'মোট আয়তন' : 'Built Area'}</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900">
                      {project.areaSqft.toLocaleString('en-US')} sqft
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">{isBn ? 'ফ্লোর সংখ্যা' : 'Levels'}</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900">
                      {project.floors} {isBn ? 'তলা' : project.floors === 1 ? 'Level' : 'Floors'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">{isBn ? 'সময়কাল' : 'Delivery'}</div>
                    <div className="mt-0.5 font-mono font-semibold tabular-nums text-slate-900">
                      {project.duration}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-amber-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isBn ? 'প্রজেক্ট স্পেসিফিকেশন দেখুন' : 'Inspect Specifications'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onLoadProjectPreset(project)}
                className="text-xs font-semibold text-amber-800 hover:text-amber-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isBn ? 'অনুরূপ খরচ হিসাব →' : 'Estimate Similar →'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Engineering Dossier Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100 border-b border-slate-200">
              <ResilientImage
                src={selectedProject.image}
                alt={isBn ? selectedProject.titleBn : selectedProject.titleEn}
                fallbackTitle={selectedProject.titleEn}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 p-2 bg-white/95 text-slate-900 rounded-lg border border-slate-200 hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                  {isBn ? selectedProject.locationBn : selectedProject.locationEn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {selectedProject.areaSqft.toLocaleString('en-US')} sqft
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.duration}</span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
              >
                {isBn ? selectedProject.titleBn : selectedProject.titleEn}
              </h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {isBn ? selectedProject.challengeBn : selectedProject.challengeEn}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
                  {isBn ? 'প্রকৌশল ও মান নিয়ন্ত্রণ বিবরণ' : 'Engineering & Quality Execution'}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {(isBn
                    ? selectedProject.engineeringHighlightsBn
                    : selectedProject.engineeringHighlightsEn
                  ).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {isBn ? 'বন্ধ করুন' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const proj = selectedProject;
                    setSelectedProject(null);
                    onLoadProjectPreset(proj);
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {isBn
                    ? 'এই মাপের প্রজেক্ট খরচ হিসাব করুন →'
                    : 'Calculate Similar Project Cost →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
