/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { EDITORIAL_DOCS } from './data';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { SafetyShowcase } from './components/SafetyShowcase';
import { Footer } from './components/Footer';
import { FullscreenMenu } from './components/FullscreenMenu';
import { SearchPage } from './components/SearchPage';
import { ArticleModal } from './components/ArticleModal';
import { TryClaudeModal } from './components/TryClaudeModal';

export default function App() {
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTryClaudeOpen, setIsTryClaudeOpen] = useState(false);
  const savedScrollY = useRef(0);

  useEffect(() => {
    document.title = isSearchActive ? 'Search | Anthropic website recreation' : 'Anthropic website recreation';
  }, [isSearchActive]);

  const handleOpenSearch = () => {
    savedScrollY.current = window.scrollY;
    setIsSearchActive(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCloseSearch = () => {
    setIsSearchActive(false);
    setSearchQuery('');
    const restoreY = savedScrollY.current;
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: restoreY, behavior: 'auto' });
    });
  };

  const handleOpenDoc = (docId: string) => {
    if (docId === 'try-claude') {
      setIsTryClaudeOpen(true);
      return;
    }
    if (EDITORIAL_DOCS[docId]) {
      setActiveDocId(docId);
    } else {
      setActiveDocId('opus-sonnet-56');
    }
  };

  const handleScrollToSection = (sectionId: string) => {
    const scrollNow = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (isSearchActive) {
      setIsSearchActive(false);
      setSearchQuery('');
      window.requestAnimationFrame(scrollNow);
    } else {
      scrollNow();
    }
  };

  const activeDoc = activeDocId ? EDITORIAL_DOCS[activeDocId] ?? null : null;

  return (
    <div className="min-h-screen w-full bg-[#faf9f5] text-[#141413]">
      <Header
        isSearchActive={isSearchActive}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onOpenSearch={handleOpenSearch}
        onCloseSearch={handleCloseSearch}
        onOpenDoc={handleOpenDoc}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenTryClaude={() => setIsTryClaudeOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {isSearchActive ? (
        <main className="pt-[76px]">
          <SearchPage
            query={searchQuery}
            onSelectQuery={setSearchQuery}
            onOpenDoc={handleOpenDoc}
          />
        </main>
      ) : (
        <>
          <main className="pt-[76px]">
            <HeroSection
              onOpenDoc={handleOpenDoc}
              onOpenTryClaude={() => setIsTryClaudeOpen(true)}
            />
            <AnnouncementsSection onOpenDoc={handleOpenDoc} />
            <SafetyShowcase onOpenDoc={handleOpenDoc} />
          </main>

          <Footer
            onOpenDoc={handleOpenDoc}
            onOpenTryClaude={() => setIsTryClaudeOpen(true)}
          />
        </>
      )}

      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenDoc={handleOpenDoc}
        onOpenTryClaude={() => setIsTryClaudeOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      <TryClaudeModal
        isOpen={isTryClaudeOpen}
        onClose={() => setIsTryClaudeOpen(false)}
        onOpenDoc={handleOpenDoc}
      />

      <ArticleModal
        doc={activeDoc}
        onClose={() => setActiveDocId(null)}
        onOpenDoc={handleOpenDoc}
        onOpenTryClaude={() => setIsTryClaudeOpen(true)}
      />
    </div>
  );
}
