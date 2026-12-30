import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FOOTER_ACCORDIONS } from '../data';
import {
  AnthropicWordmark,
  LinkedInIcon,
  XSocialIcon,
  YouTubeIcon,
} from './BrandMarks';

interface FooterProps {
  onOpenDoc: (docId: string) => void;
  onOpenTryClaude: () => void;
}

export function Footer({ onOpenDoc, onOpenTryClaude }: FooterProps) {
  const [openRows, setOpenRows] = useState<Record<string, boolean>>({});

  const toggleRow = (id: string) => {
    setOpenRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLink = (docId: string) => {
    if (docId === 'try-claude') {
      onOpenTryClaude();
    } else {
      onOpenDoc(docId);
    }
  };

  return (
    <footer className="w-full bg-[#141413] text-[#faf9f5]">
      <div className="mx-auto max-w-[1920px] px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-[100px] lg:pb-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_2fr_1fr] lg:gap-12">
          {/* Left Column: Wordmark + Bottom Copyright & Socials */}
          <div className="flex flex-col justify-between gap-12 lg:min-h-[620px]">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex w-fit items-center text-[#faf9f5] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
              aria-label="Back to top"
            >
              <AnthropicWordmark className="h-[22px] text-[19px]" />
            </a>

            <div className="hidden flex-col gap-5 lg:flex">
              <p className="text-[13px] font-normal text-[#8e8c85]">
                © 2026 Anthropic PBC
              </p>
              <div className="flex items-center gap-5 text-[#a9a79f]">
                <button
                  type="button"
                  aria-label="YouTube"
                  onClick={() => onOpenDoc('events')}
                  className="transition-colors hover:text-[#faf9f5]"
                >
                  <YouTubeIcon className="h-[22px] w-[22px]" />
                </button>
                <button
                  type="button"
                  aria-label="X"
                  onClick={() => onOpenDoc('inside-anthropic')}
                  className="transition-colors hover:text-[#faf9f5]"
                >
                  <XSocialIcon className="h-[18px] w-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="LinkedIn"
                  onClick={() => onOpenDoc('careers')}
                  className="transition-colors hover:text-[#faf9f5]"
                >
                  <LinkedInIcon className="h-[19px] w-[19px]" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Column: 9 Expandable Hairline Accordion Rows */}
          <div className="flex flex-col">
            {FOOTER_ACCORDIONS.map((item, idx) => {
              const isOpen = !!openRows[item.id];
              const isLast = idx === FOOTER_ACCORDIONS.length - 1;
              return (
                <div
                  key={item.id}
                  className={`border-t border-[#2f2f2c] ${isLast ? 'border-b border-[#2f2f2c]' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRow(item.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between py-6 text-left text-[16px] font-normal text-[#9f9d96] transition-colors duration-150 hover:text-[#faf9f5] focus-visible:outline-none focus-visible:text-[#faf9f5]"
                  >
                    <span className={isOpen ? 'text-[#faf9f5]' : ''}>{item.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#7c7a73] transition-transform duration-200 group-hover:text-[#faf9f5] ${
                        isOpen ? 'rotate-180 text-[#faf9f5]' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-6">
                      {item.columns ? (
                        <div
                          className={`grid gap-x-8 gap-y-3 ${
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
                                    onClick={() => handleLink(link.docId)}
                                    className="group inline-flex items-center gap-1.5 text-[14.5px] text-[#c7c5be] transition-colors hover:text-white"
                                  >
                                    <span>{link.label}</span>
                                    {link.external && (
                                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8c8a83] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                                    )}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ))}
                        </div>
                      ) : (
                        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                          {item.links.map((link) => (
                            <li key={link.label}>
                              <button
                                type="button"
                                onClick={() => handleLink(link.docId)}
                                className="group inline-flex items-center gap-1.5 text-[14.5px] text-[#c7c5be] transition-colors hover:text-white"
                              >
                                <span>{link.label}</span>
                                {link.external && (
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8c8a83] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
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

          {/* Right Column: Mission + Log In */}
          <div className="flex flex-col gap-12 lg:pl-16">
            <div>
              <h3 className="text-[15px] font-semibold text-[#faf9f5]">Our mission</h3>
              <p className="mt-3 max-w-[27ch] text-[15px] font-normal leading-[1.52] text-[#8f8d87]">
                Anthropic is a Public Benefit Corporation. Our mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity.
              </p>
            </div>

            <div>
              <h3 className="text-[15px] font-semibold text-[#faf9f5]">Log in</h3>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={onOpenTryClaude}
                    className="group inline-flex items-center gap-1.5 text-[15px] text-[#9f9d96] transition-colors hover:text-[#faf9f5]"
                  >
                    <span>Claude.ai</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7c7a73] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#faf9f5]" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTryClaude}
                    className="group inline-flex items-center gap-1.5 text-[15px] text-[#9f9d96] transition-colors hover:text-[#faf9f5]"
                  >
                    <span>Claude console</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7c7a73] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#faf9f5]" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile Copyright & Socials */}
        <div className="mt-16 flex flex-col gap-5 border-t border-[#2a2a27] pt-8 lg:hidden">
          <p className="text-[13px] font-normal text-[#8e8c85]">© 2026 Anthropic PBC</p>
          <div className="flex items-center gap-5 text-[#a9a79f]">
            <button
              type="button"
              aria-label="YouTube"
              onClick={() => onOpenDoc('events')}
              className="transition-colors hover:text-[#faf9f5]"
            >
              <YouTubeIcon className="h-[22px] w-[22px]" />
            </button>
            <button
              type="button"
              aria-label="X"
              onClick={() => onOpenDoc('inside-anthropic')}
              className="transition-colors hover:text-[#faf9f5]"
            >
              <XSocialIcon className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              aria-label="LinkedIn"
              onClick={() => onOpenDoc('careers')}
              className="transition-colors hover:text-[#faf9f5]"
            >
              <LinkedInIcon className="h-[19px] w-[19px]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
