import { CORE_SERVICES, FIRM_INFO, IMAGE_ASSETS } from '../data/siddhuDefaults';
import { ResilientImage } from './ResilientImage';

export function AboutAndServices() {
  const [leadService, ...secondaryServices] = CORE_SERVICES;

  return (
    <>
      {/* About the Firm & Proprietor */}
      <section id="about" className="bg-white py-20 lg:py-28 border-b border-[#DCE3EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Proprietor Portrait Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[420px] lg:min-h-0 overflow-hidden bg-[#F3F5F8] border border-[#DCE3EC]">
                <ResilientImage
                  src={IMAGE_ASSETS.proprietor}
                  alt={`${FIRM_INFO.proprietor}, ${FIRM_INFO.proprietorRole} of ${FIRM_INFO.name}`}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1D37]/92 via-[#0E1D37]/55 to-transparent p-6 pt-16">
                  <p className="text-lg font-semibold text-white">
                    {FIRM_INFO.proprietor}
                  </p>
                  <p className="text-xs text-[#D6A94A] mt-0.5">
                    {FIRM_INFO.proprietorRole} · {FIRM_INFO.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Firm Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-3">
                  About the Firm · Established in Gajraula, Amroha
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight mb-6">
                  Welcome to Siddhu Enterprises
                </h2>
                <p className="text-base sm:text-[17px] text-[#2B3A4F] leading-[1.7] max-w-[65ch] mb-6">
                  {FIRM_INFO.aboutSummary}
                </p>
                <p className="text-sm text-[#5B6B80] leading-relaxed max-w-[65ch]">
                  Operating from {FIRM_INFO.address}, our firm maintains direct on-site engineering
                  supervision, verified statutory compliance, and dedicated machinery deployment
                  across Western Uttar Pradesh.
                </p>
              </div>

              {/* Three-Column Operational Standards Strip */}
              <div className="mt-10 pt-8 border-t border-[#DCE3EC] grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-base font-semibold text-[#14284A] mb-2">Our People</h3>
                  <p className="text-sm text-[#5B6B80] leading-relaxed">
                    Proprietor-led team with qualified civil engineers and skilled site labour.
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#14284A] mb-2">Class A Standing</h3>
                  <p className="text-sm text-[#5B6B80] leading-relaxed">
                    Government-registered contractor enlisted with PWD Moradabad &amp; Irrigation Meerut.
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#14284A] mb-2">Verified Quality</h3>
                  <p className="text-sm text-[#5B6B80] leading-relaxed">
                    Work executed to departmental specifications with formal completion certificates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services — Asymmetric Editorial Layout */}
      <section id="services" className="bg-[#F3F5F8] py-20 lg:py-28 border-b border-[#DCE3EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-2.5">
                Core Capabilities · Civil, Road &amp; Irrigation
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight">
                Our Services
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5B6B80] max-w-md leading-relaxed">
              End-to-end public infrastructure execution aligned with Uttar Pradesh PWD, Irrigation
              Department, and municipal engineering specifications.
            </p>
          </div>

          {/* Marquee Service 01 — Asymmetric Split */}
          <article className="bg-white border border-[#DCE3EC] grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
            <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto min-h-[280px] overflow-hidden bg-[#E6ECF4]">
              <ResilientImage
                src={leadService.image}
                alt={leadService.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-[#8E6A1E] mb-3">
                  {leadService.index}. Core Infrastructure Practice
                </p>
                <h3 className="text-2xl sm:text-[26px] font-bold text-[#14284A] tracking-tight mb-4">
                  {leadService.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4E5E73] leading-relaxed mb-6">
                  {leadService.description}
                </p>
              </div>
              <div className="pt-5 border-t border-[#DCE3EC]">
                <p className="text-xs text-[#5B6B80] mb-2">{leadService.scope}</p>
                <p className="text-xs font-medium text-[#14284A]">
                  {leadService.highlights.join('  ·  ')}
                </p>
              </div>
            </div>
          </article>

          {/* Services 02 & 03 — Balanced Two-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryServices.map((service) => (
              <article
                key={service.index}
                className="bg-white border border-[#DCE3EC] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E6ECF4]">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#8E6A1E] mb-2">
                      {service.index}. Specialized Works
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#14284A] tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#4E5E73] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-[#DCE3EC]">
                    <p className="text-xs text-[#5B6B80] mb-1.5">{service.scope}</p>
                    <p className="text-xs font-medium text-[#14284A]">
                      {service.highlights.join('  ·  ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
