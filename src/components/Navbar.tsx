import { useRef, useState } from 'react';
import {
  Download,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { Language, TranslationDict, ViewTab } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  dark: boolean;
  toggleDark: () => void;
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  t: TranslationDict;
  coins: number;
  completedCount: number;
  totalSteps: number;
  onOpenSearch: () => void;
  onOpenCheatSheet: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
}

const LANG_OPTIONS: Array<{ id: Language; label: string }> = [
  { id: 'fa', label: 'فارسی' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية' },
];

export function Navbar({
  lang,
  setLang,
  dark,
  toggleDark,
  activeTab,
  setActiveTab,
  t,
  coins,
  completedCount,
  totalSteps,
  onOpenSearch,
  onOpenCheatSheet,
  onExportJson,
  onImportJson,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const navItems: Array<{ id: ViewTab; label: string }> = [
    { id: 'handbook', label: t.nav.handbook },
    { id: 'builders', label: t.nav.builders },
    { id: 'lab', label: t.nav.lab },
    { id: 'journey', label: t.nav.journey },
    { id: 'docs', label: t.nav.docs },
  ];

  const pct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <>
      {/* Strict 3-zone top bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#F6F6F5]/95 dark:bg-[#111214]/95 backdrop-blur border-b border-[#E5E5E2] dark:border-[#24272D] no-print">
        <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('handbook')}
            className="font-display text-lg font-bold tracking-tight text-[#18191B] dark:text-[#EDEDEF] whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BD6] rounded"
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#52565E] dark:text-[#A3A8B2]"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#18191B] dark:text-[#FFFFFF] font-semibold'
                      : 'hover:text-[#18191B] dark:hover:text-[#EDEDEF]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#1D5BD6] dark:bg-[#6094F6]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (+ mobile menu button on small viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCheatSheet}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#1D5BD6] hover:bg-[#1749AD] dark:bg-[#6094F6] dark:hover:bg-[#7CA8F8] text-white dark:text-[#0E131D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.cheatSheet}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E5E2] dark:border-[#2A2E36] text-[#18191B] dark:text-[#EDEDEF] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] px-4 py-3 no-print">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-start px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EEF3FC] dark:bg-[#1E2940] text-[#1D5BD6] dark:text-[#6094F6]'
                      : 'text-[#3F434A] dark:text-[#C4C8D0] hover:bg-[#F3F3F1] dark:hover:bg-[#1E2127]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onOpenCheatSheet();
                setMobileMenuOpen(false);
              }}
              className="mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#1D5BD6] dark:bg-[#6094F6] text-white dark:text-[#0E131D] text-center cursor-pointer"
            >
              {t.nav.cheatSheet}
            </button>
          </div>
        </div>
      )}

      {/* Workspace Utility Strip below header */}
      <div className="border-b border-[#E5E5E2] dark:border-[#24272D] bg-white/70 dark:bg-[#15171B]/80 no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Search trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-[#E5E5E2] dark:border-[#2A2E36] bg-[#F6F6F5] dark:bg-[#1C1F25] text-xs text-[#616670] dark:text-[#9CA2AE] hover:border-[#C7CAD1] dark:hover:border-[#3D424D] transition-colors min-w-[200px] sm:min-w-[280px] cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate flex-1 text-start">{t.toolbar.searchPlaceholder}</span>
            <kbd className="hidden sm:inline font-mono text-[11px] text-[#7A7F8A] dark:text-[#868C98]">
              Ctrl K
            </kbd>
          </button>

          {/* Right controls: plain metadata + Language + Theme */}
          <div className="flex items-center gap-4 text-xs text-[#52565E] dark:text-[#A3A8B2]">
            <div className="hidden sm:flex items-center gap-2 tabular-nums whitespace-nowrap shrink-0">
              <span>
                {t.toolbar.progress} {pct}%
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {coins} {t.toolbar.coins}
              </span>
            </div>

            {/* Language dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E5E5E2] dark:border-[#2A2E36] hover:bg-[#F3F3F1] dark:hover:bg-[#1E2127] text-[#18191B] dark:text-[#EDEDEF] font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang.toUpperCase()}</span>
              </button>

              {langMenuOpen && (
                <div
                  className={`absolute top-full mt-1.5 w-44 rounded-lg border border-[#E5E5E2] dark:border-[#2A2E36] bg-white dark:bg-[#181A1F] shadow-lg z-50 py-1 ${
                    lang === 'en' ? 'right-0' : 'left-0'
                  }`}
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setLang(opt.id);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-start px-3 py-2 text-xs hover:bg-[#F3F3F1] dark:hover:bg-[#23272F] flex items-center justify-between cursor-pointer ${
                        lang === opt.id
                          ? 'font-semibold text-[#1D5BD6] dark:text-[#6094F6]'
                          : 'text-[#3F434A] dark:text-[#C4C8D0]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-mono text-[11px]">{opt.id.toUpperCase()}</span>
                    </button>
                  ))}
                  <div className="my-1 border-t border-[#E5E5E2] dark:border-[#2A2E36]" />
                  <button
                    type="button"
                    onClick={() => {
                      onExportJson();
                      setLangMenuOpen(false);
                    }}
                    className="w-full text-start px-3 py-2 text-xs text-[#3F434A] dark:text-[#C4C8D0] hover:bg-[#F3F3F1] dark:hover:bg-[#23272F] flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.toolbar.exportJson}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      fileRef.current?.click();
                      setLangMenuOpen(false);
                    }}
                    className="w-full text-start px-3 py-2 text-xs text-[#3F434A] dark:text-[#C4C8D0] hover:bg-[#F3F3F1] dark:hover:bg-[#23272F] flex items-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t.toolbar.importJson}</span>
                  </button>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImportJson(file);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            {/* Light/Dark toggle */}
            <button
              type="button"
              onClick={toggleDark}
              aria-label={dark ? t.toolbar.lightMode : t.toolbar.darkMode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E5E5E2] dark:border-[#2A2E36] hover:bg-[#F3F3F1] dark:hover:bg-[#1E2127] text-[#18191B] dark:text-[#EDEDEF] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {dark ? t.toolbar.lightMode : t.toolbar.darkMode}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
