import { useEffect, useRef, useState } from 'react';
import { Check, HelpCircle, Lock, RotateCcw, Shield } from 'lucide-react';
import { LAB_MISSIONS, TERMINAL_THEMES } from '../data/missions';
import { tText } from '../data/translations';
import type { Language, TerminalTheme, TranslationDict } from '../types';

interface CliLabViewProps {
  lang: Language;
  t: TranslationDict;
  completedMissions: string[];
  onCompleteMission: (missionId: string, coins: number) => void;
  coins: number;
  unlockedThemes: TerminalTheme[];
  activeTheme: TerminalTheme;
  onUnlockTheme: (theme: TerminalTheme, cost: number) => void;
  onSelectTheme: (theme: TerminalTheme) => void;
}

interface LogLine {
  id: number;
  type: 'cmd' | 'out' | 'sys' | 'ok';
  text: string;
}

const WELCOME_LINES = [
  'RouterOS 7.24.8 (long-term) — Local Practice Shell',
  'Type "help" for available commands, "safe-mode" to toggle Safe Mode, or solve missions on the left.',
];

export function CliLabView({
  lang,
  t,
  completedMissions,
  onCompleteMission,
  coins,
  unlockedThemes,
  activeTheme,
  onUnlockTheme,
  onSelectTheme,
}: CliLabViewProps) {
  const [selectedId, setSelectedId] = useState(LAB_MISSIONS[0].id);
  const [safeMode, setSafeMode] = useState(false);
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [history, setHistory] = useState<LogLine[]>(() =>
    WELCOME_LINES.map((text, idx) => ({ id: idx + 1, type: 'sys', text }))
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineIdRef = useRef(100);

  const mission = LAB_MISSIONS.find((m) => m.id === selectedId) || LAB_MISSIONS[0];
  const themeDef = TERMINAL_THEMES.find((th) => th.id === activeTheme) || TERMINAL_THEMES[0];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const pushLines = (entries: Array<Omit<LogLine, 'id'>>) => {
    setHistory((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: ++lineIdRef.current })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const promptStr = `[netadmin@EDGE-GW-01]${safeMode ? ' <SAFE>' : ''} > ${cmd}`;
    pushLines([{ type: 'cmd', text: promptStr }]);
    setInput('');

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setHistory(WELCOME_LINES.map((text, idx) => ({ id: ++lineIdRef.current + idx, type: 'sys', text })));
      return;
    }

    if (lower === 'help' || lower === '?') {
      pushLines([
        {
          type: 'out',
          text: `Available practice commands:
  /system resource print
  /system device-mode print
  /ip service print | disable telnet,ftp,www
  /ip ssh set host-key-type=ed25519 strong-crypto=yes
  /ip firewall filter print stats | disable 5
  /interface wireguard add name=wg0 listen-port=51820
  /interface bridge set bridge1 dhcp-snooping=yes
  /interface vrrp add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200
  /export file=pre-upgrade
  safe-mode    (toggle Safe Mode)
  clear        (clear console)`,
        },
      ]);
      return;
    }

    if (lower === 'safe-mode') {
      setSafeMode((prev) => {
        const next = !prev;
        pushLines([
          {
            type: 'sys',
            text: next
              ? 'Safe Mode enabled. Disconnects roll back uncommitted changes.'
              : 'Safe Mode disabled. All pending changes committed.',
          },
        ]);
        return next;
      });
      return;
    }

    // Check active mission first
    const re = new RegExp(mission.expectedRegex, 'i');
    if (re.test(cmd)) {
      const already = completedMissions.includes(mission.id);
      pushLines([
        { type: 'out', text: mission.successOutput },
        {
          type: 'ok',
          text: already
            ? `[OK] Mission verified again.`
            : `[OK] Mission complete! +${mission.rewardCoins} coins earned.`,
        },
      ]);
      if (!already) {
        onCompleteMission(mission.id, mission.rewardCoins);
      }
      return;
    }

    // Generic realistic responses
    if (lower.startsWith('/ip service print')) {
      pushLines([
        {
          type: 'out',
          text: `Flags: X - disabled, I - invalid
 #   NAME      PORT  ADDRESS
 0   telnet      23
 1   ftp         21
 2   www         80
 3   ssh         22  192.168.10.0/24
 4   winbox    8291  192.168.10.0/24`,
        },
      ]);
      return;
    }

    if (lower.startsWith('/ip firewall filter print')) {
      pushLines([
        {
          type: 'out',
          text: ` #   CHAIN    ACTION                  COMMENT
 0   input    accept                  established,related
 1   input    drop                    invalid
 2   input    accept                  WireGuard UDP 51820
 3   forward  accept                  established,related
 4   forward  drop                    invalid
 5   forward  fasttrack-connection    [SUSPECT] blanket FastTrack blocking wg0`,
        },
      ]);
      return;
    }

    if (lower.startsWith('/system identity print')) {
      pushLines([{ type: 'out', text: '  name: EDGE-GW-01' }]);
      return;
    }

    if (lower.startsWith('/ping')) {
      pushLines([
        {
          type: 'out',
          text: `  SEQ HOST        SIZE TTL TIME
    0 1.1.1.1       56  58 12ms
    1 1.1.1.1       56  58 11ms
    2 1.1.1.1       56  58 12ms
    sent=3 received=3 packet-loss=0% avg-rtt=11ms`,
        },
      ]);
      return;
    }

    pushLines([
      {
        type: 'sys',
        text: `syntax error or unmatched command in this sandbox. Type "help" or click "${t.lab.runHint}".`,
      },
    ]);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E2] dark:border-[#24272D] pb-5">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold text-[#18191B] dark:text-[#F4F5F7]">
            {t.lab.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#52565E] dark:text-[#A3A8B2] max-w-[68ch]">
            {t.lab.subtitle}
          </p>
        </div>

        {/* Theme Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          {TERMINAL_THEMES.map((th) => {
            const unlocked = unlockedThemes.includes(th.id);
            const active = activeTheme === th.id;
            return (
              <button
                key={th.id}
                type="button"
                onClick={() => {
                  if (unlocked) onSelectTheme(th.id);
                  else if (coins >= th.cost) onUnlockTheme(th.id, th.cost);
                }}
                disabled={!unlocked && coins < th.cost}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  active
                    ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-white dark:bg-[#1E222A] text-[#18191B] dark:text-[#FFFFFF]'
                    : 'border-[#E5E5E2] dark:border-[#2A2E36] bg-transparent text-[#52565E] dark:text-[#A3A8B2] hover:bg-white/70 dark:hover:bg-[#181A1F]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: th.previewPrompt }}
                />
                <span>{lang === 'fa' ? th.name.fa : th.name.en}</span>
                {!unlocked && (
                  <span className="inline-flex items-center gap-0.5 font-mono text-[10px]">
                    <Lock className="w-3 h-3" />
                    {th.cost}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Missions List */}
        <aside className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold text-[#646973] dark:text-[#8E94A0] px-1">
            {t.lab.missionsTitle} ({completedMissions.length}/{LAB_MISSIONS.length})
          </div>
          {LAB_MISSIONS.map((m) => {
            const done = completedMissions.includes(m.id);
            const selected = m.id === selectedId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedId(m.id);
                  setShowHint(false);
                }}
                className={`w-full text-start p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-white dark:bg-[#181B21] border-[#1D5BD6] dark:border-[#6094F6]'
                    : 'bg-white/60 dark:bg-[#15171B] border-[#E5E5E2] dark:border-[#24272D] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#646973] dark:text-[#8E94A0]">
                  <span>
                    {m.isRescue ? t.lab.rescueLabel : `#${m.order}`} · +{m.rewardCoins}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[#0F766E] dark:text-[#5EEAD4]">
                      <Check className="w-3 h-3" />
                      {t.lab.missionDone}
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF] mt-1">
                  {tText(m.title, lang)}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Mission + Console */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                {tText(mission.title, lang)}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E5E2] dark:border-[#2A2E36] text-xs text-[#4F545D] dark:text-[#A9AFBA] hover:bg-[#F3F3F1] dark:hover:bg-[#22252C] cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{t.lab.runHint}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInput(mission.sampleAnswer)}
                  className="px-2.5 py-1 rounded-md bg-[#EEF3FC] dark:bg-[#1E2940] text-xs font-medium text-[#1D5BD6] dark:text-[#6094F6] cursor-pointer"
                >
                  {t.lab.showAnswer}
                </button>
              </div>
            </div>
            <p className="text-sm text-[#4F545D] dark:text-[#A9AFBA] leading-relaxed">
              {tText(mission.scenario, lang)}
            </p>
            {showHint && (
              <div className="text-xs font-mono px-3 py-2 rounded-lg bg-[#F5F6F8] dark:bg-[#1D2027] text-[#1D5BD6] dark:text-[#6094F6]" dir="ltr">
                {tText(mission.hint, lang)}
              </div>
            )}
          </div>

          {/* Terminal Window */}
          <div className={`rounded-xl border overflow-hidden ${themeDef.containerClass}`}>
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs">
              <span className="font-mono opacity-80">
                [netadmin@EDGE-GW-01]{safeMode ? ' <SAFE>' : ''}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runCommand('safe-mode')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                    safeMode ? 'bg-amber-500/20 text-amber-300' : 'bg-white/10 hover:bg-white/15'
                  }`}
                >
                  <Shield className="w-3 h-3" />
                  <span>{safeMode ? t.lab.safeModeOn : t.lab.safeModeOff}</span>
                </button>
                <button
                  type="button"
                  onClick={() => runCommand('clear')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] bg-white/10 hover:bg-white/15 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{t.lab.resetTerminal}</span>
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              dir="ltr"
              className="p-4 font-mono text-[12.5px] leading-relaxed h-[340px] overflow-y-auto space-y-2 text-left"
            >
              {history.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words ${
                    line.type === 'cmd'
                      ? `${themeDef.promptClass} font-semibold`
                      : line.type === 'ok'
                      ? 'text-emerald-400 font-semibold'
                      : line.type === 'sys'
                      ? 'opacity-70'
                      : themeDef.outputClass
                  }`}
                >
                  {line.text}
                </pre>
              ))}
            </div>

            <form
              dir="ltr"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-black/20"
            >
              <span className={`font-mono text-xs shrink-0 ${themeDef.promptClass}`}>&gt;</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.lab.typeCommand}
                spellCheck={false}
                autoComplete="off"
                className="flex-1 bg-transparent font-mono text-[13px] focus:outline-none placeholder:opacity-45"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded text-xs font-semibold bg-white/15 hover:bg-white/25 cursor-pointer"
              >
                Enter
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
