import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { EditorialDocument } from '../data';

interface ArticleModalProps {
  doc: EditorialDocument | null;
  onClose: () => void;
  onOpenDoc: (docId: string) => void;
  onOpenTryClaude: () => void;
}

export function ArticleModal({
  doc,
  onClose,
  onOpenDoc,
  onOpenTryClaude,
}: ArticleModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal relative flex max-h-[88vh] w-full max-w-[740px] flex-col overflow-hidden rounded-[18px] border border-[#e5e2d9] bg-[#faf9f5] shadow-[0_32px_90px_-24px_rgba(20,20,19,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#e5e2d9] px-6 py-4 sm:px-9">
          <div className="flex items-center gap-2.5 text-[13px] text-[#5e5d57]">
            <span className="font-medium text-[#141413]">{doc.category}</span>
            {doc.date && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{doc.date}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e3e0d7] text-[#3b3a36] transition-colors hover:bg-[#f2f0e8] hover:text-[#141413]"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        {/* Scrollable Editorial Content */}
        <div className="overflow-y-auto px-6 py-8 sm:px-9 sm:py-10">
          <h2
            id="article-modal-title"
            className="font-serif text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[#141413] sm:text-[36px]"
          >
            {doc.title}
          </h2>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.55] text-[#55544e]">
            {doc.subtitle}
          </p>

          {doc.image && (
            <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-[#ebe8df]">
              <img
                src={doc.image}
                alt={doc.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {doc.specs && doc.specs.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4 rounded-[12px] bg-[#f3f1ea] p-5 sm:grid-cols-4">
              {doc.specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-1">
                  <span className="text-[12px] text-[#6b6962]">{spec.label}</span>
                  <span className="text-[14px] font-semibold text-[#141413] tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-9 space-y-7">
            {doc.sections.map((section) => (
              <div key={section.heading} className="border-t border-[#e5e2d9] pt-6">
                <h3 className="font-sans text-[18px] font-semibold tracking-[-0.015em] text-[#141413]">
                  {section.heading}
                </h3>
                <div className="mt-3 space-y-3.5 text-[15.5px] leading-[1.68] text-[#3d3c38]">
                  {section.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#e5e2d9] pt-7">
            {doc.id === 'opus-sonnet-56' && (
              <button
                type="button"
                onClick={() => onOpenDoc('system-card-56')}
                className="inline-flex h-[42px] items-center gap-2 rounded-[9px] bg-[#e5e3da] px-5 text-[14.5px] font-medium text-[#141413] transition-colors hover:bg-[#dad7cc]"
              >
                <span>View System Card</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTryClaude();
              }}
              className="inline-flex h-[42px] items-center gap-2 rounded-[9px] bg-[#141413] px-5 text-[14.5px] font-medium text-[#faf9f5] transition-colors hover:bg-[#2a2a27]"
            >
              <span>Try Claude</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-[42px] items-center rounded-[9px] border border-[#dfdcd2] px-5 text-[14.5px] font-medium text-[#3b3a36] transition-colors hover:bg-[#f2f0e8]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
