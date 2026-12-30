import { SAFETY_CARDS } from '../data';

interface SafetyShowcaseProps {
  onOpenDoc: (docId: string) => void;
}

export function SafetyShowcase({ onOpenDoc }: SafetyShowcaseProps) {
  return (
    <section id="safety-showcase" className="mx-auto max-w-[1920px] px-5 pb-28 sm:px-8 sm:pb-36 lg:px-[100px]">
      {/* Double subtle hairline rule matching the screenshot separator */}
      <div className="mb-12 flex flex-col gap-10">
        <div className="h-px w-full bg-[#e5e2d9]" />
        <div className="h-px w-full bg-[#e5e2d9]" />
      </div>

      {/* 4-Column Editorial Art Grid */}
      <div className="grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {SAFETY_CARDS.map((card) => (
          <article key={card.id} className="flex flex-col">
            {/* Quiet Kicker */}
            <div className="flex items-center gap-3 text-[13.5px] text-[#5e5d57]">
              <button
                type="button"
                aria-label={`Open ${card.title}`}
                onClick={() => onOpenDoc(card.docId)}
                className="inline-flex h-[24px] items-center justify-center rounded-full bg-[#e5e3da] px-2.5 text-[#141413] transition-colors duration-150 hover:bg-[#d9d6cb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30"
              >
                <span className="flex items-center gap-[3px]" aria-hidden="true">
                  <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                  <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                  <span className="h-[2.5px] w-[2.5px] rounded-full bg-current" />
                </span>
              </button>
              <span className="truncate">{card.kicker}</span>
            </div>

            {/* Artwork + Title + Description */}
            <button
              type="button"
              onClick={() => onOpenDoc(card.docId)}
              className="group mt-5 flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 rounded-[10px]"
            >
              <div className="aspect-[410/513] w-full overflow-hidden rounded-[8px] bg-[#eae7de]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                />
              </div>

              <h3 className="mt-6 font-sans text-[23px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#141413] transition-opacity duration-150 group-hover:opacity-75 sm:text-[25px]">
                {card.title}
              </h3>

              <p className="mt-3 max-w-[38ch] text-[15px] font-normal leading-[1.52] text-[#5e5d57]">
                {card.description}
              </p>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
