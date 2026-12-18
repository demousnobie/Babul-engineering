import { useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  COMPANY_INFO,
  type EngineeringService,
  type Lang,
  type PortfolioProject,
} from './data/siteData';
import { calculateBoqEstimate, type BoqInput } from './utils/engineeringLogic';
import { HeroSection } from './components/HeroSection';
import { ServicesShowcase } from './components/ServicesShowcase';
import { PortfolioSection } from './components/PortfolioSection';
import { CostEstimatorSection } from './components/CostEstimatorSection';
import { AboutAndProcessSection } from './components/AboutAndProcessSection';
import { ConsultationSection } from './components/ConsultationSection';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [boqAttachedSignal, setBoqAttachedSignal] = useState(0);

  const [boqInput, setBoqInput] = useState<BoqInput>({
    areaPerFloorSqft: 1500,
    floors: 2,
    tier: 'standard',
    modules: {
      structure: true,
      interior: true,
      aluminumGlass: true,
      mep: true,
      ssMsGrill: true,
    },
    marginPercent: 15,
    sakibIncentivePercent: 10,
  });

  const boqResult = useMemo(() => calculateBoqEstimate(boqInput), [boqInput]);

  const isBn = lang === 'bn';

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEstimateService = (svc: EngineeringService) => {
    if (svc.boqModuleKey === 'all') {
      setBoqInput((prev) => ({
        ...prev,
        modules: {
          structure: true,
          interior: true,
          aluminumGlass: true,
          mep: true,
          ssMsGrill: true,
        },
      }));
    } else {
      setBoqInput((prev) => ({
        ...prev,
        modules: {
          structure: svc.boqModuleKey === 'structure',
          interior: svc.boqModuleKey === 'interior',
          aluminumGlass:
            svc.boqModuleKey === 'aluminumGlass',
          mep: svc.boqModuleKey === 'mep',
          ssMsGrill:
            svc.boqModuleKey === 'ssMsGrill' || svc.boqModuleKey === 'aluminumGlass',
        },
      }));
    }
    scrollToSection('estimator');
  };

  const handleLoadProjectPreset = (project: PortfolioProject) => {
    setBoqInput((prev) => ({
      ...prev,
      areaPerFloorSqft: project.boqPreset.areaPerFloorSqft,
      floors: project.boqPreset.floors,
      tier: project.boqPreset.tier,
      modules: {
        structure: true,
        interior: true,
        aluminumGlass: true,
        mep: true,
        ssMsGrill: true,
      },
    }));
    scrollToSection('estimator');
  };

  const handleAttachEstimateToContact = () => {
    setBoqAttachedSignal((c) => c + 1);
    scrollToSection('contact');
  };

  const navLinks: Array<{ id: string; en: string; bn: string }> = [
    { id: 'services', en: 'Services', bn: 'সেবাসমূহ' },
    { id: 'portfolio', en: 'Portfolio', bn: 'প্রজেক্ট' },
    { id: 'estimator', en: 'Cost Estimator', bn: 'খরচ হিসাব' },
    { id: 'about', en: 'About', bn: 'পরিচিতি' },
    { id: 'contact', en: 'Contact', bn: 'যোগাযোগ' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Babul Engineering
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="py-1 hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {isBn ? link.bn : link.en}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isBn ? 'সাইট ভিজিট বুক করুন' : 'Book Consultation'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-2"
            aria-label="Mobile Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border-b border-slate-100 last:border-b-0"
              >
                {isBn ? link.bn : link.en}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="mt-2 w-full py-3 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
            >
              {isBn ? 'সাইট ভিজিট বুক করুন' : 'Book Consultation'}
            </button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-6">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onExploreEstimator={() => scrollToSection('estimator')}
          onExploreServices={() => scrollToSection('services')}
          onBookConsultation={() => scrollToSection('contact')}
        />

        <ServicesShowcase
          lang={lang}
          onEstimateService={handleEstimateService}
        />

        <PortfolioSection
          lang={lang}
          onLoadProjectPreset={handleLoadProjectPreset}
        />

        <CostEstimatorSection
          lang={lang}
          boqInput={boqInput}
          setBoqInput={setBoqInput}
          boqResult={boqResult}
          onAttachEstimateToContact={handleAttachEstimateToContact}
        />

        <AboutAndProcessSection lang={lang} />

        <ConsultationSection
          lang={lang}
          boqInput={boqInput}
          boqResult={boqResult}
          boqAttachedSignal={boqAttachedSignal}
        />
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-white border-t border-slate-200 mt-8 no-print">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <div className="font-bold text-sm text-slate-900">
              {isBn ? COMPANY_INFO.nameBn : COMPANY_INFO.nameEn} · {COMPANY_INFO.since}
            </div>
            <div>{isBn ? COMPANY_INFO.officeBn : COMPANY_INFO.officeEn}</div>
            <div className="text-slate-500">
              © {new Date().getFullYear()} Babul Engineering. All rights reserved.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
              <a
                href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
                className="hover:text-slate-900"
              >
                {COMPANY_INFO.hotline}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:text-slate-900"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
