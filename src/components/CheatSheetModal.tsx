import { Printer, X } from 'lucide-react';
import { COMMAND_INDEX, WINBOX_SHORTCUTS } from '../data/handbook';
import { tText } from '../data/translations';
import type { Language, TranslationDict } from '../types';

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationDict;
}

export function CheatSheetModal({ open, onClose, lang, t }: CheatSheetModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="print-area w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#E5E5E2] dark:border-[#2A2E36] bg-white dark:bg-[#16181C] shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5E2] dark:border-[#24272D] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#18191B] dark:text-[#EDEDEF]">
              {t.cheatSheet.title}
            </h2>
            <p className="text-xs text-[#646973] dark:text-[#8E94A0] mt-1">
              {t.cheatSheet.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1D5BD6] hover:bg-[#1749AD] text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.cheatSheet.printBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#DCDDD9] dark:border-[#2B2F38] text-xs font-medium text-[#3F434A] dark:text-[#C4C8D0] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.cheatSheet.closeBtn}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-break-avoid">
          <section className="space-y-2.5">
            <h3 className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
              WinBox 4.1 Shortcuts
            </h3>
            <table className="w-full text-xs border-collapse">
              <tbody className="divide-y divide-[#EFEFEC] dark:divide-[#23262C]">
                {WINBOX_SHORTCUTS.map((sc) => (
                  <tr key={sc.id}>
                    <td dir="ltr" className="py-1.5 pr-2 font-mono font-medium text-[#1D5BD6] dark:text-[#6094F6] whitespace-nowrap">
                      {sc.keysWin}
                    </td>
                    <td className="py-1.5 text-[#3F434A] dark:text-[#C4C8D0]">
                      {tText(sc.action, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
              Release Versions & Golden Rules
            </h3>
            <ul className="text-xs leading-relaxed space-y-1.5 text-[#3F434A] dark:text-[#C4C8D0]">
              <li>• RouterOS v7 Stable: <strong className="font-mono">7.25.2</strong> (Nov 2026)</li>
              <li>• RouterOS v7 Long-Term: <strong className="font-mono">7.24.8</strong> (Dec 2026)</li>
              <li>• WinBox Native Desktop: <strong className="font-mono">4.1</strong> (Apr 2026)</li>
              <li>• Always toggle Safe Mode (<kbd className="font-mono">Ctrl+X</kbd>) before firewall/VLAN edits.</li>
              <li>• Check <code className="font-mono">/system device-mode print</code> for <code className="font-mono">flagged</code> alerts.</li>
              <li>• Keep both encrypted <code className="font-mono">.backup</code> and readable <code className="font-mono">.rsc</code> exports.</li>
              <li>• Exempt VPN & shaped traffic above FastTrack rules.</li>
            </ul>
          </section>
        </div>

        <section className="space-y-2.5 pt-2 border-t border-[#EFEFEC] dark:border-[#23262C] print-break-avoid">
          <h3 className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            Essential RouterOS v7 CLI Index
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
            {COMMAND_INDEX.map((c) => (
              <div
                key={c.id}
                className="flex flex-col py-1.5 border-b border-[#F2F2EE] dark:border-[#202329]"
              >
                <code dir="ltr" className="font-mono text-[11px] font-medium text-[#1D5BD6] dark:text-[#6094F6] text-left">
                  {c.command}
                </code>
                <span className="text-[11px] text-[#52565E] dark:text-[#A3A8B2]">
                  {tText(c.description, lang)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
