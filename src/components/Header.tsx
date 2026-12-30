import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';
import { NAV_DROPDOWNS, type NavDropdownConfig } from '../data';
import { AnthropicKineticLogo } from './BrandMarks';

interface HeaderProps {
  isSearchActive: boolean;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  onOpenDoc: (docId: string) => void;
  onOpenMenu: () => void;
  onOpenTryClaude: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const LEFT_DROPDOWNS: NavDropdownConfig['id'][] = ['research', 'policy', 'commitments'];

export function Header({
  isSearchActive,
  searchQuery,
  onSearchQueryChange,
  onOpenSearch,
  onCloseSearch,
  onOpenDoc,
  onOpenMenu,
  onOpenTryClaude,
  onScrollToSection,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<NavDropdownConfig['id'] | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Switch to the compact mark after the page begins to scroll.
      setScrolled(window.scrollY > 120);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchActive) {
      setOpenDropdown(null);
      window.setTimeout(() => searchInputRef.current?.focus(), 20);
    }
  }, [isSearchActive]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        if (isSearchActive) {
          onCloseSearch();
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSearchActive, onCloseSearch]);

  const toggleDropdown = (id: NavDropdownConfig['id']) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const handleLinkClick = (docId: string) => {
    setOpenDropdown(null);
    if (isSearchActive) onCloseSearch();
    if (docId === 'try-claude') {
      onOpenTryClaude();
    } else {
      onOpenDoc(docId);
    }
  };

  const showFullWordmark = isSearchActive || !scrolled;

  const renderDropdownPanel = (config: NavDropdownConfig) => {
    const colCount = config.columns.length;
    const gridColsClass =
      colCount === 3
        ? 'grid-cols-3'
        : colCount === 2
          ? 'grid-cols-2'
          : 'grid-cols-1';

    return (
      <div
        className={`animate-dropdown absolute top-[calc(100%+12px)] z-50 rounded-[18px] border border-[#eae7de] bg-white px-8 py-7 shadow-[0_22px_50px_-18px_rgba(20,20,19,0.18)] ${config.widthClass} ${
          config.align === 'left' ? 'left-0' : 'right-0'
        }`}
        role="menu"
        aria-label={`${config.label} menu`}
      >
        <div className={`grid gap-x-10 gap-y-2 ${gridColsClass}`}>
          {config.columns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col">
              {column.heading && (
                <p className="mb-3.5 text-[14px] font-medium text-[#8b8982]">
                  {column.heading}
                </p>
              )}
              <ul className="space-y-3.5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.docId)}
                      className="group inline-flex w-full items-center justify-between text-left text-[15px] font-normal text-[#3b3a36] transition-colors duration-150 hover:text-[#141413] focus-visible:outline-none focus-visible:underline"
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      {item.external && (
                        <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[#8b8982] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#141413]" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <header
      ref={headerRef}
      className="fixed left-0 right-0 top-0 z-40 h-[76px] w-full bg-[#faf9f5] transition-colors duration-200"
    >
      <div className="mx-auto flex h-full max-w-[1920px] items-center justify-between px-5 sm:px-8 lg:px-[100px]">
        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              if (isSearchActive) onCloseSearch();
              onScrollToSection('announcements');
            }}
            className="inline-flex h-[34px] items-center whitespace-nowrap rounded-full border border-[#e3e0d7] bg-transparent px-4 text-[13.5px] font-medium text-[#3b3a36] transition-colors duration-150 hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
          >
            News
          </button>

          {LEFT_DROPDOWNS.map((id) => {
            const config = NAV_DROPDOWNS[id];
            const isOpen = openDropdown === id;
            return (
              <div key={id} className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown(id)}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 ${
                    isOpen
                      ? 'border-[#141413] bg-[#141413] text-[#faf9f5]'
                      : 'border-[#e3e0d7] bg-transparent text-[#3b3a36] hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413]'
                  }`}
                >
                  <span>{config.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#faf9f5]' : 'text-[#67655e]'
                    }`}
                    strokeWidth={1.8}
                  />
                </button>
                {isOpen && renderDropdownPanel(config)}
              </div>
            );
          })}
        </nav>

        {/* Search button on smaller screens */}
        <div className="flex items-center lg:hidden">
          {!isSearchActive && (
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#e3e0d7] text-[#3b3a36] transition-colors hover:bg-[#f2f0e8]"
            >
              <Search className="h-4 w-4" strokeWidth={1.8} />
            </button>
          )}
        </div>

        {/* Centered brand mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpenDropdown(null);
            if (isSearchActive) onCloseSearch();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded px-1 py-1 text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 ${
            isSearchActive ? 'hidden lg:flex' : ''
          }`}
          aria-label="Anthropic Home"
        >
          <AnthropicKineticLogo compact={!showFullWordmark} className="text-[19px]" />
        </a>

        {/* Search and menu controls */}
        {isSearchActive ? (
          <div className="flex flex-1 items-center justify-end gap-2 lg:flex-none">
            <div className="flex h-[34px] w-full max-w-[360px] items-center gap-2 rounded-lg border border-[#3b6bb5] bg-[#f4f2ec] px-3 ring-2 ring-[#3b6bb5]/20 lg:w-[320px] xl:w-[360px]">
              <Search className="h-[14px] w-[14px] shrink-0 text-[#6e6c65]" strokeWidth={1.7} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Enter search..."
                aria-label="Search Anthropic"
                className="w-full bg-transparent text-[13.5px] text-[#141413] placeholder:text-[#88857d] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onCloseSearch}
              aria-label="Close search"
              className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-[#141413] bg-[#141413] text-[#faf9f5] transition-colors hover:bg-[#2a2a27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/40"
            >
              <X className="h-[15px] w-[15px]" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                onOpenMenu();
              }}
              aria-label="Open menu"
              className="inline-flex h-[34px] w-[34px] shrink-0 flex-col items-center justify-center gap-[4px] rounded-lg border border-[#e3e0d7] bg-transparent text-[#3b3a36] transition-colors duration-150 hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
            >
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {/* Company dropdown */}
            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => toggleDropdown('company')}
                aria-expanded={openDropdown === 'company'}
                aria-haspopup="menu"
                className={`inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 ${
                  openDropdown === 'company'
                    ? 'border-[#141413] bg-[#141413] text-[#faf9f5]'
                    : 'border-[#e3e0d7] bg-transparent text-[#3b3a36] hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413]'
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'company' ? 'rotate-180 text-[#faf9f5]' : 'text-[#67655e]'
                  }`}
                  strokeWidth={1.8}
                />
              </button>
              {openDropdown === 'company' && renderDropdownPanel(NAV_DROPDOWNS.company)}
            </div>

            {/* Try Claude dropdown */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => toggleDropdown('tryClaude')}
                aria-expanded={openDropdown === 'tryClaude'}
                aria-haspopup="menu"
                className={`inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 ${
                  openDropdown === 'tryClaude'
                    ? 'border-[#141413] bg-[#141413] text-[#faf9f5]'
                    : 'border-[#e3e0d7] bg-transparent text-[#3b3a36] hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413]'
                }`}
              >
                <span>Try Claude</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'tryClaude' ? 'rotate-180 text-[#faf9f5]' : 'text-[#67655e]'
                  }`}
                  strokeWidth={1.8}
                />
              </button>
              {openDropdown === 'tryClaude' && renderDropdownPanel(NAV_DROPDOWNS.tryClaude)}
            </div>

            {/* Search Icon Button */}
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                onOpenSearch();
              }}
              aria-label="Search site"
              className="hidden h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#e3e0d7] bg-transparent text-[#3b3a36] transition-colors duration-150 hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 lg:inline-flex"
            >
              <Search className="h-[15px] w-[15px]" strokeWidth={1.7} />
            </button>

            {/* Menu Drawer Trigger */}
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                onOpenMenu();
              }}
              aria-label="Open menu"
              className="inline-flex h-[34px] w-[34px] flex-col items-center justify-center gap-[4px] rounded-lg border border-[#e3e0d7] bg-transparent text-[#3b3a36] transition-colors duration-150 hover:border-[#cbc7ba] hover:bg-[#f2f0e8] hover:text-[#141413] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
            >
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
              <span className="h-[1.5px] w-[13px] rounded-full bg-current" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
