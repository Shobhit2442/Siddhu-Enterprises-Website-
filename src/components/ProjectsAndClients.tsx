import { useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  GOVERNMENT_CLIENTS,
  WHY_US_PILLARS,
  getProjectImage,
} from '../data/siddhuDefaults';
import { ProjectCategory, ProjectRecord } from '../types/models';
import { ResilientImage } from './ResilientImage';

interface ProjectsAndClientsProps {
  projects: ProjectRecord[];
  loading: boolean;
  onInquireAboutProject: (serviceTitle: string) => void;
}

const FILTER_OPTIONS = [
  'All Works',
  ProjectCategory.ROAD_CC,
  ProjectCategory.CANAL_IRRIGATION,
  ProjectCategory.SPECIAL_REPAIR,
  ProjectCategory.RCC_BUILDINGS,
] as const;

export function ProjectsAndClients({
  projects,
  loading,
  onInquireAboutProject,
}: ProjectsAndClientsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Works');
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Works') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <>
      {/* Recent Projects Portfolio */}
      <section id="projects" className="bg-white py-20 lg:py-28 border-b border-[#DCE3EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-2.5">
                Executed Government Portfolio · Certified Works
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight">
                Our Recent Projects
              </h2>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F3F5F8] border border-[#DCE3EC]"
            >
              {FILTER_OPTIONS.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#14284A] text-white'
                        : 'text-[#4E5E73] hover:text-[#14284A] hover:bg-white/60'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="border border-[#DCE3EC] bg-[#F3F5F8]/50 animate-pulse h-[360px]"
                />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="border border-[#DCE3EC] bg-[#F3F5F8] p-12 text-center">
              <p className="text-base font-medium text-[#14284A] mb-2">
                No projects listed in {selectedCategory} yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All Works')}
                className="text-sm font-medium text-[#8E6A1E] underline underline-offset-4 cursor-pointer"
              >
                Show all {projects.length} completed works
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group border border-[#DCE3EC] bg-white flex flex-col transition-colors hover:border-[#1F3A5F]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6A1E]"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#E6ECF4] w-full">
                      <ResilientImage
                        src={getProjectImage(project.imageKey)}
                        alt={`${project.title} — ${project.department}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between w-full">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#5B6B80] mb-2">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.status}</span>
                        </div>

                        <h3 className="text-lg font-bold text-[#14284A] group-hover:text-[#1F3A5F] transition-colors mb-1.5">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#4E5E73] leading-snug mb-4">
                          {project.department}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#DCE3EC] flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold font-mono tabular-nums text-[#14284A]">
                            {project.valueDisplay}
                          </p>
                          <p className="text-xs text-[#5B6B80] mt-0.5">
                            {project.financialYear}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8E6A1E] shrink-0">
                          Details
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us & Trusted Government Clients (Adjacent Proof Section) */}
      <section id="clients" className="bg-[#14284A] text-white py-20 lg:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            {/* Why Choose Us */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#D6A94A] tracking-wide mb-2.5">
                Why Choose Siddhu Enterprises
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-10">
                Built to Departmental Standards
              </h2>

              <div className="divide-y divide-white/12 border-t border-b border-white/12">
                {WHY_US_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-6 flex gap-5">
                    <span className="text-sm font-mono text-[#D6A94A] pt-0.5 shrink-0">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-white/78 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Government Clients Ledger */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#D6A94A] tracking-wide mb-2.5">
                  Trusted By · Public-Sector Agencies
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-10">
                  Our Government Clients
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/12 border border-white/12">
                  {GOVERNMENT_CLIENTS.map((client) => (
                    <div
                      key={client.name}
                      className="bg-[#19325A] p-6 flex flex-col justify-between min-h-[144px]"
                    >
                      <h3 className="text-base font-semibold text-white leading-snug mb-3">
                        {client.name}
                      </h3>
                      <p className="text-xs text-white/70 leading-relaxed">
                        {client.division}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-white/65 mt-6">
                Completion certificates and audited balance sheets available upon official tender
                verification request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Inspection Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#0E1D37]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white max-w-2xl w-full border border-[#DCE3EC] overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] bg-[#E6ECF4] relative shrink-0">
              <ResilientImage
                src={getProjectImage(selectedProject.imageKey)}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#0E1D37]/85 text-white hover:bg-[#0E1D37] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E6A1E] font-medium mb-2">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.status}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.location}</span>
              </div>

              <h3
                id="project-modal-title"
                className="text-2xl font-bold text-[#14284A] mb-2"
              >
                {selectedProject.title}
              </h3>

              <p className="text-sm font-medium text-[#2B3A4F] mb-5">
                {selectedProject.department}
              </p>

              <p className="text-sm sm:text-base text-[#4E5E73] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <dl className="grid grid-cols-2 gap-6 py-4 border-t border-b border-[#DCE3EC] mb-6">
                <div>
                  <dt className="text-xs text-[#5B6B80] mb-1">Contract Value</dt>
                  <dd className="text-base font-semibold font-mono tabular-nums text-[#14284A]">
                    {selectedProject.valueDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6B80] mb-1">Execution Period</dt>
                  <dd className="text-base font-semibold font-mono tabular-nums text-[#14284A]">
                    {selectedProject.financialYear}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 text-sm font-medium text-[#2B3A4F] border border-[#DCE3EC] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onInquireAboutProject(title);
                  }}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors cursor-pointer"
                >
                  Inquire Similar Work
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
