import { useState } from 'react';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { ANNOUNCEMENT_CARDS } from '../data';

interface AnnouncementsSectionProps {
  onOpenDoc: (docId: string) => void;
}

export function AnnouncementsSection({ onOpenDoc }: AnnouncementsSectionProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (id: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => undefined);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId(null);
      setOpenMenuId(null);
    }, 1100);
  };

  return (
    <section
      id="announcements"
      className="mx-auto max-w-[1920px] scroll-mt-[76px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:px-[100px]"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {ANNOUNCEMENT_CARDS.map((card) => {
          const isMenuOpen = openMenuId === card.id;
          return (
            <article
              key={card.id}
              id={card.id}
              className="relative flex min-h-[520px] flex-col rounded-[14px] bg-[#f3f1ea] p-7 sm:min-h-[560px] sm:p-9"
            >
              {/* Top Kicker Row */}
              <div className="relative flex items-center gap-3 text-[13.5px] text-[#5e5d57]">
                <button
                  type="button"
                  aria-label={`More options for ${card.title}`}
                  onClick={() => setOpenMenuId(isMenuOpen ? null : card.id)}
                  className="inline-flex h-[24px] items-center justify-center rounded-full bg-[#e5e3da] px-2.5 text-[#141413] transition-colors duration-150 hover:bg-[#d9d6cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
                >
                  <span className="flex items-center gap-[3px]" aria-hidden="true">
                    <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                    <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                    <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                  </span>
                </button>
                <span className="text-[#5e5d57]">{card.category}</span>
                <span className="text-[#5e5d57] tabular-nums">{card.date}</span>

                {isMenuOpen && (
                  <div className="animate-dropdown absolute left-0 top-9 z-20 w-44 rounded-xl border border-[#e3e0d7] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(20,20,19,0.18)]">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenuId(null);
                        onOpenDoc(card.docId);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13.5px] text-[#141413] transition-colors hover:bg-[#f3f1ea]"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-[#67655e]" />
                      <span>Read article</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyLink(card.id)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13.5px] text-[#141413] transition-colors hover:bg-[#f3f1ea]"
                    >
                      {copiedId === card.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#2d6a4f]" />
                          <span>Link copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#67655e]" />
                          <span>Copy link</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Card Title & Copy */}
              <div className="mt-6">
                <h3 className="font-sans text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#141413] sm:text-[26px]">
                  <button
                    type="button"
                    onClick={() => onOpenDoc(card.docId)}
                    className="text-left transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:underline"
                  >
                    {card.title}
                  </button>
                </h3>
                <p className="mt-4 max-w-[46ch] text-[15.5px] font-normal leading-[1.55] text-[#45443f]">
                  {card.description}
                </p>
              </div>

              {/* Bottom Action Rows & Full-Width CTA */}
              <div className="mt-auto pt-14">
                {card.rows.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-4 border-t border-[#e0ddd3] py-4 text-[15px]"
                  >
                    <span className="font-medium text-[#141413]">{row.title}</span>
                    <div className="flex items-center gap-5">
                      {row.links.map((link) => (
                        <button
                          key={link.label}
                          type="button"
                          onClick={() => onOpenDoc(link.docId)}
                          className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[#5e5d57] transition-colors duration-150 hover:text-[#141413] focus-visible:outline-none focus-visible:underline"
                        >
                          <span>{link.label}</span>
                          {link.icon === 'arrow' && (
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                              strokeWidth={1.6}
                            />
                          )}
                          {link.icon === 'download' && (
                            <ArrowDownToLine
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
                              strokeWidth={1.6}
                            />
                          )}
                          {link.icon === 'external' && (
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              strokeWidth={1.6}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => onOpenDoc(card.docId)}
                  className="group mt-3 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[9px] bg-[#e5e3da] text-[15px] font-medium text-[#141413] transition-colors duration-150 hover:bg-[#dad7cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
                >
                  <span>Read announcement</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
