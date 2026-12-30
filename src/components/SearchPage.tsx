import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEARCHABLE_ITEMS, TOP_SEARCHES } from '../data';

interface SearchPageProps {
  query: string;
  onSelectQuery: (q: string) => void;
  onOpenDoc: (docId: string) => void;
}

const ARCHIVAL_IMAGES = [
  '/assets/images/card-institute.png',
  '/assets/images/card-constitution.png',
  '/assets/images/card-rsp.png',
  '/assets/images/card-policy.png',
  '/assets/images/menu-math.png',
  '/assets/images/menu-opus.png',
  '/assets/images/menu-darkmatter.png',
  '/assets/images/menu-oss.png',
  '/assets/images/menu-ai-research.png',
];

const RING_SPECS = [
  { radius: 9.5, count: 14 },
  { radius: 13.8, count: 20 },
  { radius: 18.2, count: 26 },
  { radius: 22.8, count: 32 },
  { radius: 27.6, count: 38 },
  { radius: 32.5, count: 44 },
  { radius: 37.6, count: 48 },
  { radius: 42.8, count: 52 },
];

const DOC_IDS_FOR_TILES = [
  'anthropic-institute',
  'claude-constitution',
  'rsp',
  'core-safety',
  'golden-math-library',
  'opus-sonnet-56',
  'dark-matter',
  'oss-scanner',
  'ai-changing-research',
];

interface SpiralTile {
  key: string;
  left: string;
  top: string;
  image: string;
  docId: string;
  objPos: string;
  delayMs: number;
  size: number;
}

export function SearchPage({ query, onSelectQuery, onOpenDoc }: SearchPageProps) {
  const trimmed = query.trim().toLowerCase();

  const spiralTiles = useMemo<SpiralTile[]>(() => {
    const tiles: SpiralTile[] = [];
    let idx = 0;
    const positions = ['15% 20%', '50% 50%', '85% 25%', '25% 80%', '75% 75%', '40% 15%', '60% 85%'];

    RING_SPECS.forEach((ring, rIdx) => {
      const phaseOffset = rIdx * 0.23;
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + phaseOffset;
        const x = 50 + Math.cos(angle) * ring.radius;
        const y = 50 + Math.sin(angle) * ring.radius;
        const artIdx = (idx * 5 + rIdx * 3) % ARCHIVAL_IMAGES.length;
        const posIdx = (idx * 7 + rIdx) % positions.length;
        tiles.push({
          key: `tile-${rIdx}-${i}`,
          left: `${x}%`,
          top: `${y}%`,
          image: ARCHIVAL_IMAGES[artIdx],
          docId: DOC_IDS_FOR_TILES[artIdx],
          objPos: positions[posIdx],
          delayMs: rIdx * 70 + (i % 10) * 18,
          size: 11 + (idx % 3) * 1.5,
        });
        idx++;
      }
    });
    return tiles;
  }, []);

  const results = useMemo(() => {
    if (!trimmed) return [];
    return SEARCHABLE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  return (
    <section
      aria-label="Search Anthropic"
      className="min-h-[calc(100vh-76px)] w-full bg-[#faf9f5]"
    >
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-[1920px] grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_340px] lg:px-[100px] lg:py-8">
        {/* Left/Center: Animated Spiral Mosaic OR Live Filtered Results */}
        <div className="flex min-h-[420px] w-full items-center justify-center lg:min-h-[680px]">
          {trimmed ? (
            <div className="w-full max-w-[780px] self-start pt-8">
              <div className="mb-6 flex items-baseline justify-between border-b border-[#e5e2d9] pb-4">
                <p className="text-[14px] text-[#5e5d57]">
                  <span className="font-semibold text-[#141413] tabular-nums">
                    {results.length}
                  </span>{' '}
                  {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
                </p>
                <button
                  type="button"
                  onClick={() => onSelectQuery('')}
                  className="text-[13.5px] font-medium text-[#5e5d57] transition-colors hover:text-[#141413]"
                >
                  Clear search
                </button>
              </div>

              {results.length === 0 ? (
                <p className="py-12 text-[16px] text-[#6b6962]">
                  No matching documents found. Try one of the topics on the right.
                </p>
              ) : (
                <ul className="divide-y divide-[#e5e2d9]">
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onOpenDoc(item.id)}
                        className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#f3f1ea]/70 sm:px-3 rounded-lg"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          {item.image && (
                            <img
                              src={item.image}
                              alt=""
                              className="h-14 w-14 shrink-0 rounded-[6px] object-cover bg-[#ebe8df]"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[12.5px] text-[#6b6962]">
                              <span>{item.category}</span>
                              {item.date && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">{item.date}</span>
                                </>
                              )}
                            </div>
                            <h3 className="mt-1 truncate text-[18px] font-semibold tracking-[-0.015em] text-[#141413]">
                              {item.title}
                            </h3>
                            <p className="mt-0.5 line-clamp-1 text-[14.5px] text-[#5e5d57]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#8b8982] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#141413]"
                          strokeWidth={1.6}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="relative aspect-square w-full max-w-[660px] select-none">
              {spiralTiles.map((tile) => (
                <button
                  key={tile.key}
                  type="button"
                  onClick={() => onOpenDoc(tile.docId)}
                  aria-label="Open archival story"
                  style={{
                    left: tile.left,
                    top: tile.top,
                    width: `${tile.size}px`,
                    height: `${tile.size}px`,
                    animationDelay: `${tile.delayMs}ms`,
                  }}
                  className="animate-spiral-tile absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2px] bg-[#ebe8df] transition-transform duration-200 hover:z-20 hover:scale-[2.6] focus-visible:z-20 focus-visible:scale-[2.6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/40"
                >
                  <img
                    src={tile.image}
                    alt=""
                    style={{ objectPosition: tile.objPos }}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar: Top Searches */}
        <aside className="flex flex-col items-start lg:self-center">
          <h2 className="font-sans text-[15px] font-semibold text-[#141413]">
            Top searches
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5 lg:flex-col lg:items-start lg:gap-2.5">
            {TOP_SEARCHES.map((term) => {
              const isSelected = trimmed === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => onSelectQuery(isSelected ? '' : term)}
                  className={`inline-flex h-[32px] items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] font-normal transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]/30 ${
                    isSelected
                      ? 'bg-[#141413] text-[#faf9f5]'
                      : 'bg-[#f0eee6] text-[#4c4b46] hover:bg-[#e5e2d8] hover:text-[#141413]'
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
