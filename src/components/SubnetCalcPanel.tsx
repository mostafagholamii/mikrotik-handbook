import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import type { Language } from '../types';

interface SubnetCalcPanelProps {
  lang: Language;
  onCopy: (text: string) => void;
}

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    num = (num << 8) | n;
  }
  return num >>> 0;
}

function intToIp(val: number): string {
  return [
    (val >>> 24) & 255,
    (val >>> 16) & 255,
    (val >>> 8) & 255,
    val & 255,
  ].join('.');
}

export function SubnetCalcPanel({ lang, onCopy }: SubnetCalcPanelProps) {
  const [ipInput, setIpInput] = useState('10.20.20.1');
  const [prefix, setPrefix] = useState(24);
  const [linkType, setLinkType] = useState<'ethernet' | 'pppoe' | 'wireguard' | 'ipsec'>('wireguard');

  const calc = useMemo(() => {
    const base = ipToInt(ipInput);
    if (base === null) return null;
    const p = Math.max(8, Math.min(30, prefix));
    const mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
    const wildcard = (~mask) >>> 0;
    const network = (base & mask) >>> 0;
    const broadcast = (network | wildcard) >>> 0;
    const total = 2 ** (32 - p);
    const usable = Math.max(0, total - 2);
    const firstHost = network + 1;
    const lastHost = broadcast - 1;
    const poolStart = network + Math.min(50, Math.max(2, Math.floor(usable * 0.2)));
    const poolEnd = Math.max(poolStart, lastHost - 2);

    return {
      network: `${intToIp(network)}/${p}`,
      netmask: intToIp(mask),
      wildcard: intToIp(wildcard),
      broadcast: intToIp(broadcast),
      range: `${intToIp(firstHost)} – ${intToIp(lastHost)}`,
      usable: usable.toLocaleString('en-US'),
      total: total.toLocaleString('en-US'),
      gateway: intToIp(firstHost),
      poolSnippet: `/ip pool add name=pool-${intToIp(network)} ranges=${intToIp(poolStart)}-${intToIp(poolEnd)}`,
    };
  }, [ipInput, prefix]);

  const mtuPresets = {
    ethernet: { mtu: 1500, mss: 1460, note: 'Standard Layer-2 Ethernet / fiber uplink.' },
    pppoe: { mtu: 1492, mss: 1452, note: '8-byte PPPoE overhead (RFC 4638 supports 1500 if ISP allows).' },
    wireguard: { mtu: 1420, mss: 1380, note: '60-byte IPv6/WireGuard overhead (1412 over PPPoE).' },
    ipsec: { mtu: 1400, mss: 1360, note: 'Safe IKEv2/ESP + NAT-T headroom for mixed branch links.' },
  };
  const mtuInfo = mtuPresets[linkType];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 space-y-5">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[#18191B] dark:text-[#EDEDEF]">
            {lang === 'fa' ? 'ماشین‌حساب Subnet / CIDR و MTU' : 'Subnet / CIDR & MTU Calculator'}
          </h2>
          <p className="text-xs text-[#646973] dark:text-[#8E94A0]">
            {lang === 'fa'
              ? 'ابزار روزمره مدیر شبکه برای محاسبه رنج DHCP و مقدار صحیح MSS در تونل‌ها.'
              : 'Quickly derive usable host ranges, RouterOS DHCP pools, and safe tunnel MSS values.'}
          </p>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#52565E] dark:text-[#A3A8B2]">
            IPv4 Address
          </span>
          <input
            dir="ltr"
            value={ipInput}
            onChange={(e) => setIpInput(e.target.value)}
            placeholder="10.20.20.1"
            className="w-full px-3 py-2 rounded-lg border border-[#DCDDD9] dark:border-[#2B2F38] bg-[#F8F8F7] dark:bg-[#1C1F25] font-mono text-sm text-[#18191B] dark:text-[#EDEDEF]"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex items-center justify-between text-xs text-[#52565E] dark:text-[#A3A8B2]">
            <span>CIDR Prefix</span>
            <span className="font-mono font-semibold text-[#1D5BD6] dark:text-[#6094F6]">
              /{prefix}
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={30}
            value={prefix}
            onChange={(e) => setPrefix(Number(e.target.value))}
            className="w-full accent-[#1D5BD6]"
          />
        </label>

        <div className="pt-3 border-t border-[#EFEFEC] dark:border-[#23262C] space-y-2.5">
          <span className="text-xs font-medium text-[#52565E] dark:text-[#A3A8B2]">
            {lang === 'fa' ? 'نوع لینک برای محاسبه MTU / MSS' : 'Tunnel / Link MTU Preset'}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'ethernet', label: 'Ethernet' },
                { id: 'pppoe', label: 'PPPoE' },
                { id: 'wireguard', label: 'WireGuard' },
                { id: 'ipsec', label: 'IPsec IKEv2' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLinkType(opt.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                  linkType === opt.id
                    ? 'border-[#1D5BD6] dark:border-[#6094F6] bg-[#F2F6FE] dark:bg-[#1A2438] text-[#1D5BD6] dark:text-[#6094F6]'
                    : 'border-[#E5E5E2] dark:border-[#2A2E36] text-[#4F545D] dark:text-[#A9AFBA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-5">
        {!calc ? (
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] dark:bg-[#2B1719] p-5 text-xs text-[#991B1B] dark:text-[#FCA5A5]">
            Enter a valid IPv4 address (for example: 10.20.20.1 or 192.168.88.1).
          </div>
        ) : (
          <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] overflow-hidden">
            <table className="w-full text-sm border-collapse">
              <tbody className="divide-y divide-[#EFEFEC] dark:divide-[#23262C]">
                {[
                  ['Network CIDR', calc.network],
                  ['Subnet Mask', calc.netmask],
                  ['Wildcard Mask', calc.wildcard],
                  ['Usable Host Range', calc.range],
                  ['Broadcast Address', calc.broadcast],
                  ['Usable / Total IPs', `${calc.usable} / ${calc.total}`],
                  ['Suggested MTU / TCP MSS', `MTU ${mtuInfo.mtu} · MSS ${mtuInfo.mss}`],
                ].map(([label, val]) => (
                  <tr key={label}>
                    <td className="py-3 px-4 text-xs text-[#646973] dark:text-[#8E94A0]">{label}</td>
                    <td dir="ltr" className="py-3 px-4 font-mono text-xs sm:text-sm font-medium text-[#18191B] dark:text-[#EDEDEF] text-right">
                      {val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-3 bg-[#F8F8F7] dark:bg-[#1C1F25] border-t border-[#E5E5E2] dark:border-[#272B33] text-xs text-[#52565E] dark:text-[#A3A8B2]">
              {mtuInfo.note}
            </div>
          </div>
        )}

        {calc && (
          <div className="rounded-xl border border-[#262B35] bg-[#14171D] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#252A34]">
              <span className="font-mono text-xs text-[#9CA3AF]">RouterOS Ready Snippets</span>
              <button
                type="button"
                onClick={() =>
                  onCopy(
                    `${calc.poolSnippet}\n/ip firewall mangle add chain=forward action=change-mss protocol=tcp tcp-flags=syn new-mss=${mtuInfo.mss} tcp-mss=${mtuInfo.mss + 1}-65535 passthrough=yes`
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs text-[#E5E7EB] hover:text-white cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{lang === 'fa' ? 'کپی' : 'Copy'}</span>
              </button>
            </div>
            <pre dir="ltr" className="p-4 font-mono text-xs leading-relaxed text-[#E6EBF2] overflow-x-auto text-left">
              <code>{`${calc.poolSnippet}\n/ip firewall mangle add chain=forward action=change-mss protocol=tcp tcp-flags=syn new-mss=${mtuInfo.mss} tcp-mss=${mtuInfo.mss + 1}-65535 passthrough=yes`}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
