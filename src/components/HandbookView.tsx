import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Monitor,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  COMMAND_CATEGORIES,
  COMMAND_INDEX,
  GUIDE_CHAPTERS,
  OFFICIAL_RELEASES,
  WINBOX_FEATURES,
  WINBOX_SHORTCUTS,
} from '../data/handbook';
import { tText } from '../data/translations';
import type {
  CommandEntry,
  Language,
  ModePreference,
  TranslationDict,
} from '../types';
import { BlueprintsSection } from './BlueprintsSection';
import { PhotoFrame } from './PhotoFrame';
import { TopologyDiagram } from './TopologyDiagram';

interface HandbookViewProps {
  lang: Language;
  t: TranslationDict;
  mode: ModePreference;
  setMode: (mode: ModePreference) => void;
  activeChapterId: string;
  setActiveChapterId: (id: string) => void;
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  onCopy: (text: string, label?: string) => void;
  onDownload: (filename: string, content: string, mime?: string) => void;
  onOpenBuilders: () => void;
}

export function HandbookView({
  lang,
  t,
  mode,
  setMode,
  activeChapterId,
  setActiveChapterId,
  completedSteps,
  onToggleStep,
  onCopy,
  onDownload,
  onOpenBuilders,
}: HandbookViewProps) {
  const [cmdCategory, setCmdCategory] = useState<CommandEntry['category'] | 'all'>('all');
  const [cmdQuery, setCmdQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeChapter =
    GUIDE_CHAPTERS.find((c) => c.id === activeChapterId) || GUIDE_CHAPTERS[0];

  const handleCopy = (id: string, value: string) => {
    onCopy(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
  };

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    return COMMAND_INDEX.filter((item) => {
      if (cmdCategory !== 'all' && item.category !== cmdCategory) return false;
      if (!q) return true;
      return (
        item.command.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.winboxMenu.toLowerCase().includes(q) ||
        tText(item.description, lang).toLowerCase().includes(q)
      );
    });
  }, [cmdCategory, cmdQuery, lang]);

  const jumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const el = document.getElementById('handbook-chapters');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-14">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 py-2">
          <p className="text-xs font-medium text-[#1D5BD6] dark:text-[#6094F6]">
            {t.hero.kicker}
          </p>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.15] tracking-tight text-[#18191B] dark:text-[#F4F5F7]">
            {t.hero.title}
          </h1>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#4F545D] dark:text-[#A9AFBA] max-w-[62ch]">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpToChapter(activeChapter.id)}
              className="px-5 py-2.5 rounded-lg bg-[#1D5BD6] hover:bg-[#1749AD] dark:bg-[#6094F6] dark:hover:bg-[#7CA8F8] text-white dark:text-[#0E131D] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.hero.startReading}
            </button>
            <button
              type="button"
              onClick={onOpenBuilders}
              className="px-5 py-2.5 rounded-lg border border-[#D7D8D4] dark:border-[#2F343D] bg-white dark:bg-[#181A1F] hover:bg-[#F3F3F1] dark:hover:bg-[#22252C] text-[#18191B] dark:text-[#EDEDEF] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.hero.openBuilders}
            </button>
          </div>

          {/* Clean unboxed version strip */}
          <div className="pt-5 border-t border-[#E5E5E2] dark:border-[#24272D] grid grid-cols-3 gap-4 tabular-nums">
            <div>
              <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
                {t.hero.latestStable}
              </div>
              <div className="font-mono text-lg font-semibold text-[#18191B] dark:text-[#EDEDEF] mt-0.5">
                v7.25.2
              </div>
            </div>
            <div>
              <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
                {t.hero.latestLts}
              </div>
              <div className="font-mono text-lg font-semibold text-[#18191B] dark:text-[#EDEDEF] mt-0.5">
                v7.24.8
              </div>
            </div>
            <div>
              <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
                {t.hero.latestWinbox}
              </div>
              <div className="font-mono text-lg font-semibold text-[#18191B] dark:text-[#EDEDEF] mt-0.5">
                v4.1
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <TopologyDiagram lang={lang} onJumpChapter={jumpToChapter} />
        </div>
      </section>

      {/* Latest Official Releases */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E5E5E2] dark:border-[#24272D] pb-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
              {t.handbook.releasesTitle}
            </h2>
            <p className="text-sm text-[#5B6068] dark:text-[#9CA2AE] mt-1">
              {t.handbook.releasesSubtitle}
            </p>
          </div>
          <a
            href="https://mikrotik.com/download"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D5BD6] dark:text-[#6094F6] hover:underline whitespace-nowrap shrink-0"
          >
            <span>mikrotik.com/download</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFICIAL_RELEASES.map((rel) => (
            <article
              key={rel.id}
              className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#646973] dark:text-[#8E94A0] tabular-nums">
                  <span>{rel.product}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rel.channel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rel.date}</span>
                </div>
                <div className="font-mono text-2xl font-semibold text-[#18191B] dark:text-[#F4F5F7]">
                  {rel.version}
                </div>
                <p className="text-sm leading-relaxed text-[#4F545D] dark:text-[#A9AFBA]">
                  {tText(rel.summary, lang)}
                </p>
                <ul className="space-y-2 pt-2 border-t border-[#F0F0EC] dark:border-[#23262C]">
                  {rel.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-xs leading-relaxed text-[#52565E] dark:text-[#A2A8B4]"
                    >
                      • {tText(h, lang)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Chapters Workspace */}
      <section id="handbook-chapters" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E5E2] dark:border-[#24272D] pb-4">
          <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            {t.handbook.chaptersTitle}
          </h2>

          {/* Segmented CLI / WinBox 4 Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EAEAE6] dark:bg-[#1D2026] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setMode('cli')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'cli'
                  ? 'bg-white dark:bg-[#2A2E37] text-[#18191B] dark:text-[#FFFFFF] shadow-sm'
                  : 'text-[#595E67] dark:text-[#9CA2AE] hover:text-[#18191B] dark:hover:text-[#EDEDEF]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.handbook.modeCli}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('winbox')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'winbox'
                  ? 'bg-white dark:bg-[#2A2E37] text-[#18191B] dark:text-[#FFFFFF] shadow-sm'
                  : 'text-[#595E67] dark:text-[#9CA2AE] hover:text-[#18191B] dark:hover:text-[#EDEDEF]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>{t.handbook.modeWinbox}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Chapter Sidebar Rail */}
          <aside className="lg:col-span-4 space-y-1.5 lg:sticky lg:top-24">
            {GUIDE_CHAPTERS.map((ch) => {
              const isSelected = ch.id === activeChapter.id;
              const doneSteps = ch.steps.filter((s) => completedSteps.includes(s.id)).length;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapterId(ch.id)}
                  className={`w-full text-start px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#191C22] border-[#1D5BD6] dark:border-[#6094F6]'
                      : 'bg-transparent border-transparent hover:bg-white/70 dark:hover:bg-[#16181C] hover:border-[#E5E5E2] dark:hover:border-[#24272D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#646973] dark:text-[#8E94A0] tabular-nums">
                    <span className="font-mono">
                      {ch.number} · {tText(ch.category, lang)}
                    </span>
                    <span>
                      {doneSteps}/{ch.steps.length}
                    </span>
                  </div>
                  <div
                    className={`text-sm mt-1 leading-snug ${
                      isSelected
                        ? 'font-semibold text-[#18191B] dark:text-[#FFFFFF]'
                        : 'font-medium text-[#3B3F46] dark:text-[#C5C9D1]'
                    }`}
                  >
                    {tText(ch.title, lang)}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Active Chapter Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2 pb-4 border-b border-[#E5E5E2] dark:border-[#24272D]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#646973] dark:text-[#8E94A0] tabular-nums">
                <span className="font-mono">
                  {activeChapter.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{tText(activeChapter.category, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.versionTag}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.readTime}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#18191B] dark:text-[#F4F5F7]">
                {tText(activeChapter.title, lang)}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F545D] dark:text-[#A9AFBA] max-w-[70ch]">
                {tText(activeChapter.summary, lang)}
              </p>
              {activeChapter.photo && (
                <div className="pt-3">
                  <PhotoFrame
                    src={activeChapter.photo}
                    alt={activeChapter.photoAlt || tText(activeChapter.title, lang)}
                    aspectClass="aspect-[21/9]"
                    className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D]"
                  />
                </div>
              )}
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {activeChapter.steps.map((step, idx) => {
                const isDone = completedSteps.includes(step.id);
                const copyKey = `${step.id}-${mode}`;
                return (
                  <article
                    key={step.id}
                    className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-mono text-[#646973] dark:text-[#8E94A0]">
                          {activeChapter.number}.{idx + 1}
                        </div>
                        <h4 className="text-base sm:text-lg font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                          {tText(step.title, lang)}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleStep(step.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer ${
                          isDone
                            ? 'border-[#0F766E] dark:border-[#2DD4BF] bg-[#ECFAF8] dark:bg-[#112A27] text-[#0F766E] dark:text-[#5EEAD4]'
                            : 'border-[#D7D8D4] dark:border-[#2F343D] text-[#3F434A] dark:text-[#C4C8D0] hover:bg-[#F3F3F1] dark:hover:bg-[#22252C]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{isDone ? t.handbook.completed : t.handbook.markComplete}</span>
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4F545D] dark:text-[#A9AFBA]">
                      {tText(step.explanation, lang)}
                    </p>

                    {step.safeModeRecommended && (
                      <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FDF8EE] dark:bg-[#2A2213] border border-[#F0DFB8] dark:border-[#4A3B1E] text-xs text-[#92400E] dark:text-[#FCD34D]">
                        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{t.handbook.safeModeNote}</span>
                      </div>
                    )}

                    {/* Mode-aware instruction surface */}
                    {mode === 'cli' ? (
                      <div className="rounded-lg overflow-hidden border border-[#262B35] bg-[#14171D]">
                        <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#252A34] text-[11px] text-[#9CA3AF]">
                          <span className="font-mono">RouterOS v7 CLI</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(copyKey, step.cli)}
                            className="inline-flex items-center gap-1 text-[#CBD5E1] hover:text-white cursor-pointer"
                          >
                            {copiedId === copyKey ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.handbook.copied}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{t.handbook.copy}</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre
                          dir="ltr"
                          className="p-4 text-[13px] leading-relaxed font-mono text-[#E6EBF2] overflow-x-auto text-left"
                        >
                          <code>{step.cli}</code>
                        </pre>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-[#E5E5E2] dark:border-[#2A2E36] bg-[#F8F9FA] dark:bg-[#1C1F25] p-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[#646973] dark:text-[#8E94A0]">
                            {t.handbook.winboxPathLabel}
                          </span>
                          <code
                            dir="ltr"
                            className="font-mono font-medium text-[#1D5BD6] dark:text-[#6094F6]"
                          >
                            {step.winboxPath}
                          </code>
                        </div>
                        <p className="text-sm leading-relaxed text-[#383C42] dark:text-[#CBD0DA]">
                          {tText(step.winboxSteps, lang)}
                        </p>
                      </div>
                    )}

                    {step.verifyCli && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                        <span className="text-[#646973] dark:text-[#8E94A0]">
                          {t.handbook.verifyLabel}:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`${step.id}-verify`, step.verifyCli!)}
                          className="inline-flex items-center gap-2 font-mono text-[#1D5BD6] dark:text-[#6094F6] hover:underline cursor-pointer"
                          dir="ltr"
                        >
                          <span>{step.verifyCli}</span>
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    )}

                    {step.caution && (
                      <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FEF2F2] dark:bg-[#2B1719] border border-[#FECACA] dark:border-[#512529] text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{tText(step.caution, lang)}</span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Real-World IT Admin Blueprints & Gallery */}
      <BlueprintsSection lang={lang} onCopy={onCopy} onDownload={onDownload} />

      {/* WinBox 4.0 & 4.1 New Features + Shortcuts Matrix */}
      <section className="space-y-8 pt-4 border-t border-[#E5E5E2] dark:border-[#24272D]">
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            {t.handbook.winboxFeaturesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WINBOX_FEATURES.map((f) => (
              <div
                key={f.id}
                className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 space-y-2"
              >
                <div className="font-mono text-xs text-[#1D5BD6] dark:text-[#6094F6]">
                  {f.since}
                </div>
                <h3 className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                  {tText(f.title, lang)}
                </h3>
                <p className="text-xs leading-relaxed text-[#52565E] dark:text-[#A2A8B4]">
                  {tText(f.detail, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
              {t.handbook.shortcutsTitle}
            </h2>
            <p className="text-sm text-[#5B6068] dark:text-[#9CA2AE] mt-1">
              {t.handbook.shortcutsSubtitle}
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C]">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E5E5E2] dark:border-[#24272D] text-xs text-[#646973] dark:text-[#8E94A0]">
                  <th className="py-3 px-4 text-start font-medium">{t.handbook.keyWinLinux}</th>
                  <th className="py-3 px-4 text-start font-medium">{t.handbook.keyMac}</th>
                  <th className="py-3 px-4 text-start font-medium">{t.handbook.actionCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEC] dark:divide-[#23262C]">
                {WINBOX_SHORTCUTS.map((sc) => (
                  <tr key={sc.id} className="hover:bg-[#F9F9F8] dark:hover:bg-[#1B1E23]">
                    <td className="py-3 px-4 font-mono text-xs font-medium text-[#18191B] dark:text-[#EDEDEF] whitespace-nowrap" dir="ltr">
                      {sc.keysWin}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#52565E] dark:text-[#A3A8B2] whitespace-nowrap" dir="ltr">
                      {sc.keysMac}
                    </td>
                    <td className="py-3 px-4 text-xs sm:text-sm text-[#3F434A] dark:text-[#C4C8D0]">
                      <div>{tText(sc.action, lang)}</div>
                      {sc.note && (
                        <div className="text-[11px] text-[#6B707A] dark:text-[#8E94A0] mt-0.5">
                          {tText(sc.note, lang)}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Searchable 24-Command Index */}
      <section className="space-y-4 pt-4 border-t border-[#E5E5E2] dark:border-[#24272D]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
              {t.handbook.commandIndexTitle}
            </h2>
            <p className="text-sm text-[#5B6068] dark:text-[#9CA2AE] mt-1">
              {t.handbook.commandIndexSubtitle}
            </p>
          </div>
          <input
            type="search"
            value={cmdQuery}
            onChange={(e) => setCmdQuery(e.target.value)}
            placeholder={t.toolbar.searchPlaceholder}
            className="px-3.5 py-2 rounded-lg border border-[#E5E5E2] dark:border-[#2A2E36] bg-white dark:bg-[#16181C] text-xs text-[#18191B] dark:text-[#EDEDEF] min-w-[240px] focus:outline-none focus:ring-2 focus:ring-[#1D5BD6]"
          />
        </div>

        {/* Interactive Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          {COMMAND_CATEGORIES.map((cat) => {
            const active = cmdCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCmdCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1D5BD6] dark:bg-[#6094F6] text-white dark:text-[#0E131D]'
                    : 'bg-[#ECECE8] dark:bg-[#1E2127] text-[#4B5058] dark:text-[#A9AFBA] hover:text-[#18191B] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {tText(cat.label, lang)}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C]">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E5E5E2] dark:border-[#24272D] text-xs text-[#646973] dark:text-[#8E94A0]">
                <th className="py-3 px-4 text-start font-medium">{t.handbook.commandCol}</th>
                <th className="py-3 px-4 text-start font-medium">{t.handbook.descCol}</th>
                <th className="py-3 px-4 text-start font-medium">{t.handbook.menuCol}</th>
                <th className="py-3 px-4 text-end font-medium w-20" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEFEC] dark:divide-[#23262C]">
              {filteredCommands.map((item) => (
                <tr key={item.id} className="hover:bg-[#F9F9F8] dark:hover:bg-[#1B1E23]">
                  <td className="py-3 px-4 font-mono text-xs font-medium text-[#1D5BD6] dark:text-[#6094F6] whitespace-nowrap" dir="ltr">
                    {item.command}
                  </td>
                  <td className="py-3 px-4 text-xs sm:text-sm text-[#3F434A] dark:text-[#C4C8D0]">
                    {tText(item.description, lang)}
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px] text-[#646973] dark:text-[#8E94A0] whitespace-nowrap" dir="ltr">
                    {item.winboxMenu}
                  </td>
                  <td className="py-3 px-4 text-end">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.example)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#52565E] dark:text-[#A3A8B2] hover:text-[#1D5BD6] dark:hover:text-[#6094F6] cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === item.id ? t.handbook.copied : t.handbook.copy}</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCommands.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-xs text-[#6B707A] dark:text-[#8E94A0]">
                    {t.search.noResults}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
