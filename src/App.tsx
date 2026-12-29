import { useEffect, useMemo, useState } from 'react';
import { BuildersView } from './components/BuildersView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { CliLabView } from './components/CliLabView';
import { HandbookView } from './components/HandbookView';
import { JourneyView } from './components/JourneyView';
import { MyDocsView } from './components/MyDocsView';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { GUIDE_CHAPTERS } from './data/handbook';
import { TRANSLATIONS } from './data/translations';
import type {
  AppProgress,
  Language,
  ModePreference,
  TerminalTheme,
  UserNote,
  ViewTab,
} from './types';

const STORAGE_KEYS = {
  lang: 'mfg_lang_v1',
  dark: 'mfg_dark_v1',
  progress: 'mfg_progress_v1',
  notes: 'mfg_notes_v1',
};

const DEFAULT_PROGRESS: AppProgress = {
  completedSteps: [],
  completedMissions: [],
  completedStages: [],
  coins: 50,
  unlockedThemes: ['classic'],
  activeTheme: 'classic',
};

const DEFAULT_NOTES: UserNote[] = [
  {
    id: 'note-starter',
    title: 'Core RB5009 Safe Upgrade Checklist',
    category: 'Maintenance',
    content: `/system backup save name=pre-7.24.8 password="ReplacePassword!"\n/export file=pre-7.24.8\n/system package update set channel=long-term\n/system package update install\n# After reboot:\n/system routerboard upgrade`,
    updatedAt: '2026-12-27',
  },
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'en' || saved === 'ar' || saved === 'fa' ? saved : 'fa';
  });

  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.dark);
    return saved === 'true';
  });

  const [activeTab, setActiveTab] = useState<ViewTab>('handbook');
  const [mode, setMode] = useState<ModePreference>('cli');
  const [activeChapterId, setActiveChapterId] = useState<string>(GUIDE_CHAPTERS[0].id);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [progress, setProgress] = useState<AppProgress>(() =>
    safeReadJson<AppProgress>(STORAGE_KEYS.progress, DEFAULT_PROGRESS)
  );
  const [notes, setNotes] = useState<UserNote[]>(() =>
    safeReadJson<UserNote[]>(STORAGE_KEYS.notes, DEFAULT_NOTES)
  );

  const t = TRANSLATIONS[lang];
  const totalSteps = useMemo(
    () => GUIDE_CHAPTERS.reduce((sum, ch) => sum + ch.steps.length, 0),
    []
  );

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2200);
  };

  // Sync HTML dir/lang for RTL/LTR
  useEffect(() => {
    const isRtl = lang === 'fa' || lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  // Sync Tailwind v4 .dark class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem(STORAGE_KEYS.dark, String(dark));
  }, [dark]);

  // Persist progress & notes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // ignore storage quota errors
    }
  }, [notes]);

  // Global keyboard shortcuts (Ctrl/Cmd+K, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setCheatSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(t.handbook.copied);
  };

  const handleDownload = (filename: string, content: string, mime = 'text/plain') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`${filename} saved`);
  };

  const handleToggleStep = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedSteps.includes(stepId);
      const nextSteps = exists
        ? prev.completedSteps.filter((id) => id !== stepId)
        : [...prev.completedSteps, stepId];
      return {
        ...prev,
        completedSteps: nextSteps,
        coins: exists ? prev.coins : prev.coins + 10,
      };
    });
  };

  const handleCompleteMission = (missionId: string, reward: number) => {
    setProgress((prev) =>
      prev.completedMissions.includes(missionId)
        ? prev
        : {
            ...prev,
            completedMissions: [...prev.completedMissions, missionId],
            coins: prev.coins + reward,
          }
    );
    showToast(`+${reward} ${t.toolbar.coins}`);
  };

  const handleCompleteStage = (stageId: string, reward: number) => {
    setProgress((prev) =>
      prev.completedStages.includes(stageId)
        ? prev
        : {
            ...prev,
            completedStages: [...prev.completedStages, stageId],
            coins: prev.coins + reward,
          }
    );
    showToast(`+${reward} ${t.toolbar.coins}`);
  };

  const handleUnlockTheme = (theme: TerminalTheme, cost: number) => {
    setProgress((prev) => {
      if (prev.unlockedThemes.includes(theme) || prev.coins < cost) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        unlockedThemes: [...prev.unlockedThemes, theme],
        activeTheme: theme,
      };
    });
    showToast(`${theme} unlocked`);
  };

  const handleSelectTheme = (theme: TerminalTheme) => {
    setProgress((prev) => ({ ...prev, activeTheme: theme }));
  };

  const handleSaveNote = (
    data: Omit<UserNote, 'id' | 'updatedAt'>,
    editId?: string
  ) => {
    const stamp = new Date().toISOString().slice(0, 10);
    if (editId) {
      setNotes((prev) =>
        prev.map((n) => (n.id === editId ? { ...n, ...data, updatedAt: stamp } : n))
      );
    } else {
      setNotes((prev) => [
        { id: `note-${Date.now()}`, ...data, updatedAt: stamp },
        ...prev,
      ]);
    }
    showToast('Note saved');
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        language: lang,
        translationTemplate: TRANSLATIONS[lang],
        progress,
        notes,
      },
      null,
      2
    );
    handleDownload(`mikrotik-field-guide-${lang}.json`, payload, 'application/json');
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.progress && Array.isArray(parsed.progress.completedSteps)) {
          setProgress(parsed.progress as AppProgress);
        }
        if (Array.isArray(parsed.notes)) {
          setNotes(parsed.notes as UserNote[]);
        }
        showToast('JSON imported');
      } catch {
        showToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F5] text-[#18191B] dark:bg-[#111214] dark:text-[#EDEDEF] transition-colors">
      <Navbar
        lang={lang}
        setLang={setLang}
        dark={dark}
        toggleDark={() => setDark((d) => !d)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        t={t}
        coins={progress.coins}
        completedCount={progress.completedSteps.length}
        totalSteps={totalSteps}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 no-print">
        {activeTab === 'handbook' && (
          <HandbookView
            lang={lang}
            t={t}
            mode={mode}
            setMode={setMode}
            activeChapterId={activeChapterId}
            setActiveChapterId={setActiveChapterId}
            completedSteps={progress.completedSteps}
            onToggleStep={handleToggleStep}
            onCopy={handleCopy}
            onDownload={handleDownload}
            onOpenBuilders={() => setActiveTab('builders')}
          />
        )}

        {activeTab === 'builders' && (
          <BuildersView
            lang={lang}
            t={t}
            onCopy={handleCopy}
            onDownload={handleDownload}
          />
        )}

        {activeTab === 'lab' && (
          <CliLabView
            lang={lang}
            t={t}
            completedMissions={progress.completedMissions}
            onCompleteMission={handleCompleteMission}
            coins={progress.coins}
            unlockedThemes={progress.unlockedThemes}
            activeTheme={progress.activeTheme}
            onUnlockTheme={handleUnlockTheme}
            onSelectTheme={handleSelectTheme}
          />
        )}

        {activeTab === 'journey' && (
          <JourneyView
            lang={lang}
            t={t}
            completedStages={progress.completedStages}
            onCompleteStage={handleCompleteStage}
            coins={progress.coins}
            unlockedThemes={progress.unlockedThemes}
            activeTheme={progress.activeTheme}
            onUnlockTheme={handleUnlockTheme}
            onSelectTheme={handleSelectTheme}
          />
        )}

        {activeTab === 'docs' && (
          <MyDocsView
            lang={lang}
            t={t}
            notes={notes}
            onSaveNote={handleSaveNote}
            onDeleteNote={handleDeleteNote}
            onCopy={handleCopy}
            onDownload={handleDownload}
          />
        )}
      </main>

      <footer className="border-t border-[#E5E5E2] dark:border-[#24272D] mt-16 py-6 no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#646973] dark:text-[#8E94A0]">
          <span>
            MikroTik Field Guide · RouterOS v7.25.2 / v7.24.8 LTS · WinBox 4.1
          </span>
          <div className="flex items-center gap-4">
            <a
              href="https://help.mikrotik.com/docs/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#18191B] dark:hover:text-[#EDEDEF]"
            >
              help.mikrotik.com
            </a>
            <a
              href="https://mikrotik.com/download"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#18191B] dark:hover:text-[#EDEDEF]"
            >
              mikrotik.com/download
            </a>
            <button
              type="button"
              onClick={() => setCheatSheetOpen(true)}
              className="hover:text-[#18191B] dark:hover:text-[#EDEDEF] cursor-pointer"
            >
              {t.nav.cheatSheet}
            </button>
          </div>
        </div>
      </footer>

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        t={t}
        notes={notes}
        onSelectChapter={(chapterId) => {
          setActiveTab('handbook');
          setActiveChapterId(chapterId);
        }}
        onNavigateTab={setActiveTab}
        onCopy={handleCopy}
      />

      <CheatSheetModal
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
        lang={lang}
        t={t}
      />

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-[#18191B] dark:bg-[#EDEDEF] text-white dark:text-[#111214] text-xs font-semibold shadow-lg no-print">
          {toast}
        </div>
      )}
    </div>
  );
}
