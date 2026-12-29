export type Language = 'fa' | 'en' | 'ar';
export type ViewTab = 'handbook' | 'builders' | 'lab' | 'journey' | 'docs';
export type ModePreference = 'cli' | 'winbox';
export type TerminalTheme = 'classic' | 'amber' | 'emerald';

export interface LocalizedText {
  fa: string;
  en: string;
  ar?: string;
}

export interface ReleaseInfo {
  id: string;
  product: string;
  channel: string;
  version: string;
  date: string;
  summary: LocalizedText;
  highlights: LocalizedText[];
  officialUrl: string;
}

export interface GuideStep {
  id: string;
  title: LocalizedText;
  explanation: LocalizedText;
  cli: string;
  winboxPath: string;
  winboxSteps: LocalizedText;
  caution?: LocalizedText;
  safeModeRecommended?: boolean;
  verifyCli?: string;
}

export interface GuideChapter {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  readTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  versionTag: string;
  photo?: string;
  photoAlt?: string;
  summary: LocalizedText;
  steps: GuideStep[];
}

export interface WinBoxShortcut {
  id: string;
  category: 'navigation' | 'window' | 'terminal' | 'table';
  keysWin: string;
  keysMac: string;
  action: LocalizedText;
  note?: LocalizedText;
}

export interface WinBoxFeature {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  since: string;
}

export interface CommandEntry {
  id: string;
  command: string;
  category:
    | 'system'
    | 'security'
    | 'bridge'
    | 'firewall'
    | 'routing'
    | 'vpn'
    | 'queues'
    | 'diagnostics';
  description: LocalizedText;
  example: string;
  winboxMenu: string;
}

export interface LabMission {
  id: string;
  order: number;
  title: LocalizedText;
  scenario: LocalizedText;
  hint: LocalizedText;
  rewardCoins: number;
  expectedRegex: string;
  sampleAnswer: string;
  successOutput: string;
  isRescue?: boolean;
}

export interface JourneyStage {
  id: string;
  stageNumber: number;
  rank: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  rewardCoins: number;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface UserNote {
  id: string;
  title: string;
  category: string;
  content: string;
  updatedAt: string;
}

export interface VlanUnit {
  id: string;
  name: string;
  vlanId: number;
  subnet: string;
  gateway: string;
  ports: string;
  isolate: boolean;
}

export interface AppProgress {
  completedSteps: string[];
  completedMissions: string[];
  completedStages: string[];
  coins: number;
  unlockedThemes: TerminalTheme[];
  activeTheme: TerminalTheme;
}

export interface TranslationDict {
  brand: string;
  nav: {
    handbook: string;
    builders: string;
    lab: string;
    journey: string;
    docs: string;
    cheatSheet: string;
  };
  toolbar: {
    searchPlaceholder: string;
    coins: string;
    progress: string;
    exportJson: string;
    importJson: string;
    lightMode: string;
    darkMode: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    startReading: string;
    openBuilders: string;
    latestStable: string;
    latestLts: string;
    latestWinbox: string;
  };
  handbook: {
    releasesTitle: string;
    releasesSubtitle: string;
    modeCli: string;
    modeWinbox: string;
    chaptersTitle: string;
    markComplete: string;
    completed: string;
    copy: string;
    copied: string;
    safeModeNote: string;
    verifyLabel: string;
    winboxPathLabel: string;
    shortcutsTitle: string;
    shortcutsSubtitle: string;
    winboxFeaturesTitle: string;
    commandIndexTitle: string;
    commandIndexSubtitle: string;
    filterAll: string;
    keyWinLinux: string;
    keyMac: string;
    actionCol: string;
    commandCol: string;
    descCol: string;
    menuCol: string;
  };
  builders: {
    title: string;
    subtitle: string;
    tabVlan: string;
    tabFirewall: string;
    tabWireguard: string;
    addUnit: string;
    remove: string;
    copyScript: string;
    downloadRsc: string;
    generatedScript: string;
    bridgeName: string;
    mgmtVlan: string;
    wanInterface: string;
    lanSubnet: string;
    adminWhitelist: string;
    winboxPort: string;
    sshPort: string;
    fasttrackExcludeVpn: string;
    blockInvalid: string;
    disableLegacy: string;
    endpoint: string;
    listenPort: string;
    tunnelSubnet: string;
    peerCount: string;
    dnsServer: string;
    clientPreview: string;
  };
  lab: {
    title: string;
    subtitle: string;
    missionsTitle: string;
    themeLabel: string;
    unlockFor: string;
    unlocked: string;
    runHint: string;
    showAnswer: string;
    resetTerminal: string;
    safeModeOn: string;
    safeModeOff: string;
    rescueLabel: string;
    missionDone: string;
    typeCommand: string;
  };
  journey: {
    title: string;
    subtitle: string;
    currentRank: string;
    stagesCompleted: string;
    coinsBalance: string;
    checkAnswer: string;
    correctMsg: string;
    wrongMsg: string;
    themesTitle: string;
    themesSubtitle: string;
    equip: string;
    equipped: string;
    unlock: string;
  };
  docs: {
    title: string;
    subtitle: string;
    notesTab: string;
    scriptBuilderTab: string;
    newNote: string;
    noteTitle: string;
    noteCategory: string;
    noteContent: string;
    saveNote: string;
    deleteNote: string;
    downloadMd: string;
    emptyNotes: string;
    scriptTitle: string;
    scriptSubtitle: string;
    copyRsc: string;
  };
  cheatSheet: {
    title: string;
    subtitle: string;
    printBtn: string;
    closeBtn: string;
  };
  search: {
    placeholder: string;
    noResults: string;
    chapters: string;
    commands: string;
    shortcuts: string;
    notes: string;
    escHint: string;
  };
}
