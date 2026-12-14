export type SourceStatus = 'official' | 'platform' | 'official-media';

export interface SourceRef {
  label: string;
  url: string;
  publisher: string;
  status: SourceStatus;
  lastChecked: string;
  note: string;
}

export const SOURCES = {
  steam: {
    label: 'Moonlighter 2 Steam store page',
    url: 'https://store.steampowered.com/app/2350790/Moonlighter_2_The_Endless_Vault/',
    publisher: 'Valve / Steam',
    status: 'platform',
    lastChecked: '2026-09-03',
    note: 'App id 2350790. Read September 3, 2026: the release field now shows Sep 2, 2026, the Early Access genre tag is gone, the listed genres are Action, Adventure and RPG, the platform is Windows, and the listing confirms Single-player, Steam Achievements, full controller support, Steam Cloud and Family Sharing.',
  },
  steamNews: {
    label: 'Moonlighter 2 Steam news hub',
    url: 'https://store.steampowered.com/news/app/2350790',
    publisher: 'Digital Sun / 11 bit studios',
    status: 'official',
    lastChecked: '2026-09-03',
    note: 'First-party announcement feed used to track version changes, hotfixes and feature updates after the 1.0 launch.',
  },
  steamLaunchNews: {
    label: 'Official Steam 1.0 date announcement (August 5, 2026)',
    url: 'https://store.steampowered.com/news/app/2350790/view/1840310314339143',
    publisher: 'Digital Sun / 11 bit studios',
    status: 'official',
    lastChecked: '2026-09-03',
    note: 'The pre-launch announcement: Moonlighter 2: The Endless Vault leaves Early Access on September 2, 2026. It listed the four Endless Weapon Aspects, a Machine Gun gadget, the Endless Armour set, Shop Level 5, Endless Vault VII, Hardcore Difficulty, the Bomb Path, and vendors including K33P3R Level 5 and Spark, plus a free demo and a Moonlighter giveaway that ran to August 9.',
  },
  steamVersionOneNews: {
    label: 'Official Steam 1.0 launch announcement (September 2, 2026)',
    url: 'https://store.steampowered.com/news/app/2350790/view/1842846814440235',
    publisher: 'Digital Sun / 11 bit studios',
    status: 'official',
    lastChecked: '2026-09-03',
    note: 'The launch-day post, “Moonlighter 2: The Endless Vault is Available Now!”, read September 3, 2026. It confirms the game is officially out of Early Access on PC with console versions available the same day, and describes the main story conclusion, the Infinite Endless Vault postgame, four Endless Weapon Aspects, Shop Level 5, the Bomb Path, Hardcore Mode, new vendors, cosmetics and Codex pages, and physical editions with Silver Lining Interactive on 13 November 2026.',
  },
  steamHotfixOne: {
    label: 'Official Steam 1.0 Hotfix 1 announcement (September 10, 2026)',
    url: 'https://store.steampowered.com/news/app/2350790/view/1843481262692293',
    publisher: 'Digital Sun / 11 bit studios',
    status: 'official',
    lastChecked: '2026-09-16',
    note: 'The first post-1.0 hotfix, read September 16, 2026. It adds a DirectX 11 / DirectX 12 selection option and names specific content in its fixes: the Weapon Mastery quest, Hazy Jane, Babyl, Spark, Tresna, the dungeons Kalina and the Gallery area, the enemies Senda, Sergeant Roberto, the CH4 Turret and Electric Slimes, the weapons The Vow and the second greatsword, the Scarabastion armor, Barrier Blessing, legendary chests, the Bloblet room, and the Shared Secret relic.',
  },
  silverLiningEditions: {
    label: 'Silver Lining Direct boxed editions',
    url: 'https://direct.silverliningint.com/collections/moonlighter-2-the-endless-vault-physical-editions-collectors-complete',
    publisher: 'Silver Lining Interactive',
    status: 'official',
    lastChecked: '2026-12-13',
    note: 'Six boxed listings checked November 24, 2026: Standard and Collector’s Editions for PC, PS5 and Nintendo Switch 2, dated November 27, 2026. Supersedes the November 13 date in the September launch post.',
  },
  segaJapanBoxed: {
    label: 'SEGA Japanese boxed edition announcement',
    url: 'https://sega.co.jp/release/260902_1.html',
    publisher: 'SEGA',
    status: 'official',
    lastChecked: '2026-12-13',
    note: 'December 10, 2026 for the Japanese PlayStation 5 and Nintendo Switch 2 physical releases; Xbox Series X|S is part of the digital launch.',
  },
  segaCombatInfo: {
    label: 'SEGA official combat and dungeon information (December 1, 2026)',
    url: 'https://quest-board.jp/zh-hant/quests/official-sega-moonlighter-2-the-endless-vault',
    publisher: 'SEGA',
    status: 'official',
    lastChecked: '2026-12-13',
    note: 'Describes three weapon types, relic placement affecting profit, and deeper runs carrying more risk. A core-loop description for the Japanese market, not a patch, platform or edition change.',
  },
  steamBuildRecord: {
    label: 'Steam public build record',
    url: 'https://steampeaks.com/app/2350790/moonlighter-2-the-endless-vault/patches',
    publisher: 'SteamPeaks (third-party build tracker)',
    status: 'platform',
    lastChecked: '2026-12-13',
    note: 'Public Windows build on December 10, 2026 12:05 UTC; two builds in 30 days, one with patch notes and one unannounced. A platform observation, not an official patch note.',
  },
} satisfies Record<string, SourceRef>;

export const CORE_SOURCES = [SOURCES.steam, SOURCES.steamNews] as const;
