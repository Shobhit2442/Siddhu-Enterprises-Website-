import { ArrowRight } from 'lucide-react';
import { FIRM_INFO, IMAGE_ASSETS } from '../data/siddhuDefaults';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  projectCount: number;
  peakTurnoverLakhs: number;
  yearsTracked: number;
  onScrollTo: (hash: string) => void;
}

export function HeroSection({
  projectCount,
  peakTurnoverLakhs,
  yearsTracked,
  onScrollTo,
}: HeroSectionProps) {
  const peakCrore = (peakTurnoverLakhs / 100).toFixed(2);

  return (
    <section id="top" className="relative bg-[#0E1D37] text-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGE_ASSETS.hero}
            alt="Multi-lane concrete highway interchange and overpass in Uttar Pradesh"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E1D37]/95 via-[#14284A]/82 to-[#14284A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E1D37] to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 sm:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#D6A94A] tracking-wide mb-5">
              <span>{FIRM_INFO.enlistmentTitle}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="text-white/85">{FIRM_INFO.cityRegion}</span>
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white mb-6">
              {FIRM_INFO.heroTagline}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[58ch] mb-9">
              {FIRM_INFO.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onScrollTo('#contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0E1D37] bg-[#D6A94A] hover:bg-[#e2b960] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Submit Tender Inquiry
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('#projects')}
                className="text-sm font-medium text-white hover:text-[#D6A94A] underline underline-offset-8 decoration-white/40 hover:decoration-[#D6A94A] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
              >
                Explore Completed Works
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Architectural Credential Strip */}
      <div className="relative z-10 border-t border-white/12 bg-[#14284A]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            <div className="py-6 pr-6">
              <dt className="text-xs text-white/70 mb-1">Enlistment Grade</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                Class A
              </dd>
              <p className="text-xs text-[#D6A94A] mt-1">PWD &amp; Irrigation Dept.</p>
            </div>

            <div className="py-6 lg:px-6 pl-4 lg:pl-6">
              <dt className="text-xs text-white/70 mb-1">Audited Track Record</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                {yearsTracked}+ Years
              </dd>
              <p className="text-xs text-white/70 mt-1">CA-certified since 2014–15</p>
            </div>

            <div className="py-6 pr-6 lg:px-6">
              <dt className="text-xs text-white/70 mb-1">Public-Sector Portfolio</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums tracking-tight">
                {projectCount} Works
              </dd>
              <p className="text-xs text-white/70 mt-1">4 U.P. Government Agencies</p>
            </div>

            <div className="py-6 pl-4 lg:pl-6">
              <dt className="text-xs text-white/70 mb-1">Peak Annual Turnover</dt>
              <dd className="text-2xl sm:text-3xl font-bold text-[#D6A94A] font-mono tabular-nums tracking-tight">
                Rs. {peakCrore} Cr
              </dd>
              <p className="text-xs text-white/70 mt-1">Rs. 3+ Crore scale capacity</p>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
