import type {
  CommandEntry,
  GuideChapter,
  ReleaseInfo,
  WinBoxFeature,
  WinBoxShortcut,
} from '../types';

export const OFFICIAL_RELEASES: ReleaseInfo[] = [
  {
    id: 'ros-stable',
    product: 'RouterOS v7',
    channel: 'Stable',
    version: '7.25.2',
    date: 'Nov 23, 2026',
    summary: {
      fa: 'جدیدترین شاخه پایدار با پشتیبانی پیش‌فرض Ed25519 برای SSH، شمارنده ACL روی سوئیچ‌های Marvell Prestera و امکان تنظیم MAC اجباری روی VLAN.',
      en: 'Latest stable release adding Ed25519 default SSH host keys, Prestera ACL counters, and forced MAC addresses for VLAN interfaces.',
      ar: 'أحدث إصدار مستقر مع دعم Ed25519 افتراضيًا لـ SSH وعدادات ACL على محولات Marvell Prestera وعنوان MAC ثابت لواجهات VLAN.',
    },
    highlights: [
      {
        fa: 'تأیید کلید میزبان (Host Key Verification) در کلاینت SSH و هشدار درباره کلیدهای RSA ضعیف.',
        en: 'SSH client host key verification, Ed25519 defaults, and weak RSA key warnings.',
      },
      {
        fa: 'شمارنده بسته و بایت برای قوانین ACL در سوئیچ‌های Marvell Prestera.',
        en: 'Packet and byte counters for ACL rules on Marvell Prestera switches.',
      },
      {
        fa: 'اصلاح محاسبه طول بسته DHCPv4 و مدیریت طول عمر آدرس‌های IPv6.',
        en: 'DHCPv4 packet length fixes and IPv6 address lifetime improvements.',
      },
    ],
    officialUrl: 'https://mikrotik.com/download',
  },
  {
    id: 'ros-lts',
    product: 'RouterOS v7',
    channel: 'Long-Term (LTS)',
    version: '7.24.8',
    date: 'Dec 7, 2026',
    summary: {
      fa: 'شاخه توصیه‌شده برای دیتاسنتر و شبکه‌های سازمانی حساس؛ شامل وصله‌های امنیتی جدید و رفع باگ‌های BGP، OSPF، OpenVPN و STP.',
      en: 'Recommended branch for production cores with critical security fixes and stability patches across BGP, OSPF, OpenVPN, and STP.',
      ar: 'الفرع الموصى به للشبكات الحساسة مع تحديثات أمنية وإصلاحات لاستقرار BGP و OSPF و OpenVPN و STP.',
    },
    highlights: [
      {
        fa: 'اصلاح آسیب‌پذیری‌های CVE-2026-99362، CVE-2026-99744 و CVE-2026-139281 و بهبود تأخیر لاگین‌های ناموفق.',
        en: 'Security fixes for CVE-2026-99362, CVE-2026-99744, and CVE-2026-139281 plus hardened failed-login delays.',
      },
      {
        fa: 'رفع گیر کردن OSPF روی وضعیت ExStart در لینک‌های نقطه به نقطه و اصلاح Route Reflector در BGP.',
        en: 'Resolved OSPF ExStart stalls on point-to-point links and BGP Route Reflector ORIGINATOR_ID behavior.',
      },
      {
        fa: 'اصلاح افت سرعت OpenVPN روی UDP، خطای SSH با کلاینت Dropbear و وضعیت STP پس از ریبوت.',
        en: 'Fixed OpenVPN UDP throughput regression, Dropbear SSH connections, and STP port state after reboot.',
      },
    ],
    officialUrl: 'https://mikrotik.com/download/changelogs',
  },
  {
    id: 'winbox-4',
    product: 'WinBox',
    channel: 'Cross-Platform',
    version: '4.1',
    date: 'Apr 2026',
    summary: {
      fa: 'نسخه بومی و بدون نیاز به Wine برای Windows، macOS و Linux با حالت تاریک، مخفی‌سازی پسورد و پرش مستقیم به جداول مرتبط.',
      en: 'Native cross-platform GUI for Windows, macOS, and Linux (no Wine required) with dark mode, password masking, and linked-table jumps.',
      ar: 'تطبيق أصلي لنظام Windows و macOS و Linux بدون Wine مع الوضع الداكن وإخفاء كلمات المرور والانتقال المباشر للجداول.',
    },
    highlights: [
      {
        fa: 'انتخاب هم‌زمان Interface و VRF در فیلد آدرس و پرش مستقیم از Dropdown به جدول اصلی شیء.',
        en: 'Combined Interface and VRF selection in address fields plus direct jumps from dropdowns to parent tables.',
      },
      {
        fa: 'فونت Monospace در ویرایشگر اسکریپت، نمایش راهنمای فیلد هنگام Hover و بازیابی پنجره‌های خارج از کادر.',
        en: 'Monospace script editor font, hover documentation tooltips, and automatic MDI window boundary recovery.',
      },
      {
        fa: 'پشتیبانی بومی از Windows on ARM و تفکیک هوشمند میانبرهای پنجره از ترمینال فعال.',
        en: 'Improved Windows on ARM rendering and conflict-free terminal keyboard shortcut isolation.',
      },
    ],
    officialUrl: 'https://mikrotik.com/download',
  },
];

export const GUIDE_CHAPTERS: GuideChapter[] = [
  {
    id: 'ch-winbox',
    number: '01',
    title: {
      fa: 'اتصال اولیه و تسلط بر WinBox 4.1',
      en: 'First Access & WinBox 4.1 Mastery',
      ar: 'الاتصال الأول وإتقان WinBox 4.1',
    },
    subtitle: {
      fa: 'مدیریت امن روتر از Windows، Linux و macOS به‌همراه Safe Mode',
      en: 'Cross-platform login, MAC vs IP sessions, and Safe Mode recovery',
      ar: 'الدخول الآمن عبر الأنظمة المختلفة واستخدام Safe Mode',
    },
    category: { fa: 'شروع کار', en: 'Getting Started', ar: 'البداية' },
    readTime: '6 min',
    difficulty: 'beginner',
    versionTag: 'WinBox 4.1 · ROS 7.25',
    photo: '/src/assets/images/scene_admin_workstation_1798560005830.jpg',
    photoAlt: 'IT administrator workstation overlooking enterprise rack patch panel',
    summary: {
      fa: 'WinBox 4 به‌صورت بومی روی ویندوز، مک و لینوکس اجرا می‌شود و دیگر نیازی به Wine نیست. قبل از هر تغییر شبکه، یاد بگیرید چگونه با IP متصل شوید، کلیدهای جستجوی سریع را به کار ببرید و همیشه Safe Mode را فعال نگه دارید.',
      en: 'WinBox 4 runs natively on Windows, macOS, and Linux with zero Wine overhead. Learn to prefer IP login over MAC for reliability, navigate tables fast, and always arm Safe Mode before risky edits.',
    },
    steps: [
      {
        id: 'step-1-1',
        title: {
          fa: 'بررسی وضعیت روتر، نسخه و شناسنامه سخت‌افزار',
          en: 'Inspect Router Identity, Version & Architecture',
        },
        explanation: {
          fa: 'بلافاصله پس از ورود، معماری CPU (مثل arm64، x86 یا mipsbe)، حافظه خالی و نسخه فعلی RouterOS و RouterBOARD را چک کنید تا پکیج یا آپدیت اشتباه دانلود نکنید.',
          en: 'Check CPU architecture (arm64, x86, tile, mipsbe), free storage, and RouterOS version right away before planning upgrades or installing containers.',
        },
        cli: `/system identity set name="EDGE-GW-01"
/system resource print
/system routerboard print`,
        winboxPath: 'System → Identity / Resources / RouterBOARD',
        winboxSteps: {
          fa: 'در WinBox 4 کلید Alt+F را بزنید و کلمه Resources را تایپ کنید. معماری، Uptime و فضای دیسک را ببینید. سپس از منوی System → Identity نام مشخصی برای روتر بگذارید.',
          en: 'Press Alt+F in WinBox 4 and type Resources to confirm architecture and storage. Open System → Identity to set a descriptive hostname.',
        },
        verifyCli: `/system package print`,
      },
      {
        id: 'step-1-2',
        title: {
          fa: 'فعالسازی Safe Mode قبل از هر تغییر حساس',
          en: 'Arm Safe Mode Before Risky Edits',
        },
        explanation: {
          fa: 'اگر هنگام تغییر فایروال، IP یا VLAN ارتباط شما با روتر قطع شود، Safe Mode به‌صورت خودکار همه تغییرات اخیر را برمی‌گرداند تا نیاز به ریست فیزیکی نباشد.',
          en: 'If a firewall, IP, or VLAN change drops your management session, Safe Mode automatically rolls back every change made since it was enabled.',
        },
        cli: `# Press Ctrl + X inside CLI to toggle Safe Mode
# Prompt changes from [admin@EDGE-GW-01] > to [admin@EDGE-GW-01] <SAFE> >
# Press Ctrl + X again once verified to commit changes permanently.`,
        winboxPath: 'Top Toolbar → Safe Mode',
        winboxSteps: {
          fa: 'در نوار بالای WinBox 4 دکمه Safe Mode را فشار دهید تا فعال شود. تا زمانی که دسترسی خود را تست نکرده‌اید آن را خاموش نکنید. برای ثبت نهایی، دوباره دکمه را غیرفعال کنید.',
          en: 'Click Safe Mode in the top toolbar of WinBox 4. Leave it active while testing connectivity; toggle it off only after verifying your new rules work.',
        },
        safeModeRecommended: true,
        caution: {
          fa: 'در یک لحظه فقط یک مدیر می‌تواند Safe Mode را در اختیار داشته باشد. خروج با بستن WinBox بدون خاموش کردن آن باعث Rollback می‌شود.',
          en: 'Only one admin session can hold Safe Mode at a time. Closing WinBox while active reverts pending changes.',
        },
      },
      {
        id: 'step-1-3',
        title: {
          fa: 'شخصی‌سازی امن WinBox 4 (حالت تاریک و مخفی‌سازی پسورد)',
          en: 'Configure WinBox 4 Privacy & Display Preferences',
        },
        explanation: {
          fa: 'نسخه ۴ قابلیت‌های ضروری برای محیط‌های تیمی و آموزش را اضافه کرده: مخفی کردن رمزها با ستاره، حالت تاریک یکپارچه و نمایش کامنت‌ها در ستون مستقل.',
          en: 'WinBox 4 includes built-in dark mode, password masking during screen shares, and inline vs column comment rendering.',
        },
        cli: `# WinBox 4 GUI settings are stored locally on your workstation
# Connect using IP instead of MAC whenever possible for encrypted TCP:8291 sessions
/ip service print where name="winbox"`,
        winboxPath: 'Settings (Login Window / App Preferences)',
        winboxSteps: {
          fa: 'در صفحه ورود WinBox 4 وارد بخش Settings شوید، گزینه Hide Passwords را هنگام اشتراک صفحه فعال کنید و Theme را روی Dark یا System بگذارید. با Ctrl+Shift+K یا Cmd+K سریع بین جداول جابه‌جا شوید.',
          en: 'Open Settings from the WinBox 4 login window to enable Hide Passwords, toggle Dark Mode, and switch comment display to separate columns for clean scanning.',
        },
      },
    ],
  },
  {
    id: 'ch-hardening',
    number: '02',
    title: {
      fa: 'ایمن‌سازی اولیه و RouterOS Device Mode',
      en: 'Initial Hardening & Device Mode',
      ar: 'التأمين الأولي ووضع الجهاز Device Mode',
    },
    subtitle: {
      fa: 'حذف admin، کلید SSH Ed25519، محدودسازی سرویس‌ها و قفل سخت‌افزاری',
      en: 'Admin replacement, Ed25519 SSH, service scoping, and physical mode confirmation',
    },
    category: { fa: 'امنیت', en: 'Security', ar: 'الأمان' },
    readTime: '8 min',
    difficulty: 'beginner',
    versionTag: 'ROS 7.24.8+ / 7.25.2',
    summary: {
      fa: 'اولین قانون امنیت میکروتیک: هیچ روتری را با نام کاربری admin و سرویس‌های باز در اینترنت رها نکنید. از قابلیت Device Mode در RouterOS v7 برای جلوگیری از سوءاستفاده مهاجمان از اسکریپت‌ها و پروکسی‌ها استفاده کنید.',
      en: 'Never leave a MikroTik router exposed with the default admin user or open management ports. Modern RouterOS v7 Device Mode adds a physical confirmation boundary over dangerous subsystems.',
    },
    steps: [
      {
        id: 'step-2-1',
        title: {
          fa: 'ساخت کاربر مدیر جدید و غیرفعال کردن admin پیش‌فرض',
          en: 'Create Named Admin User & Disable Default admin',
        },
        explanation: {
          fa: 'ابتدا یک کاربر با گروه full و رمز طولانی بسازید، با آن لاگین کنید و سپس کاربر پیش‌فرض admin را غیرفعال کنید تا حملات Brute-Force هدف ثابت نداشته باشند.',
          en: 'Always log in with your newly created admin account and verify full access before disabling the factory admin user.',
        },
        cli: `/user add name="netadmin" group=full password="ReplaceWith-Strong-Unique-Passphrase-92!" comment="Primary administrator"
# Log out and log back in as netadmin, then run:
/user disable admin`,
        winboxPath: 'System → Users',
        winboxSteps: {
          fa: 'در پنجره System → Users روی New کلیک کنید، Group را روی full بگذارید. پس از خروج و ورود مجدد با کاربر جدید، روی admin راست‌کلیک کرده و Disable را بزنید.',
          en: 'Open System → Users, add a new user in the full group, reconnect as that user, then disable the default admin account.',
        },
        caution: {
          fa: 'هیچ‌گاه پیش از تست ورود با کاربر جدید، admin را حذف یا غیرفعال نکنید.',
          en: 'Never disable admin before confirming your new credentials work in a fresh session.',
        },
      },
      {
        id: 'step-2-2',
        title: {
          fa: 'بستن سرویس‌های ناامن و محدود کردن IP مدیریت',
          en: 'Disable Legacy Services & Scope Allowed Subnets',
        },
        explanation: {
          fa: 'سرویس‌های غیررمزنگاری‌شده مثل Telnet، FTP و HTTP را ببندید و دسترسی WinBox و SSH را فقط به شبکه مدیریت یا VPN محدود کنید.',
          en: 'Disable plaintext protocols (Telnet, FTP, WWW, API) and restrict WinBox/SSH strictly to trusted management subnets.',
        },
        cli: `/ip service disable telnet,ftp,www,api
/ip service set winbox address=192.168.10.0/24,10.10.10.0/24 port=8291
/ip service set ssh address=192.168.10.0/24,10.10.10.0/24 port=22
/ip ssh set host-key-type=ed25519 strong-crypto=yes`,
        winboxPath: 'IP → Services  |  IP → SSH',
        winboxSteps: {
          fa: 'در IP → Services سرویس‌های telnet، ftp، www و api را غیرفعال کنید. روی winbox و ssh دابل‌کلیک کرده و در فیلد Available From فقط ساب‌نت مدیریت را وارد کنید.',
          en: 'In IP → Services disable telnet, ftp, www, and api. Set Available From on winbox and ssh to your management LAN and VPN range.',
        },
        safeModeRecommended: true,
        verifyCli: `/ip service print`,
      },
      {
        id: 'step-2-3',
        title: {
          fa: 'غیرفعال کردن Neighbor Discovery و MAC-WinBox روی WAN',
          en: 'Lock Down Neighbor Discovery & MAC Access to LAN',
        },
        explanation: {
          fa: 'اطلاعات مدل و نسخه روتر نباید روی اینترفیس اینترنت پخش شود. این قابلیت‌ها را صرفاً به لیست LAN محدود کنید.',
          en: 'Prevent exposing router model, identity, and Layer-2 login protocols toward upstream ISP links by binding them to the LAN interface list.',
        },
        cli: `/ip neighbor discovery-settings set discover-interface-list=LAN
/tool mac-server set allowed-interface-list=LAN
/tool mac-server mac-winbox set allowed-interface-list=LAN
/tool mac-server ping set enabled=no`,
        winboxPath: 'IP → Neighbors → Discovery Settings  |  Tools → MAC Server',
        winboxSteps: {
          fa: 'در IP → Neighbors → Discovery Settings گزینه Interface را روی LAN بگذارید. همین کار را در Tools → MAC Server برای Telnet و WinBox انجام دهید.',
          en: 'Set Discovery Settings interface list to LAN, then restrict MAC Telnet and MAC WinBox interfaces to LAN under Tools → MAC Server.',
        },
      },
      {
        id: 'step-2-4',
        title: {
          fa: 'آشنایی و بررسی Device Mode در RouterOS v7',
          en: 'Audit & Understand RouterOS v7 Device Mode',
        },
        explanation: {
          fa: 'Device Mode یک لایه حفاظتی سخت‌افزاری است: حتی اگر یک مهاجم دسترسی ادمین بگیرد، تا زمانی که دکمه فیزیکی یا Cold Reboot (قطع و وصل برق) انجام نشود نمی‌تواند حالت device-mode را برای فعال‌سازی container، fetch یا socks تغییر دهد.',
          en: 'Device Mode prevents remote attackers from weaponizing fetch, scheduler, proxies, or containers. Changes require physical button confirmation or a power-cycle cold reboot.',
        },
        cli: `/system device-mode print
# Example: inspecting current mode (home, basic, advanced) and flagged status
# Do NOT run update remotely unless someone is physically next to the router:
# /system device-mode update container=yes`,
        winboxPath: 'System → RouterBOARD / Terminal',
        winboxSteps: {
          fa: 'وضعیت flagged و امکانات فعال در device-mode را با دستور CLI بررسی کنید. اگر flagged: yes بود، یعنی روتر نشانه تغییر مشکوک شناسایی کرده و باید فوراً حسابرسی امنیتی انجام شود.',
          en: 'Inspect device-mode status via Terminal. If flagged shows yes, audit all users, scripts, and schedulers immediately before clearing.',
        },
        caution: {
          fa: 'ریبوت نرم‌افزاری (System → Reboot) تغییرات در انتظار Device Mode را لغو می‌کند؛ تأیید فقط با دکمه فیزیکی Mode/Reset یا قطع و وصل برق انجام می‌شود.',
          en: 'A software reboot cancels pending Device Mode updates. Confirmation requires pressing the physical button or unplugging power.',
        },
      },
    ],
  },
  {
    id: 'ch-vlan',
    number: '03',
    title: {
      fa: 'Bridge، جداسازی VLAN و Hardware Offload',
      en: 'Bridge VLAN Filtering & Hardware Offload',
      ar: 'إعداد Bridge و VLAN Filtering',
    },
    subtitle: {
      fa: 'معماری استاندارد تک‌بریج، پورت‌های Access/Trunk و SVIهای مدیریتی',
      en: 'Single VLAN-aware bridge, PVID access ports, trunks, and SVIs',
    },
    category: { fa: 'سوئیچینگ و شبکه', en: 'Switching & VLANs', ar: 'الشبكات و VLAN' },
    readTime: '10 min',
    difficulty: 'intermediate',
    versionTag: 'ROS 7.25.2',
    photo: '/src/assets/images/scene_vlan_switching_1798560006677.jpg',
    photoAlt: 'Structured 24-port managed switch cabling for enterprise VLAN segmentation',
    summary: {
      fa: 'به‌جای ساخت چندین بریج مجزا، در RouterOS v7 تمام پورت‌های LAN را داخل یک Bridge واحد با vlan-filtering=yes قرار دهید تا هم ترافیک واحدهای اداری ایزوله شود و هم روی سوئیچ‌چیپ‌های پشتیبانی‌شده سرعت خطی (HW Offload) فعال بماند.',
      en: 'Use a single VLAN-aware bridge rather than legacy multi-bridge setups. This keeps configuration clean and unlocks Layer-2 hardware offloading on supported switch chips.',
    },
    steps: [
      {
        id: 'step-3-1',
        title: {
          fa: 'ساخت Bridge و افزودن پورت‌های Access و Trunk',
          en: 'Create Bridge & Assign Access / Trunk Ports',
        },
        explanation: {
          fa: 'در مرحله اول vlan-filtering را روی no بگذارید تا وسط کار ارتباطتان قطع نشود. پورت‌های کلاینت با pvid مشخص می‌شوند و لینک بین سوئیچ‌ها (Trunk) فقط بسته‌های tagged می‌برد.',
          en: 'Keep vlan-filtering=no until all VLAN interfaces, IPs, and management bridge tags are defined to prevent locking yourself out.',
        },
        cli: `/interface bridge
add name=bridge1 vlan-filtering=no

/interface bridge port
add bridge=bridge1 interface=ether2 pvid=10 frame-types=admit-only-untagged-and-priority-tagged comment="Mgmt/IT"
add bridge=bridge1 interface=ether3 pvid=20 frame-types=admit-only-untagged-and-priority-tagged comment="Office"
add bridge=bridge1 interface=ether4 pvid=30 frame-types=admit-only-untagged-and-priority-tagged comment="Guest"
add bridge=bridge1 interface=sfp-sfpplus1 frame-types=admit-only-vlan-tagged comment="Trunk to Switch"`,
        winboxPath: 'Bridge → Bridges / Ports',
        winboxSteps: {
          fa: 'در Bridge یک بریج جدید بسازید. سپس در تب Ports پورت‌های ether2 تا ether4 را با PVID موردنظر اضافه کنید و برای لینک Trunk گزینه Frame Types را روی admit-only-vlan-tagged بگذارید.',
          en: 'Create bridge1 under Bridge, then add access ports with matching PVIDs and trunk uplinks set to admit-only-vlan-tagged.',
        },
      },
      {
        id: 'step-3-2',
        title: {
          fa: 'تعریف جدول VLAN و اینترفیس‌های SVI + DHCP',
          en: 'Define Bridge VLAN Table, SVIs & DHCP Pools',
        },
        explanation: {
          fa: 'برای اینکه خود روتر به عنوان Gateway روی هر VLAN عمل کند، نام bridge1 را در لیست tagged هر VLAN قرار دهید و اینترفیس /interface vlan متناظر را بسازید.',
          en: 'Tag bridge1 itself in every VLAN that needs Layer-3 routing or DHCP on the router, then bind VLAN interfaces and IP addresses.',
        },
        cli: `/interface bridge vlan
add bridge=bridge1 tagged=bridge1,sfp-sfpplus1 untagged=ether2 vlan-ids=10
add bridge=bridge1 tagged=bridge1,sfp-sfpplus1 untagged=ether3 vlan-ids=20
add bridge=bridge1 tagged=bridge1,sfp-sfpplus1 untagged=ether4 vlan-ids=30

/interface vlan
add interface=bridge1 name=vlan10-mgmt vlan-id=10
add interface=bridge1 name=vlan20-office vlan-id=20
add interface=bridge1 name=vlan30-guest vlan-id=30

/ip address
add address=192.168.10.1/24 interface=vlan10-mgmt
add address=192.168.20.1/24 interface=vlan20-office
add address=192.168.30.1/24 interface=vlan30-guest`,
        winboxPath: 'Bridge → VLANs  |  Interfaces → VLAN  |  IP → Addresses',
        winboxSteps: {
          fa: 'در Bridge → VLANs برای هر شناسه، bridge1 و پورت Trunk را در Tagged و پورت‌های کاربری را در Untagged ثبت کنید. سپس در Interfaces → VLAN اینترفیس‌های لایه ۳ را بسازید.',
          en: 'Populate Bridge → VLANs with tagged bridge1 + trunks and untagged access ports, then create matching SVI interfaces under Interfaces → VLAN.',
        },
      },
      {
        id: 'step-3-3',
        title: {
          fa: 'فعالسازی ایمن VLAN Filtering با Safe Mode',
          en: 'Enable VLAN Filtering Safely',
        },
        explanation: {
          fa: 'حالا در حالی که Safe Mode روشن است و پورت مدیریت یا لیست VLAN10 آماده است، فیلترینگ VLAN را فعال کنید و ستون H (HW Offload) را در خروجی بررسی کنید.',
          en: 'Enable vlan-filtering=yes inside Safe Mode and verify the H flag confirms hardware offloading on switch-capable ports.',
        },
        cli: `/interface bridge set bridge1 vlan-filtering=yes
/interface bridge port print
/interface bridge vlan print`,
        winboxPath: 'Bridge → Bridges → VLAN tab',
        winboxSteps: {
          fa: 'ابتدا Safe Mode را بزنید، سپس وارد تب VLAN پنجره bridge1 شوید، تیک VLAN Filtering را بزنید و پس از اطمینان از برقراری ارتباط Safe Mode را خاموش کنید.',
          en: 'Turn on Safe Mode, check VLAN Filtering inside bridge1 settings, confirm access persists, then commit by disabling Safe Mode.',
        },
        safeModeRecommended: true,
        verifyCli: `/interface bridge port print where hw=yes`,
      },
    ],
  },
  {
    id: 'ch-firewall',
    number: '04',
    title: {
      fa: 'فایروال Stateful، NAT و تنظیم دقیق FastTrack',
      en: 'Stateful Firewall, NAT & FastTrack Rules',
      ar: 'جدار الحماية Stateful و NAT و FastTrack',
    },
    subtitle: {
      fa: 'ترتیب صحیح زنجیره‌های input/forward و تداخل‌نداشتن با VPN و Queue',
      en: 'Clean input/forward chain order and VPN/QoS-safe FastTrack placement',
    },
    category: { fa: 'فایروال', en: 'Firewall', ar: 'جدار الحماية' },
    readTime: '9 min',
    difficulty: 'intermediate',
    versionTag: 'ROS v7',
    summary: {
      fa: 'معماری فایروال میکروتیک از بالا به پایین پردازش می‌شود. قانون طلایی: تمام اتصالات established,related را بالا بپذیرید، invalid را دور بریزید، دسترسی مورد نیاز را صریحاً باز کنید و در انتها بقیه ترافیک غیرمجاز را drop کنید.',
      en: 'RouterOS firewall rules evaluate top-to-bottom. Accept established/related first, drop invalid, allow explicit flows, and end both input and forward chains with a clean default drop.',
    },
    steps: [
      {
        id: 'step-4-1',
        title: {
          fa: 'تعریف Interface List برای نظم و جلوگیری از خطا',
          en: 'Organize Interfaces into WAN, LAN & MGMT Lists',
        },
        explanation: {
          fa: 'به‌جای تکرار نام پورت‌ها داخل ده‌ها قانون فایروال، آن‌ها را در لیست‌های WAN، LAN و MGMT گروه‌بندی کنید.',
          en: 'Reference interface lists in firewall and NAT rules so swapping an uplink port never forces rewriting twenty rules.',
        },
        cli: `/interface list
add name=WAN
add name=LAN
add name=MGMT

/interface list member
add interface=ether1 list=WAN
add interface=vlan10-mgmt list=LAN
add interface=vlan10-mgmt list=MGMT
add interface=vlan20-office list=LAN
add interface=vlan30-guest list=LAN`,
        winboxPath: 'Interfaces → Interface List',
        winboxSteps: {
          fa: 'در منوی Interfaces تب Interface List را باز کنید، لیست‌های WAN، LAN و MGMT را بسازید و هر اینترفیس را در عضویت مناسب قرار دهید.',
          en: 'Open Interfaces → Interface List, define WAN, LAN, and MGMT, and add member ports or VLAN interfaces.',
        },
      },
      {
        id: 'step-4-2',
        title: {
          fa: 'قوانین استاندارد زنجیره Input و Forward به‌همراه FastTrack امن',
          en: 'Ordered Input/Forward Rules & Safe FastTrack',
        },
        explanation: {
          fa: 'FastTrack مصرف CPU را برای ترافیک معمولی به شدت کم می‌کند، اما بسته‌هایی را که باید توسط Queue یا VPN پردازش شوند دور می‌زند. اگر VPN یا QoS دارید، ترافیک آن را بالای قانون FastTrack استثنا کنید.',
          en: 'FastTrack slashes CPU load for regular LAN-to-WAN traffic, but bypasses queues and can interfere with policy routing/IPsec. Always exempt VPN subnets above FastTrack.',
        },
        cli: `/ip firewall filter
# --- INPUT CHAIN ---
add chain=input action=accept connection-state=established,related,untracked comment="Accept established/related"
add chain=input action=drop connection-state=invalid comment="Drop invalid"
add chain=input action=accept protocol=icmp comment="Allow ICMP diagnostics"
add chain=input action=accept in-interface-list=MGMT comment="Allow management VLAN"
add chain=input action=accept protocol=udp dst-port=51820 comment="Allow WireGuard handshake"
add chain=input action=drop in-interface-list=!MGMT comment="Drop all other input"

# --- FORWARD CHAIN ---
add chain=forward action=accept ipsec-policy=in,ipsec comment="Accept in IPsec"
add chain=forward action=accept ipsec-policy=out,ipsec comment="Accept out IPsec"
add chain=forward action=fasttrack-connection connection-state=established,related hw-offload=yes src-address=!10.10.10.0/24 dst-address=!10.10.10.0/24 comment="FastTrack (exempt VPN)"
add chain=forward action=accept connection-state=established,related,untracked comment="Accept established/related"
add chain=forward action=drop connection-state=invalid comment="Drop invalid"
add chain=forward action=drop in-interface=vlan30-guest out-interface-list=LAN comment="Isolate Guest from LAN"
add chain=forward action=accept in-interface-list=LAN out-interface-list=WAN comment="Allow LAN to Internet"
add chain=forward action=drop connection-nat-state=!dstnat in-interface-list=WAN comment="Drop unsolicited WAN forwards"`,
        winboxPath: 'IP → Firewall → Filter Rules',
        winboxSteps: {
          fa: 'به ترتیب دقیق بالا قوانین را ایجاد کنید. در WinBox 4 می‌توانید با کشیدن (Drag & Drop) ترتیب سطرها را اصلاح کنید و مطمئن شوید قانون Drop در پایین‌ترین ردیف زنجیره است.',
          en: 'Add rules in strict top-to-bottom order. Verify established/related sit at the top and explicit drops remain at the bottom of each chain.',
        },
        safeModeRecommended: true,
        verifyCli: `/ip firewall filter print stats`,
      },
      {
        id: 'step-4-3',
        title: {
          fa: 'تنظیم Masquerade NAT برای خروجی اینترنت',
          en: 'Configure Outbound Masquerade NAT',
        },
        explanation: {
          fa: 'برای اینترنت‌دار شدن ساب‌نت‌های خصوصی، از out-interface-list=WAN روی زنجیره srcnat استفاده کنید تا فقط ترافیک خروجی اینترنت ترجمه شود.',
          en: 'Always scope masquerade strictly to out-interface-list=WAN so internal routed VLANs never unintentionally mask source IPs.',
        },
        cli: `/ip firewall nat
add chain=srcnat action=masquerade out-interface-list=WAN comment="NAT LAN out WAN"`,
        winboxPath: 'IP → Firewall → NAT',
        winboxSteps: {
          fa: 'در تب NAT یک قانون srcnat بسازید، Out. Interface List را روی WAN بگذارید و Action را روی masquerade تنظیم کنید.',
          en: 'Create a srcnat rule with Out. Interface List set to WAN and Action set to masquerade.',
        },
      },
    ],
  },
  {
    id: 'ch-wireguard',
    number: '05',
    title: {
      fa: 'تونل WireGuard و قابلیت Back To Home',
      en: 'WireGuard VPN & Back To Home (BTH)',
      ar: 'نفق WireGuard وميزة Back To Home',
    },
    subtitle: {
      fa: 'دسترسی از راه دور مدرن، رمزنگاری‌شده و بدون باز کردن پورت WinBox در اینترنت',
      en: 'Modern kernel-speed VPN and zero-config NAT traversal behind CGNAT',
    },
    category: { fa: 'VPN و دسترسی امن', en: 'VPN & Remote Access', ar: 'VPN والوصول الآمن' },
    readTime: '8 min',
    difficulty: 'intermediate',
    versionTag: 'ROS v7',
    summary: {
      fa: 'WireGuard سریع‌ترین و ساده‌ترین VPN داخلی در RouterOS v7 است. اگر IP عمومی ندارید یا پشت CGNAT هستید، سرویس رسمی Back To Home (BTH) تونل WireGuard را از طریق رله رمزنگاری‌شده سرتاسری میکروتیک برقرار می‌کند.',
      en: 'WireGuard is fast, auditable, and built directly into RouterOS v7. When behind CGNAT with no public IP, MikroTik Back To Home provisions encrypted end-to-end WireGuard through MikroTik relay servers.',
    },
    steps: [
      {
        id: 'step-5-1',
        title: {
          fa: 'ایجاد اینترفیس WireGuard و اختصاص ساب‌نت تونل',
          en: 'Create WireGuard Interface & Tunnel Subnet',
        },
        explanation: {
          fa: 'اینترفیس WireGuard یک تونل لایه ۳ است؛ بنابراین به Bridge اضافه نمی‌شود. مقدار MTU=1420 برای اکثر خطوط فیبر و PPPoE بدون Fragmentation کار می‌کند.',
          en: 'WireGuard operates at Layer 3 and must not be added to a bridge. MTU 1420 avoids fragmentation over standard Ethernet and fiber links.',
        },
        cli: `/interface wireguard
add name=wg0 listen-port=51820 mtu=1420 comment="Remote Admin & Site VPN"

/ip address
add address=10.10.10.1/24 interface=wg0 network=10.10.10.0

/interface list member
add interface=wg0 list=MGMT`,
        winboxPath: 'WireGuard → WireGuard → Add',
        winboxSteps: {
          fa: 'در پنجره WireGuard روی Add بزنید، نام wg0 و پورت 51820 را وارد کنید. کلیدهای Private و Public به‌صورت خودکار تولید می‌شوند. سپس آدرس 10.10.10.1/24 را روی wg0 ثبت کنید.',
          en: 'Add wg0 with listen port 51820 in the WireGuard menu (keys auto-generate), then assign 10.10.10.1/24 under IP → Addresses.',
        },
      },
      {
        id: 'step-5-2',
        title: {
          fa: 'افزودن Peer کلاینت و اجازه ترافیک فایروال',
          en: 'Add Client Peer & Verify Firewall Rule Order',
        },
        explanation: {
          fa: 'دقت کنید که آدرس IP داخل allowed-address هر Peer باید یکتا باشد تا ترافیک برگشتی بین کلاینت‌ها تداخل نکند.',
          en: 'Every peer on the same WireGuard interface requires a unique allowed-address range so RouterOS routes return packets accurately.',
        },
        cli: `/interface wireguard peers
add interface=wg0 allowed-address=10.10.10.2/32 public-key="PASTE_CLIENT_PUBLIC_KEY=" comment="Admin Laptop"

/ip firewall filter
add chain=input action=accept protocol=udp dst-port=51820 comment="WireGuard UDP inbound"
add chain=forward action=accept in-interface=wg0 dst-address=192.168.10.0/24 comment="VPN to Mgmt VLAN"`,
        winboxPath: 'WireGuard → Peers',
        winboxSteps: {
          fa: 'در تب Peers کلید عمومی کلاینت و Allowed Address مثلاً 10.10.10.2/32 را وارد کنید. وضعیت Last Handshake نشان می‌دهد تونل فعال شده است.',
          en: 'Paste the client public key and assign 10.10.10.2/32 in Peers. Watch Last Handshake to confirm a live tunnel.',
        },
        verifyCli: `/interface wireguard peers print`,
      },
      {
        id: 'step-5-3',
        title: {
          fa: 'فعالسازی Back To Home برای روترهای پشت NAT / CGNAT',
          en: 'Enable Back To Home Behind CGNAT',
        },
        explanation: {
          fa: 'روی دستگاه‌های پشتیبانی‌شده (مثل ARM/ARM64) می‌توانید با یک دستور سرویس Back To Home را فعال کنید تا بدون نیاز به IP ثابت و Port Forwarding به شبکه خود دسترسی داشته باشید.',
          en: 'On supported architectures, Back To Home turns your router into an instant WireGuard endpoint with encrypted relay fallback when no public IP is available.',
        },
        cli: `/ip cloud set ddns-enabled=yes back-to-home-vpn=enabled
/ip cloud print`,
        winboxPath: 'IP → Cloud',
        winboxSteps: {
          fa: 'در IP → Cloud گزینه DDNS Enabled را روشن کنید و Back To Home VPN را روی enabled قرار دهید. سپس QR کد ساخته‌شده را با اپلیکیشن موبایل Back To Home اسکن کنید.',
          en: 'Enable DDNS and set Back To Home VPN to enabled in IP → Cloud, then scan or share generated peer configs via the official app.',
        },
      },
    ],
  },
  {
    id: 'ch-routing',
    number: '06',
    title: {
      fa: 'Failover دو اینترنت (Dual-WAN) و جداول مسیریابی v7',
      en: 'Dual-WAN Failover & RouterOS v7 Routing Tables',
      ar: 'التبديل التلقائي Dual-WAN وجداول التوجيه v7',
    },
    subtitle: {
      fa: 'Recursive Routing واقعی به‌جای چک کردن صرف گیت‌وی مودم و نکات BGP/OSPF',
      en: 'Recursive health checks, policy routing tables, and v7 protocol notes',
    },
    category: { fa: 'مسیریابی', en: 'Routing', ar: 'التوجيه' },
    readTime: '9 min',
    difficulty: 'advanced',
    versionTag: 'ROS 7.24.8 LTS',
    photo: '/src/assets/images/scene_fiber_uplink_1798560006867.jpg',
    photoAlt: 'Dual single-mode and multi-mode SFP+ fiber optic transceivers',
    summary: {
      fa: 'اگر فقط گیت‌وی مودم ISP را پینگ کنید و فیبر پشت مودم قطع باشد، روتر متوجه قطعی نمی‌شود. با Recursive Routing می‌توانید سلامت اینترنت واقعی را بررسی کنید و در چند ثانیه روی لینک دوم Failover کنید.',
      en: 'Checking only the ISP modem gateway misses upstream outages. Recursive routing probes reachable public resolvers so traffic fails over automatically when a carrier path breaks.',
    },
    steps: [
      {
        id: 'step-6-1',
        title: {
          fa: 'تنظیم Recursive Failover برای دو لینک WAN',
          en: 'Configure Dual-WAN Recursive Failover',
        },
        explanation: {
          fa: 'با scope و target-scope یکسان و منظم، روتر مسیر 1.1.1.1 را از WAN1 و 8.8.8.8 را از WAN2 تست می‌کند. در RouterOS v7 مقدار target-scope مسیر اصلی باید از scope مسیر فرعی بزرگ‌تر باشد.',
          en: 'In RouterOS v7, the default route target-scope must exceed the probe route scope (e.g., target-scope=11 pointing to a route with scope=10).',
        },
        cli: `/ip route
# Probe targets bound to specific ISPs
add dst-address=1.1.1.1/32 gateway=203.0.113.1 scope=10 target-scope=10 comment="Probe WAN1"
add dst-address=8.8.8.8/32 gateway=198.51.100.1 scope=10 target-scope=10 comment="Probe WAN2"

# Default routes using recursive check-gateway=ping
add dst-address=0.0.0.0/0 gateway=1.1.1.1 distance=1 check-gateway=ping target-scope=11 comment="Primary ISP1"
add dst-address=0.0.0.0/0 gateway=8.8.8.8 distance=2 check-gateway=ping target-scope=11 comment="Backup ISP2"`,
        winboxPath: 'IP → Routes',
        winboxSteps: {
          fa: 'در IP → Routes ابتدا دو مسیر /32 به سمت 1.1.1.1 و 8.8.8.8 با Scope=10 بسازید، سپس دو مسیر 0.0.0.0/0 با Check Gateway=ping و Target Scope=11 و Distance 1 و 2 اضافه کنید.',
          en: 'Create the two /32 host probes with Scope 10, then add default routes pointing at those probes with Check Gateway=ping and Target Scope 11.',
        },
        verifyCli: `/ip route print detail where dst-address="0.0.0.0/0"`,
      },
      {
        id: 'step-6-2',
        title: {
          fa: 'ایجاد Routing Table اختصاصی در RouterOS v7',
          en: 'Create Custom Routing Tables in v7 (FIB)',
        },
        explanation: {
          fa: 'در نسخه ۷ برخلاف نسخه ۶، هر جدول مسیریابی جدید ابتدا باید در /routing/table با گزینه fib ساخته شود و سپس در /routing/rule یا Mangle استفاده گردد.',
          en: 'Unlike v6, RouterOS v7 requires explicitly declaring every custom routing table with fib enabled under /routing/table before referencing it.',
        },
        cli: `/routing table
add name=to-isp2 fib

/ip route
add dst-address=0.0.0.0/0 gateway=198.51.100.1 routing-table=to-isp2

/routing rule
add src-address=192.168.30.0/24 action=lookup-only-in-table table=to-isp2 comment="Force Guest VLAN via ISP2"`,
        winboxPath: 'Routing → Tables / Rules',
        winboxSteps: {
          fa: 'در Routing → Tables یک جدول با نام to-isp2 و تیک FIB بسازید. سپس در Routing → Rules ساب‌نت Guest را به آن جدول هدایت کنید.',
          en: 'Declare to-isp2 with FIB checked under Routing → Tables, assign its route, and bind the Guest subnet under Routing → Rules.',
        },
      },
    ],
  },
  {
    id: 'ch-qos',
    number: '07',
    title: {
      fa: 'کنترل پهنای باند و صف‌بندی مدرن CAKE',
      en: 'Bandwidth Control & Modern CAKE Queues',
      ar: 'إدارة عرض النطاق وطوابير CAKE الحديثة',
    },
    subtitle: {
      fa: 'کاهش پینگ (Bufferbloat) در RouterOS v7 و تقسیم عادلانه اینترنت بین کاربران',
      en: 'Tame bufferbloat with CAKE/fq_codel and understand FastTrack trade-offs',
    },
    category: { fa: 'کیفیت سرویس (QoS)', en: 'QoS & Queues', ar: 'جودة الخدمة' },
    readTime: '6 min',
    difficulty: 'intermediate',
    versionTag: 'ROS v7',
    summary: {
      fa: 'اگر هنگام دانلود یا آپلود کاربران، تماس‌های تصویری قطع می‌شوند یا پینگ بازی‌ها بالا می‌رود، دلیل آن Bufferbloat است. صف نوع CAKE در RouterOS v7 این مشکل را با حداقل تنظیمات حل می‌کند.',
      en: 'High ping during heavy uploads is classic bufferbloat. RouterOS v7 includes native CAKE queue types to keep interactive latency low even on saturated WAN links.',
    },
    steps: [
      {
        id: 'step-7-1',
        title: {
          fa: 'تعریف صف CAKE و اتصال به Simple Queue',
          en: 'Create CAKE Queue Type & Apply on WAN',
        },
        explanation: {
          fa: 'سقف سرعت (max-limit) را روی ۹۰ تا ۹۵ درصد سرعت واقعی خط خود تنظیم کنید تا صف در روتر شما مدیریت شود نه در مودم شلوغ ISP.',
          en: 'Set max-limit to 90–95% of real measured throughput so your router shapes traffic cleanly before the ISP queue overflows.',
        },
        cli: `/queue type
add name=cake-down kind=cake cake-flowmode=dual-dsthost cake-nat=yes
add name=cake-up kind=cake cake-flowmode=dual-srchost cake-nat=yes

/queue simple
add name="WAN-CAKE" target=192.168.0.0/16 max-limit=95M/95M queue=cake-up/cake-down comment="Bufferbloat control"`,
        winboxPath: 'Queues → Queue Types / Simple Queues',
        winboxSteps: {
          fa: 'در Queues → Queue Types دو نوع cake بسازید، سپس در Simple Queues سرعت ۹۰ تا ۹۵ درصدی خط را وارد کنید و در تب Advanced صف‌ها را متصل نمایید.',
          en: 'Define upload/download CAKE queue types, then attach them inside a Simple Queue capped just below real line speed.',
        },
        caution: {
          fa: 'فراموش نکنید: FastTrack صف‌های Simple Queue را دور می‌زند! برای اعمال دقیق Queue روی یک لینک، FastTrack باید برای آن ترافیک غیرفعال باشد.',
          en: 'Simple Queues cannot shape FastTracked packets. Disable or exclude FastTrack for traffic governed by QoS queues.',
        },
      },
    ],
  },
  {
    id: 'ch-maintenance',
    number: '08',
    title: {
      fa: 'بروزرسانی، بکاپ دوگانه، لاگ و بازیابی (Netinstall)',
      en: 'Upgrades, Backups, Logging & Recovery',
      ar: 'التحديثات والنسخ الاحتياطي والسجلات والاستعادة',
    },
    subtitle: {
      fa: 'ارتقای ایمن RouterOS و Firmware، فرق .backup با .rsc و عیب‌یابی سریع',
      en: 'Safe RouterBOARD firmware updates, .backup vs .rsc, and live diagnostics',
    },
    category: { fa: 'نگهداری و عیب‌یابی', en: 'Maintenance', ar: 'الصيانة' },
    readTime: '7 min',
    difficulty: 'beginner',
    versionTag: 'ROS 7.24.8 / 7.25.2',
    photo: '/src/assets/images/scene_field_recovery_1798560006379.jpg',
    photoAlt: 'Network engineer laptop on aluminum crash cart connected via console cable',
    summary: {
      fa: 'همیشه قبل از آپگرید هم فایل باینری .backup (برای بازیابی سریع روی همان دستگاه) و هم فایل متنی .rsc (برای مقایسه تغییرات و انتقال به سخت‌افزار دیگر) را تهیه کنید.',
      en: 'Always capture both a binary .backup (same-device disaster recovery) and a readable .rsc export (auditing and cross-hardware migration) before upgrading.',
    },
    steps: [
      {
        id: 'step-8-1',
        title: {
          fa: 'گرفتن بکاپ باینری رمزگذاری‌شده و Export متنی',
          en: 'Create Encrypted Binary Backup & Text Export',
        },
        explanation: {
          fa: 'در RouterOS v7 دستور /export به‌صورت پیش‌فرض رمزهای حساس را مخفی می‌کند تا هنگام اشتراک فایل در گیت‌هاب یا چت افشا نشوند.',
          en: 'RouterOS v7 hides secrets by default during /export. Use binary backup with a strong password when storing encrypted recovery snapshots.',
        },
        cli: `/system backup save name=pre-upgrade password="StrongBackupPassword!"
/export file=pre-upgrade-config
/file print where name~"pre-upgrade"`,
        winboxPath: 'Files → Backup',
        winboxSteps: {
          fa: 'در پنجره Files دکمه Backup را بزنید و رمز قوی تعیین کنید. سپس فایل‌های .backup و .rsc را روی کامپیوتر خود دانلود کنید.',
          en: 'Click Backup inside Files with an encryption password, then drag both .backup and .rsc files off the router onto safe local storage.',
        },
      },
      {
        id: 'step-8-2',
        title: {
          fa: 'ارتقای شاخه Long-Term یا Stable و سپس RouterBOARD Firmware',
          en: 'Upgrade RouterOS & Sync RouterBOARD Firmware',
        },
        explanation: {
          fa: 'بسیاری از مدیران پس از آپدیت RouterOS فراموش می‌کنند Firmware سخت‌افزار (Bootloader) را نیز هم‌نسخه کنند. همیشه پس از ریبوت اول، firmware را upgrade کنید.',
          en: 'Always upgrade the RouterBOARD bootloader firmware after updating RouterOS packages so hardware stays in sync.',
        },
        cli: `/system package update set channel=long-term
/system package update check-for-updates
# After reviewing changelog:
/system package update install

# After reboot finishes:
/system routerboard upgrade
/system reboot`,
        winboxPath: 'System → Packages → Check For Updates  |  System → RouterBOARD',
        winboxSteps: {
          fa: 'در System → Packages گزینه Check For Updates را بزنید و کانال long-term (برای حداکثر پایداری) یا stable را انتخاب کنید. پس از ریبوت، در System → RouterBOARD دکمه Upgrade را بزنید و دوباره ریبوت کنید.',
          en: 'Select long-term or stable in System → Packages → Check For Updates. After rebooting, click Upgrade inside System → RouterBOARD and reboot once more.',
        },
      },
      {
        id: 'step-8-3',
        title: {
          fa: 'ابزارهای عیب‌یابی زنده: Torch، Ping و Log',
          en: 'Live Troubleshooting with Torch, Log & Export Audit',
        },
        explanation: {
          fa: 'برای تشخیص سریع پرمصرف‌ترین IP شبکه از Torch استفاده کنید و لاگ‌های مهم (خطای ورود و قطع لینک) را بررسی یا به سرور Syslog بفرستید.',
          en: 'Pinpoint top bandwidth talkers instantly with Torch and review authentication/interface logs for anomalies.',
        },
        cli: `/log print where topics~"error|critical|warning"
/tool torch interface=vlan20-office src-address=0.0.0.0/0 dst-address=0.0.0.0/0 duration=15
/ping 1.1.1.1 count=5`,
        winboxPath: 'Tools → Torch  |  Log  |  Tools → Ping',
        winboxSteps: {
          fa: 'در Tools → Torch اینترفیس موردنظر را انتخاب کنید، تیک Src. Address و Dst. Address را بزنید تا ترافیک لحظه‌ای بر حسب IP نمایش داده شود.',
          en: 'Open Tools → Torch, pick the target interface, and enable Src/Dst Address columns to inspect live per-host throughput.',
        },
      },
    ],
  },
  {
    id: 'ch-ipsec',
    number: '09',
    title: {
      fa: 'IPsec IKEv2 برای ارتباط Site-to-Site سازمانی',
      en: 'IPsec IKEv2 Site-to-Site Branch VPN',
      ar: 'نفق IPsec IKEv2 لربط الفروع',
    },
    subtitle: {
      fa: 'پروفایل رمزنگاری AES-256-GCM، احراز هویت ایمن و جلوگیری از تداخل NAT',
      en: 'Modern IKEv2 AES-256-GCM tunnels, DPD health checks, and NAT exemptions',
    },
    category: { fa: 'VPN و دسترسی امن', en: 'VPN & Remote Access', ar: 'VPN والوصول الآمن' },
    readTime: '9 min',
    difficulty: 'advanced',
    versionTag: 'ROS 7.24.8 LTS',
    photo: '/src/assets/images/scene_fiber_uplink_1798560006867.jpg',
    photoAlt: 'Enterprise fiber optic uplinks for encrypted HQ to branch IPsec links',
    summary: {
      fa: 'وقتی طرف مقابل فایروال Cisco، Fortinet یا pfSense است، IPsec IKEv2 استانداردترین پل رمزنگاری بین شعبه‌هاست. در RouterOS v7 با پروفایل AES-256-GCM و استثنای srcnat ترافیک با شتاب سخت‌افزاری عبور می‌کند.',
      en: 'IPsec IKEv2 is the universal standard when peering MikroTik routers with Cisco, Fortinet, or pfSense appliances. Use AES-256-GCM proposals and exempt inter-branch traffic from masquerade NAT.',
    },
    steps: [
      {
        id: 'step-9-1',
        title: {
          fa: 'تعریف Profile، Proposal و Peer در IKEv2',
          en: 'Configure IKEv2 Profile, Proposal & Peer',
        },
        explanation: {
          fa: 'از الگوریتم‌های قدیمی MD5 و 3DES اجتناب کنید. ترکیب sha256 + aes-256-gcm + modp2048 هم امنیت بالا دارد و هم روی اکثر روترهای ARM/CCR شتاب سخت‌افزاری دارد.',
          en: 'Avoid deprecated MD5/3DES suites. Pair AES-256-GCM with SHA-256 and DH group modp2048 for strong security and hardware acceleration.',
        },
        cli: `/ip ipsec profile
add name=ikev2-hq hash-algorithm=sha256 enc-algorithm=aes-256 dh-group=modp2048 dpd-interval=15s dpd-maximum-failures=4

/ip ipsec proposal
add name=prop-hq auth-algorithms=sha256 enc-algorithms=aes-256-gcm pfs-group=modp2048

/ip ipsec peer
add name=peer-branch1 address=198.51.100.25/32 profile=ikev2-hq exchange-mode=ike2

/ip ipsec identity
add peer=peer-branch1 auth-method=pre-shared-key secret="Replace-Long-Random-PSK-48chars!"`,
        winboxPath: 'IP → IPsec → Profiles / Proposals / Peers',
        winboxSteps: {
          fa: 'در پنجره IP → IPsec به‌ترتیب تب‌های Profiles، Proposals، Peers و Identities را با تنظیمات IKEv2 تکمیل کنید.',
          en: 'Populate Profiles, Proposals, Peers, and Identities sequentially inside IP → IPsec using exchange mode ike2.',
        },
      },
      {
        id: 'step-9-2',
        title: {
          fa: 'تعریف Policy و استثنا کردن ترافیک بین‌شعبه‌ای از NAT',
          en: 'Bind IPsec Policy & Exempt Traffic from Masquerade',
        },
        explanation: {
          fa: 'مهم‌ترین دلیل کار نکردن IPsec روی میکروتیک: قرار نداشتن قانون action=accept در بالای masquerade! اگر ترافیک VPN ترجمه شود، Policy آن را match نمی‌کند.',
          en: 'The #1 IPsec failure on MikroTik is forgetting an accept rule above masquerade. Always exempt HQ↔Branch subnets at the top of srcnat.',
        },
        cli: `/ip ipsec policy
add peer=peer-branch1 tunnel=yes src-address=10.100.0.0/16 dst-address=10.101.0.0/16 proposal=prop-hq

/ip firewall nat
add chain=srcnat action=accept src-address=10.100.0.0/16 dst-address=10.101.0.0/16 place-before=0 comment="Bypass NAT for IPsec"

/ip firewall filter
add chain=input action=accept protocol=udp dst-port=500,4500 comment="Allow IKEv2 / NAT-T"
add chain=input action=accept protocol=ipsec-esp comment="Allow IPsec ESP"`,
        winboxPath: 'IP → IPsec → Policies  |  IP → Firewall → NAT',
        winboxSteps: {
          fa: 'پس از افزودن Policy، در تب NAT قانون accept بین دو ساب‌نت را دقیقاً بالای قانون masquerade بکشید.',
          en: 'Add the tunnel policy, then drag the srcnat accept rule directly above your WAN masquerade rule.',
        },
        verifyCli: `/ip ipsec active-peers print`,
      },
    ],
  },
  {
    id: 'ch-capsman',
    number: '10',
    title: {
      fa: 'CAPsMAN v2 و مدیریت متمرکز WiFi سازمانی',
      en: 'CAPsMAN v2 & Enterprise WiFi (wifi-qcom)',
      ar: 'إدارة الواي فاي المركزي CAPsMAN v2',
    },
    subtitle: {
      fa: 'مدیریت یکپارچه اکسس‌پوینت‌های سری ax با WPA3، رومینگ سریع و VLAN SSID',
      en: 'Centralized ax/ac AP provisioning with WPA3, 802.11r/k/v, and VLAN datapaths',
    },
    category: { fa: 'سوئیچینگ و شبکه', en: 'Switching & VLANs', ar: 'الشبكات و VLAN' },
    readTime: '8 min',
    difficulty: 'intermediate',
    versionTag: 'ROS 7.25.2',
    photo: '/src/assets/images/scene_admin_workstation_1798560005830.jpg',
    photoAlt: 'Admin desk overseeing centralized corporate WiFi access points',
    summary: {
      fa: 'در RouterOS v7 تمام اکسس‌پوینت‌های جدید با پکیج wifi-qcom از طریق منوی جدید /interface wifi CAPsMAN کنترل می‌شوند. به‌سادگی می‌توانید روی هر AP هم‌زمان SSID شرکتی و SSID مهمان ایزوله را منتشر کنید.',
      en: 'RouterOS v7 unifies modern ax/ac radios under /interface wifi CAPsMAN. Broadcast both WPA3 corporate access and Layer-2 isolated guest WiFi from one central controller.',
    },
    steps: [
      {
        id: 'step-10-1',
        title: {
          fa: 'پیکربندی Security، Datapath و Provisioning',
          en: 'Create Security Profiles, Datapaths & Auto-Provisioning',
        },
        explanation: {
          fa: 'فعال‌سازی ft=yes و ft-over-ds=yes جابه‌جایی بدون قطع تماس کاربران بین اکسس‌پوینت‌ها (Fast Roaming) را فعال می‌کند.',
          en: 'Enabling ft=yes allows mobile devices and VoIP handsets to roam smoothly between access points without dropping calls.',
        },
        cli: `/interface wifi security
add name=sec-corp authentication-types=wpa2-psk,wpa3-psk passphrase="Strong-Corp-WiFi-Key!" ft=yes ft-over-ds=yes
add name=sec-guest authentication-types=wpa2-psk passphrase="Guest-Pass-ChangeMe!"

/interface wifi datapath
add name=dp-corp bridge=bridge1 vlan-id=20
add name=dp-guest bridge=bridge1 vlan-id=50 client-isolation=yes

/interface wifi configuration
add name=cfg-corp ssid="CORP-NET" security=sec-corp datapath=dp-corp mode=ap
add name=cfg-guest ssid="CORP-GUEST" security=sec-guest datapath=dp-guest mode=ap

/interface wifi provisioning
add action=create-dynamic-enabled master-configuration=cfg-corp slave-configurations=cfg-guest

/interface wifi capsman
set enabled=yes interfaces=vlan10-mgmt`,
        winboxPath: 'WiFi → Security / Datapaths / CAPsMAN',
        winboxSteps: {
          fa: 'منوی WiFi (نه Wireless قدیمی) را باز کنید، پروفایل‌های Security و Datapath را بسازید و در تب CAPsMAN گزینه Enabled را روی اینترفیس مدیریت روشن کنید.',
          en: 'Use the modern WiFi menu to define security and VLAN datapaths, then enable CAPsMAN strictly on the management VLAN interface.',
        },
        verifyCli: `/interface wifi registration-table print`,
      },
    ],
  },
  {
    id: 'ch-monitoring',
    number: '11',
    title: {
      fa: 'DHCP Snooping، SNMPv3 و ارسال لاگ به Syslog',
      en: 'DHCP Snooping, SNMPv3 & Remote Syslog',
      ar: 'حماية DHCP ومراقبة SNMPv3 وإرسال السجلات',
    },
    subtitle: {
      fa: 'جلوگیری از DHCP جعلی، محافظت ARP و مانیتورینگ امن برای Zabbix / LibreNMS',
      en: 'Block rogue DHCP servers, lock down ARP, and ship tamper-resistant logs',
    },
    category: { fa: 'امنیت', en: 'Security', ar: 'الأمان' },
    readTime: '7 min',
    difficulty: 'intermediate',
    versionTag: 'ROS 7.24.8 / 7.25.2',
    photo: '/src/assets/images/scene_vlan_switching_1798560006677.jpg',
    photoAlt: 'Managed rack switch access ports protected with DHCP snooping',
    summary: {
      fa: 'در شبکه‌های سازمانی کافی است یک کاربر کابل LAN را به پورت LAN مودم خانگی بزند تا کل طبقه قطع شود. با DHCP Snooping، SNMPv3 رمزنگاری‌شده و ارسال لاگ به Syslog همیشه کنترل و دید کامل دارید.',
      en: 'A single rogue consumer router plugged backwards can break DHCP for an entire floor. Pair DHCP Snooping with encrypted SNMPv3 and external Syslog retention.',
    },
    steps: [
      {
        id: 'step-11-1',
        title: {
          fa: 'فعال‌سازی DHCP Snooping و تعیین پورت Trusted',
          en: 'Enable DHCP Snooping & Trust Only Uplinks',
        },
        explanation: {
          fa: 'پس از روشن کردن dhcp-snooping روی bridge1، فقط پورت‌های آپلینک که به سرور DHCP واقعی متصل هستند باید trusted=yes باشند.',
          en: 'Once enabled on bridge1, only switch-to-router uplink trunks may have trusted=yes; untrusted user ports silently drop rogue DHCP offers.',
        },
        cli: `/interface bridge set bridge1 dhcp-snooping=yes
/interface bridge port set [find interface=sfp-sfpplus1] trusted=yes`,
        winboxPath: 'Bridge → Bridges → DHCP Snooping  |  Bridge → Ports',
        winboxSteps: {
          fa: 'در تنظیمات bridge1 تیک DHCP Snooping را بزنید و در تب Ports فقط برای پورت Trunk گزینه Trusted را فعال کنید.',
          en: 'Check DHCP Snooping on bridge1, then tick Trusted exclusively on uplink trunk ports.',
        },
        verifyCli: `/interface bridge port print where trusted=yes`,
      },
      {
        id: 'step-11-2',
        title: {
          fa: 'پیکربندی SNMPv3 امن و ارسال لاگ به سرور SIEM / Syslog',
          en: 'Configure Read-Only SNMPv3 & Remote Syslog',
        },
        explanation: {
          fa: 'به‌جای community public ناامن در SNMPv1/v2، از SNMPv3 با رمزنگاری AES و محدودیت IP سرور مانیتورینگ (Zabbix/LibreNMS) استفاده کنید.',
          en: 'Retire SNMPv2 public communities. Enforce SNMPv3 AES encryption restricted strictly to your monitoring server IP.',
        },
        cli: `/snmp community
add name=ops-ro security=private authentication-protocol=SHA1 encryption-protocol=AES \\
  authentication-password="Replace-Auth-Pass-24!" encryption-password="Replace-Enc-Pass-24!" \\
  read-access=yes write-access=no addresses=10.20.10.50/32
/snmp set enabled=yes trap-version=3

/system logging action
add name=remote-siem target=remote remote=10.20.10.50 remote-port=514 bsd-syslog=yes
/system logging
add topics=error,warning,critical,account action=remote-siem`,
        winboxPath: 'IP → SNMP  |  System → Logging',
        winboxSteps: {
          fa: 'در IP → SNMP نسخه trap-version=3 و community خصوصی با IP مجاز بسازید. در System → Logging اکشن remote برای IP سرور Syslog تعریف کنید.',
          en: 'Create an encrypted private community scoped to your monitor IP under IP → SNMP, and attach a remote action in System → Logging.',
        },
      },
    ],
  },
  {
    id: 'ch-ha',
    number: '12',
    title: {
      fa: 'افزونگی گیت‌وی (VRRP)، Netwatch و بازیابی با Netinstall',
      en: 'VRRP High Availability, Netwatch & Netinstall',
      ar: 'التوافر العالي VRRP واستعادة النظام Netinstall',
    },
    subtitle: {
      fa: 'حذف نقطه شکست واحد (SPOF) و بازگرداندن روترهای ازکارافتاده در اتاق سرور',
      en: 'Eliminate single points of failure and recover unresponsive hardware cleanly',
    },
    category: { fa: 'نگهداری و عیب‌یابی', en: 'Maintenance', ar: 'الصيانة' },
    readTime: '8 min',
    difficulty: 'advanced',
    versionTag: 'ROS 7.24.8 LTS',
    photo: '/src/assets/images/scene_field_recovery_1798560006379.jpg',
    photoAlt: 'Server room crash cart setup for VRRP failover testing and Netinstall recovery',
    summary: {
      fa: 'برای شبکه‌های حساس، داشتن دو روتر مجهز به VRRP باعث می‌شود هنگام ریبوت آپگرید یا خرابی پاور هیچ قطعی محسوسی حس نشود. اگر روتر هرگز بوت نشد، Netinstall تنها راه بازگردانی کامل سیستم‌عامل است.',
      en: 'Deploy dual-router VRRP pairs so firmware maintenance and power failures happen without losing the default gateway. Keep Netinstall offline as your final hardware recovery tool.',
    },
    steps: [
      {
        id: 'step-12-1',
        title: {
          fa: 'راه‌اندازی VRRP v3 با Virtual IP مشترک',
          en: 'Deploy VRRP v3 Active/Standby Pair',
        },
        explanation: {
          fa: 'روتر اصلی priority=200 و روتر پشتیبان priority=100 می‌گیرد. آدرس گیت‌وی مشترک حتماً باید با ماسک /32 روی اینترفیس VRRP قرار گیرد.',
          en: 'Assign priority 200 on the primary router and 100 on standby. Always bind the shared Virtual IP using a /32 prefix.',
        },
        cli: `# Primary Router (R1)
/interface vrrp
add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200 interval=1s version=3
/ip address
add address=10.20.10.2/24 interface=vlan10-mgmt
add address=10.20.10.1/32 interface=vrrp-mgmt

# Standby Router (R2) — change physical IP to .3 and priority to 100`,
        winboxPath: 'Interfaces → VRRP',
        winboxSteps: {
          fa: 'در Interfaces → VRRP دو روتر را با VRID یکسان (مثلاً 10) و Priority متفاوت تنظیم کنید و گیت‌وی /32 را روی اینترفیس VRRP ثبت نمایید.',
          en: 'Create matching VRID interfaces on both routers with priority 200 vs 100, and assign the /32 VIP to each VRRP interface.',
        },
        verifyCli: `/interface vrrp print detail`,
      },
      {
        id: 'step-12-2',
        title: {
          fa: 'چک‌لیست بازیابی اضطراری با Netinstall (اتصال کابل کنسول/Etherboot)',
          en: 'Netinstall Bare-Metal Recovery Checklist',
        },
        explanation: {
          fa: 'در صورت خراب شدن فایل‌سیستم یا فراموشی کامل رمز عبور در زمان بوت، از ابزار رسمی Netinstall روی پورت Boot/ether1 استفاده کنید.',
          en: 'When a router fails to boot or enters a crash loop, Netinstall cleanly reflashes RouterOS over the boot Ethernet port.',
        },
        cli: `# Pre-flight Netinstall checklist (run from isolated crash-cart laptop):
# 1. Assign static IP 192.168.88.2/24 on laptop ethernet (disable WiFi & firewall temporarily).
# 2. Launch Netinstall -> Net booting -> Client IP 192.168.88.3.
# 3. Connect laptop directly to ether1 (or boot port) while holding Reset button on power-on.
# 4. Keep holding ~15 seconds until device appears in Netinstall table.
# 5. Select exact architecture .npk (e.g., routeros-7.24.8-arm64.npk) and click Install.`,
        winboxPath: 'Physical Console / Boot Port (ether1)',
        winboxSteps: {
          fa: 'اتصال لپ‌تاپ را مستقیم به پورت ether1 برقرار کنید، وای‌فای و فایروال ویندوز را موقتاً ببندید و روتر را با نگه داشتن دکمه Reset روشن کنید تا در لیست Netinstall ظاهر شود.',
          en: 'Connect directly to ether1 with a static 192.168.88.2/24 laptop IP, disable host WiFi/firewall briefly, hold Reset at power-on, and flash the exact architecture .npk.',
        },
        caution: {
          fa: 'همیشه گزینه Keep Old Configuration را تنها زمانی بزنید که مطمئنید کانفیگ قبلی باعث کرش یا آلودگی امنیتی نشده است.',
          en: 'Only tick Keep Old Configuration if you are certain the stored config is clean and uncorrupted.',
        },
      },
    ],
  },
];

export const WINBOX_SHORTCUTS: WinBoxShortcut[] = [
  {
    id: 'sc-1',
    category: 'navigation',
    keysWin: 'Alt + F',
    keysMac: 'Option + F',
    action: {
      fa: 'جستجو در منوها و باز کردن سریع ابزارها',
      en: 'Menu search & global tool jump',
    },
  },
  {
    id: 'sc-2',
    category: 'navigation',
    keysWin: 'Ctrl + Shift + K',
    keysMac: 'Cmd + K',
    action: {
      fa: 'جستجوی سراسری و اجرای سریع بخش‌ها (Quick Launcher)',
      en: 'Global quick launcher / command palette',
    },
  },
  {
    id: 'sc-3',
    category: 'table',
    keysWin: 'Ctrl + F',
    keysMac: 'Cmd + F',
    action: {
      fa: 'جستجو و فیلتر در سطرهای جدول فعال',
      en: 'Find & filter inside the active table',
    },
  },
  {
    id: 'sc-4',
    category: 'window',
    keysWin: 'Ctrl + + / Ctrl + =',
    keysMac: 'Cmd + +',
    action: {
      fa: 'بزرگ‌نمایی رابط WinBox 4 (یا Ctrl + Scroll Up)',
      en: 'Zoom in WinBox 4 interface (or Ctrl + Scroll Up)',
    },
  },
  {
    id: 'sc-5',
    category: 'window',
    keysWin: 'Ctrl + -',
    keysMac: 'Cmd + -',
    action: {
      fa: 'کوچک‌نمایی رابط WinBox 4 (یا Ctrl + Scroll Down)',
      en: 'Zoom out WinBox 4 interface (or Ctrl + Scroll Down)',
    },
  },
  {
    id: 'sc-6',
    category: 'window',
    keysWin: 'Ctrl + 0',
    keysMac: 'Cmd + 0',
    action: {
      fa: 'بازنشانی بزرگ‌نمایی به حالت پیش‌فرض ۱۰۰٪',
      en: 'Reset zoom level to 100%',
    },
  },
  {
    id: 'sc-7',
    category: 'window',
    keysWin: 'F11',
    keysMac: 'Ctrl + Cmd + F',
    action: {
      fa: 'ورود و خروج از حالت تمام‌صفحه',
      en: 'Toggle fullscreen workspace',
    },
  },
  {
    id: 'sc-8',
    category: 'window',
    keysWin: 'Alt + W / Ctrl + F4',
    keysMac: 'Cmd + W',
    action: {
      fa: 'بستن پنجره داخلی فعال (Tab / MDI)',
      en: 'Close active internal sub-window',
    },
    note: {
      fa: 'در صورت فوکوس روی ترمینال، کلید Ctrl+W صرفاً برای ویرایش متن CLI ارسال می‌شود.',
      en: 'Isolated automatically when a terminal window is focused so CLI editing stays intact.',
    },
  },
  {
    id: 'sc-9',
    category: 'terminal',
    keysWin: 'Ctrl + X',
    keysMac: 'Ctrl + X',
    action: {
      fa: 'فعالسازی / غیرفعالسازی Safe Mode در ترمینال',
      en: 'Toggle Safe Mode inside RouterOS CLI',
    },
  },
  {
    id: 'sc-10',
    category: 'terminal',
    keysWin: 'Tab / ?',
    keysMac: 'Tab / ?',
    action: {
      fa: 'تکمیل خودکار دستور و نمایش گزینه‌های مجاز',
      en: 'Auto-complete command or list available parameters',
    },
  },
];

export const WINBOX_FEATURES: WinBoxFeature[] = [
  {
    id: 'wf-1',
    title: {
      fa: 'اجرای بومی بدون نیاز به Wine',
      en: 'Native Cross-Platform Build',
    },
    detail: {
      fa: 'ساخته‌شده با Qt مدرن برای Windows (x64 & ARM)، macOS (Universal) و Linux بدون لایه شبیه‌ساز.',
      en: 'Modern native Qt client for Windows (x64 & ARM), macOS, and Linux without Wine wrappers.',
    },
    since: 'WinBox 4.0',
  },
  {
    id: 'wf-2',
    title: {
      fa: 'حالت تاریک و مخفی‌سازی پسورد',
      en: 'Dark Mode & Password Masking',
    },
    detail: {
      fa: 'پشتیبانی کامل از Light/Dark و امکان پنهان کردن همه فیلدهای حساس هنگام اسکرین‌شیر یا فیلم‌برداری.',
      en: 'Full light/dark mode plus global Hide Passwords masking for safe screen sharing.',
    },
    since: 'WinBox 4.0',
  },
  {
    id: 'wf-3',
    title: {
      fa: 'پرش مستقیم از فیلد به جدول مرجع',
      en: 'Linked Object Jump & VRF Fields',
    },
    detail: {
      fa: 'هنگام ویرایش IP یا مسیرها می‌توانید Interface و VRF را با هم انتخاب کنید و مستقیم به جدول همان شیء بپرید.',
      en: 'Address fields support combined Interface/VRF selection and direct jumps to parent tables from dropdowns.',
    },
    since: 'WinBox 4.1',
  },
  {
    id: 'wf-4',
    title: {
      fa: 'ویرایشگر اسکریپت Monospace و راهنمای Hover',
      en: 'Monospace Scripts & Hover Hints',
    },
    detail: {
      fa: 'خوانایی بهتر اسکریپت‌ها با فونت Monospace، نمایش توضیح رسمی هنگام نگه‌داشتن موس روی لیبل و بازگردانی هوشمند پنجره‌های خارج از صفحه.',
      en: 'Monospace fonts inside script editors, hover documentation notes on labels, and automatic off-screen MDI window recovery.',
    },
    since: 'WinBox 4.1',
  },
];

export const COMMAND_INDEX: CommandEntry[] = [
  {
    id: 'cmd-1',
    command: '/system resource print',
    category: 'system',
    description: { fa: 'نمایش CPU، حافظه، Uptime و معماری روتر', en: 'Show CPU load, RAM, disk, uptime, and architecture' },
    example: '/system resource print',
    winboxMenu: 'System → Resources',
  },
  {
    id: 'cmd-2',
    command: '/system routerboard print',
    category: 'system',
    description: { fa: 'نمایش نسخه فعلی و قابل ارتقای Bootloader سخت‌افزار', en: 'Compare current vs upgrade firmware version' },
    example: '/system routerboard upgrade',
    winboxMenu: 'System → RouterBOARD',
  },
  {
    id: 'cmd-3',
    command: '/system package update check-for-updates',
    category: 'system',
    description: { fa: 'بررسی آخرین نسخه در شاخه Stable یا Long-Term', en: 'Check RouterOS updates on the selected channel' },
    example: '/system package update set channel=long-term',
    winboxMenu: 'System → Packages',
  },
  {
    id: 'cmd-4',
    command: '/system device-mode print',
    category: 'security',
    description: { fa: 'نمایش سطح محدودیت سخت‌افزاری و وضعیت flagged', en: 'Display active Device Mode and flagged audit state' },
    example: '/system device-mode print',
    winboxMenu: 'Terminal',
  },
  {
    id: 'cmd-5',
    command: '/user add / disable',
    category: 'security',
    description: { fa: 'ساخت کاربر مدیر اختصاصی و غیرفعال کردن admin', en: 'Create named admin accounts and disable factory admin' },
    example: '/user disable admin',
    winboxMenu: 'System → Users',
  },
  {
    id: 'cmd-6',
    command: '/ip service set',
    category: 'security',
    description: { fa: 'محدود کردن IP مجاز و بستن سرویس‌های ناامن', en: 'Restrict WinBox/SSH subnets and disable plaintext ports' },
    example: '/ip service disable telnet,ftp,www',
    winboxMenu: 'IP → Services',
  },
  {
    id: 'cmd-7',
    command: '/ip ssh set',
    category: 'security',
    description: { fa: 'تنظیم کلید میزبان Ed25519 و رمزنگاری قوی SSH', en: 'Enforce Ed25519 host keys and strong SSH crypto' },
    example: '/ip ssh set host-key-type=ed25519 strong-crypto=yes',
    winboxMenu: 'IP → SSH',
  },
  {
    id: 'cmd-8',
    command: '/interface bridge set',
    category: 'bridge',
    description: { fa: 'فعالسازی VLAN Filtering روی بریج اصلی', en: 'Enable VLAN filtering on the primary bridge' },
    example: '/interface bridge set bridge1 vlan-filtering=yes',
    winboxMenu: 'Bridge → Bridges',
  },
  {
    id: 'cmd-9',
    command: '/interface bridge port print',
    category: 'bridge',
    description: { fa: 'بررسی PVID پورت‌ها و پرچم Hardware Offload (H)', en: 'Inspect port PVIDs and hardware offload (H) flags' },
    example: '/interface bridge port print where hw=yes',
    winboxMenu: 'Bridge → Ports',
  },
  {
    id: 'cmd-10',
    command: '/interface bridge vlan add',
    category: 'bridge',
    description: { fa: 'تعریف پورت‌های Tagged و Untagged برای هر VLAN', en: 'Assign tagged trunks and untagged access ports' },
    example: '/interface bridge vlan add bridge=bridge1 tagged=bridge1 vlan-ids=10',
    winboxMenu: 'Bridge → VLANs',
  },
  {
    id: 'cmd-11',
    command: '/interface vlan add',
    category: 'bridge',
    description: { fa: 'ساخت اینترفیس لایه ۳ (SVI) برای گیت‌وی VLAN', en: 'Create a Layer-3 SVI interface on a bridge' },
    example: '/interface vlan add name=vlan10 interface=bridge1 vlan-id=10',
    winboxMenu: 'Interfaces → VLAN',
  },
  {
    id: 'cmd-12',
    command: '/ip address print',
    category: 'bridge',
    description: { fa: 'لیست تمام آدرس‌های IPv4 تنظیم‌شده روی اینترفیس‌ها', en: 'List configured IPv4 subnets and interfaces' },
    example: '/ip address add address=192.168.10.1/24 interface=vlan10',
    winboxMenu: 'IP → Addresses',
  },
  {
    id: 'cmd-13',
    command: '/ip firewall filter print stats',
    category: 'firewall',
    description: { fa: 'مشاهده آمار بسته و بایت هر قانون فایروال', en: 'Inspect packet/byte hit counters per firewall rule' },
    example: '/ip firewall filter print stats chain=forward',
    winboxMenu: 'IP → Firewall → Filter Rules',
  },
  {
    id: 'cmd-14',
    command: '/ip firewall nat print',
    category: 'firewall',
    description: { fa: 'مدیریت قوانین Masquerade و Port Forwarding (DSTNAT)', en: 'Review srcnat masquerade and dstnat forwarding rules' },
    example: '/ip firewall nat add chain=srcnat action=masquerade out-interface-list=WAN',
    winboxMenu: 'IP → Firewall → NAT',
  },
  {
    id: 'cmd-15',
    command: '/ip firewall connection print count-only',
    category: 'firewall',
    description: { fa: 'نمایش تعداد اتصالات فعال داخل جدول Conntrack', en: 'Count active entries inside connection tracking' },
    example: '/ip firewall connection print count-only',
    winboxMenu: 'IP → Firewall → Connections',
  },
  {
    id: 'cmd-16',
    command: '/ip route print detail',
    category: 'routing',
    description: { fa: 'بررسی دقیق وضعیت مسیرها، Distance و Scope', en: 'Inspect route active status, distance, and scope' },
    example: '/ip route print where active=yes',
    winboxMenu: 'IP → Routes',
  },
  {
    id: 'cmd-17',
    command: '/routing table add',
    category: 'routing',
    description: { fa: 'تعریف جدول مسیریابی اختصاصی (FIB) در RouterOS v7', en: 'Declare a custom FIB routing table in v7' },
    example: '/routing table add name=to-isp2 fib',
    winboxMenu: 'Routing → Tables',
  },
  {
    id: 'cmd-18',
    command: '/interface wireguard print',
    category: 'vpn',
    description: { fa: 'بررسی اینترفیس، پورت و کلید عمومی WireGuard', en: 'View WireGuard interface port, MTU, and public key' },
    example: '/interface wireguard add name=wg0 listen-port=51820 mtu=1420',
    winboxMenu: 'WireGuard',
  },
  {
    id: 'cmd-19',
    command: '/interface wireguard peers print',
    category: 'vpn',
    description: { fa: 'بررسی Last Handshake و حجم تبادل هر کلاینت VPN', en: 'Check handshake timestamps and peer traffic counters' },
    example: '/interface wireguard peers print detail',
    winboxMenu: 'WireGuard → Peers',
  },
  {
    id: 'cmd-20',
    command: '/ip cloud set back-to-home-vpn=enabled',
    category: 'vpn',
    description: { fa: 'راه‌اندازی سریع WireGuard پشت CGNAT با Back To Home', en: 'Activate Back To Home encrypted WireGuard relay' },
    example: '/ip cloud print',
    winboxMenu: 'IP → Cloud',
  },
  {
    id: 'cmd-21',
    command: '/queue type add kind=cake',
    category: 'queues',
    description: { fa: 'ساخت صف مدرن CAKE برای حذف Bufferbloat', en: 'Create a CAKE queue type to reduce latency spikes' },
    example: '/queue type add name=cake-down kind=cake cake-nat=yes',
    winboxMenu: 'Queues → Queue Types',
  },
  {
    id: 'cmd-22',
    command: '/tool torch',
    category: 'diagnostics',
    description: { fa: 'مانیتورینگ لحظه‌ای ترافیک بر اساس IP و پورت', en: 'Live per-IP and port bandwidth analyzer' },
    example: '/tool torch interface=ether1 src-address=0.0.0.0/0',
    winboxMenu: 'Tools → Torch',
  },
  {
    id: 'cmd-23',
    command: '/log print',
    category: 'diagnostics',
    description: { fa: 'مطالعه لاگ‌های سیستم، خطاهای امنیتی و وضعیت لینک', en: 'Read system, firewall, and login log entries' },
    example: '/log print where topics~"error|warning"',
    winboxMenu: 'Log',
  },
  {
    id: 'cmd-24',
    command: '/export file=',
    category: 'system',
    description: { fa: 'خروجی متنی امن از تنظیمات (رمزها مخفی می‌مانند)', en: 'Generate a readable config script (secrets hidden by default)' },
    example: '/export file=backup-config',
    winboxMenu: 'Files / Terminal',
  },
];

export const COMMAND_CATEGORIES: Array<{
  id: CommandEntry['category'] | 'all';
  label: { fa: string; en: string; ar: string };
}> = [
  { id: 'all', label: { fa: 'همه', en: 'All', ar: 'الكل' } },
  { id: 'system', label: { fa: 'سیستم', en: 'System', ar: 'النظام' } },
  { id: 'security', label: { fa: 'امنیت', en: 'Security', ar: 'الأمان' } },
  { id: 'bridge', label: { fa: 'Bridge / VLAN', en: 'Bridge / VLAN', ar: 'Bridge / VLAN' } },
  { id: 'firewall', label: { fa: 'فایروال', en: 'Firewall', ar: 'جدار الحماية' } },
  { id: 'routing', label: { fa: 'مسیریابی', en: 'Routing', ar: 'التوجيه' } },
  { id: 'vpn', label: { fa: 'WireGuard / VPN', en: 'WireGuard / VPN', ar: 'WireGuard / VPN' } },
  { id: 'queues', label: { fa: 'صف و QoS', en: 'Queues & QoS', ar: 'الطوابير' } },
  { id: 'diagnostics', label: { fa: 'عیب‌یابی', en: 'Diagnostics', ar: 'التشخيص' } },
];
