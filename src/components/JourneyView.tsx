import { useState } from 'react';
import { Award, Check, Lock } from 'lucide-react';
import { JOURNEY_STAGES, TERMINAL_THEMES } from '../data/missions';
import { tText } from '../data/translations';
import type { Language, TerminalTheme, TranslationDict } from '../types';

interface JourneyViewProps {
  lang: Language;
  t: TranslationDict;
  completedStages: string[];
  onCompleteStage: (stageId: string, coins: number) => void;
  coins: number;
  unlockedThemes: TerminalTheme[];
  activeTheme: TerminalTheme;
  onUnlockTheme: (theme: TerminalTheme, cost: number) => void;
  onSelectTheme: (theme: TerminalTheme) => void;
}

export function JourneyView({
  lang,
  t,
  completedStages,
  onCompleteStage,
  coins,
  unlockedThemes,
  activeTheme,
  onUnlockTheme,
  onSelectTheme,
}: JourneyViewProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<Record<string, 'correct' | 'wrong'>>({});

  const completedCount = completedStages.length;
  const highestStage = [...JOURNEY_STAGES]
    .reverse()
    .find((s) => completedStages.includes(s.id));
  const currentRank = highestStage
    ? tText(highestStage.rank, lang)
    : tText(JOURNEY_STAGES[0].rank, lang);

  const handleCheck = (stageId: string, correctIndex: number, reward: number) => {
    const choice = selectedAnswers[stageId];
    if (choice === undefined) return;
    if (choice === correctIndex) {
      setFeedback((prev) => ({ ...prev, [stageId]: 'correct' }));
      if (!completedStages.includes(stageId)) {
        onCompleteStage(stageId, reward);
      }
    } else {
      setFeedback((prev) => ({ ...prev, [stageId]: 'wrong' }));
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2 border-b border-[#E5E5E2] dark:border-[#24272D] pb-5">
        <h1 className="font-display text-3xl font-bold text-[#18191B] dark:text-[#F4F5F7]">
          {t.journey.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-[#52565E] dark:text-[#A3A8B2] max-w-[68ch]">
          {t.journey.subtitle}
        </p>
      </div>

      {/* Progress Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5">
          <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
            {t.journey.currentRank}
          </div>
          <div className="font-display text-xl font-bold text-[#18191B] dark:text-[#EDEDEF] mt-1 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#1D5BD6] dark:text-[#6094F6]" />
            <span>{currentRank}</span>
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 tabular-nums">
          <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
            {t.journey.stagesCompleted}
          </div>
          <div className="font-mono text-2xl font-bold text-[#18191B] dark:text-[#EDEDEF] mt-1">
            {completedCount} / {JOURNEY_STAGES.length}
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 tabular-nums">
          <div className="text-xs text-[#646973] dark:text-[#8E94A0]">
            {t.journey.coinsBalance}
          </div>
          <div className="font-mono text-2xl font-bold text-[#1D5BD6] dark:text-[#6094F6] mt-1">
            {coins}
          </div>
        </div>
      </div>

      {/* 7 Stages Quiz List */}
      <div className="space-y-5">
        {JOURNEY_STAGES.map((stage) => {
          const done = completedStages.includes(stage.id);
          const choice = selectedAnswers[stage.id];
          const fb = feedback[stage.id];

          return (
            <article
              key={stage.id}
              className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#646973] dark:text-[#8E94A0] tabular-nums">
                    Stage {stage.stageNumber} · {tText(stage.rank, lang)} · +{stage.rewardCoins}{' '}
                    {t.toolbar.coins}
                  </div>
                  <h2 className="text-lg font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                    {tText(stage.title, lang)}
                  </h2>
                  <p className="text-xs text-[#5B6068] dark:text-[#9CA2AE]">
                    {tText(stage.description, lang)}
                  </p>
                </div>
                {done && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                    <Check className="w-4 h-4" />
                    <span>{t.handbook.completed}</span>
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-[#EFEFEC] dark:border-[#23262C] space-y-3">
                <p className="text-sm font-medium text-[#18191B] dark:text-[#EDEDEF]">
                  {tText(stage.question, lang)}
                </p>
                <div className="space-y-2">
                  {stage.options.map((opt, idx) => {
                    const selected = choice === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [stage.id]: idx }))
                        }
                        className={`w-full text-start px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1A2438] text-[#18191B] dark:text-[#FFFFFF]'
                            : 'border-[#E5E5E2] dark:border-[#2A2E36] text-[#3F434A] dark:text-[#C4C8D0] hover:bg-[#F7F7F5] dark:hover:bg-[#1D2026]'
                        }`}
                      >
                        {tText(opt, lang)}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCheck(stage.id, stage.correctIndex, stage.rewardCoins)}
                    disabled={choice === undefined}
                    className="px-4 py-2 rounded-lg bg-[#1D5BD6] hover:bg-[#1749AD] dark:bg-[#6094F6] dark:hover:bg-[#7CA8F8] text-white dark:text-[#0E131D] text-xs font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {t.journey.checkAnswer}
                  </button>
                  {(fb === 'correct' || done) && (
                    <span className="text-xs text-[#0F766E] dark:text-[#5EEAD4]">
                      {t.journey.correctMsg}
                    </span>
                  )}
                  {fb === 'wrong' && (
                    <span className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                      {t.journey.wrongMsg}
                    </span>
                  )}
                </div>

                {(fb || done) && (
                  <p className="text-xs leading-relaxed text-[#52565E] dark:text-[#A3A8B2] pt-1">
                    {tText(stage.explanation, lang)}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Terminal Theme Store */}
      <section className="space-y-4 pt-6 border-t border-[#E5E5E2] dark:border-[#24272D]">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            {t.journey.themesTitle}
          </h2>
          <p className="text-sm text-[#5B6068] dark:text-[#9CA2AE] mt-1">
            {t.journey.themesSubtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {TERMINAL_THEMES.map((th) => {
            const unlocked = unlockedThemes.includes(th.id);
            const active = activeTheme === th.id;
            return (
              <div
                key={th.id}
                className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] overflow-hidden"
              >
                <div
                  dir="ltr"
                  className="p-4 font-mono text-xs space-y-1"
                  style={{ backgroundColor: th.previewBg, color: th.previewText }}
                >
                  <div style={{ color: th.previewPrompt }}>[netadmin@RB5009] &gt;</div>
                  <div>/system resource print</div>
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                      {lang === 'fa' ? th.name.fa : th.name.en}
                    </div>
                    <div className="font-mono text-xs text-[#646973] dark:text-[#8E94A0]">
                      {unlocked ? t.lab.unlocked : `${th.cost} ${t.toolbar.coins}`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (unlocked) onSelectTheme(th.id);
                      else if (coins >= th.cost) onUnlockTheme(th.id, th.cost);
                    }}
                    disabled={!unlocked && coins < th.cost}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      active
                        ? 'bg-[#ECFAF8] dark:bg-[#112A27] text-[#0F766E] dark:text-[#5EEAD4]'
                        : 'bg-[#1D5BD6] dark:bg-[#6094F6] text-white dark:text-[#0E131D]'
                    }`}
                  >
                    {!unlocked && <Lock className="w-3 h-3" />}
                    <span>
                      {active ? t.journey.equipped : unlocked ? t.journey.equip : t.journey.unlock}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
