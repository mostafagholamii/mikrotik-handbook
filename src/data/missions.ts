import type { JourneyStage, LabMission, TerminalTheme } from '../types';

export const LAB_MISSIONS: LabMission[] = [
  {
    id: 'm-1',
    order: 1,
    title: {
      fa: 'بررسی وضعیت سخت‌افزار و نسخه RouterOS',
      en: 'Inspect System Resources & Version',
    },
    scenario: {
      fa: 'برای شروع ممیزی روتر EDGE-GW-01، اطلاعات CPU، حافظه و نسخه سیستم‌عامل را چاپ کنید.',
      en: 'Begin auditing EDGE-GW-01 by printing CPU, memory, and RouterOS version details.',
    },
    hint: {
      fa: 'از دستور /system resource print استفاده کنید.',
      en: 'Run /system resource print.',
    },
    rewardCoins: 20,
    expectedRegex: '^/?system\\s+resource\\s+print',
    sampleAnswer: '/system resource print',
    successOutput: `                   uptime: 14d06h12m41s
                  version: 7.24.8 (long-term)
               build-time: 2026-12-07 09:14:22
              free-memory: 794.2MiB
             total-memory: 1024.0MiB
                      cpu: ARM64
                cpu-count: 4
            cpu-frequency: 1400MHz
                 cpu-load: 4%
           free-hdd-space: 92.4MiB
          total-hdd-space: 128.0MiB
        architecture-name: arm64
               board-name: RB5009UG+S+IN`,
  },
  {
    id: 'm-2',
    order: 2,
    title: {
      fa: 'بررسی امنیت Device Mode',
      en: 'Audit Device Mode Boundaries',
    },
    scenario: {
      fa: 'مطمئن شوید روتر در حالت flagged قرار ندارد و وضعیت device-mode را ببینید.',
      en: 'Verify that Device Mode is not flagged and inspect active subsystem boundaries.',
    },
    hint: {
      fa: 'از /system device-mode print استفاده کنید.',
      en: 'Run /system device-mode print.',
    },
    rewardCoins: 25,
    expectedRegex: '^/?system\\s+device-mode\\s+print',
    sampleAnswer: '/system device-mode print',
    successOutput: `                 mode: advanced
     allowed-versions: 7.13+,6.49.8+
              flagged: no
     flagging-enabled: yes
            scheduler: yes
                socks: no
                fetch: no
                 pptp: no
                 l2tp: no
       bandwidth-test: no
            container: no`,
  },
  {
    id: 'm-3',
    order: 3,
    title: {
      fa: 'بستن سرویس‌های ناامن غیررمزنگاری‌شده',
      en: 'Disable Legacy Plaintext Services',
    },
    scenario: {
      fa: 'پورت‌های Telnet، FTP و WWW نباید روی روتر فعال باشند. آن‌ها را با یک دستور غیرفعال کنید.',
      en: 'Disable insecure telnet, ftp, and www services using one clean command.',
    },
    hint: {
      fa: 'از /ip service disable telnet,ftp,www استفاده کنید.',
      en: 'Use /ip service disable telnet,ftp,www.',
    },
    rewardCoins: 30,
    expectedRegex: '^/?ip\\s+service\\s+disable\\s+.*(telnet).*(ftp)|(ftp).*(telnet)',
    sampleAnswer: '/ip service disable telnet,ftp,www',
    successOutput: `Services disabled: telnet (23), ftp (21), www (80).
Active management services remaining: ssh (22), winbox (8291).`,
  },
  {
    id: 'm-4',
    order: 4,
    title: {
      fa: 'مقاوم‌سازی SSH با کلید Ed25519',
      en: 'Harden SSH with Ed25519 Host Keys',
    },
    scenario: {
      fa: 'طبق تغییرات RouterOS 7.25، رمزنگاری قوی و کلید میزبان Ed25519 را روی SSH فعال کنید.',
      en: 'Enable strong-crypto and Ed25519 host keys as recommended in RouterOS 7.25.',
    },
    hint: {
      fa: 'دستور شامل /ip ssh set و host-key-type=ed25519 است.',
      en: 'Include /ip ssh set and host-key-type=ed25519.',
    },
    rewardCoins: 35,
    expectedRegex: '^/?ip\\s+ssh\\s+set.*(ed25519|strong-crypto=yes)',
    sampleAnswer: '/ip ssh set host-key-type=ed25519 strong-crypto=yes',
    successOutput: `SSH hardened: host-key-type=ed25519, strong-crypto=yes.
Legacy weak RSA negotiation disabled.`,
  },
  {
    id: 'm-5',
    order: 5,
    title: {
      fa: 'ساخت اینترفیس تونل WireGuard',
      en: 'Deploy a WireGuard Interface',
    },
    scenario: {
      fa: 'اینترفیس wg0 را روی پورت استاندارد 51820 ایجاد کنید.',
      en: 'Create a WireGuard interface named wg0 listening on UDP port 51820.',
    },
    hint: {
      fa: 'از /interface wireguard add name=wg0 listen-port=51820 استفاده کنید.',
      en: 'Run /interface wireguard add name=wg0 listen-port=51820.',
    },
    rewardCoins: 40,
    expectedRegex: '^/?interface\\s+wireguard\\s+add.*name=wg0.*listen-port=51820',
    sampleAnswer: '/interface wireguard add name=wg0 listen-port=51820 mtu=1420',
    successOutput: `WireGuard interface wg0 created.
  listen-port: 51820
          mtu: 1420
   public-key: 4xK9vT+8eRz2M7pQ1wL6nJ3hF5dC0bV8yU2aG9sE4qY=`,
  },
  {
    id: 'm-6',
    order: 6,
    title: {
      fa: 'خروجی متنی امن از تنظیمات روتر',
      en: 'Export Clean Configuration Snapshot',
    },
    scenario: {
      fa: 'پیش از تغییرات بزرگ، یک خروجی .rsc خوانا با نام pre-upgrade ذخیره کنید.',
      en: 'Create a readable .rsc export named pre-upgrade before upgrading firmware.',
    },
    hint: {
      fa: 'از دستور /export file=pre-upgrade استفاده کنید.',
      en: 'Run /export file=pre-upgrade.',
    },
    rewardCoins: 25,
    expectedRegex: '^/?export\\s+file=\\S+',
    sampleAnswer: '/export file=pre-upgrade',
    successOutput: `Configuration exported to pre-upgrade.rsc (14.2 KiB).
Note: Sensitive credentials and private keys are hidden by default in RouterOS v7.`,
  },
  {
    id: 'm-7',
    order: 7,
    title: {
      fa: 'فعال‌سازی DHCP Snooping روی بریج اصلی',
      en: 'Enable Rogue DHCP Protection (Snooping)',
    },
    scenario: {
      fa: 'یکی از کاربران به اشتباه مودم خانگی به پورت شبکه وصل کرده است. روی bridge1 قابلیت dhcp-snooping را فعال کنید.',
      en: 'Protect the office LAN from rogue DHCP servers by enabling dhcp-snooping on bridge1.',
    },
    hint: {
      fa: 'از دستور /interface bridge set bridge1 dhcp-snooping=yes استفاده کنید.',
      en: 'Run /interface bridge set bridge1 dhcp-snooping=yes.',
    },
    rewardCoins: 45,
    expectedRegex: '^/?interface\\s+bridge\\s+set.*bridge1.*dhcp-snooping=yes',
    sampleAnswer: '/interface bridge set bridge1 dhcp-snooping=yes',
    successOutput: `DHCP Snooping enabled on bridge1.
Reminder: Mark only uplink trunk ports with trusted=yes inside /interface bridge port.`,
  },
  {
    id: 'm-8',
    order: 8,
    title: {
      fa: 'ساخت گیت‌وی افزونه VRRP روی VLAN مدیریت',
      en: 'Deploy VRRP Active Gateway (Priority 200)',
    },
    scenario: {
      fa: 'برای افزونگی روتر اصلی، اینترفیس vrrp-mgmt را با vrid=10 و priority=200 روی vlan10-mgmt ایجاد کنید.',
      en: 'Configure an active VRRP gateway interface named vrrp-mgmt on vlan10-mgmt with vrid=10 and priority=200.',
    },
    hint: {
      fa: 'از /interface vrrp add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200 استفاده کنید.',
      en: 'Run /interface vrrp add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200.',
    },
    rewardCoins: 50,
    expectedRegex: '^/?interface\\s+vrrp\\s+add.*vrid=10.*priority=200',
    sampleAnswer: '/interface vrrp add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200',
    successOutput: `VRRP interface vrrp-mgmt created (Master, priority=200, vrid=10).
Next: assign Virtual IP with /32 mask (e.g., 10.20.10.1/32).`,
  },
  {
    id: 'm-rescue',
    order: 9,
    isRescue: true,
    title: {
      fa: 'چالش نجات شبکه: مسدود شدن VPN و افت سرویس!',
      en: 'Outage Rescue: Restoring Dropped VPN & VLAN Access',
    },
    scenario: {
      fa: 'پس از افزودن قانون FastTrack عمومی، ترافیک کاربران از داخل WireGuard قطع شده است. ابتدا آمار فایروال را بررسی کنید یا بلافاصله قانون FastTrack آسیب‌زننده شماره 5 را غیرفعال کنید تا سرویس برگردد.',
      en: 'A blanket FastTrack rule (#5) was just deployed and remote WireGuard traffic stalled. Disable rule #5 immediately to restore VPN connectivity without dropping existing routes.',
    },
    hint: {
      fa: 'برای غیرفعال کردن قانون ۵ از دستور /ip firewall filter disable 5 استفاده کنید.',
      en: 'Run /ip firewall filter disable 5 to suspend the offending rule.',
    },
    rewardCoins: 75,
    expectedRegex: '^/?ip\\s+firewall\\s+filter\\s+(disable\\s+5|print\\s+stats)',
    sampleAnswer: '/ip firewall filter disable 5',
    successOutput: `[RESCUE] Rule #5 (blanket fasttrack-connection) suspended.
Checking WireGuard handshake on wg0... OK (42ms RTT).
Inter-VLAN routing from 10.10.10.2 -> 192.168.10.10 restored.`,
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    rank: { fa: 'تازه‌وارد شبکه', en: 'Network Novice' },
    title: { fa: 'WinBox 4 و Safe Mode', en: 'WinBox 4 & Safe Mode' },
    description: {
      fa: 'آشنایی با اتصال امن، کلیدهای میانبر جدید و پیشگیری از قفل شدن روتر.',
      en: 'Master native WinBox 4 logins, shortcuts, and lockout prevention.',
    },
    rewardCoins: 30,
    question: {
      fa: 'اگر هنگام تغییر فایروال با Safe Mode فعال ارتباطتان قطع شود چه اتفاقی می‌افتد؟',
      en: 'What happens if your session drops while Safe Mode is enabled?',
    },
    options: [
      { fa: 'تغییرات ذخیره می‌شوند و روتر ریبوت می‌شود', en: 'Changes commit and the router reboots' },
      { fa: 'همه تغییرات پس از فعال‌سازی Safe Mode به‌طور خودکار برمی‌گردند', en: 'All changes made inside Safe Mode automatically roll back' },
      { fa: 'فقط پورت WinBox روی MAC فعال می‌ماند', en: 'Only MAC-WinBox remains active permanently' },
    ],
    correctIndex: 1,
    explanation: {
      fa: 'Safe Mode تغییرات را فقط زمانی دائمی می‌کند که با Ctrl+X یا دکمه نوار ابزار آن را خاموش کنید؛ قطع اتصال باعث Rollback خودکار می‌شود.',
      en: 'Safe Mode only commits edits when toggled off cleanly. Losing the session triggers an automatic rollback.',
    },
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    rank: { fa: 'ادمین تازه‌کار', en: 'Junior Admin' },
    title: { fa: 'Device Mode و امنیت پایه', en: 'Device Mode & Hardening' },
    description: {
      fa: 'درک مرز امنیتی فیزیکی و محدودسازی سرویس‌های مدیریتی.',
      en: 'Physical approval boundaries and closing legacy plaintext ports.',
    },
    rewardCoins: 35,
    question: {
      fa: 'چگونه می‌توان یک تغییر در انتظار داخل /system device-mode را تأیید کرد؟',
      en: 'How is a pending /system device-mode update confirmed on MikroTik hardware?',
    },
    options: [
      { fa: 'با دستور /system reboot از راه دور', en: 'By running a remote /system reboot' },
      { fa: 'با فشردن دکمه فیزیکی Mode/Reset یا قطع و وصل برق (Cold Reboot)', en: 'By pressing the physical button or performing a cold power-cycle' },
      { fa: 'با ارسال تیکت ایمیل به WinBox', en: 'Through WinBox email verification' },
    ],
    correctIndex: 1,
    explanation: {
      fa: 'ریبوت نرم‌افزاری تغییرات device-mode را لغو می‌کند تا مهاجمان از راه دور نتوانند ابزارهای خطرناک را فعال کنند.',
      en: 'A software reboot cancels pending device-mode updates; physical presence (button press or power-cycle) is mandatory.',
    },
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    rank: { fa: 'معمار VLAN', en: 'VLAN Architect' },
    title: { fa: 'Bridge VLAN Filtering', en: 'Bridge VLAN Filtering' },
    description: {
      fa: 'تفکیک واحدهای اداری روی یک بریج واحد با حفظ Hardware Offload.',
      en: 'Isolating subnets on a single bridge while preserving HW offload.',
    },
    rewardCoins: 40,
    question: {
      fa: 'برای اینکه خود روتر گیت‌وی و DHCP سرور یک VLAN باشد، چه عضوی باید در ستون tagged آن VLAN قرار گیرد؟',
      en: 'For RouterOS to act as Layer-3 gateway/DHCP server for a VLAN, what must be tagged in Bridge → VLANs?',
    },
    options: [
      { fa: 'اینترفیس WAN', en: 'The WAN interface' },
      { fa: 'خود Bridge اصلی (مثلاً bridge1)', en: 'The bridge CPU interface itself (e.g., bridge1)' },
      { fa: 'پورت‌های دسترسی (Access)', en: 'Unassigned access ports' },
    ],
    correctIndex: 1,
    explanation: {
      fa: 'تگ کردن خود bridge1 ترافیک آن VLAN را به CPU و اینترفیس /interface vlan لایه ۳ تحویل می‌دهد.',
      en: 'Tagging bridge1 exposes that VLAN to the router CPU so Layer-3 SVIs and DHCP servers can respond.',
    },
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    rank: { fa: 'مهندس فایروال', en: 'Firewall Engineer' },
    title: { fa: 'ترتیب زنجیره و FastTrack', en: 'Chain Order & FastTrack' },
    description: {
      fa: 'چیدمان صحیح قوانین و شناخت دقیق استثناهای FastTrack.',
      en: 'Evaluating stateful chains cleanly without breaking VPNs or queues.',
    },
    rewardCoins: 45,
    question: {
      fa: 'کدام عبارت درباره fasttrack-connection در RouterOS صحیح است؟',
      en: 'Which statement accurately describes fasttrack-connection?',
    },
    options: [
      { fa: 'روی تمام صف‌های Simple Queue دقت را افزایش می‌دهد', en: 'It makes Simple Queues more accurate' },
      { fa: 'مصرف CPU را کم می‌کند اما Simple Queue و برخی پردازش‌های VPN را دور می‌زند', en: 'It reduces CPU load but bypasses Simple Queues and some VPN paths' },
      { fa: 'فقط برای پورت‌های ICMP کار می‌کند', en: 'It only accelerates ICMP echo traffic' },
    ],
    correctIndex: 1,
    explanation: {
      fa: 'FastTrack بسته‌های established/related را از مسیر کوتاه می‌فرستد؛ بنابراین اگر از Queue یا VPN استفاده می‌کنید، آن ساب‌نت‌ها را بالای FastTrack استثنا کنید.',
      en: 'FastTrack takes a shortcut around queues and certain packet-processing hooks; always exempt VPN or shaped traffic above it.',
    },
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    rank: { fa: 'متخصص تونل و VPN', en: 'VPN Specialist' },
    title: { fa: 'WireGuard و Back To Home', en: 'WireGuard & Back To Home' },
    description: {
      fa: 'برقراری دسترسی از راه دور سریع حتی پشت اینترنت بدون IP عمومی.',
      en: 'Encrypted Layer-3 tunnels with or without a public IPv4 address.',
    },
    rewardCoins: 50,
    question: {
      fa: 'در چه سناریویی Back To Home بهترین گزینه است؟',
      en: 'When is MikroTik Back To Home (BTH) the ideal choice?',
    },
    options: [
      { fa: 'وقتی روتر پشت CGNAT یا بدون IP عمومی باشد و به VPN سریع نیاز دارید', en: 'When the router sits behind CGNAT with no public IP' },
      { fa: 'وقتی می‌خواهید پورت ۲۳ (Telnet) را باز کنید', en: 'When you need to expose Telnet port 23 publicly' },
      { fa: 'فقط برای اتصال داخلی دو پورت بریج', en: 'Only for switching traffic between two local LAN ports' },
    ],
    correctIndex: 0,
    explanation: {
      fa: 'Back To Home از WireGuard رمزنگاری‌شده سرتاسری همراه با سرور رله میکروتیک برای عبور از NAT استفاده می‌کند.',
      en: 'BTH automates end-to-end encrypted WireGuard tunnels via MikroTik relays whenever direct inbound UDP is blocked by CGNAT.',
    },
  },
  {
    id: 'stage-6',
    stageNumber: 6,
    rank: { fa: 'معمار مسیریابی', en: 'Routing Lead' },
    title: { fa: 'Recursive Failover و جداول v7', en: 'Recursive Failover & v7 Tables' },
    description: {
      fa: 'تشخیص واقعی قطع اینترنت و سیاست‌گذاری ترافیک چندلینکه.',
      en: 'Probing real internet hops and defining FIB routing tables explicitly.',
    },
    rewardCoins: 55,
    question: {
      fa: 'پیش از استفاده از یک جدول مسیریابی سفارشی در RouterOS v7 چه اقدامی الزامی است؟',
      en: 'What is mandatory before referencing a custom routing table in RouterOS v7?',
    },
    options: [
      { fa: 'تعریف صریح آن در /routing/table با گزینه fib', en: 'Declaring it explicitly in /routing/table with fib enabled' },
      { fa: 'فعالسازی OSPF روی همه اینترفیس‌ها', en: 'Enabling OSPF on every port' },
      { fa: 'تغییر رمز کاربر admin', en: 'Resetting the admin password' },
    ],
    correctIndex: 0,
    explanation: {
      fa: 'برخلاف نسخه ۶، در RouterOS v7 هر routing-table جدید باید پیش از استفاده در /routing/table تعریف شود.',
      en: 'RouterOS v7 requires explicitly declaring every custom FIB table before binding routes or routing rules to it.',
    },
  },
  {
    id: 'stage-7',
    stageNumber: 7,
    rank: { fa: 'استاد RouterOS', en: 'RouterOS Master' },
    title: { fa: 'بکاپ، آپگرید و Firmware', en: 'Backups, Upgrades & Firmware' },
    description: {
      fa: 'تفاوت بکاپ باینری و خروجی متنی و همگام‌سازی بوت‌لودر.',
      en: 'Choosing .backup vs .rsc and keeping RouterBOARD firmware aligned.',
    },
    rewardCoins: 65,
    question: {
      fa: 'برای انتقال تنظیمات از یک مدل روتر قدیمی به یک سخت‌افزار جدیدتر میکروتیک کدام فایل مناسب‌تر است؟',
      en: 'Which file should you use to migrate settings onto a different MikroTik hardware model?',
    },
    options: [
      { fa: 'فایل باینری .backup', en: 'Binary .backup file' },
      { fa: 'فایل متنی .rsc خروجی‌گرفته‌شده با /export', en: 'Readable .rsc script from /export' },
      { fa: 'فایل لاگ sys.log', en: 'System log file' },
    ],
    correctIndex: 1,
    explanation: {
      fa: 'فایل .backup وابسته به ساختار سخت‌افزار و آدرس‌های MAC همان روتر است، اما فایل .rsc را می‌توان ویرایش و با خیال راحت روی مدل جدید اجرا کرد.',
      en: 'Binary .backup snapshots are tied to exact device hardware/MAC mappings; readable .rsc exports adapt cleanly to new models.',
    },
  },
];

export const TERMINAL_THEMES: Array<{
  id: TerminalTheme;
  name: { fa: string; en: string };
  cost: number;
  previewBg: string;
  previewText: string;
  previewPrompt: string;
  containerClass: string;
  promptClass: string;
  outputClass: string;
  accentClass: string;
}> = [
  {
    id: 'classic',
    name: { fa: 'کلاسیک WinBox', en: 'Classic Slate' },
    cost: 0,
    previewBg: '#15181E',
    previewText: '#E2E8F0',
    previewPrompt: '#6094F6',
    containerClass: 'bg-[#15181E] text-[#E6EBF2] border-[#262B35]',
    promptClass: 'text-[#6094F6]',
    outputClass: 'text-[#CBD5E1]',
    accentClass: 'text-[#7DD3FC]',
  },
  {
    id: 'amber',
    name: { fa: 'کهربایی CRT', en: 'Amber CRT' },
    cost: 80,
    previewBg: '#191309',
    previewText: '#FCD34D',
    previewPrompt: '#F59E0B',
    containerClass: 'bg-[#191309] text-[#FDE68A] border-[#453114]',
    promptClass: 'text-[#F59E0B]',
    outputClass: 'text-[#FCD34D]/90',
    accentClass: 'text-[#FBBF24]',
  },
  {
    id: 'emerald',
    name: { fa: 'فسفری زمردی', en: 'Emerald Phosphor' },
    cost: 120,
    previewBg: '#091713',
    previewText: '#6EE7B7',
    previewPrompt: '#10B981',
    containerClass: 'bg-[#091713] text-[#A7F3D0] border-[#153D31]',
    promptClass: 'text-[#34D399]',
    outputClass: 'text-[#6EE7B7]/90',
    accentClass: 'text-[#10B981]',
  },
];
