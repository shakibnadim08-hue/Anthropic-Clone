import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AnthropicMonogram } from './BrandMarks';

interface TryClaudeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDoc: (docId: string) => void;
}

const MODEL_OPTIONS = [
  {
    id: 'opus-56',
    name: 'Claude Opus 5.6',
    summary: 'Deep reasoning for complex coding, analysis, and interactive artifacts.',
    docId: 'model-opus-56',
  },
  {
    id: 'sonnet-56',
    name: 'Claude Sonnet 5.6',
    summary: 'Balanced speed and intelligence for everyday reports, reviews, and bug fixes.',
    docId: 'model-sonnet-56',
  },
  {
    id: 'fable-52',
    name: 'Claude Fable 5.2',
    summary: 'High-precision technical work across engineering, finance, and sciences.',
    docId: 'model-fable-52',
  },
  {
    id: 'mythos-52',
    name: 'Claude Mythos 5.2',
    summary: 'Long-context synthesis across archival literature and specifications.',
    docId: 'model-mythos-52',
  },
];

export function TryClaudeModal({ isOpen, onClose, onOpenDoc }: TryClaudeModalProps) {
  const [selectedModel, setSelectedModel] = useState('opus-56');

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

  const currentModel = MODEL_OPTIONS.find((m) => m.id === selectedModel) ?? MODEL_OPTIONS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="try-claude-title"
      onClick={onClose}
    >
      <div
        className="animate-modal w-full max-w-[580px] overflow-hidden rounded-[18px] border border-[#e5e2d9] bg-[#faf9f5] shadow-[0_32px_90px_-24px_rgba(20,20,19,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e5e2d9] px-7 py-5">
          <div className="flex items-center gap-3">
            <AnthropicMonogram className="h-[18px] w-auto text-[#141413]" />
            <h2 id="try-claude-title" className="text-[17px] font-semibold text-[#141413]">
              Choose a model
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e3e0d7] text-[#3b3a36] transition-colors hover:bg-[#f2f0e8]"
          >
            <X className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>

        <div className="p-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MODEL_OPTIONS.map((model) => {
              const active = model.id === selectedModel;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setSelectedModel(model.id)}
                  className={`flex flex-col rounded-[12px] border p-4 text-left transition-colors duration-150 ${
                    active
                      ? 'border-[#141413] bg-[#f3f1ea]'
                      : 'border-[#e5e2d9] bg-transparent hover:border-[#cac6b9] hover:bg-[#f6f4ed]'
                  }`}
                >
                  <span className="text-[15px] font-semibold text-[#141413]">
                    {model.name}
                  </span>
                  <span className="mt-1.5 text-[13.5px] leading-[1.45] text-[#5e5d57]">
                    {model.summary}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e2d9] pt-6">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDoc(currentModel.docId);
              }}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#5e5d57] transition-colors hover:text-[#141413]"
            >
              <span>View {currentModel.name} details</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDoc('opus-sonnet-56');
              }}
              className="inline-flex h-[42px] items-center gap-2 rounded-[9px] bg-[#141413] px-6 text-[14.5px] font-medium text-[#faf9f5] transition-colors hover:bg-[#2a2a27]"
            >
              <span>Open release brief</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
