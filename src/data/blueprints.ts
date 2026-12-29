import type { LocalizedText } from '../types';

export const PHOTOS = {
  heroRack: '/src/assets/images/hero_datacenter_rack_1798560005403.jpg',
  adminWorkstation: '/src/assets/images/scene_admin_workstation_1798560005830.jpg',
  fiberUplink: '/src/assets/images/scene_fiber_uplink_1798560006867.jpg',
  vlanSwitching: '/src/assets/images/scene_vlan_switching_1798560006677.jpg',
  fieldRecovery: '/src/assets/images/scene_field_recovery_1798560006379.jpg',
};

export interface BlueprintRow {
  zone: string;
  vlan: string;
  subnet: string;
  gateway: string;
  policy: LocalizedText;
}

export interface DeploymentBlueprint {
  id: string;
  image: string;
  imageAlt: string;
  scaleTag: string;
  hardwareRef: string;
  title: LocalizedText;
  summary: LocalizedText;
  rows: BlueprintRow[];
  checklist: LocalizedText[];
  scriptFilename: string;
  script: string;
}

export const DEPLOYMENT_BLUEPRINTS: DeploymentBlueprint[] = [
  {
    id: 'bp-office-50',
    image: PHOTOS.vlanSwitching,
    imageAlt: 'Structured 24-port enterprise switch cabling for segmented office VLANs',
    scaleTag: '50 Users · 5 VLANs',
    hardwareRef: 'RB5009 + CRS328',
    title: {
      fa: 'دفتر شرکتی ۵۰ نفره با جداسازی کامل VLAN و DHCP Snooping',
      en: '50-User Corporate Office with Segmented VLANs',
      ar: 'مكتب شركات لـ 50 مستخدمًا مع عزل VLANs',
    },
    summary: {
      fa: 'معماری استاندارد برای سازمان‌های کوچک و متوسط: مدیریت، کارمندان، تلفن VoIP، دوربین CCTV و مهمان کاملاً تفکیک‌شده با مسدودسازی DHCP جعلی.',
      en: 'Production office template isolating Management, Staff, VoIP, CCTV, and Guest subnets with rogue-DHCP protection enabled on access ports.',
      ar: 'نموذج مكتبي عملي لعزل شبكات الإدارة والموظفين والهاتف والكاميرات والضيوف مع حماية من خوادم DHCP المزيفة.',
    },
    rows: [
      {
        zone: 'MGMT / IT',
        vlan: '10',
        subnet: '10.20.10.0/24',
        gateway: '10.20.10.1',
        policy: { fa: 'دسترسی کامل به WinBox/SSH و سوئیچ‌ها', en: 'Full access to WinBox/SSH & switches' },
      },
      {
        zone: 'Staff LAN',
        vlan: '20',
        subnet: '10.20.20.0/24',
        gateway: '10.20.20.1',
        policy: { fa: 'اینترنت + دسترسی محدود به سرورهای داخلی', en: 'Internet + approved internal servers only' },
      },
      {
        zone: 'VoIP Phones',
        vlan: '30',
        subnet: '10.20.30.0/24',
        gateway: '10.20.30.1',
        policy: { fa: 'اولویت ترافیک SIP/RTP و ایزوله از Staff', en: 'Prioritized SIP/RTP isolated from Staff' },
      },
      {
        zone: 'CCTV / NVR',
        vlan: '40',
        subnet: '10.20.40.0/24',
        gateway: '10.20.40.1',
        policy: { fa: 'بدون اینترنت مستقیم؛ دسترسی فقط از MGMT', en: 'No outbound WAN; accessible only from MGMT' },
      },
      {
        zone: 'Guest WiFi',
        vlan: '50',
        subnet: '10.20.50.0/24',
        gateway: '10.20.50.1',
        policy: { fa: 'فقط اینترنت + Client Isolation', en: 'Internet-only with LAN drop rule' },
      },
    ],
    checklist: [
      {
        fa: 'فعال‌سازی dhcp-snooping روی bridge1 و تنظیم trusted=yes فقط روی پورت‌های Trunk آپلینک.',
        en: 'Enable dhcp-snooping on bridge1 and mark only uplink trunks trusted=yes.',
      },
      {
        fa: 'بستن خروجی اینترنت دوربین‌های VLAN 40 برای کاهش ریسک نفوذ.',
        en: 'Block outbound WAN traffic for CCTV VLAN 40 to prevent exposure.',
      },
      {
        fa: 'استفاده از FastTrack فقط برای ترافیک عادی Staff/Guest و استثنا کردن VoIP/VPN.',
        en: 'Apply FastTrack only to standard traffic; exempt VoIP queues and VPN subnets.',
      },
    ],
    scriptFilename: 'office-50user-vlan-blueprint.rsc',
    script: `# 50-User Corporate Office — RouterOS v7.24.8+ / v7.25.2
# Enable Safe Mode (Ctrl+X) before pasting!
/interface bridge
add name=bridge1 vlan-filtering=no dhcp-snooping=yes

/interface bridge port
add bridge=bridge1 interface=sfp-sfpplus1 trusted=yes frame-types=admit-only-vlan-tagged comment="Trunk to CRS328"
add bridge=bridge1 interface=ether2 pvid=10 frame-types=admit-only-untagged-and-priority-tagged comment="IT Desk"
add bridge=bridge1 interface=ether3 pvid=20 frame-types=admit-only-untagged-and-priority-tagged comment="Staff"
add bridge=bridge1 interface=ether4 pvid=30 frame-types=admit-only-untagged-and-priority-tagged comment="VoIP"
add bridge=bridge1 interface=ether5 pvid=40 frame-types=admit-only-untagged-and-priority-tagged comment="CCTV"
add bridge=bridge1 interface=ether6 pvid=50 frame-types=admit-only-untagged-and-priority-tagged comment="Guest AP"

/interface bridge vlan
add bridge=bridge1 vlan-ids=10 tagged=bridge1,sfp-sfpplus1 untagged=ether2
add bridge=bridge1 vlan-ids=20 tagged=bridge1,sfp-sfpplus1 untagged=ether3
add bridge=bridge1 vlan-ids=30 tagged=bridge1,sfp-sfpplus1 untagged=ether4
add bridge=bridge1 vlan-ids=40 tagged=bridge1,sfp-sfpplus1 untagged=ether5
add bridge=bridge1 vlan-ids=50 tagged=bridge1,sfp-sfpplus1 untagged=ether6

/interface vlan
add name=vlan10-mgmt interface=bridge1 vlan-id=10
add name=vlan20-staff interface=bridge1 vlan-id=20
add name=vlan30-voip interface=bridge1 vlan-id=30
add name=vlan40-cctv interface=bridge1 vlan-id=40
add name=vlan50-guest interface=bridge1 vlan-id=50

/ip address
add address=10.20.10.1/24 interface=vlan10-mgmt
add address=10.20.20.1/24 interface=vlan20-staff
add address=10.20.30.1/24 interface=vlan30-voip
add address=10.20.40.1/24 interface=vlan40-cctv
add address=10.20.50.1/24 interface=vlan50-guest

/ip firewall filter
add chain=forward action=drop in-interface=vlan40-cctv out-interface-list=WAN comment="Block CCTV from internet"
add chain=forward action=drop in-interface=vlan50-guest out-interface-list=LAN comment="Isolate Guest from LAN"

# Commit once verified inside Safe Mode:
# /interface bridge set bridge1 vlan-filtering=yes`,
  },
  {
    id: 'bp-hq-branch',
    image: PHOTOS.fiberUplink,
    imageAlt: 'Dual single-mode and multi-mode SFP+ fiber optic uplinks for HQ to branch routing',
    scaleTag: 'Dual-WAN · Site-to-Site',
    hardwareRef: 'CCR2004 / RB5009',
    title: {
      fa: 'اتصال HQ به شعبه با Dual-WAN فیبر و تونل IPsec/WireGuard',
      en: 'HQ ↔ Branch Dual-WAN Fiber & Site-to-Site VPN',
      ar: 'ربط المقر الرئيسي بالفرع مع Dual-WAN ونفق مشفر',
    },
    summary: {
      fa: 'پیکربندی واقعی بین دفتر مرکزی و شعبه: بررسی Recursive برای دو اینترنت فیبر، مسیریابی بین‌شعبه‌ای، تنظیم MSS Clamp و حذف تداخل FastTrack.',
      en: 'Enterprise inter-branch design pairing recursive fiber failover with encrypted WireGuard site-to-site routing and clean TCP MSS clamping.',
      ar: 'تصميم ربط فروع يجمع بين التحويل التلقائي للخطوط الليفية وتوجيه WireGuard الآمن وضبط TCP MSS.',
    },
    rows: [
      {
        zone: 'HQ LAN',
        vlan: '—',
        subnet: '10.100.0.0/16',
        gateway: '10.100.1.1',
        policy: { fa: 'سرورهای مرکزی، AD و DNS شرکت', en: 'Central servers, AD & internal DNS' },
      },
      {
        zone: 'Branch LAN',
        vlan: '—',
        subnet: '10.101.0.0/16',
        gateway: '10.101.1.1',
        policy: { fa: 'کلاینت‌های شعبه با دسترسی به HQ', en: 'Branch users routed cleanly to HQ' },
      },
      {
        zone: 'Tunnel Net',
        vlan: '—',
        subnet: '172.31.0.0/30',
        gateway: '172.31.0.1',
        policy: { fa: 'لینک نقطه به نقطه روی MTU=1420', en: 'Point-to-point tunnel, MTU 1420' },
      },
    ],
    checklist: [
      {
        fa: 'برای جلوگیری از باز نشدن صفحات وب سنگین روی VPN، قانون change-mss با new-mss=clamp-to-pmtu بگذارید.',
        en: 'Add TCP MSS clamping (clamp-to-pmtu) to eliminate silent PMTUD web stalls over VPN.',
      },
      {
        fa: 'همیشه ساب‌نت‌های HQ و Branch را پیش از قانون FastTrack استثنا یا accept کنید.',
        en: 'Exempt inter-branch VPN subnets above the FastTrack rule on both routers.',
      },
      {
        fa: 'DNS داخلی را با Forwarder شرطی (/ip dns static forward-to) برای دامنه شرکتی ارسال کنید.',
        en: 'Use RouterOS conditional DNS forwarding so branch hosts resolve HQ domain names.',
      },
    ],
    scriptFilename: 'hq-branch-site2site.rsc',
    script: `# HQ Router — Site-to-Site WireGuard + Recursive Dual-WAN + MSS Clamp
/interface wireguard
add name=wg-branch1 listen-port=51820 mtu=1420 comment="Link to Branch-01"

/ip address
add address=172.31.0.1/30 interface=wg-branch1 network=172.31.0.0

/interface wireguard peers
add interface=wg-branch1 public-key="PASTE_BRANCH1_PUBLIC_KEY=" \\
  allowed-address=172.31.0.2/32,10.101.0.0/16 persistent-keepalive=25 comment="Branch-01"

/ip route
add dst-address=10.101.0.0/16 gateway=172.31.0.2 comment="Route to Branch-01 LAN"
add dst-address=1.1.1.1/32 gateway=203.0.113.1 scope=10 target-scope=10 comment="Probe Fiber ISP1"
add dst-address=8.8.8.8/32 gateway=198.51.100.1 scope=10 target-scope=10 comment="Probe Fiber ISP2"
add dst-address=0.0.0.0/0 gateway=1.1.1.1 distance=1 check-gateway=ping target-scope=11
add dst-address=0.0.0.0/0 gateway=8.8.8.8 distance=2 check-gateway=ping target-scope=11

/ip firewall mangle
add chain=forward action=change-mss protocol=tcp tcp-flags=syn out-interface=wg-branch1 new-mss=clamp-to-pmtu passthrough=yes
add chain=forward action=change-mss protocol=tcp tcp-flags=syn in-interface=wg-branch1 new-mss=clamp-to-pmtu passthrough=yes

/ip firewall filter
add chain=input action=accept protocol=udp dst-port=51820 comment="Allow WireGuard HQ"
add chain=forward action=accept src-address=10.101.0.0/16 dst-address=10.100.0.0/16 comment="Branch -> HQ"
add chain=forward action=accept src-address=10.100.0.0/16 dst-address=10.101.0.0/16 comment="HQ -> Branch"

# Conditional DNS forwarding to HQ Active Directory DNS
/ip dns static
add match-subdomain=yes name=corp.local type=FWD forward-to=10.100.1.10 comment="AD internal zone"`,
  },
  {
    id: 'bp-wifi-capsman',
    image: PHOTOS.adminWorkstation,
    imageAlt: 'IT administrator workstation managing centralized enterprise WiFi access points',
    scaleTag: 'CAPsMAN v2 · WPA3',
    hardwareRef: 'cAP ax / hAP ax3',
    title: {
      fa: 'مدیریت متمرکز WiFi سازمانی با CAPsMAN v2 و تفکیک SSID روی VLAN',
      en: 'Centralized WiFi with CAPsMAN v2 & Multi-VLAN SSIDs',
      ar: 'إدارة الواي فاي المركزي عبر CAPsMAN v2 و WPA3',
    },
    summary: {
      fa: 'استفاده از پکیج جدید wifi در RouterOS v7 برای کنترل چندین اکسس‌پوینت سری ax با رومینگ سریع 802.11r/k/v و دو شبکه مجزای Corp و Guest.',
      en: 'Unified RouterOS v7 wifi-qcom CAPsMAN controller pushing WPA3 security, fast roaming (802.11r/k/v), and VLAN-tagged Corp/Guest SSIDs.',
      ar: 'وحدة تحكم CAPsMAN الحديثة في RouterOS v7 لدفع إعدادات WPA3 والتجوال السريع وشبكات SSID المعزولة.',
    },
    rows: [
      {
        zone: 'Corp-WiFi',
        vlan: '20',
        subnet: '10.20.20.0/24',
        gateway: '10.20.20.1',
        policy: { fa: 'WPA3-PSK + Fast Transition 802.11r', en: 'WPA3-PSK + 802.11r fast roaming' },
      },
      {
        zone: 'Guest-WiFi',
        vlan: '50',
        subnet: '10.20.50.0/24',
        gateway: '10.20.50.1',
        policy: { fa: 'ایزوله لایه ۲ (client-isolation=yes) + CAKE', en: 'Layer-2 client isolation + CAKE cap' },
      },
    ],
    checklist: [
      {
        fa: 'در RouterOS v7 از منوی جدید WiFi (نه Wireless قدیمی) برای دستگاه‌های سری ax و ac با درایور wifi-qcom استفاده کنید.',
        en: 'Use the modern /interface/wifi CAPsMAN stack for ax devices (not legacy /caps-man).',
      },
      {
        fa: 'روی SSID مهمان حتماً datapath.client-isolation=yes فعال باشد تا دستگاه‌ها یکدیگر را نبینند.',
        en: 'Enable client-isolation=yes on the Guest datapath to stop peer-to-peer snooping.',
      },
      {
        fa: 'توان ارسال رادیو را روی تمام APها تا سقف استاندارد تنظیم کنید تا کلاینت‌ها روی AP دور گیر نکنند.',
        en: 'Tune channel width (20 MHz on 2.4 GHz, 40/80 MHz on 5 GHz) to minimize co-channel interference.',
      },
    ],
    scriptFilename: 'capsman-v2-enterprise-wifi.rsc',
    script: `# RouterOS v7 Modern WiFi CAPsMAN v2 (wifi / wifi-qcom)
/interface wifi security
add name=sec-corp authentication-types=wpa2-psk,wpa3-psk passphrase="ChangeMe-Corp-WiFi-2026!" ft=yes ft-over-ds=yes
add name=sec-guest authentication-types=wpa2-psk passphrase="Welcome-Guest-Access!"

/interface wifi datapath
add name=dp-corp bridge=bridge1 vlan-id=20
add name=dp-guest bridge=bridge1 vlan-id=50 client-isolation=yes

/interface wifi configuration
add name=cfg-corp ssid="CORP-NET" security=sec-corp datapath=dp-corp mode=ap country=Germany
add name=cfg-guest ssid="CORP-GUEST" security=sec-guest datapath=dp-guest mode=ap country=Germany

/interface wifi provisioning
add action=create-dynamic-enabled master-configuration=cfg-corp slave-configurations=cfg-guest supported-bands=5ghz-ax,5ghz-ac,2ghz-ax,2ghz-n

/interface wifi capsman
set enabled=yes interfaces=vlan10-mgmt require-peer-certificate=no upgrade-policy=suggest-same-version`,
  },
  {
    id: 'bp-ha-recovery',
    image: PHOTOS.fieldRecovery,
    imageAlt: 'Network engineer laptop on aluminum crash cart connected via console cable for HA recovery',
    scaleTag: 'VRRP · Syslog · Recovery',
    hardwareRef: '2x CCR2116 / RB5009',
    title: {
      fa: 'افزونگی گیت‌وی (VRRP)، مانیتورینگ SNMPv3 و طرح بازیابی بحران',
      en: 'VRRP High Availability, Monitoring & Disaster Recovery',
      ar: 'توافر عالي VRRP ومراقبة SNMPv3 وخطة الاستعادة',
    },
    summary: {
      fa: 'اگر روتر اصلی از کار بیفتد، روتر دوم با Virtual IP در کمتر از ۳ ثانیه جایگزین می‌شود. به‌همراه ارسال لاگ به Syslog، SNMPv3 و چک‌لیست Netinstall.',
      en: 'Active/Standby gateway failover using VRRP virtual IPs, paired with encrypted SNMPv3 metrics, remote Syslog alerts, and Netinstall recovery steps.',
      ar: 'بوابة احتياطية باستخدام VRRP مع مراقبة SNMPv3 وإرسال السجلات عن بُعد وخطوات Netinstall.',
    },
    rows: [
      {
        zone: 'Primary (R1)',
        vlan: '10',
        subnet: '10.20.10.2/24',
        gateway: 'VIP 10.20.10.1',
        policy: { fa: 'priority=200 (حالت Master پیش‌فرض)', en: 'priority=200 (default Master)' },
      },
      {
        zone: 'Standby (R2)',
        vlan: '10',
        subnet: '10.20.10.3/24',
        gateway: 'VIP 10.20.10.1',
        policy: { fa: 'priority=100 (حالت Backup آماده)', en: 'priority=100 (standby Backup)' },
      },
    ],
    checklist: [
      {
        fa: 'آدرس Virtual IP را همیشه با پیشوند /32 روی اینترفیس VRRP ثبت کنید تا مسیریابی تکراری نشود.',
        en: 'Always assign the VRRP Virtual IP with a /32 mask to avoid subnet routing collisions.',
      },
      {
        fa: 'لاگ‌های warning/error/account را به سرور Syslog مرکزی بفرستید تا در صورت ریبوت یا حمله از بین نروند.',
        en: 'Forward warning/error/account logs to an external Syslog server so evidence survives reboots.',
      },
      {
        fa: 'فایل Netinstall و آخرین پکیج Long-Term (7.24.8) مخصوص معماری روترهایتان را آفلاین نگه دارید.',
        en: 'Keep Netinstall and the matching 7.24.8 LTS .npk package stored offline for fast hardware rescue.',
      },
    ],
    scriptFilename: 'vrrp-ha-monitoring.rsc',
    script: `# Primary Router (R1) — VRRP Active Gateway + Syslog + SNMPv3 + Netwatch
/interface vrrp
add interface=vlan10-mgmt name=vrrp-mgmt vrid=10 priority=200 interval=1s version=3 authentication=none

/ip address
add address=10.20.10.2/24 interface=vlan10-mgmt comment="R1 physical IP"
add address=10.20.10.1/32 interface=vrrp-mgmt comment="Shared Virtual Gateway"

# Remote Syslog (adjust target IP to your SIEM / Graylog / rsyslog host)
/system logging action
add name=remote-siem target=remote remote=10.20.10.50 remote-port=514 bsd-syslog=yes
/system logging
add topics=error,warning,critical,account action=remote-siem

# Hardened SNMPv3 (read-only for Zabbix / LibreNMS / Prometheus)
/snmp community
add name=ops-ro security=private authentication-protocol=SHA1 encryption-protocol=AES \\
  authentication-password="Replace-Auth-Password-24!" encryption-password="Replace-Enc-Password-24!" \\
  read-access=yes write-access=no addresses=10.20.10.50/32
/snmp set enabled=yes trap-version=3 contact="noc@company.local" location="Core Rack A1"

# Netwatch upstream outage logger
/tool netwatch
add host=1.1.1.1 type=icmp interval=10s timeout=2s \\
  down-script=":log error \\"WAN1 unreachable from R1!\\"" \\
  up-script=":log info \\"WAN1 recovered on R1.\\""`,
  },
];
