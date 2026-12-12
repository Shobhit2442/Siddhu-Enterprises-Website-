import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { AboutAndServices } from './components/AboutAndServices';
import { AdminPortal } from './components/AdminPortal';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinancialsAndRegistrations } from './components/FinancialsAndRegistrations';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsAndClients } from './components/ProjectsAndClients';
import {
  DEFAULT_FINANCIALS,
  DEFAULT_PROJECTS,
  DEFAULT_REGISTRATIONS,
} from './data/siddhuDefaults';
import { auth } from './lib/firebase';
import {
  fetchFinancials,
  fetchProjects,
  fetchRegistrations,
} from './lib/firestoreService';
import {
  FinancialRecord,
  ProjectRecord,
  RegistrationRecord,
} from './types/models';

function SiddhuEnterprisesApp() {
  const [activeView, setActiveView] = useState<'public' | 'admin'>(() =>
    window.location.hash === '#admin' ? 'admin' : 'public',
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [dbProjects, setDbProjects] = useState<ProjectRecord[]>([]);
  const [dbFinancials, setDbFinancials] = useState<FinancialRecord[]>([]);
  const [dbRegistrations, setDbRegistrations] = useState<RegistrationRecord[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [prefillSubject, setPrefillSubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadPublicCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const [projs, fins, regs] = await Promise.all([
        fetchProjects(),
        fetchFinancials(),
        fetchRegistrations(),
      ]);
      setDbProjects(projs);
      setDbFinancials(fins);
      setDbRegistrations(regs);
    } catch (err) {
      // Fallback gracefully to verified baseline data if public read encounters transient error
      console.error('Public catalog load notice:', err);
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublicCatalog();
  }, [loadPublicCatalog]);

  const projectsToDisplay = dbProjects.length > 0 ? dbProjects : DEFAULT_PROJECTS;
  const financialsToDisplay =
    dbFinancials.length > 0 ? dbFinancials : DEFAULT_FINANCIALS;
  const registrationsToDisplay =
    dbRegistrations.length > 0 ? dbRegistrations : DEFAULT_REGISTRATIONS;

  const peakTurnoverLakhs = financialsToDisplay.reduce(
    (max, item) => (item.turnoverLakhs > max ? item.turnoverLakhs : max),
    433,
  );

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, '');
    if (!id || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigateView = useCallback(
    (view: 'public' | 'admin', hash?: string) => {
      setActiveView(view);
      if (view === 'admin') {
        window.history.replaceState(null, '', '#admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.history.replaceState(null, '', hash || '#top');
        scrollToHash(hash || '#top');
      }
    },
    [scrollToHash],
  );

  const handleInquireAboutProject = useCallback(
    (projectTitle: string) => {
      setPrefillSubject(projectTitle);
      handleNavigateView('public', '#contact');
    },
    [handleNavigateView],
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B3A4F]">
      <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

      {activeView === 'admin' ? (
        <AdminPortal
          user={user}
          authReady={authReady}
          dbProjects={dbProjects}
          dbFinancials={dbFinancials}
          dbRegistrations={dbRegistrations}
          onRefreshPublicData={loadPublicCatalog}
        />
      ) : (
        <main className="flex-1">
          <HeroSection
            projectCount={projectsToDisplay.length}
            peakTurnoverLakhs={peakTurnoverLakhs}
            yearsTracked={financialsToDisplay.length}
            onScrollTo={(hash) => scrollToHash(hash)}
          />
          <AboutAndServices />
          <ProjectsAndClients
            projects={projectsToDisplay}
            loading={catalogLoading}
            onInquireAboutProject={handleInquireAboutProject}
          />
          <FinancialsAndRegistrations
            financials={financialsToDisplay}
            registrations={registrationsToDisplay}
          />
          <ContactSection
            prefillSubject={prefillSubject}
            onNavigateView={handleNavigateView}
          />
        </main>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiddhuEnterprisesApp />
    </ErrorBoundary>
  );
}
