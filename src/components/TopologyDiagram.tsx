import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Language } from '../types';

interface TopologyNode {
  id: string;
  chapterId: string;
  label: string;
  sub: string;
  detail: { fa: string; en: string };
  cli: string;
}

const NODES: TopologyNode[] = [
  {
    id: 'wan',
    chapterId: 'ch-routing',
    label: 'Dual-WAN',
    sub: 'ether1 / Recursive',
    detail: {
      fa: 'بررسی سلامت اینترنت واقعی با Recursive Routing به سمت 1.1.1.1 و 8.8.8.8.',
      en: 'Real upstream reachability probes via recursive routes to 1.1.1.1 and 8.8.8.8.',
    },
    cli: '/ip route print where dst-address="0.0.0.0/0"',
  },
  {
    id: 'fw',
    chapterId: 'ch-firewall',
    label: 'Firewall & NAT',
    sub: 'FastTrack + Stateful',
    detail: {
      fa: 'زنجیره‌های input/forward با استثنای VPN از FastTrack و مسدودسازی بسته‌های نامعتبر.',
      en: 'Ordered input/forward chains with VPN-safe FastTrack exemptions and masquerade NAT.',
    },
    cli: '/ip firewall filter print stats',
  },
  {
    id: 'wg',
    chapterId: 'ch-wireguard',
    label: 'WireGuard / BTH',
    sub: 'UDP:51820 · Layer 3',
    detail: {
      fa: 'تونل سریع داخلی RouterOS v7 به‌همراه Back To Home برای عبور از CGNAT.',
      en: 'Built-in WireGuard tunnel plus Back To Home relay when behind CGNAT.',
    },
    cli: '/interface wireguard peers print',
  },
  {
    id: 'vlan',
    chapterId: 'ch-vlan',
    label: 'Bridge VLANs',
    sub: '10 Mgmt · 20 Office · 30 Guest',
    detail: {
      fa: 'معماری تک‌بریج با vlan-filtering=yes و حفظ سرعت خطی Hardware Offload.',
      en: 'Single VLAN-aware bridge preserving line-rate switch-chip offloading.',
    },
    cli: '/interface bridge vlan print',
  },
  {
    id: 'qos',
    chapterId: 'ch-qos',
    label: 'CAKE Queues',
    sub: 'Low-latency QoS',
    detail: {
      fa: 'حذف Bufferbloat و حفظ پینگ پایین در هنگام آپلود و دانلود سنگین.',
      en: 'Tame bufferbloat spikes and keep VoIP/gaming latency flat under load.',
    },
    cli: '/queue simple print',
  },
  {
    id: 'winbox',
    chapterId: 'ch-winbox',
    label: 'WinBox 4.1',
    sub: 'Safe Mode · Native UI',
    detail: {
      fa: 'مدیریت بومی روی Windows/macOS/Linux با Dark Mode، مخفی‌سازی پسورد و Safe Mode.',
      en: 'Native desktop management with Dark Mode, password masking, and Safe Mode.',
    },
    cli: '/system device-mode print',
  },
];

interface TopologyDiagramProps {
  lang: Language;
  onJumpChapter: (chapterId: string) => void;
}

export function TopologyDiagram({ lang, onJumpChapter }: TopologyDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>('vlan');
  const active = NODES.find((n) => n.id === selectedId) || NODES[0];

  return (
    <div className="h-full rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFEFEC] dark:border-[#23262C]">
        <span className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">
          {lang === 'fa'
            ? 'نقشه تعاملی معماری RouterOS v7'
            : lang === 'ar'
            ? 'مخطط معمارية RouterOS v7 التفاعلي'
            : 'Interactive RouterOS v7 Architecture'}
        </span>
        <span className="font-mono text-[11px] text-[#6B707A] dark:text-[#8E94A0]">
          {lang === 'fa' ? 'روی هر گره کلیک کنید' : 'Click any node'}
        </span>
      </div>

      {/* Crisp interactive topology grid (always LTR for packet flow clarity) */}
      <div dir="ltr" className="my-5 space-y-4">
        {/* Top Row: WAN -> Core Router Firewall -> WinBox */}
        <div className="grid grid-cols-3 gap-2.5 items-center">
          <button
            type="button"
            onClick={() => setSelectedId('wan')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'wan'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">Dual-WAN</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              ISP1 / ISP2
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId('fw')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'fw'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">Firewall</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              FastTrack / NAT
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId('winbox')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'winbox'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">WinBox 4.1</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              TCP:8291 · Safe
            </div>
          </button>
        </div>

        {/* Hairline bus connector */}
        <svg
          viewBox="0 0 360 28"
          className="w-full h-7 text-[#C9CDD5] dark:text-[#353A45]"
          aria-hidden="true"
        >
          <line x1="60" y1="0" x2="60" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="180" y1="0" x2="180" y2="28" stroke="#1D5BD6" strokeWidth="1.75" />
          <line x1="300" y1="0" x2="300" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="14" x2="300" y2="14" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="14" x2="60" y2="28" stroke="currentColor" strokeWidth="1.5" />
          <line x1="300" y1="14" x2="300" y2="28" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="180" cy="14" r="3.5" fill="#1D5BD6" />
        </svg>

        {/* Bottom Row: WireGuard | Bridge VLANs | CAKE QoS */}
        <div className="grid grid-cols-3 gap-2.5 items-center">
          <button
            type="button"
            onClick={() => setSelectedId('wg')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'wg'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">WireGuard</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              10.10.10.0/24
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId('vlan')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'vlan'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">Bridge VLAN</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              10 / 20 / 30
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId('qos')}
            className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
              selectedId === 'qos'
                ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1B263B]'
                : 'border-[#E5E5E2] dark:border-[#272B33] hover:border-[#C5C9D1] dark:hover:border-[#3A404C]'
            }`}
          >
            <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">CAKE QoS</div>
            <div className="font-mono text-[10px] text-[#646973] dark:text-[#969CA8] mt-0.5 truncate">
              Low latency
            </div>
          </button>
        </div>
      </div>

      {/* Selected Node Detail Footer */}
      <div className="pt-4 border-t border-[#EFEFEC] dark:border-[#23262C] space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            {active.label}
          </span>
          <span className="font-mono text-[11px] text-[#646973] dark:text-[#969CA8]">
            {active.sub}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#52565E] dark:text-[#A8AEB9]">
          {lang === 'fa' ? active.detail.fa : active.detail.en}
        </p>
        <div className="flex items-center justify-between gap-3 pt-1">
          <code
            dir="ltr"
            className="text-[11px] font-mono text-[#1D5BD6] dark:text-[#6094F6] truncate"
          >
            {active.cli}
          </code>
          <button
            type="button"
            onClick={() => onJumpChapter(active.chapterId)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF] hover:text-[#1D5BD6] dark:hover:text-[#6094F6] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{lang === 'fa' ? 'مشاهده فصل' : 'Read chapter'}</span>
            <ArrowRight className={`w-3.5 h-3.5 ${lang === 'fa' || lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
