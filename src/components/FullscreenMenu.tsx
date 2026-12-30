import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, X } from 'lucide-react';
import {
  FOOTER_ACCORDIONS,
  MENU_FEATURED_STORIES,
  NAV_DROPDOWNS,
} from '../data';
import { LinkedInIcon, XSocialIcon, YouTubeIcon } from './BrandMarks';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDoc: (docId: string) => void;
  onOpenTryClaude: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const PRIMARY_NAV_SECTIONS: { label: string; dropdownId: 'research' | 'policy' | 'commitments' | 'company' }[] = [
  { label: 'Research', dropdownId: 'research' },
  { label: 'Policy', dropdownId: 'policy' },
  { label: 'Commitments', dropdownId: 'commitments' },
  { label: 'Company', dropdownId: 'company' },
];

const SECONDARY_ACCORDION_IDS = ['products', 'models', 'solutions', 'help', 'terms'];

export function FullscreenMenu({
  isOpen,
  onClose,
  onOpenDoc,
  onOpenTryClaude,
  onScrollToSection,
}: FullscreenMenuProps) {
  const [expandedPrimary, setExpandedPrimary] = useState<string | null>(null);
  const [expandedAccordions, setExpandedAccordions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const secondaryAccordions = FOOTER_ACCORDIONS.filter((item) =>
    SECONDARY_ACCORDION_IDS.includes(item.id)
  );

  const toggleAccordion = (id: string) => {
    setExpandedAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenAndClose = (docId: string) => {
    onClose();
    if (docId === 'try-claude') {
      onOpenTryClaude();
    } else {
      onOpenDoc(docId);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#141413] text-[#faf9f5]"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
    >
      {/* Top-right Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="fixed right-6 top-6 z-20 inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[#32322f] bg-[#141413]/90 text-[#c9c6be] transition-colors duration-150 hover:border-[#4c4c47] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:right-10 lg:right-[100px]"
      >
        <X className="h-4 w-4" strokeWidth={1.7} />
      </button>

      {/* Main Split Body */}
      <div className="dark-scroll mx-auto grid h-full w-full max-w-[1920px] grid-cols-1 overflow-y-auto px-6 py-12 sm:px-10 lg:grid-cols-[490px_1fr] lg:gap-20 lg:overflow-hidden lg:px-[100px] lg:py-0 xl:grid-cols-[560px_1fr]">
        {/* Featured stories */}
        <div className="dark-scroll order-2 mt-12 border-t border-[#2a2a27] pt-10 lg:order-1 lg:mt-0 lg:h-full lg:overflow-y-auto lg:border-t-0 lg:py-20 lg:pr-6">
          <div className="flex flex-col gap-16">
            {MENU_FEATURED_STORIES.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => handleOpenAndClose(story.docId)}
                className="group flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-lg"
              >
                <div className="mb-3 flex items-center gap-3 text-[13px] font-normal text-[#8e8c85]">
                  {story.category && <span>{story.category}</span>}
                  <span>{story.date}</span>
                </div>

                {story.aspect === 'wide' ? (
                  <div className="mb-4 aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-[#1d1c19]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="mb-4 aspect-square w-[320px] max-w-full overflow-hidden rounded-[4px] bg-[#22211e] sm:w-[360px]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <h3
                  className={`font-sans text-[19px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#faf9f5] transition-colors group-hover:text-white ${
                    story.aspect === 'square' ? 'max-w-[360px]' : ''
                  }`}
                >
                  {story.title}
                </h3>
              </button>
            ))}
          </div>
        </div>

        {/* Right Primary Navigation & Footer Utility Column */}
        <div className="dark-scroll order-1 flex flex-col justify-between lg:order-2 lg:h-full lg:overflow-y-auto lg:pl-16 lg:pt-36 lg:pb-12 xl:pl-28">
          <div>
            {/* Big Primary Links */}
            <nav aria-label="Main overlay navigation" className="flex flex-col items-start gap-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#faf9f5] transition-colors hover:text-white sm:text-[36px]"
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onScrollToSection('announcements');
                }}
                className="text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#8f8d87] transition-colors hover:text-[#faf9f5] sm:text-[36px]"
              >
                News
              </button>

              {PRIMARY_NAV_SECTIONS.map((item) => {
                const isExpanded = expandedPrimary === item.label;
                const config = NAV_DROPDOWNS[item.dropdownId];
                return (
                  <div key={item.label} className="w-full">
                    <button
                      type="button"
                      onClick={() => setExpandedPrimary(isExpanded ? null : item.label)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-3 text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-[#8f8d87] transition-colors hover:text-[#faf9f5] sm:text-[36px]"
                    >
                      <span className={isExpanded ? 'text-[#faf9f5]' : ''}>{item.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#faf9f5]' : 'text-[#8f8d87]'
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>

                    {isExpanded && config && (
                      <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 pb-3 pl-1 sm:grid-cols-3">
                        {config.columns.flatMap((col) => col.links).map((link) => (
                          <button
                            key={link.label}
                            type="button"
                            onClick={() => handleOpenAndClose(link.docId)}
                            className="text-left text-[15px] text-[#b4b1aa] transition-colors hover:text-[#faf9f5]"
                          >
                            {link.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Secondary Accordion Section */}
            <div className="mt-16 border-t border-[#2c2c29]">
              {secondaryAccordions.map((item) => {
                const isExpanded = !!expandedAccordions[item.id];
                return (
                  <div key={item.id} className="border-b border-[#2c2c29]">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between py-5 text-left text-[15.5px] font-normal text-[#b7b5ae] transition-colors hover:text-[#faf9f5]"
                    >
                      <span className={isExpanded ? 'font-medium text-[#faf9f5]' : ''}>
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#8c8a83] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#faf9f5]' : ''
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pb-6 pt-1">
                        {item.columns ? (
                          <div
                            className={`grid gap-x-10 gap-y-3 ${
                              item.columns.length === 2
                                ? 'grid-cols-1 sm:grid-cols-2'
                                : 'grid-cols-1'
                            }`}
                          >
                            {item.columns.map((col, colIdx) => (
                              <ul key={colIdx} className="space-y-3">
                                {col.map((link) => (
                                  <li key={link.label}>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenAndClose(link.docId)}
                                      className="group inline-flex items-center gap-1.5 text-[14.5px] text-[#9b9992] transition-colors hover:text-[#faf9f5]"
                                    >
                                      <span>{link.label}</span>
                                      {link.external && (
                                        <ArrowUpRight className="h-3.5 w-3.5 text-[#75736d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#faf9f5]" />
                                      )}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            ))}
                          </div>
                        ) : (
                          <ul className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
                            {item.links.map((link) => (
                              <li key={link.label}>
                                <button
                                  type="button"
                                  onClick={() => handleOpenAndClose(link.docId)}
                                  className="group inline-flex items-center gap-1.5 text-[14.5px] text-[#9b9992] transition-colors hover:text-[#faf9f5]"
                                >
                                  <span>{link.label}</span>
                                  {link.external && (
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#75736d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#faf9f5]" />
                                  )}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Buttons & Social Icons Row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTryClaude();
                }}
                className="inline-flex h-[40px] items-center gap-2 rounded-lg border border-[#3a3a36] bg-[#1e1e1c] px-4 text-[14.5px] font-medium text-[#faf9f5] transition-colors hover:bg-[#2a2a27]"
              >
                <span>Try Claude</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#a9a79f]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => handleOpenAndClose('contact-sales')}
                className="inline-flex h-[40px] items-center gap-2 rounded-lg border border-[#3a3a36] bg-[#1e1e1c] px-4 text-[14.5px] font-medium text-[#faf9f5] transition-colors hover:bg-[#2a2a27]"
              >
                <span>Contact Sales</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#a9a79f]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => handleOpenAndClose('download-app')}
                className="inline-flex h-[40px] items-center rounded-lg border border-[#3a3a36] bg-[#1e1e1c] px-4 text-[14.5px] font-medium text-[#faf9f5] transition-colors hover:bg-[#2a2a27]"
              >
                Download app
              </button>
            </div>

            <div className="flex items-center gap-5 text-[#a9a79f]">
              <button
                type="button"
                aria-label="YouTube"
                onClick={() => handleOpenAndClose('events')}
                className="transition-colors hover:text-[#faf9f5]"
              >
                <YouTubeIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="X"
                onClick={() => handleOpenAndClose('inside-anthropic')}
                className="transition-colors hover:text-[#faf9f5]"
              >
                <XSocialIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() => handleOpenAndClose('careers')}
                className="transition-colors hover:text-[#faf9f5]"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
