import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_INFO } from '../data/siddhuDefaults';

interface NavbarProps {
  activeView: 'public' | 'admin';
  onNavigateView: (view: 'public' | 'admin', hash?: string) => void;
}

export function Navbar({ activeView, onNavigateView }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (view: 'public' | 'admin', hash?: string) => {
    setMobileOpen(false);
    onNavigateView(view, hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3EC]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLink('public', '#top')}
          className="text-lg font-bold tracking-tight text-[#14284A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E6A1E]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {FIRM_INFO.name}
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2B3A4F]"
        >
          <button
            type="button"
            onClick={() => handleLink('public', '#about')}
            className="hover:text-[#14284A] hover:underline underline-offset-4 decoration-[#8E6A1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLink('public', '#services')}
            className="hover:text-[#14284A] hover:underline underline-offset-4 decoration-[#8E6A1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLink('public', '#projects')}
            className="hover:text-[#14284A] hover:underline underline-offset-4 decoration-[#8E6A1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLink('public', '#financials')}
            className="hover:text-[#14284A] hover:underline underline-offset-4 decoration-[#8E6A1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Financials
          </button>
          <button
            type="button"
            onClick={() => handleLink('admin')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 decoration-[#8E6A1E] ${
              activeView === 'admin' ? 'text-[#8E6A1E] font-semibold' : 'hover:text-[#14284A]'
            }`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              activeView === 'admin'
                ? handleLink('public', '#top')
                : handleLink('public', '#contact')
            }
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6A1E]"
          >
            {activeView === 'admin' ? 'View Website' : 'Contact Us'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#14284A] border border-[#DCE3EC] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE3EC] bg-white px-5 py-4">
          <div className="flex flex-col gap-1">
            {[
              { label: 'About', view: 'public' as const, hash: '#about' },
              { label: 'Services', view: 'public' as const, hash: '#services' },
              { label: 'Projects', view: 'public' as const, hash: '#projects' },
              { label: 'Registrations & Financials', view: 'public' as const, hash: '#financials' },
              { label: 'Admin Portal', view: 'admin' as const, hash: undefined },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.view, item.hash)}
                className="w-full text-left py-3 px-2 text-sm font-medium text-[#14284A] hover:bg-[#F3F5F8] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLink('public', '#contact')}
              className="mt-2 w-full py-3 px-4 text-sm font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors text-center"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
