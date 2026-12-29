import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { COMMAND_INDEX, GUIDE_CHAPTERS, WINBOX_SHORTCUTS } from '../data/handbook';
import { tText } from '../data/translations';
import type { Language, TranslationDict, UserNote, ViewTab } from '../types';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationDict;
  notes: UserNote[];
  onSelectChapter: (chapterId: string) => void;
  onNavigateTab: (tab: ViewTab) => void;
  onCopy: (text: string) => void;
}

export function SearchOverlay({
  open,
  onClose,
  lang,
  t,
  notes,
  onSelectChapter,
  onNavigateTab,
  onCopy,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        chapters: GUIDE_CHAPTERS.slice(0, 4),
        commands: COMMAND_INDEX.slice(0, 5),
        shortcuts: WINBOX_SHORTCUTS.slice(0, 4),
        notes: notes.slice(0, 3),
      };
    }
    return {
      chapters: GUIDE_CHAPTERS.filter(
        (ch) =>
          tText(ch.title, lang).toLowerCase().includes(q) ||
          tText(ch.summary, lang).toLowerCase().includes(q) ||
          ch.steps.some(
            (s) =>
              tText(s.title, lang).toLowerCase().includes(q) ||
              s.cli.toLowerCase().includes(q)
          )
      ),
      commands: COMMAND_INDEX.filter(
        (c) =>
          c.command.toLowerCase().includes(q) ||
          c.winboxMenu.toLowerCase().includes(q) ||
          tText(c.description, lang).toLowerCase().includes(q)
      ),
      shortcuts: WINBOX_SHORTCUTS.filter(
        (sc) =>
          sc.keysWin.toLowerCase().includes(q) ||
          sc.keysMac.toLowerCase().includes(q) ||
          tText(sc.action, lang).toLowerCase().includes(q)
      ),
      notes: notes.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
      ),
    };
  }, [query, lang, notes]);

  if (!open) return null;

  const total =
    results.chapters.length +
    results.commands.length +
    results.shortcuts.length +
    results.notes.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/50 backdrop-blur-[2px] no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-[#E5E5E2] dark:border-[#2A2E36] bg-white dark:bg-[#16181C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5E5E2] dark:border-[#24272D]">
          <Search className="w-4 h-4 text-[#6B707A] dark:text-[#8E94A0] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="flex-1 bg-transparent text-sm text-[#18191B] dark:text-[#EDEDEF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-[#6B707A] hover:text-[#18191B] dark:hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-5">
          {total === 0 ? (
            <div className="py-10 text-center text-sm text-[#6B707A] dark:text-[#8E94A0]">
              {t.search.noResults}
            </div>
          ) : (
            <>
              {results.chapters.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-semibold text-[#6B707A] dark:text-[#8E94A0]">
                    {t.search.chapters}
                  </div>
                  {results.chapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        onSelectChapter(ch.id);
                        onClose();
                      }}
                      className="w-full text-start px-3 py-2 rounded-lg hover:bg-[#F3F3F1] dark:hover:bg-[#1F232A] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[#18191B] dark:text-[#EDEDEF]">
                        {ch.number}. {tText(ch.title, lang)}
                      </span>
                      <span className="font-mono text-[11px] text-[#6B707A] dark:text-[#8E94A0] shrink-0">
                        {ch.versionTag}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.commands.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-semibold text-[#6B707A] dark:text-[#8E94A0]">
                    {t.search.commands}
                  </div>
                  {results.commands.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onCopy(c.example);
                        onClose();
                      }}
                      className="w-full text-start px-3 py-2 rounded-lg hover:bg-[#F3F3F1] dark:hover:bg-[#1F232A] flex flex-col gap-0.5 cursor-pointer"
                    >
                      <span dir="ltr" className="font-mono text-xs font-medium text-[#1D5BD6] dark:text-[#6094F6] text-left">
                        {c.command}
                      </span>
                      <span className="text-xs text-[#5B6068] dark:text-[#9CA2AE]">
                        {tText(c.description, lang)}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {results.shortcuts.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-semibold text-[#6B707A] dark:text-[#8E94A0]">
                    {t.search.shortcuts}
                  </div>
                  {results.shortcuts.map((sc) => (
                    <div
                      key={sc.id}
                      className="px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-[#3F434A] dark:text-[#C4C8D0]">
                        {tText(sc.action, lang)}
                      </span>
                      <kbd dir="ltr" className="font-mono text-[11px] text-[#646973] dark:text-[#969CA8] shrink-0">
                        {sc.keysWin}
                      </kbd>
                    </div>
                  ))}
                </div>
              )}

              {results.notes.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-semibold text-[#6B707A] dark:text-[#8E94A0]">
                    {t.search.notes}
                  </div>
                  {results.notes.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        onNavigateTab('docs');
                        onClose();
                      }}
                      className="w-full text-start px-3 py-2 rounded-lg hover:bg-[#F3F3F1] dark:hover:bg-[#1F232A] text-sm text-[#18191B] dark:text-[#EDEDEF] cursor-pointer"
                    >
                      {n.title}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-[#EFEFEC] dark:border-[#23262C] text-[11px] text-[#6B707A] dark:text-[#8E94A0]">
          {t.search.escHint}
        </div>
      </div>
    </div>
  );
}
