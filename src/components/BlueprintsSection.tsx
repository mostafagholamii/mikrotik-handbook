import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { DEPLOYMENT_BLUEPRINTS, PHOTOS } from '../data/blueprints';
import { tText } from '../data/translations';
import type { Language } from '../types';
import { PhotoFrame } from './PhotoFrame';

interface BlueprintsSectionProps {
  lang: Language;
  onCopy: (text: string) => void;
  onDownload: (filename: string, content: string, mime?: string) => void;
}

export function BlueprintsSection({ lang, onCopy, onDownload }: BlueprintsSectionProps) {
  const [selectedId, setSelectedId] = useState(DEPLOYMENT_BLUEPRINTS[0].id);
  const [copied, setCopied] = useState(false);

  const active =
    DEPLOYMENT_BLUEPRINTS.find((b) => b.id === selectedId) || DEPLOYMENT_BLUEPRINTS[0];

  const handleCopy = () => {
    onCopy(active.script);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="space-y-8 pt-6 border-t border-[#E5E5E2] dark:border-[#24272D]">
      {/* Wide Editorial Rack Showcase */}
      <div className="rounded-xl overflow-hidden border border-[#E5E5E2] dark:border-[#24272D]">
        <PhotoFrame
          src={PHOTOS.heroRack}
          alt="Enterprise network rack with neatly managed switches and fiber patch cables"
          aspectClass="aspect-[21/9]"
          caption={
            lang === 'fa'
              ? 'سناریوهای آماده و تست‌شده برای مدیران شبکه (IT Admins) — از دفتر ۵۰ نفره تا کلاستر VRRP و فیبر دوگانه'
              : lang === 'ar'
              ? 'سيناريوهات عملية جاهزة لمديري الشبكات — من المكاتب الصغيرة حتى التوافر العالي VRRP'
              : 'Production-ready blueprints for IT Admins — from 50-user offices to dual-WAN fiber and VRRP cores'
          }
        />
      </div>

      {/* Section Title */}
      <div className="space-y-1">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18191B] dark:text-[#EDEDEF]">
          {lang === 'fa'
            ? 'نمونه‌های واقعی پیاده‌سازی (Deployment Blueprints)'
            : lang === 'ar'
            ? 'نماذج تطبيق عملية للشبكات (Blueprints)'
            : 'Real-World IT Admin Blueprints'}
        </h2>
        <p className="text-sm text-[#5B6068] dark:text-[#9CA2AE] max-w-[68ch]">
          {lang === 'fa'
            ? 'هر کارت شامل تصویر واقعی تجهیز، جدول آدرس‌دهی IP و VLAN، چک‌لیست امنیتی و اسکریپت کامل قابل دانلود (.rsc) است.'
            : 'Select any production scenario below to inspect its VLAN/IP addressing plan, operational checklist, and complete downloadable .rsc script.'}
        </p>
      </div>

      {/* 4 Photo Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {DEPLOYMENT_BLUEPRINTS.map((bp) => {
          const isSelected = bp.id === active.id;
          return (
            <button
              key={bp.id}
              type="button"
              onClick={() => {
                setSelectedId(bp.id);
                setCopied(false);
              }}
              className={`group text-start rounded-xl overflow-hidden border transition-colors bg-white dark:bg-[#16181C] flex flex-col cursor-pointer ${
                isSelected
                  ? 'border-[#1D5BD6] dark:border-[#6094F6] ring-1 ring-[#1D5BD6]/30 dark:ring-[#6094F6]/30'
                  : 'border-[#E5E5E2] dark:border-[#24272D] hover:border-[#C2C6CE] dark:hover:border-[#3A404C]'
              }`}
            >
              <PhotoFrame src={bp.image} alt={bp.imageAlt} aspectClass="aspect-[4/3]" />
              <div className="p-4 flex-1 flex flex-col gap-2">
                <div className="text-[11px] font-mono text-[#646973] dark:text-[#8E94A0] tabular-nums">
                  {bp.scaleTag} · {bp.hardwareRef}
                </div>
                <h3 className="text-sm font-semibold leading-snug text-[#18191B] dark:text-[#EDEDEF]">
                  {tText(bp.title, lang)}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded Blueprint Detail */}
      <div className="rounded-xl border border-[#E5E5E2] dark:border-[#24272D] bg-white dark:bg-[#16181C] p-5 sm:p-7 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-[#1D5BD6] dark:text-[#6094F6]">
              {active.scaleTag} · {active.hardwareRef}
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18191B] dark:text-[#F4F5F7]">
              {tText(active.title, lang)}
            </h3>
            <p className="text-sm leading-relaxed text-[#4F545D] dark:text-[#A9AFBA]">
              {tText(active.summary, lang)}
            </p>

            <div className="space-y-2 pt-3 border-t border-[#EFEFEC] dark:border-[#23262C]">
              <div className="text-xs font-semibold text-[#18191B] dark:text-[#EDEDEF]">
                {lang === 'fa' ? 'چک‌لیست عملیاتی مدیر شبکه' : 'IT Admin Checklist'}
              </div>
              <ul className="space-y-2">
                {active.checklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs leading-relaxed text-[#4F545D] dark:text-[#A9AFBA]"
                  >
                    • {tText(item, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Addressing Table */}
            <div className="overflow-x-auto rounded-lg border border-[#E5E5E2] dark:border-[#272B33]">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F8F8F7] dark:bg-[#1C1F25] border-b border-[#E5E5E2] dark:border-[#272B33] text-[#646973] dark:text-[#8E94A0]">
                    <th className="py-2.5 px-3 text-start font-medium">Zone</th>
                    <th className="py-2.5 px-3 text-start font-medium">VLAN</th>
                    <th className="py-2.5 px-3 text-start font-medium">Subnet</th>
                    <th className="py-2.5 px-3 text-start font-medium">Gateway</th>
                    <th className="py-2.5 px-3 text-start font-medium">Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEFEC] dark:divide-[#23262C]">
                  {active.rows.map((row) => (
                    <tr key={row.zone}>
                      <td className="py-2.5 px-3 font-semibold text-[#18191B] dark:text-[#EDEDEF] whitespace-nowrap">
                        {row.zone}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#646973] dark:text-[#969CA8]">
                        {row.vlan}
                      </td>
                      <td dir="ltr" className="py-2.5 px-3 font-mono text-[#1D5BD6] dark:text-[#6094F6] whitespace-nowrap">
                        {row.subnet}
                      </td>
                      <td dir="ltr" className="py-2.5 px-3 font-mono text-[#3F434A] dark:text-[#C4C8D0] whitespace-nowrap">
                        {row.gateway}
                      </td>
                      <td className="py-2.5 px-3 text-[#4F545D] dark:text-[#A9AFBA]">
                        {tText(row.policy, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Complete Script Output */}
            <div className="rounded-lg overflow-hidden border border-[#262B35] bg-[#14171D]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#252A34]">
                <span className="font-mono text-xs text-[#9CA3AF]">
                  {active.scriptFilename}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#232833] hover:bg-[#2F3645] text-xs font-medium text-[#E5E7EB] cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (lang === 'fa' ? 'کپی شد' : 'Copied') : (lang === 'fa' ? 'کپی' : 'Copy')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownload(active.scriptFilename, active.script, 'text/plain')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#1D5BD6] hover:bg-[#1749AD] text-xs font-medium text-white cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.rsc</span>
                  </button>
                </div>
              </div>
              <pre
                dir="ltr"
                className="p-4 text-[12px] leading-relaxed font-mono text-[#E6EBF2] overflow-x-auto max-h-[360px] text-left"
              >
                <code>{active.script}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
