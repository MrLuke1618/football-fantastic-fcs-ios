// tslint:disable
/* eslint-disable */
import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import {
  getLanguageSpec,
  LanguageCode,
  LanguageSpec,
  setActiveLanguage,
  SUPPORTED_22_LANGUAGE_OPTIONS,
  translateGameText,
} from './i18nData';

export interface UiTranslationDict {
  // Header & Global Navigation
  globalEdition: string;
  advisor: string;
  askAdvisor: string;
  fullscreen: string;
  exitFullscreen: string;
  jukebox: string;
  profiles: string;
  settings: string;
  help: string;
  language: string;
  mainMenu: string;
  prevMode: string;
  nextMode: string;
  prev: string;
  next: string;
  close: string;
  vs: string;
  kickOff: string;
  kickOffMatch: string;
  instantSim: string;
  peekPitch: string;
  readiness: string;
  teamsAndCups: string;
  bounty: string;
  competitiveMode: string;
  casualMode: string;
  officialThemeSong: string;

  // 16 Main Menu Mode Cards & Units
  mode01: string;
  mode02: string;
  mode03: string;
  mode04: string;
  mode05: string;
  mode06: string;
  mode07: string;
  mode08: string;
  mode09: string;
  mode10: string;
  mode11: string;
  mode12: string;
  mode13: string;
  mode14: string;
  mode15: string;
  mode16: string;
  unitPlayers: string;
  unitSystems: string;
  unitDrills: string;
  unitDrill: string;
  unitStars: string;
  unitYouth: string;
  unitTier: string;
  unitStyles: string;
  unitGear: string;
  unitDances: string;
  unitSongs: string;
  unitTeams: string;
  unitFans: string;
  unitBrands: string;
  unitNations: string;
  unitCups: string;
  unitClaim: string;
  unitSlot: string;

  // Pre-Match Readiness & Head-to-Head Clash Modal
  readinessTitle: string;
  battleOvr: string;
  tab9Pillars: string;
  tabClashStage: string;
  bridgeMultiplier: string;
  autoTacticBtn: string;
  customizeSquadBtn: string;
  returnToMenu: string;
  lockInKickOff: string;
  readinessFooterTip: string;
  clickCardToCustomize: string;
  clashStageHeadline: string;
  homeSide: string;
  rivalSide: string;
  tacticalEdge: string;
  balancedClash: string;
  counteredAlert: string;
  layer01Title: string;
  layer02Title: string;
  layer03Title: string;
  layer04Title: string;
  layer05Title: string;
  layer06Title: string;
  layer11Title: string;
  layer12Title: string;
  layer1013Title: string;

  // Live Match HUD, Dock, Shootout, Halftime, Hero Moment & Goal Replay
  callPass: string;
  encourage: string;
  demandMore: string;
  tightenUp: string;
  sub: string;
  replay: string;
  heatmap: string;
  options: string;
  liveMatchOptions: string;
  autoSub: string;
  aiCoach: string;
  heroMoments: string;
  coachCards: string;
  coachPose: string;
  testBanter: string;
  openMainMenu: string;
  livePitchPreview: string;
  shootoutTitle: string;
  round: string;
  yourShot: string;
  yourGkDive: string;
  aimLeft: string;
  center: string;
  aimRight: string;
  lockAim: string;
  executeKickDive: string;
  halftimeBadge: string;
  halftimeTalkTitle: string;
  deliverBtn: string;
  heroMomentBadge: string;
  goalReplayBadge: string;
  shotVelocity: string;
  pauseBtn: string;
  playBtn: string;
  slowMo: string;
  liveSpeed: string;

  // Post-Match 3-Slide Report & 12 Statistics
  fullTimeReport: string;
  slide1Stats: string;
  slide2Credits: string;
  slide3Motm: string;
  matchStatsHeader: string;
  homeTag: string;
  awayTag: string;
  stat1Possession: string;
  stat2Xg: string;
  stat3Shots: string;
  stat4OnTarget: string;
  stat5BigChances: string;
  stat6PassesAcc: string;
  stat7Tackles: string;
  stat8Saves: string;
  stat9Corners: string;
  stat10Fouls: string;
  stat11Distance: string;
  stat12Stamina: string;
  prizeBreakdownHeader: string;
  matchResultPayout: string;
  stadiumMascotGate: string;
  sponsorsAdsGear: string;
  sponsorClauses: string;
  museumTourRev: string;
  giantKillerBonus: string;
  updatedTreasury: string;
  stakeholderHeader: string;
  openBoardroomBtn: string;
  motmBadge: string;
  squadFitnessKnocks: string;
  legendCareerXp: string;
  instantRecoveryBtn: string;
  trophiesVaultBtn: string;
  claimChampionshipGlory: string;
  viewTournamentSummary: string;
  advanceToStage: string;

  // Pause, Victory, Game Over, Console Settings & Language Modal
  pauseMenuTitle: string;
  resumeMatchBtn: string;
  tryLevelAgainBtn: string;
  quitToClubSelectorBtn: string;
  matchPausedTitle: string;
  matchPausedDesc: string;
  clubRelegatedTitle: string;
  clubRelegatedDesc: string;
  tryAgainBtn: string;
  changeClubBtn: string;
  dynastyChampionsTitle: string;
  dynastyChampionsDesc: string;
  playAgainBtn: string;
  selectAnotherClubBtn: string;
  settingsHeader: string;
  tabSaveProfiles: string;
  tabAudioMixer: string;
  tabGameplay: string;
  tabLangAtlas: string;
  bgmVolumeLabel: string;
  sfxVolumeLabel: string;
  voiceVolumeLabel: string;
  externalMusic15: string;
  matchDurationLabel: string;
  quickSaveProfile: string;
  browseWorldAtlas: string;
  resetCurrentProfile: string;
  selectLangHeader: string;
  selectLangSub: string;

  // Club Tactical & Budget Advisor Chatbot
  advisorSubheader: string;
  advisorTitle: string;
  freeCrReady: string;
  instantTopicsLabel: string;
  chipBestCr: string;
  chipSquadChar: string;
  chipStadiumRoi: string;
  chipMascot: string;
  chipSponsorFastCr: string;
  chipBeatRival: string;
  chipLegendTips: string;
  advisorPlaceholder: string;
  advisorSubmitBtn: string;
  youLabel: string;
  advisorBadgeLive: string;
  advisorOnlineHeadline: string;
}

const VALID_LANG_CODES: ReadonlySet<LanguageCode> = new Set<LanguageCode>([
  'en',
  'vi',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'ja',
  'ko',
  'zh',
  'ar',
  'hi',
  'ru',
  'tr',
  'id',
  'th',
  'pl',
  'nl',
  'sv',
  'el',
  'sw',
  'tl',
]);

export function normalizeLanguageCode(raw?: string): LanguageCode {
  if (!raw) return 'en';
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'zh-cn' || lower === 'zh-tw' || lower.startsWith('zh')) {
    return 'zh';
  }
  if (lower === 'fil' || lower === 'tl-ph') {
    return 'tl';
  }
  const base = lower.split('-')[0] as LanguageCode;
  return VALID_LANG_CODES.has(base) ? base : 'en';
}

const EN_UI: UiTranslationDict = {
  globalEdition: 'GLOBAL EDITION',
  advisor: 'Advisor',
  askAdvisor: 'Ask Advisor',
  fullscreen: 'Fullscreen',
  exitFullscreen: 'Exit Fullscreen',
  jukebox: 'Jukebox',
  profiles: 'Profiles',
  settings: 'Settings',
  help: 'Help',
  language: 'Language',
  mainMenu: 'Main Menu',
  prevMode: 'Prev Mode',
  nextMode: 'Next Mode',
  prev: 'PREV',
  next: 'NEXT',
  close: 'Close',
  vs: 'VS',
  kickOff: 'Kick Off',
  kickOffMatch: 'KICK OFF MATCH',
  instantSim: 'Instant Sim',
  peekPitch: 'Peek Pitch',
  readiness: 'Readiness',
  teamsAndCups: 'Teams & Cups',
  bounty: 'Bounty',
  competitiveMode: 'Competitive (1x–3.5x)',
  casualMode: 'Stress-Free Casual',
  officialThemeSong: 'Official Theme Song',

  mode01: '01. SQUAD & XI',
  mode02: '02. TACTICS',
  mode03: '03. TRAINING',
  mode04: '04. TRANSFERS',
  mode05: '05. STADIUM',
  mode06: '06. LOCKER ROOM',
  mode07: '07. CELEBRATIONS',
  mode08: '08. JUKEBOX',
  mode09: '09. TOURNAMENT',
  mode10: '10. SOCIAL',
  mode11: '11. CLUB MASCOT',
  mode12: '12. BECOME A LEGEND',
  mode13: '13. SPONSORS',
  mode14: '14. WORLD ATLAS',
  mode15: '15. TROPHIES',
  mode16: '16. PROFILE MANAGER',
  unitPlayers: 'Players',
  unitSystems: 'Systems',
  unitDrills: 'Drills',
  unitDrill: 'Drill',
  unitStars: 'Stars',
  unitYouth: 'Youth',
  unitTier: 'Tier',
  unitStyles: 'Styles',
  unitGear: 'Gear',
  unitDances: 'Dances',
  unitSongs: 'Songs',
  unitTeams: 'Teams',
  unitFans: 'Fans',
  unitBrands: 'Brands',
  unitNations: 'Nations',
  unitCups: 'Cups',
  unitClaim: 'Claim',
  unitSlot: 'Slot',

  readinessTitle: 'PRE-MATCH TACTICAL READINESS',
  battleOvr: 'Battle OVR',
  tab9Pillars: '9-Pillar Live Readiness',
  tabClashStage: 'Head-to-Head Clash Stage',
  bridgeMultiplier: 'Bridge Multiplier',
  autoTacticBtn: '1-Click Assistant Auto-Tactic (+18% Counter)',
  customizeSquadBtn: 'Customize Squad & PlayStyles',
  returnToMenu: 'Return to Menu',
  lockInKickOff: 'LOCK IN & KICK OFF MATCH',
  readinessFooterTip:
    'Tap any of the 9 live animated readiness cards above to jump straight to that mode before kickoff!',
  clickCardToCustomize: 'Tap to Customize',
  clashStageHeadline: 'TUNNEL WALKOUT & HEAD-TO-HEAD TACTICAL CLASH',
  homeSide: 'HOME CLUB',
  rivalSide: 'RIVAL FOE',
  tacticalEdge: '+18% HARD COUNTER',
  balancedClash: 'BALANCED DUEL',
  counteredAlert: 'COUNTERED ALERT',
  layer01Title: 'Squad, Familiarity & Fitness',
  layer02Title: 'Tactical Counter & Pro Sliders',
  layer03Title: 'Active Training Drill',
  layer04Title: 'Wonderkids & Chemistry',
  layer05Title: 'Stadium & 4 Facility Wings',
  layer06Title: 'Locker Gear & Kit Aura',
  layer11Title: 'Club Mascot Companion',
  layer12Title: 'Become a Legend Star',
  layer1013Title: 'Heat Talk & Sponsors',

  callPass: 'Call Pass',
  encourage: 'Encourage',
  demandMore: 'Demand',
  tightenUp: 'Tighten',
  sub: 'Sub',
  replay: 'Replay',
  heatmap: 'Heatmap',
  options: 'Options',
  liveMatchOptions: 'Live Match Options & Audio',
  autoSub: 'Auto-Sub',
  aiCoach: 'AI Coach',
  heroMoments: 'Hero Moments',
  coachCards: 'Coach Cards',
  coachPose: 'Coach Pose',
  testBanter: 'Test Banter',
  openMainMenu: 'Open Main Menu',
  livePitchPreview: 'Live Pitch Preview',
  shootoutTitle: 'PENALTY SHOOTOUT',
  round: 'ROUND',
  yourShot: 'YOUR SHOT',
  yourGkDive: 'YOUR GOALKEEPER DIVE',
  aimLeft: 'Aim Left',
  center: 'Center',
  aimRight: 'Aim Right',
  lockAim: 'LOCK AIM',
  executeKickDive: 'EXECUTE KICK / DIVE!',
  halftimeBadge: "45' HALF-TIME DRESSING ROOM",
  halftimeTalkTitle: 'Locker Room Team Talk',
  deliverBtn: 'Deliver',
  heroMomentBadge: 'HERO MOMENT — TACTICAL FREEZE',
  goalReplayBadge: '5s INSTANT GOAL REPLAY',
  shotVelocity: 'Shot Velocity',
  pauseBtn: 'Pause',
  playBtn: 'Play',
  slowMo: 'Slow-Mo',
  liveSpeed: 'Live',

  fullTimeReport: 'FULL-TIME BROADCAST REPORT',
  slide1Stats: '1. Match Stats & Timeline',
  slide2Credits: '2. Prize Credits & Sponsors',
  slide3Motm: '3. MOTM, Celebration & XP',
  matchStatsHeader: 'FULL-TIME BROADCAST MATCH STATISTICS',
  homeTag: 'HOME',
  awayTag: 'AWAY',
  stat1Possession: '1. Ball Possession (%)',
  stat2Xg: '2. Expected Goals (xG)',
  stat3Shots: '3. Total Shots',
  stat4OnTarget: '4. Shots on Target',
  stat5BigChances: '5. Big Chances Created',
  stat6PassesAcc: '6. Passes & Accuracy %',
  stat7Tackles: '7. Tackles & Interceptions',
  stat8Saves: '8. Goalkeeper Saves',
  stat9Corners: '9. Corners & Set Pieces',
  stat10Fouls: '10. Fouls & Offsides',
  stat11Distance: '11. Distance Covered (km)',
  stat12Stamina: '12. Avg Stamina Left (%)',
  prizeBreakdownHeader: 'MATCHDAY PRIZE CREDITS BREAKDOWN',
  matchResultPayout: 'Match Result Payout',
  stadiumMascotGate: 'Stadium & Mascot Gate',
  sponsorsAdsGear: 'Sponsors, Ads & Gear Style',
  sponsorClauses: 'On-Pitch Sponsor Clauses',
  museumTourRev: '24-Cup Museum Tour Revenue',
  giantKillerBonus: 'Giant-Killer Upset Bonus',
  updatedTreasury: 'Updated Club Treasury',
  stakeholderHeader: 'STAKEHOLDER APPROVAL & PRESS REACTION',
  openBoardroomBtn: 'Open Sponsors & Stakeholders Boardroom',
  motmBadge: 'OFFICIAL MAN OF THE MATCH',
  squadFitnessKnocks: 'Squad Fitness & Knocks',
  legendCareerXp: 'Legend & Career XP',
  instantRecoveryBtn: 'Instant Squad Sports Science Recovery (100 CR)',
  trophiesVaultBtn: '15. Trophies & Vault',
  claimChampionshipGlory: 'CLAIM CHAMPIONSHIP GLORY',
  viewTournamentSummary: 'VIEW TOURNAMENT SUMMARY',
  advanceToStage: 'ADVANCE TO',

  pauseMenuTitle: 'FOOTBALL: FANTASTIC FCs MENU',
  resumeMatchBtn: 'Resume Match / Dashboard',
  tryLevelAgainBtn: 'Try Level Again',
  quitToClubSelectorBtn: 'Quit to Main Club Selector',
  matchPausedTitle: 'MATCH PAUSED',
  matchPausedDesc: 'Tactical timeout on the touchline',
  clubRelegatedTitle: 'CLUB RELEGATED',
  clubRelegatedDesc: 'The board has terminated your contract. Final Score:',
  tryAgainBtn: 'TRY AGAIN',
  changeClubBtn: 'Change Club / Main Menu',
  dynastyChampionsTitle: 'DYNASTY CHAMPIONS!',
  dynastyChampionsDesc: 'You led your club to championship glory! Career Score:',
  playAgainBtn: 'PLAY AGAIN',
  selectAnotherClubBtn: 'Select Another Club',
  settingsHeader: 'GAME SETTINGS & 50 SAVE PROFILES',
  tabSaveProfiles: 'Save Profiles',
  tabAudioMixer: 'Audio & Voice Mixer',
  tabGameplay: 'Match & Gameplay',
  tabLangAtlas: 'Language & Atlas',
  bgmVolumeLabel: 'Background Music (BGM) Volume',
  sfxVolumeLabel: 'Match & Stadium SFX',
  voiceVolumeLabel: 'Commentator Voice Volume',
  externalMusic15: 'Low (15% — External Music)',
  matchDurationLabel: 'Match Real Duration',
  quickSaveProfile: 'Quick-Save Active Profile',
  browseWorldAtlas: 'Browse 214 World Nations Atlas',
  resetCurrentProfile: 'Reset Current Profile Only (0 CR)',
  selectLangHeader: 'SELECT LANGUAGE & COMMENTARY FLAVOR',
  selectLangSub: 'Global Broadcast Localization • 22 Languages & Cultural Tones',

  advisorSubheader: 'CLUB TACTICAL & BUDGET ASSISTANT • LIVE TELEMETRY',
  advisorTitle: 'Assistant Director',
  freeCrReady: 'Free CR Ready!',
  instantTopicsLabel: 'Instant Strategy & Budget Topics (1-Tap):',
  chipBestCr: 'Best Use of My CR Now',
  chipSquadChar: 'Upgrade Character & Squad',
  chipStadiumRoi: 'Stadium & Facilities ROI',
  chipMascot: 'Mascot Buy / Evolve Advice',
  chipSponsorFastCr: 'Best Sponsor & Fast CR',
  chipBeatRival: 'Beat Next Rival',
  chipLegendTips: 'Become a Legend Tips',
  advisorPlaceholder:
    'Ask your Club Advisor: What should I do with my CR? Upgrade squad, stadium, mascot, or sponsors?',
  advisorSubmitBtn: 'Ask Advisor',
  youLabel: 'You',
  advisorBadgeLive: 'LIVE TELEMETRY BRIEFING',
  advisorOnlineHeadline: 'Club Tactical & Budget Assistant Online',
};

function makeLangDict(overrides: Partial<UiTranslationDict>): UiTranslationDict {
  return {...EN_UI, ...overrides};
}

export const UI_STRINGS_BY_LANG: Record<LanguageCode, UiTranslationDict> = {
  en: EN_UI,

  vi: makeLangDict({
    globalEdition: 'PHIÊN BẢN TOÀN CẦU',
    advisor: 'Cố Vấn',
    askAdvisor: 'Hỏi Cố Vấn',
    fullscreen: 'Toàn Màn Hình',
    exitFullscreen: 'Thoát Toàn Màn',
    jukebox: 'Nhạc Sân',
    profiles: 'Hồ Sơ',
    settings: 'Cài Đặt',
    help: 'Hướng Dẫn',
    language: 'Ngôn Ngữ',
    mainMenu: 'Menu Chính',
    prevMode: 'Chế Độ Trước',
    nextMode: 'Chế Độ Tiếp',
    prev: 'TRƯỚC',
    next: 'TIẾP',
    close: 'Đóng',
    vs: 'ĐẤU',
    kickOff: 'Đá Ngay',
    kickOffMatch: 'KHAI CUỘC TRẬN ĐẤU',
    instantSim: 'Mô Phỏng Nhanh',
    peekPitch: 'Xem Sân',
    readiness: 'Sẵn Sàng',
    teamsAndCups: 'Đội & Giải Đấu',
    bounty: 'Nhiệm Vụ',
    competitiveMode: 'Đua Top (1x–3.5x)',
    casualMode: 'Giải Trí Thư Giãn',
    officialThemeSong: 'Bài Hát Chủ Đề',
    mode01: '01. ĐỘI HÌNH & XI',
    mode02: '02. CHIẾN THUẬT',
    mode03: '03. TẬP LUYỆN',
    mode04: '04. CHUYỂN NHƯỢNG',
    mode05: '05. SÂN VẬN ĐỘNG',
    mode06: '06. PHÒNG THAY ĐỒ',
    mode07: '07. ĂN MỪNG',
    mode08: '08. TỦ NHẠC SÂN',
    mode09: '09. GIẢI ĐẤU',
    mode10: '10. MẠNG XÃ HỘI',
    mode11: '11. LINH VẬT CLB',
    mode12: '12. TRỞ THÀNH HUYỀN THOẠI',
    mode13: '13. TÀI TRỢ & HỌP BÁO',
    mode14: '14. BẢN ĐỒ 214 ĐT',
    mode15: '15. PHÒNG CÚP',
    mode16: '16. QUẢN LÝ HỒ SƠ',
    unitPlayers: 'Cầu Thủ',
    unitSystems: 'Hệ Thống',
    unitDrills: 'Bài Tập',
    unitDrill: 'Bài',
    unitStars: 'Ngôi Sao',
    unitYouth: 'Trẻ',
    unitTier: 'Cấp',
    unitStyles: 'Phong Cách',
    unitGear: 'Trang Bị',
    unitDances: 'Điệu Nhảy',
    unitSongs: 'Bài Hát',
    unitTeams: 'Đội',
    unitFans: 'Fan',
    unitBrands: 'Hãng',
    unitNations: 'Quốc Gia',
    unitCups: 'Cúp',
    unitClaim: 'Nhận',
    unitSlot: 'Ô Lưu',
    readinessTitle: 'PHÂN TÍCH SẴN SÀNG TRƯỚC GIỜ BÓNG LĂN',
    battleOvr: 'OVR Thực Chiến',
    tab9Pillars: '9 Trụ Cột Sẵn Sàng (Live)',
    tabClashStage: 'Sân Khấu Đối Đầu Trực Tiếp',
    bridgeMultiplier: 'Hệ Số Chiến Thuật',
    autoTacticBtn: '1 Chạm Khắc Chế Chiến Thuật (+18% Lợi Thế)',
    customizeSquadBtn: 'Chỉnh Đội Hình & Kỹ Năng',
    returnToMenu: 'Về Menu',
    lockInKickOff: 'CHỐT ĐỘI HÌNH & KHAI CUỘC',
    readinessFooterTip:
      'Chạm vào bất kỳ thẻ hoạt ảnh nào trong 9 trụ cột trên để vào chỉnh sửa ngay trước trận!',
    clickCardToCustomize: 'Chạm Để Chỉnh',
    clashStageHeadline: 'ĐƯỜNG HẦM RA SÂN & ĐẠI CHIẾN CHIẾN THUẬT',
    homeSide: 'ĐỘI NHÀ',
    rivalSide: 'ĐỐI THỦ',
    tacticalEdge: '+18% KHẮC CHẾ CỨNG',
    balancedClash: 'THẾ TRẬN CÂN BẰNG',
    counteredAlert: 'BỊ KHẮC CHẾ',
    layer01Title: 'Đội Hình, Vị Trí & Thể Lực',
    layer02Title: 'Khắc Chế Chiến Thuật & Thanh Trượt',
    layer03Title: 'Bài Tập Chiến Thuật Trước Trận',
    layer04Title: 'Thần Đồng Trẻ & Gắn Kết',
    layer05Title: 'Sân Vận Động & 4 Khu Cơ Sở',
    layer06Title: 'Trang Bị & Hào Quang Áo Đấu',
    layer11Title: 'Linh Vật Hộ Mệnh CLB',
    layer12Title: 'Ngôi Sao Huyền Thoại Của Bạn',
    layer1013Title: 'Đấu Khẩu Họp Báo & Tài Trợ',
    callPass: 'Xin Bóng',
    encourage: 'Cổ Vũ',
    demandMore: 'Dâng Cao',
    tightenUp: 'Siết Thủ',
    sub: 'Thay Người',
    replay: 'Quay Chậm',
    heatmap: 'Bản Đồ Nhiệt',
    options: 'Tùy Chọn',
    liveMatchOptions: 'Tùy Chọn Trận Đấu & Âm Thanh',
    autoSub: 'Tự Thay Người',
    aiCoach: 'Trợ Lý AI',
    heroMoments: 'Khoảnh Khắc Siêu Sao',
    coachCards: 'Thẻ HLV',
    coachPose: 'Dáng HLV',
    testBanter: 'Thử Bình Luận',
    openMainMenu: 'Mở Menu Chính',
    livePitchPreview: 'Xem Trước Sân Đấu',
    shootoutTitle: 'LOẠT SÚT LUÂN LƯU',
    round: 'LƯỢT',
    yourShot: 'LƯỢT SÚT CỦA BẠN',
    yourGkDive: 'THỦ MÔN ĐỔ NGƯỜI',
    aimLeft: 'Góc Trái',
    center: 'Chính Giữa',
    aimRight: 'Góc Phải',
    lockAim: 'KHÓA GÓC SÚT',
    executeKickDive: 'SÚT / ĐỔ NGƯỜI NGAY!',
    halftimeBadge: '45’ PHÒNG THAY ĐỒ GIỮA GIỜ',
    halftimeTalkTitle: 'Chỉ Đạo Giữa Hiệp Của HLV',
    deliverBtn: 'Truyền Lửa',
    heroMomentBadge: 'KHOẢNH KHẮC SIÊU SAO — ĐÓNG BĂNG',
    goalReplayBadge: 'QUAY CHẬM BÀN THẮNG 5 GIÂY',
    shotVelocity: 'Lực Sút',
    pauseBtn: 'Tạm Dừng',
    playBtn: 'Phát',
    slowMo: 'Chậm',
    liveSpeed: 'Thật',
    fullTimeReport: 'BÁO CÁO TỔNG KẾT HẾT GIỜ',
    slide1Stats: '1. Thống Kê & Diễn Biến',
    slide2Credits: '2. Tiền Thưởng CR & Tài Trợ',
    slide3Motm: '3. Cầu Thủ Xuất Sắc & XP',
    matchStatsHeader: '12 CHỈ SỐ THỐNG KÊ TRUYỀN HÌNH',
    homeTag: 'ĐỘI NHÀ',
    awayTag: 'ĐỘI KHÁCH',
    stat1Possession: '1. Kiểm Soát Bóng (%)',
    stat2Xg: '2. Bàn Thắng Kỳ Vọng (xG)',
    stat3Shots: '3. Tổng Cú Sút',
    stat4OnTarget: '4. Sút Trúng Đích',
    stat5BigChances: '5. Cơ Hội Nguy Hiểm',
    stat6PassesAcc: '6. Đường Chuyền & Chính Xác %',
    stat7Tackles: '7. Xoạc Bóng & Cắt Bóng',
    stat8Saves: '8. Thủ Môn Cứu Thua',
    stat9Corners: '9. Phạt Góc & Cố Định',
    stat10Fouls: '10. Phạm Lỗi & Việt Vị',
    stat11Distance: '11. Quãng Đường Chạy (km)',
    stat12Stamina: '12. Thể Lực Còn Lại (%)',
    prizeBreakdownHeader: 'CHI TIẾT TIỀN THƯỞNG CR TRẬN ĐẤU',
    matchResultPayout: 'Thưởng Kết Quả Trận Đấu',
    stadiumMascotGate: 'Vé Sân & Linh Vật',
    sponsorsAdsGear: 'Tài Trợ, Quảng Cáo & Trang Bị',
    sponsorClauses: 'Thưởng Điều Khoản Tài Trợ',
    museumTourRev: 'Doanh Thu Tham Quan Phòng Cúp',
    giantKillerBonus: 'Thưởng Địa Chấn Hạ Ông Lớn',
    updatedTreasury: 'Ngân Quỹ CLB Hiện Tại',
    stakeholderHeader: 'ĐỘ HÀI LÒNG BÁO CHÍ & CỔ ĐÔNG',
    openBoardroomBtn: 'Mở Phòng Họp Nhà Tài Trợ & Cổ Đông',
    motmBadge: 'CẦU THỦ XUẤT SẮC NHẤT TRẬN',
    squadFitnessKnocks: 'Thể Lực & Chấn Thương',
    legendCareerXp: 'XP Huyền Thoại & Sự Nghiệp',
    instantRecoveryBtn: 'Hồi Phục Thể Lực Toàn Đội Tức Thì (100 CR)',
    trophiesVaultBtn: '15. Phòng Cúp & Kho Báu',
    claimChampionshipGlory: 'ĐĂNG QUANG VÔ ĐỊCH!',
    viewTournamentSummary: 'XEM TỔNG KẾT GIẢI ĐẤU',
    advanceToStage: 'TIẾN VÀO',
    pauseMenuTitle: 'MENU TẠM DỪNG FOOTBALL: FANTASTIC FCs',
    resumeMatchBtn: 'Tiếp Tục Trận Đấu / Quản Lý',
    tryLevelAgainBtn: 'Đá Lại Vòng Này',
    quitToClubSelectorBtn: 'Thoát Ra Chọn Đội',
    matchPausedTitle: 'TẠM DỪNG TRẬN ĐẤU',
    matchPausedDesc: 'Hội ý chiến thuật ngoài đường biên',
    clubRelegatedTitle: 'CLB XUỐNG HẠNG',
    clubRelegatedDesc: 'Ban lãnh đạo đã chấm dứt hợp đồng. Điểm Sự Nghiệp:',
    tryAgainBtn: 'THỬ LẠI',
    changeClubBtn: 'Đổi Đội / Menu Chính',
    dynastyChampionsTitle: 'NHÀ VÔ ĐỊCH HUYỀN THOẠI!',
    dynastyChampionsDesc: 'Bạn đã đưa đội bóng lên đỉnh vinh quang! Điểm:',
    playAgainBtn: 'CHƠI MÙA MỚI',
    selectAnotherClubBtn: 'Chọn CLB Khác',
    settingsHeader: 'CÀI ĐẶT GAME & 50 HỒ SƠ LƯU',
    tabSaveProfiles: 'Hồ Sơ Lưu',
    tabAudioMixer: 'Âm Thanh & Giọng BLV',
    tabGameplay: 'Luật Đấu & Gameplay',
    tabLangAtlas: 'Ngôn Ngữ & Bản Đồ',
    bgmVolumeLabel: 'Âm Lượng Nhạc Nền (BGM)',
    sfxVolumeLabel: 'Hiệu Ứng Sân Đấu (SFX)',
    voiceVolumeLabel: 'Âm Lượng Bình Luận Viên',
    externalMusic15: 'Nhỏ (15% — Nghe Nhạc Ngoài)',
    matchDurationLabel: 'Thời Lượng Trận Đấu',
    quickSaveProfile: 'Lưu Nhanh Hồ Sơ Hiện Tại',
    browseWorldAtlas: 'Mở Bản Đồ 214 Đội Tuyển Thế Giới',
    resetCurrentProfile: 'Đặt Lại Hồ Sơ Này Về 0 CR',
    selectLangHeader: 'CHỌN NGÔN NGỮ & PHONG CÁCH BÌNH LUẬN',
    selectLangSub: 'Bản Địa Hóa Toàn Cầu • 22 Ngôn Ngữ Trực Tiếp',
    advisorSubheader: 'TRỢ LÝ CHIẾN THUẬT & NGÂN SÁCH • DỮ LIỆU TRỰC TIẾP',
    advisorTitle: 'Giám Đốc Cố Vấn',
    freeCrReady: 'CR Miễn Phí Chờ Nhận!',
    instantTopicsLabel: 'Chủ Đề Tư Vấn Nhanh (1 Chạm):',
    chipBestCr: 'Cách Dùng CR Hiệu Quả Nhất',
    chipSquadChar: 'Nâng Cấp Cầu Thủ & Đội Hình',
    chipStadiumRoi: 'Đầu Tư Sân & Cơ Sở Lãi Cao',
    chipMascot: 'Tư Vấn Nuôi & Tiến Hóa Linh Vật',
    chipSponsorFastCr: 'Nhà Tài Trợ & Kiếm CR Nhanh',
    chipBeatRival: 'Cách Thắng Đối Thủ Tiếp Theo',
    chipLegendTips: 'Mẹo Cày Huyền Thoại Lên 99 OVR',
    advisorPlaceholder:
      'Hỏi Cố Vấn CLB: Nên dùng CR làm gì? Nâng cầu thủ, sân, linh vật hay tài trợ?',
    advisorSubmitBtn: 'Hỏi Cố Vấn',
    youLabel: 'Bạn',
    advisorBadgeLive: 'PHÂN TÍCH TRỰC TIẾP CLB',
    advisorOnlineHeadline: 'Trợ Lý Chiến Thuật & Ngân Sách Sẵn Sàng',
  }),

  es: makeLangDict({
    globalEdition: 'EDICIÓN GLOBAL',
    advisor: 'Asesor',
    askAdvisor: 'Consultar Asesor',
    fullscreen: 'Pantalla Completa',
    exitFullscreen: 'Salir Pantalla',
    jukebox: 'Música',
    profiles: 'Perfiles',
    settings: 'Ajustes',
    help: 'Ayuda',
    language: 'Idioma',
    mainMenu: 'Menú Principal',
    prevMode: 'Modo Ant.',
    nextMode: 'Sig. Modo',
    prev: 'ANT.',
    next: 'SIG.',
    close: 'Cerrar',
    vs: 'VS',
    kickOff: 'Jugar',
    kickOffMatch: '¡EMPEZAR PARTIDO!',
    instantSim: 'Simular Ya',
    peekPitch: 'Ver Campo',
    readiness: 'Preparación',
    teamsAndCups: 'Equipos y Copas',
    bounty: 'Reto',
    competitiveMode: 'Competitivo (1x–3.5x)',
    casualMode: 'Casual Sin Estrés',
    officialThemeSong: 'Himno Oficial',
    mode01: '01. PLANTILLA Y XI',
    mode02: '02. TÁCTICAS',
    mode03: '03. ENTRENAMIENTO',
    mode04: '04. FICHAJES',
    mode05: '05. ESTADIO',
    mode06: '06. VESTUARIO',
    mode07: '07. CELEBRACIONES',
    mode08: '08. TOCADISCOS',
    mode09: '09. TORNEOS',
    mode10: '10. REDES VIRALES',
    mode11: '11. MASCOTA',
    mode12: '12. HAZTE LEYENDA',
    mode13: '13. PATROCINADORES',
    mode14: '14. ATLAS MUNDIAL',
    mode15: '15. TROFEOS',
    mode16: '16. GESTOR DE PERFILES',
    readinessTitle: 'PREPARACIÓN TÁCTICA PRE-PARTIDO',
    battleOvr: 'OVR Batalla',
    tab9Pillars: '9 Pilares en Vivo',
    tabClashStage: 'Cara a Cara Táctico',
    bridgeMultiplier: 'Multiplicador Táctico',
    autoTacticBtn: 'Auto-Táctica del Asistente (+18% Contra)',
    customizeSquadBtn: 'Personalizar XI y Estilos',
    returnToMenu: 'Volver al Menú',
    lockInKickOff: '¡CONFIRMAR Y JUGAR PARTIDO!',
    readinessFooterTip:
      '¡Toca cualquiera de las 9 tarjetas animadas para personalizar ese modo antes del pitido inicial!',
    clickCardToCustomize: 'Tocar para Editar',
    clashStageHeadline: 'TÚNEL DE VESTUARIOS Y DUELO TÁCTICO',
    homeSide: 'LOCAL',
    rivalSide: 'RIVAL',
    tacticalEdge: '+18% VENTAJA TÁCTICA',
    balancedClash: 'DUELO EQUILIBRADO',
    counteredAlert: 'CONTRARRESTADO',
    layer01Title: 'Plantilla, Rol Natural y Físico',
    layer02Title: 'Contra Táctica y Deslizadores',
    layer03Title: 'Ejercicio de Entrenamiento Activo',
    layer04Title: 'Joyas Juveniles y Química',
    layer05Title: 'Estadio y 4 Instalaciones',
    layer06Title: 'Equipación y Aura del Kit',
    layer11Title: 'Mascota Guardiana del Club',
    layer12Title: 'Estrella Leyenda Personalizada',
    layer1013Title: 'Rueda de Prensa y Patrocinios',
    callPass: 'Pedir Pase',
    encourage: 'Animar',
    demandMore: 'Exigir Más',
    tightenUp: 'Cerrar Líneas',
    sub: 'Cambio',
    replay: 'Repetición',
    heatmap: 'Mapa Calor',
    options: 'Opciones',
    shootoutTitle: 'TANDA DE PENALTIS',
    round: 'RONDA',
    yourShot: 'TU DISPARO',
    yourGkDive: 'TU ATACADA DE PORTERO',
    aimLeft: 'Izquierda',
    center: 'Centro',
    aimRight: 'Derecha',
    lockAim: 'FIJAR DIRECCIÓN',
    executeKickDive: '¡DISPARAR / LANZARSE!',
    halftimeBadge: "45' DESCANSO EN VESTUARIO",
    halftimeTalkTitle: 'Charla Táctica del Entrenador',
    deliverBtn: 'Dar Charla',
    heroMomentBadge: 'MOMENTO HÉROE — CÁMARA LENTA',
    goalReplayBadge: 'REPETICIÓN INSTANTÁNEA DE GOL (5s)',
    shotVelocity: 'Velocidad de Tiro',
    fullTimeReport: 'INFORME FINAL DE TRANSMISIÓN',
    slide1Stats: '1. Estadísticas y Goles',
    slide2Credits: '2. Premios CR y Patrocinios',
    slide3Motm: '3. MVP, Celebración y XP',
    matchStatsHeader: 'ESTADÍSTICAS OFICIALES DEL PARTIDO',
    stat1Possession: '1. Posesión del Balón (%)',
    stat2Xg: '2. Goles Esperados (xG)',
    stat3Shots: '3. Tiros Totales',
    stat4OnTarget: '4. Tiros a Puerta',
    stat5BigChances: '5. Grandes Ocasiones',
    stat6PassesAcc: '6. Pases y Precisión %',
    stat7Tackles: '7. Entradas e Intercepciones',
    stat8Saves: '8. Paradas del Portero',
    stat9Corners: '9. Córners y Balón Parado',
    stat10Fouls: '10. Faltas y Fueras de Juego',
    stat11Distance: '11. Distancia Recorrida (km)',
    stat12Stamina: '12. Energía Media Restante (%)',
    prizeBreakdownHeader: 'DESGLOSE DE PREMIOS EN CRÉDITOS',
    updatedTreasury: 'Tesorería Actualizada del Club',
    motmBadge: 'JUGADOR DEL PARTIDO (MVP)',
    instantRecoveryBtn: 'Recuperación Física Instantánea (100 CR)',
    trophiesVaultBtn: '15. Sala de Trofeos',
    claimChampionshipGlory: '¡LEVANTAR EL TROFEO DE CAMPEÓN!',
    viewTournamentSummary: 'VER RESUMEN DEL TORNEO',
    advanceToStage: 'AVANZAR A',
    pauseMenuTitle: 'MENÚ DE PAUSA • FOOTBALL: FANTASTIC FCs',
    resumeMatchBtn: 'Reanudar Partido / Panel',
    tryLevelAgainBtn: 'Reintentar Jornada',
    quitToClubSelectorBtn: 'Salir al Selector de Clubes',
    settingsHeader: 'AJUSTES DEL JUEGO Y 50 PERFILES',
    tabSaveProfiles: 'Perfiles Guardados',
    tabAudioMixer: 'Mezclador de Audio y Voz',
    tabGameplay: 'Partido y Jugabilidad',
    tabLangAtlas: 'Idioma y Atlas',
    selectLangHeader: 'SELECCIONAR IDIOMA Y COMENTARISTAS',
    advisorTitle: 'Director Asesor',
    chipBestCr: 'Mejor Uso de Mis CR Ahora',
    chipSquadChar: 'Mejorar Jugadores y XI',
    chipStadiumRoi: 'ROI de Estadio e Instalaciones',
    chipMascot: 'Consejo de Mascota',
    chipSponsorFastCr: 'Patrocinios y CR Rápido',
    chipBeatRival: 'Cómo Vencer al Próximo Rival',
    chipLegendTips: 'Consejos Carrera Leyenda',
    advisorPlaceholder: 'Pregunta al Asesor: ¿En qué invierto mis CR ahora?',
    advisorSubmitBtn: 'Preguntar',
    youLabel: 'Tú',
    advisorBadgeLive: 'INFORME DE TELEMETRÍA EN VIVO',
    advisorOnlineHeadline: 'Asistente Táctico y Financiero Conectado',
  }),

  pt: makeLangDict({
    globalEdition: 'EDIÇÃO GLOBAL',
    advisor: 'Consultor',
    askAdvisor: 'Falar c/ Consultor',
    fullscreen: 'Tela Cheia',
    exitFullscreen: 'Sair Tela Cheia',
    jukebox: 'Jukebox',
    profiles: 'Perfis',
    settings: 'Ajustes',
    help: 'Ajuda',
    language: 'Idioma',
    mainMenu: 'Menu Principal',
    prevMode: 'Modo Ant.',
    nextMode: 'Próx. Modo',
    prev: 'ANT.',
    next: 'PRÓX.',
    close: 'Fechar',
    kickOff: 'Jogar',
    kickOffMatch: 'ROLA A BOLA!',
    instantSim: 'Simular Jogo',
    peekPitch: 'Ver Gramado',
    readiness: 'Prontidão',
    teamsAndCups: 'Times e Copas',
    bounty: 'Missão',
    competitiveMode: 'Competitivo (1x–3.5x)',
    casualMode: 'Casual Sem Estresse',
    officialThemeSong: 'Música Tema Oficial',
    mode01: '01. ELENCO E XI',
    mode02: '02. TÁTICAS',
    mode03: '03. TREINAMENTO',
    mode04: '04. MERCADO',
    mode05: '05. ESTÁDIO',
    mode06: '06. VESTIÁRIO',
    mode07: '07. COMEMORAÇÕES',
    mode08: '08. JUKEBOX',
    mode09: '09. TORNEIOS',
    mode10: '10. REDES SOCIAIS',
    mode11: '11. MASCOTE',
    mode12: '12. MODO LENDA',
    mode13: '13. PATROCÍNIOS',
    mode14: '14. ATLAS MUNDIAL',
    mode15: '15. TROFÉUS',
    mode16: '16. GERENCIAR PERFIS',
    readinessTitle: 'PRONTIDÃO TÁTICA PRÉ-JOGO',
    battleOvr: 'OVR de Jogo',
    tab9Pillars: '9 Pilares ao Vivo',
    tabClashStage: 'Palco de Confronto Direto',
    bridgeMultiplier: 'Multiplicador Tático',
    autoTacticBtn: 'Auto-Tática do Auxiliar (+18% Contra)',
    customizeSquadBtn: 'Ajustar Elenco e PlayStyles',
    returnToMenu: 'Voltar ao Menu',
    lockInKickOff: 'CONFIRMAR E ROLAR A BOLA',
    readinessFooterTip:
      'Toque em qualquer um dos 9 cartões animados acima para ajustar esse modo antes do apito inicial!',
    clickCardToCustomize: 'Toque p/ Ajustar',
    clashStageHeadline: 'ENTRADA NO TÚNEL E CONFRONTO TÁTICO',
    homeSide: 'MANDANTE',
    rivalSide: 'ADVERSÁRIO',
    tacticalEdge: '+18% NÓ TÁTICO',
    balancedClash: 'DUELO EQUILIBRADO',
    counteredAlert: 'ANULADO TATICAMENTE',
    layer01Title: 'Elenco, Posição e Fôlego',
    layer02Title: 'Contra-Tática e Ajustes Finos',
    layer03Title: 'Treino Pré-Jogo Ativo',
    layer04Title: 'Joias da Base e Entrosamento',
    layer05Title: 'Estádio e 4 Centros do Clube',
    layer06Title: 'Chuteiras, Mantos e Aura',
    layer11Title: 'Mascote Guardião do Clube',
    layer12Title: 'Craque Rumo ao Estrelato',
    layer1013Title: 'Coletiva e Patrocinadores',
    callPass: 'Pedir Bola',
    encourage: 'Apoiar',
    demandMore: 'Cobrar Raça',
    tightenUp: 'Fechar Casinha',
    sub: 'Subst.',
    replay: 'Replay',
    heatmap: 'Mapa Calor',
    options: 'Opções',
    shootoutTitle: 'DISPUTA DE PÊNALTIS',
    round: 'RODADA',
    yourShot: 'SUA COBRANÇA',
    yourGkDive: 'DEFESA DO SEU GOLEIRO',
    aimLeft: 'Canto Esq.',
    center: 'Meio',
    aimRight: 'Canto Dir.',
    lockAim: 'TRAVAR MIRA',
    executeKickDive: 'BATER / PULAR AGORA!',
    halftimeBadge: "45' INTERVALO NO VESTIÁRIO",
    halftimeTalkTitle: 'Preleção de Intervalo',
    deliverBtn: 'Falar',
    heroMomentBadge: 'MOMENTO CRAQUE — CÂMERA LENTA',
    goalReplayBadge: 'REPLAY INSTANTÂNEO DO GOL (5s)',
    fullTimeReport: 'RELATÓRIO FINAL DA TRANSMISSÃO',
    slide1Stats: '1. Estatísticas e Gols',
    slide2Credits: '2. Premiação CR e Patrocínios',
    slide3Motm: '3. Craque do Jogo e XP',
    matchStatsHeader: 'ESTATÍSTICAS OFICIAIS DA PARTIDA',
    stat1Possession: '1. Posse de Bola (%)',
    stat2Xg: '2. Gols Esperados (xG)',
    stat3Shots: '3. Finalizações Totais',
    stat4OnTarget: '4. Chutes no Alvo',
    stat5BigChances: '5. Grandes Chances',
    stat6PassesAcc: '6. Passes e Precisão %',
    stat7Tackles: '7. Desarmes e Interceptações',
    stat8Saves: '8. Defesas do Goleiro',
    stat9Corners: '9. Escanteios e Bolas Paradas',
    stat10Fouls: '10. Faltas e Impedimentos',
    stat11Distance: '11. Distância Percorrida (km)',
    stat12Stamina: '12. Fôlego Médio Restante (%)',
    motmBadge: 'CRAQUE DA PARTIDA',
    settingsHeader: 'CONFIGURAÇÕES E 50 PERFIS SALVOS',
    selectLangHeader: 'ESCOLHER IDIOMA E NARRAÇÃO',
    advisorTitle: 'Diretor Consultor',
    chipBestCr: 'Melhor Uso dos Meus CR Agora',
    chipSquadChar: 'Evoluir Elenco e Craque',
    chipStadiumRoi: 'Retorno do Estádio e CT',
    chipMascot: 'Dicas de Mascote',
    chipSponsorFastCr: 'Patrocínios e CR Rápido',
    chipBeatRival: 'Como Vencer o Próximo Rival',
    chipLegendTips: 'Dicas Rumo ao Estrelato',
    advisorPlaceholder: 'Pergunte ao Consultor: Onde investir meus CR agora?',
    advisorSubmitBtn: 'Perguntar',
    youLabel: 'Você',
  }),

  fr: makeLangDict({
    globalEdition: 'ÉDITION MONDIALE',
    advisor: 'Conseiller',
    askAdvisor: 'Conseiller IA',
    fullscreen: 'Plein Écran',
    exitFullscreen: 'Quitter Écran',
    jukebox: 'Jukebox',
    profiles: 'Profils',
    settings: 'Options',
    help: 'Aide',
    language: 'Langue',
    mainMenu: 'Menu Principal',
    prevMode: 'Mode Préc.',
    nextMode: 'Mode Suiv.',
    prev: 'PRÉC.',
    next: 'SUIV.',
    close: 'Fermer',
    kickOff: 'Coup d’Envoi',
    kickOffMatch: 'COUP D’ENVOI',
    instantSim: 'Simuler Match',
    peekPitch: 'Voir Terrain',
    readiness: 'Préparation',
    teamsAndCups: 'Équipes & Coupes',
    bounty: 'Défi',
    competitiveMode: 'Compétitif (1x–3.5x)',
    casualMode: 'Détente Sans Stress',
    officialThemeSong: 'Hymne Officiel',
    mode01: '01. EFFECTIF & XI',
    mode02: '02. TACTIQUES',
    mode03: '03. ENTRAÎNEMENT',
    mode04: '04. MERCATO',
    mode05: '05. STADE',
    mode06: '06. VESTIAIRE',
    mode07: '07. CÉLÉBRATIONS',
    mode08: '08. JUKEBOX',
    mode09: '09. TOURNOIS',
    mode10: '10. RÉSEAUX',
    mode11: '11. MASCOTTE',
    mode12: '12. LÉGENDE',
    mode13: '13. SPONSORS',
    mode14: '14. ATLAS MONDIAL',
    mode15: '15. TROPHÉES',
    mode16: '16. GESTION PROFILS',
    readinessTitle: 'PRÉPARATION TACTIQUE D’AVANT-MATCH',
    battleOvr: 'GEN Combat',
    tab9Pillars: '9 Piliers en Direct',
    tabClashStage: 'Duel Tactique Face-à-Face',
    bridgeMultiplier: 'Multiplicateur Tactique',
    autoTacticBtn: 'Auto-Tactique Adjoint (+18% Contre)',
    customizeSquadBtn: 'Personnaliser XI & Styles',
    returnToMenu: 'Retour au Menu',
    lockInKickOff: 'VALIDER & COUP D’ENVOI',
    readinessFooterTip:
      'Touchez l’une des 9 cartes animées ci-dessus pour ajuster ce mode avant le coup d’envoi !',
    clickCardToCustomize: 'Modifier',
    clashStageHeadline: 'SORTIE DU TUNNEL & CHOC TACTIQUE',
    homeSide: 'DOMICILE',
    rivalSide: 'ADVERSAIRE',
    tacticalEdge: '+18% AVANTAGE TACTIQUE',
    balancedClash: 'DUEL ÉQUILIBRÉ',
    counteredAlert: 'CONTRÉ PAR L’ADVERSAIRE',
    layer01Title: 'Effectif, Rôles & Forme',
    layer02Title: 'Contre Tactique & Réglages',
    layer03Title: 'Atelier d’Entraînement Actif',
    layer04Title: 'Pépites & Alchimie',
    layer05Title: 'Stade & 4 Infrastructures',
    layer06Title: 'Équipement & Aura Maillot',
    layer11Title: 'Mascotte Gardienne du Club',
    layer12Title: 'Star Deviens une Légende',
    layer1013Title: 'Conférence & Sponsors',
    callPass: 'Demander Passe',
    encourage: 'Encourager',
    demandMore: 'Plus d’Impact',
    tightenUp: 'Verrouiller',
    sub: 'Rempl.',
    replay: 'Ralenti',
    heatmap: 'Carte Chaleur',
    options: 'Options',
    shootoutTitle: 'SÉANCE DE TIRS AU BUT',
    round: 'TIR',
    yourShot: 'VOTRE TIR',
    yourGkDive: 'PLONGEON DU GARDIEN',
    aimLeft: 'Gauche',
    center: 'Centre',
    aimRight: 'Droite',
    lockAim: 'VERROUILLER VISÉE',
    executeKickDive: 'TIRER / PLONGER !',
    halftimeBadge: "45' VESTIAIRE À LA MI-TEMPS",
    halftimeTalkTitle: 'Causerie de Mi-Temps du Coach',
    deliverBtn: 'Motiver',
    fullTimeReport: 'RAPPORT OFFICIEL D’APRÈS-MATCH',
    slide1Stats: '1. Stats & Chronologie',
    slide2Credits: '2. Gains CR & Sponsors',
    slide3Motm: '3. Homme du Match & XP',
    matchStatsHeader: 'STATISTIQUES OFFICIELLES DU MATCH',
    stat1Possession: '1. Possession de Balle (%)',
    stat2Xg: '2. Buts Attendus (xG)',
    stat3Shots: '3. Tirs Totaux',
    stat4OnTarget: '4. Tirs Cadrés',
    stat5BigChances: '5. Grosses Occasions',
    stat6PassesAcc: '6. Passes & Précision %',
    stat7Tackles: '7. Tacles & Interceptions',
    stat8Saves: '8. Arrêts du Gardien',
    stat9Corners: '9. Corners & Coups Francs',
    stat10Fouls: '10. Fautes & Hors-Jeu',
    stat11Distance: '11. Distance Parcourue (km)',
    stat12Stamina: '12. Endurance Moyenne (%)',
    motmBadge: 'HOMME DU MATCH OFFICIEL',
    settingsHeader: 'PARAMÈTRES & 50 PROFILS DE SAUVEGARDE',
    selectLangHeader: 'CHOISIR LA LANGUE & L’AMBIANCE TV',
    advisorTitle: 'Directeur Conseil',
    chipBestCr: 'Meilleur Investissement CR',
    chipSquadChar: 'Améliorer Joueurs & XI',
    chipStadiumRoi: 'Rentabilité Stade & Centre',
    chipMascot: 'Conseils Mascotte',
    chipSponsorFastCr: 'Sponsors & CR Rapides',
    chipBeatRival: 'Battre le Prochain Adversaire',
    chipLegendTips: 'Astuces Mode Légende',
    advisorPlaceholder: 'Posez votre question budget ou tactique au Conseiller...',
    advisorSubmitBtn: 'Demander',
    youLabel: 'Vous',
  }),

  de: makeLangDict({
    globalEdition: 'GLOBALE EDITION',
    advisor: 'Berater',
    askAdvisor: 'Berater fragen',
    fullscreen: 'Vollbild',
    exitFullscreen: 'Vollbild Ende',
    jukebox: 'Jukebox',
    profiles: 'Profile',
    settings: 'Optionen',
    help: 'Hilfe',
    language: 'Sprache',
    mainMenu: 'Hauptmenü',
    prevMode: 'Vorh. Modus',
    nextMode: 'Nächster Modus',
    prev: 'ZURÜCK',
    next: 'WEITER',
    close: 'Schließen',
    kickOff: 'Anpfiff',
    kickOffMatch: 'ANPFIFF!',
    instantSim: 'Sofort-Sim',
    peekPitch: 'Rasen-Blick',
    readiness: 'Bereitschaft',
    teamsAndCups: 'Teams & Pokale',
    bounty: 'Auftrag',
    competitiveMode: 'Kompetitiv (1x–3.5x)',
    casualMode: 'Entspannt Casual',
    officialThemeSong: 'Offizielle Hymne',
    mode01: '01. KADER & STARTELF',
    mode02: '02. TAKTIK',
    mode03: '03. TRAINING',
    mode04: '04. TRANSFERS',
    mode05: '05. STADION',
    mode06: '06. KABINE',
    mode07: '07. TORJUBEL',
    mode08: '08. JUKEBOX',
    mode09: '09. TURNIERE',
    mode10: '10. SOCIAL MEDIA',
    mode11: '11. MASKOTTCHEN',
    mode12: '12. LEGENDEN-MODUS',
    mode13: '13. SPONSOREN',
    mode14: '14. WELTATLAS',
    mode15: '15. TROPHÄEN',
    mode16: '16. KARRIERE-PASS',
    readinessTitle: 'TAKTISCHE SPIELTAG-BEREITSCHAFT',
    battleOvr: 'Kampf-GES',
    tab9Pillars: '9 Live-Säulen Übersicht',
    tabClashStage: 'Taktik-Duell Bühne',
    bridgeMultiplier: 'Taktik-Multiplikator',
    autoTacticBtn: '1-Klick Co-Trainer Konter (+18% Vorteil)',
    customizeSquadBtn: 'Kader & PlayStyles anpassen',
    returnToMenu: 'Zurück zum Menü',
    lockInKickOff: 'BESTÄTIGEN & ANPFIFF!',
    readinessFooterTip:
      'Tippe auf eine der 9 animierten Karten oben, um diesen Bereich vor dem Anpfiff anzupassen!',
    clickCardToCustomize: 'Anpassen',
    clashStageHeadline: 'SPIELERTUNNEL & TAKTISCHES DIREKTDUELL',
    homeSide: 'HEIMTEAM',
    rivalSide: 'GEGNER',
    tacticalEdge: '+18% KONTER-VORTEIL',
    balancedClash: 'AUSGEGLICHENES DUELL',
    counteredAlert: 'AUSGEKONTERT',
    layer01Title: 'Kader, Rollen & Fitness',
    layer02Title: 'Taktik-Konter & Profi-Regler',
    layer03Title: 'Aktive Trainingsübung',
    layer04Title: 'Wunderkinder & Teamchemie',
    layer05Title: 'Stadion & 4 Vereinszentren',
    layer06Title: 'Ausrüstung & Trikot-Aura',
    layer11Title: 'Vereins-Maskottchen',
    layer12Title: 'Werde zur Legende Star',
    layer1013Title: 'Presse-Duell & Sponsoren',
    callPass: 'Pass fordern',
    encourage: 'Anfeuern',
    demandMore: 'Mehr Druck',
    tightenUp: 'Absichern',
    sub: 'Wechsel',
    replay: 'Replay',
    heatmap: 'Heatmap',
    options: 'Optionen',
    shootoutTitle: 'ELFMETERSCHIESSEN',
    round: 'RUNDE',
    yourShot: 'DEIN SCHUSS',
    yourGkDive: 'DEINE TORWART-PARADE',
    aimLeft: 'Links',
    center: 'Mitte',
    aimRight: 'Rechts',
    lockAim: 'ZIEL FIXIEREN',
    executeKickDive: 'SCHIESSEN / HECHTEN!',
    halftimeBadge: "45' HALBZEIT-KABINE",
    halftimeTalkTitle: 'Halbzeitansprache des Trainers',
    deliverBtn: 'Ansprache',
    fullTimeReport: 'ABPFIFF TV-SPIELBERICHT',
    slide1Stats: '1. Spielstatistik & Tore',
    slide2Credits: '2. Prämien-CR & Sponsoren',
    slide3Motm: '3. Spieler des Spiels & XP',
    matchStatsHeader: 'OFFIZIELLE TV-SPIELSTATISTIKEN',
    stat1Possession: '1. Ballbesitz (%)',
    stat2Xg: '2. Expected Goals (xG)',
    stat3Shots: '3. Schüsse gesamt',
    stat4OnTarget: '4. Schüsse aufs Tor',
    stat5BigChances: '5. Großchancen',
    stat6PassesAcc: '6. Pässe & Quote %',
    stat7Tackles: '7. Zweikämpfe & Ballgewinne',
    stat8Saves: '8. Torwart-Paraden',
    stat9Corners: '9. Ecken & Standards',
    stat10Fouls: '10. Fouls & Abseits',
    stat11Distance: '11. Laufdistanz (km)',
    stat12Stamina: '12. Ø Rest-Ausdauer (%)',
    motmBadge: 'SPIELER DES SPIELS',
    settingsHeader: 'SPIELEINSTELLUNGEN & 50 SPEICHERPROFILE',
    selectLangHeader: 'SPRACHE & KOMMENTATOREN-STIL WÄHLEN',
    advisorTitle: 'Klub-Berater',
    chipBestCr: 'Beste Nutzung meiner CR',
    chipSquadChar: 'Kader & Star verbessern',
    chipStadiumRoi: 'Stadion & Gelände ROI',
    chipMascot: 'Maskottchen-Ratgeber',
    chipSponsorFastCr: 'Beste Sponsoren & Schnelle CR',
    chipBeatRival: 'Nächsten Gegner schlagen',
    chipLegendTips: 'Legenden-Karriere Tipps',
    advisorPlaceholder: 'Frage deinen Klub-Berater nach Taktik oder CR-Budget...',
    advisorSubmitBtn: 'Fragen',
    youLabel: 'Du',
  }),

  it: makeLangDict({
    globalEdition: 'EDIZIONE GLOBALE',
    advisor: 'Consulente',
    askAdvisor: 'Chiedi al Consulente',
    fullscreen: 'Schermo Intero',
    exitFullscreen: 'Esci Schermo',
    jukebox: 'Jukebox',
    profiles: 'Profili',
    settings: 'Impostazioni',
    help: 'Guida',
    language: 'Lingua',
    mainMenu: 'Menu Principale',
    prevMode: 'Mod. Prec.',
    nextMode: 'Mod. Succ.',
    prev: 'PREC.',
    next: 'SUCC.',
    close: 'Chiudi',
    kickOff: 'Calcio d’Inizio',
    kickOffMatch: 'CALCIO D’INIZIO',
    instantSim: 'Simula Ora',
    peekPitch: 'Vedi Campo',
    readiness: 'Prontezza',
    teamsAndCups: 'Squadre e Coppe',
    bounty: 'Taglia',
    competitiveMode: 'Competitivo (1x–3.5x)',
    casualMode: 'Casual Relax',
    officialThemeSong: 'Inno Ufficiale',
    mode01: '01. ROSA E XI',
    mode02: '02. TATTICHE',
    mode03: '03. ALLENAMENTO',
    mode04: '04. MERCATO',
    mode05: '05. STADIO',
    mode06: '06. SPOGLIATOIO',
    mode07: '07. ESULTANZE',
    mode08: '08. JUKEBOX',
    mode09: '09. TORNEI',
    mode10: '10. SOCIAL STUDIO',
    mode11: '11. MASCOTTE',
    mode12: '12. DIVENTA LEGGENDA',
    mode13: '13. SPONSOR',
    mode14: '14. ATLANTE MONDIALE',
    mode15: '15. TROFEI',
    mode16: '16. GESTIONE PROFILI',
    readinessTitle: 'PRONTITUDINE TATTICA PRE-PARTITA',
    battleOvr: 'OVR Battaglia',
    tab9Pillars: '9 Pilastri Live',
    tabClashStage: 'Sfida Tattica Testa a Testa',
    bridgeMultiplier: 'Moltiplicatore Tattico',
    autoTacticBtn: 'Auto-Tattica Vice Mister (+18% Contromossa)',
    customizeSquadBtn: 'Personalizza Rosa e Stili',
    returnToMenu: 'Torna al Menu',
    lockInKickOff: 'CONFERMA E CALCIO D’INIZIO',
    readinessFooterTip:
      'Tocca una delle 9 schede animate qui sopra per personalizzare quella modalità prima del fischio d’inizio!',
    clickCardToCustomize: 'Personalizza',
    clashStageHeadline: 'TUNNEL DEGLI SPOGLIATOI E DUOMO TATTICO',
    homeSide: 'CASA',
    rivalSide: 'RIVALE',
    tacticalEdge: '+18% VANTAGGIO TATTICO',
    balancedClash: 'SFIDA EQUILIBRATA',
    counteredAlert: 'CONTROMOSSA SUBITA',
    layer01Title: 'Rosa, Ruoli e Condizione',
    layer02Title: 'Contromossa Tattica e Cursori',
    layer03Title: 'Esercizio Pre-Gara Attivo',
    layer04Title: 'Talenti Primavera e Intesa',
    layer05Title: 'Stadio e 4 Strutture Club',
    layer06Title: 'Equipaggiamento e Aura Maglia',
    layer11Title: 'Mascotte Guardiana',
    layer12Title: 'Stella Diventa un Mito',
    layer1013Title: 'Conferenza e Sponsor',
    callPass: 'Chiedi Palla',
    encourage: 'Incoraggia',
    demandMore: 'Più Grinta',
    tightenUp: 'Chiudi Spazi',
    sub: 'Cambio',
    replay: 'Replay',
    heatmap: 'Mappa Calore',
    options: 'Opzioni',
    shootoutTitle: 'CALCI DI RIGORE',
    round: 'TURNO',
    yourShot: 'IL TUO TIRO',
    yourGkDive: 'TUFFO DEL PORTIERE',
    fullTimeReport: 'REPORT FINALE DI GARA',
    slide1Stats: '1. Statistiche e Reti',
    slide2Credits: '2. Premi CR e Sponsor',
    slide3Motm: '3. MVP, Esultanza e XP',
    matchStatsHeader: 'STATISTICHE UFFICIALI DEL MATCH',
    stat1Possession: '1. Possesso Palla (%)',
    stat2Xg: '2. Expected Goals (xG)',
    stat3Shots: '3. Tiri Totali',
    stat4OnTarget: '4. Tiri in Porta',
    stat5BigChances: '5. Grandi Occasioni',
    stat6PassesAcc: '6. Passaggi e Precisione %',
    stat7Tackles: '7. Contrasti e Intercetti',
    stat8Saves: '8. Parate del Portiere',
    stat9Corners: '9. Angoli e Palle Inattive',
    stat10Fouls: '10. Falli e Fuorigioco',
    stat11Distance: '11. Distanza Percorsa (km)',
    stat12Stamina: '12. Energia Media Residua (%)',
    motmBadge: 'MIGLIORE IN CAMPO (MVP)',
    settingsHeader: 'IMPOSTAZIONI E 50 PROFILI DI SALVATAGGIO',
    selectLangHeader: 'SELEZIONA LINGUA E TELECRONACA',
    advisorTitle: 'Direttore Consulente',
    chipBestCr: 'Miglior Uso dei Miei CR',
    chipSquadChar: 'Potenzia Rosa e Giocatore',
    chipStadiumRoi: 'ROI Stadio e Strutture',
    chipMascot: 'Consigli Mascotte',
    chipSponsorFastCr: 'Sponsor e CR Veloci',
    chipBeatRival: 'Come Battere il Prossimo Rivale',
    chipLegendTips: 'Consigli Diventa Leggenda',
    advisorSubmitBtn: 'Chiedi',
    youLabel: 'Tu',
  }),

  ja: makeLangDict({
    globalEdition: 'グローバル版',
    advisor: 'アドバイザー',
    askAdvisor: 'AI参謀に相談',
    fullscreen: '全画面',
    exitFullscreen: '全画面終了',
    jukebox: '音楽BOX',
    profiles: 'セーブ管理',
    settings: '設定',
    help: '遊び方',
    language: '言語',
    mainMenu: 'メインメニュー',
    prevMode: '前のモード',
    nextMode: '次のモード',
    prev: '前へ',
    next: '次へ',
    close: '閉じる',
    vs: '対',
    kickOff: '試合開始',
    kickOffMatch: 'キックオフ！',
    instantSim: '高速シム',
    peekPitch: 'ピッチ確認',
    readiness: '戦力診断',
    teamsAndCups: 'チーム＆大会選択',
    bounty: 'ミッション',
    competitiveMode: '競技モード (1x–3.5x)',
    casualMode: 'カジュアルモード',
    officialThemeSong: '公式テーマ曲',
    mode01: '01. スカッド＆スタメン',
    mode02: '02. 戦術＆システム',
    mode03: '03. トレーニング',
    mode04: '04. 移籍＆ユース',
    mode05: '05. スタジアム＆施設',
    mode06: '06. ロッカールーム',
    mode07: '07. ゴールパフォーマンス',
    mode08: '08. ジュークボックス',
    mode09: '09. トーナメント (24)',
    mode10: '10. SNS＆記者会見',
    mode11: '11. クラブマスコット',
    mode12: '12. ビカム・ア・レジェンド',
    mode13: '13. スポンサー＆理事会',
    mode14: '14. 世界214代表図鑑',
    mode15: '15. トロフィー博物館',
    mode16: '16. キャリアパスポート',
    unitPlayers: '名',
    unitSystems: '戦術',
    unitDrills: '種',
    unitDrill: '練習',
    unitStars: '選手',
    unitYouth: '若手',
    unitTier: '段階',
    unitStyles: '衣装',
    unitGear: '装備',
    unitDances: '種',
    unitSongs: '曲',
    unitTeams: 'チーム',
    unitFans: 'フォロワー',
    unitBrands: '社',
    unitNations: 'カ国',
    unitCups: '冠',
    unitClaim: '未受取',
    unitSlot: '枠',
    readinessTitle: '試合前・総合戦術レディネス診断',
    battleOvr: '実戦OVR',
    tab9Pillars: '9部門ライブ戦力診断',
    tabClashStage: '監督＆主将 対決ステージ',
    bridgeMultiplier: '戦術補正倍率',
    autoTacticBtn: '1クリック最適カウンター戦術 (+18%有利)',
    customizeSquadBtn: 'スタメン＆特性を調整',
    returnToMenu: 'メニューへ戻る',
    lockInKickOff: '確定してキックオフ！',
    readinessFooterTip:
      '上の9つのライブアニメーションカードをタップすると、キックオフ前に各モードへ直接移動して調整できます！',
    clickCardToCustomize: 'タップで調整',
    clashStageHeadline: '選手入場トンネル＆戦術クラッシュ対決',
    homeSide: 'ホームクラブ',
    rivalSide: '対戦相手',
    tacticalEdge: '+18% 完全カウンター有利',
    balancedClash: '互角の戦術勝負',
    counteredAlert: '戦術不利アラート',
    layer01Title: 'スカッド・適性・コンディション',
    layer02Title: '戦術相性＆詳細スライダー',
    layer03Title: '試合前トレーニング効果',
    layer04Title: '若手ワンダーキッド＆連携',
    layer05Title: 'スタジアム＆4大クラブ施設',
    layer06Title: '装備ギア＆ユニフォームオーラ',
    layer11Title: '守護マスコットバフ',
    layer12Title: 'レジェンド選手ステータス',
    layer1013Title: '記者会見バフ＆スポンサー',
    callPass: 'パス要求',
    encourage: '鼓舞する',
    demandMore: '猛攻指示',
    tightenUp: '守備固め',
    sub: '選手交代',
    replay: 'リプレイ',
    heatmap: 'ヒートマップ',
    options: '設定',
    liveMatchOptions: '試合中オプション＆音量',
    autoSub: '自動交代',
    aiCoach: 'AI副監督',
    heroMoments: 'ヒーローモーメント',
    coachCards: '監督パネル',
    coachPose: '監督リアクション',
    testBanter: '実況テスト',
    openMainMenu: 'メニューを開く',
    livePitchPreview: 'ライブピッチ確認',
    shootoutTitle: 'PK戦（ペナルティシュートアウト）',
    round: 'ラウンド',
    yourShot: 'あなたのキック',
    yourGkDive: 'あなたのGKセーブ',
    aimLeft: '左を狙う',
    center: '中央',
    aimRight: '右を狙う',
    lockAim: 'コース決定',
    executeKickDive: 'シュート／ダイブ実行！',
    halftimeBadge: "45' ハーフタイム・ロッカールーム",
    halftimeTalkTitle: '監督のハーフタイム指示',
    deliverBtn: '指示を送る',
    heroMomentBadge: 'ヒーローモーメント — スロー決断',
    goalReplayBadge: '5秒インスタント・ゴールリプレイ',
    shotVelocity: 'シュート速度',
    pauseBtn: '一時停止',
    playBtn: '再生',
    slowMo: 'スロー',
    liveSpeed: '等倍',
    fullTimeReport: '試合終了・公式ブロードキャストレポート',
    slide1Stats: '1. 試合スタッツ＆得点経過',
    slide2Credits: '2. 獲得CR＆スポンサー報酬',
    slide3Motm: '3. MOM表彰＆キャリアXP',
    matchStatsHeader: 'フルタイム公式マッチスタッツ (12項目)',
    homeTag: 'ホーム',
    awayTag: 'アウェイ',
    stat1Possession: '1. ボール支配率 (%)',
    stat2Xg: '2. ゴール期待値 (xG)',
    stat3Shots: '3. 合計シュート数',
    stat4OnTarget: '4. 枠内シュート数',
    stat5BigChances: '5. 決定機創出数',
    stat6PassesAcc: '6. パス成功数＆成功率 %',
    stat7Tackles: '7. タックル＆インターセプト',
    stat8Saves: '8. GKセーブ数',
    stat9Corners: '9. コーナー＆セットプレー',
    stat10Fouls: '10. ファウル＆オフサイド',
    stat11Distance: '11. チーム総走行距離 (km)',
    stat12Stamina: '12. 平均残りスタミナ (%)',
    prizeBreakdownHeader: 'マッチデー獲得クレジット内訳',
    matchResultPayout: '試合結果ボーナス',
    stadiumMascotGate: '入場料＆マスコット収入',
    sponsorsAdsGear: 'スポンサー＆ギア報酬',
    sponsorClauses: '特別ボーナス条項達成',
    museumTourRev: 'トロフィー博物館ツアー収入',
    giantKillerBonus: 'ジャイアントキリング達成報酬',
    updatedTreasury: '現在のクラブ資金',
    stakeholderHeader: 'メディア・投資家・サポーター支持率',
    openBoardroomBtn: 'スポンサー＆理事会ルームを開く',
    motmBadge: 'マン・オブ・ザ・マッチ (MOM)',
    squadFitnessKnocks: '選手疲労＆負傷状況',
    legendCareerXp: 'レジェンド成長＆キャリアXP',
    instantRecoveryBtn: 'チーム全員スタミナ100%即時回復 (100 CR)',
    trophiesVaultBtn: '15. トロフィー博物館',
    claimChampionshipGlory: '優勝トロフィーを掲げる！',
    viewTournamentSummary: '大会結果サマリーを見る',
    advanceToStage: '次ラウンドへ進出：',
    pauseMenuTitle: 'ポーズメニュー • FOOTBALL: FANTASTIC FCs',
    resumeMatchBtn: '試合／ダッシュボードへ戻る',
    tryLevelAgainBtn: 'この節をやり直す',
    quitToClubSelectorBtn: 'クラブ選択画面へ戻る',
    matchPausedTitle: '一時停止中',
    matchPausedDesc: 'タッチライン戦術タイムアウト',
    clubRelegatedTitle: 'クラブ降格・解任',
    clubRelegatedDesc: '理事会により契約解除となりました。最終スコア:',
    tryAgainBtn: '再挑戦する',
    changeClubBtn: 'クラブ変更／メインメニュー',
    dynastyChampionsTitle: '王朝チャンピオン達成！',
    dynastyChampionsDesc: '見事クラブを栄光の頂点へ導きました！スコア:',
    playAgainBtn: '新シーズンを遊ぶ',
    selectAnotherClubBtn: '別のクラブを選ぶ',
    settingsHeader: 'ゲーム設定＆50セーブプロファイル',
    tabSaveProfiles: 'セーブ管理',
    tabAudioMixer: '音量＆実況ボイス',
    tabGameplay: '試合＆ゲーム設定',
    tabLangAtlas: '言語＆世界図鑑',
    bgmVolumeLabel: 'BGM音量 (0%–100%)',
    sfxVolumeLabel: 'スタジアム効果音 (SFX)',
    voiceVolumeLabel: '実況ボイス音量',
    externalMusic15: '低音量 (15%・外部音楽モード)',
    matchDurationLabel: '試合時間設定',
    quickSaveProfile: '現在のプロファイルを即時セーブ',
    browseWorldAtlas: '214カ国ワールドアトラスを開く',
    resetCurrentProfile: '現在のセーブ枠のみ初期化 (0 CR)',
    selectLangHeader: '表示言語＆実況スタイルを選択',
    selectLangSub: '全22言語リアルタイムUI翻訳＆実況トーン対応',
    advisorSubheader: 'クラブ戦術＆予算AI参謀 • リアルタイム診断',
    advisorTitle: 'クラブ参謀ディレクター',
    freeCrReady: '無料CR受取可能！',
    instantTopicsLabel: 'ワンタップ戦略＆予算相談トピック:',
    chipBestCr: '今の所持CRの最適な使い道',
    chipSquadChar: '選手＆スカッド強化プラン',
    chipStadiumRoi: 'スタジアム＆施設の投資効率',
    chipMascot: 'マスコット採用・進化の助言',
    chipSponsorFastCr: 'スポンサー契約＆高速CR稼ぎ',
    chipBeatRival: '次の対戦相手の攻略法',
    chipLegendTips: 'レジェンド育成のコツ',
    advisorPlaceholder:
      'AI参謀に質問：今のCRで何を強化すべき？選手、スタジアム、マスコット、スポンサー？',
    advisorSubmitBtn: '相談する',
    youLabel: 'あなた',
    advisorBadgeLive: 'リアルタイム戦力＆財務ブリーフィング',
    advisorOnlineHeadline: 'クラブ戦術＆予算アシスタント稼働中',
  }),

  ko: makeLangDict({
    globalEdition: '글로벌 에디션',
    advisor: '어드바이저',
    askAdvisor: '조언 구하기',
    fullscreen: '전체화면',
    exitFullscreen: '전체화면 종료',
    jukebox: '주크박스',
    profiles: '프로필',
    settings: '설정',
    help: '도움말',
    language: '언어',
    mainMenu: '메인 메뉴',
    prevMode: '이전 모드',
    nextMode: '다음 모드',
    prev: '이전',
    next: '다음',
    close: '닫기',
    vs: 'VS',
    kickOff: '킥오프',
    kickOffMatch: '경기 킥오프!',
    instantSim: '즉시 시뮬',
    peekPitch: '경기장 보기',
    readiness: '전력 분석',
    teamsAndCups: '팀 & 대회 선택',
    bounty: '미션',
    competitiveMode: '경쟁 모드 (1x–3.5x)',
    casualMode: '캐주얼 모드',
    officialThemeSong: '공식 테마곡',
    mode01: '01. 스쿼드 & 선발 XI',
    mode02: '02. 전술 & 시스템',
    mode03: '03. 훈련 센터',
    mode04: '04. 이적 & 유스',
    mode05: '05. 경기장 & 시설',
    mode06: '06. 라커룸 & 장비',
    mode07: '07. 골 세리머니',
    mode08: '08. 주크박스',
    mode09: '09. 토너먼트 (24)',
    mode10: '10. 소셜 & 미디어',
    mode11: '11. 클럽 마스코트',
    mode12: '12. 비컴 어 레전드',
    mode13: '13. 스폰서 & 이사회',
    mode14: '14. 월드 아틀라스',
    mode15: '15. 트로피 박물관',
    mode16: '16. 커리어 패스포트',
    readinessTitle: '경기 전 전술 준비도 종합 분석',
    battleOvr: '실전 OVR',
    tab9Pillars: '9대 핵심 전력 라이브',
    tabClashStage: '감독 & 주장 맞대결 스테이지',
    bridgeMultiplier: '전술 배율',
    autoTacticBtn: '1클릭 수석코치 카운터 전술 (+18% 우위)',
    customizeSquadBtn: '스쿼드 & 플레이스타일 편집',
    returnToMenu: '메뉴로 돌아가기',
    lockInKickOff: '확정 및 경기 킥오프!',
    readinessFooterTip:
      '위의 9가지 실시간 애니메이션 카드를 탭하면 킥오프 전에 해당 모드로 바로 이동합니다!',
    clickCardToCustomize: '탭하여 편집',
    clashStageHeadline: '선수단 터널 입장 & 전술 맞대결',
    homeSide: '홈 클럽',
    rivalSide: '상대 클럽',
    tacticalEdge: '+18% 완벽 카운터 우위',
    balancedClash: '팽팽한 전술 균형',
    counteredAlert: '전술 상성 열세',
    layer01Title: '스쿼드, 포지션 숙련도 & 체력',
    layer02Title: '전술 상성 & 세부 슬라이더',
    layer03Title: '경기 전 집중 훈련 효과',
    layer04Title: '유스 원더키드 & 조직력',
    layer05Title: '경기장 & 4대 클럽 시설',
    layer06Title: '장비 기어 & 유니폼 오라',
    layer11Title: '수호 마스코트 버프',
    layer12Title: '나만의 레전드 스타',
    layer1013Title: '미디어 신경전 & 스폰서',
    callPass: '패스 요청',
    encourage: '격려하기',
    demandMore: '공격 독려',
    tightenUp: '수비 강화',
    sub: '교체',
    replay: '리플레이',
    heatmap: '히트맵',
    options: '옵션',
    shootoutTitle: '승부차기 (PENALTY SHOOTOUT)',
    round: '라운드',
    yourShot: '나의 슛 차례',
    yourGkDive: '골키퍼 다이빙 차례',
    aimLeft: '왼쪽 조준',
    center: '중앙',
    aimRight: '오른쪽 조준',
    lockAim: '조준 확정',
    executeKickDive: '슛 / 다이빙 실행!',
    halftimeBadge: "45' 하프타임 라커룸",
    halftimeTalkTitle: '감독 하프타임 라커룸 토크',
    deliverBtn: '전달하기',
    fullTimeReport: '경기 종료 공식 중계 리포트',
    slide1Stats: '1. 경기 기록 & 득점 타임라인',
    slide2Credits: '2. 상금 CR & 스폰서 정산',
    slide3Motm: '3. 경기 MVP & 커리어 XP',
    matchStatsHeader: '풀타임 공식 매치 통계 (12개 지표)',
    stat1Possession: '1. 볼 점유율 (%)',
    stat2Xg: '2. 기대 득점 (xG)',
    stat3Shots: '3. 전체 슈팅',
    stat4OnTarget: '4. 유효 슈팅',
    stat5BigChances: '5. 결정적 찬스',
    stat6PassesAcc: '6. 패스 성공 & 정확도 %',
    stat7Tackles: '7. 태클 & 인터셉트',
    stat8Saves: '8. 골키퍼 선방',
    stat9Corners: '9. 코너킥 & 세트피스',
    stat10Fouls: '10. 파울 & 오프사이드',
    stat11Distance: '11. 활동량 (km)',
    stat12Stamina: '12. 평균 잔여 체력 (%)',
    motmBadge: '공식 경기 최우수 선수 (MOM)',
    settingsHeader: '게임 설정 & 50개 세이브 프로필',
    selectLangHeader: '언어 및 중계 스타일 선택',
    advisorTitle: '클럽 전략 어드바이저',
    chipBestCr: '현재 보유 CR 최적 투자처',
    chipSquadChar: '선수단 & 캐릭터 강화',
    chipStadiumRoi: '경기장 & 시설 투자 효율',
    chipMascot: '마스코트 입양/진화 조언',
    chipSponsorFastCr: '최고 스폰서 & 빠른 CR 획득',
    chipBeatRival: '다음 상대 필승 공략법',
    chipLegendTips: '레전드 99 OVR 육성 팁',
    advisorPlaceholder: '어드바이저에게 질문하세요: 현재 CR로 무엇부터 업그레이드할까요?',
    advisorSubmitBtn: '질문하기',
    youLabel: '나',
  }),

  zh: makeLangDict({
    globalEdition: '全球旗舰版',
    advisor: '俱乐部顾问',
    askAdvisor: '咨询顾问',
    fullscreen: '全屏',
    exitFullscreen: '退出全屏',
    jukebox: '点唱机',
    profiles: '存档管理',
    settings: '设置',
    help: '指南',
    language: '语言',
    mainMenu: '主菜单',
    prevMode: '上一模式',
    nextMode: '下一模式',
    prev: '上一个',
    next: '下一个',
    close: '关闭',
    vs: '对阵',
    kickOff: '开球',
    kickOffMatch: '开球出战！',
    instantSim: '快速模拟',
    peekPitch: '查看球场',
    readiness: '赛前战力',
    teamsAndCups: '球队与杯赛',
    bounty: '赏金任务',
    competitiveMode: '竞技模式 (1x–3.5x)',
    casualMode: '轻松休闲模式',
    officialThemeSong: '官方主题曲',
    mode01: '01. 阵容与首发XI',
    mode02: '02. 战术与体系',
    mode03: '03. 训练基地',
    mode04: '04. 转会与青训',
    mode05: '05. 球场与设施',
    mode06: '06. 更衣室与装备',
    mode07: '07. 进球庆祝动作',
    mode08: '08. 球场音乐盒',
    mode09: '09. 锦标赛 (24)',
    mode10: '10. 社媒与发布会',
    mode11: '11. 俱乐部吉祥物',
    mode12: '12. 一球成名生涯',
    mode13: '13. 赞助商与董事会',
    mode14: '14. 世界214队图鉴',
    mode15: '15. 荣誉室与奖杯',
    mode16: '16. 生涯护照存档',
    unitPlayers: '名球员',
    unitSystems: '套体系',
    unitDrills: '项训练',
    unitDrill: '训练',
    unitStars: '球星',
    unitYouth: '新星',
    unitTier: '级',
    unitStyles: '款造型',
    unitGear: '件装备',
    unitDances: '种庆祝',
    unitSongs: '首金曲',
    unitTeams: '支球队',
    unitFans: '粉丝',
    unitBrands: '家品牌',
    unitNations: '国家队',
    unitCups: '座奖杯',
    unitClaim: '可领',
    unitSlot: '存档',
    readinessTitle: '赛前战术准备度全景分析',
    battleOvr: '实战总评',
    tab9Pillars: '9大支柱实时动画',
    tabClashStage: '主帅与队长赛前交锋舞台',
    bridgeMultiplier: '战术加成倍率',
    autoTacticBtn: '一键助教克制战术 (+18%克制优势)',
    customizeSquadBtn: '调整首发与比赛风格',
    returnToMenu: '返回菜单',
    lockInKickOff: '锁定战术并立即开球！',
    readinessFooterTip: '点击上方任意一张实时动画准备度卡片，即可在开球前直达对应模式微调！',
    clickCardToCustomize: '点击调整',
    clashStageHeadline: '球员通道出场与主帅战术交锋舞台',
    homeSide: '主场俱乐部',
    rivalSide: '本轮对手',
    tacticalEdge: '+18% 完美战术克制',
    balancedClash: '势均力敌博弈',
    counteredAlert: '战术被克制提醒',
    layer01Title: '阵容、位置熟练度与体能',
    layer02Title: '战术克制与专业滑块',
    layer03Title: '赛前激活训练项目',
    layer04Title: '青训神童与团队默契',
    layer05Title: '球场等级与4大设施侧翼',
    layer06Title: '更衣室装备与球衣光环',
    layer11Title: '俱乐部守护吉祥物',
    layer12Title: '自建传奇球星状态',
    layer1013Title: '赛前狠话Buff与赞助商',
    callPass: '要球传我',
    encourage: '鼓舞全队',
    demandMore: '全线压上',
    tightenUp: '稳固防守',
    sub: '换人',
    replay: '回放',
    heatmap: '热力图',
    options: '选项',
    shootoutTitle: '点球大战',
    round: '第轮',
    yourShot: '你的主罚',
    yourGkDive: '你的门将扑救',
    aimLeft: '瞄准左路',
    center: '中路',
    aimRight: '瞄准右路',
    lockAim: '锁定方向',
    executeKickDive: '射门 / 飞身扑救！',
    halftimeBadge: "45' 中场更衣室训话",
    halftimeTalkTitle: '主教练中场战术动员',
    deliverBtn: '下达指令',
    fullTimeReport: '全场结束官方转播战报',
    slide1Stats: '1. 全场技术统计与进球',
    slide2Credits: '2. 奖金CR与赞助收益',
    slide3Motm: '3. 全场最佳球员与经验',
    matchStatsHeader: '全场12项核心转播技术统计',
    stat1Possession: '1. 控球率 (%)',
    stat2Xg: '2. 预期进球 (xG)',
    stat3Shots: '3. 总射门次数',
    stat4OnTarget: '4. 射正球门次数',
    stat5BigChances: '5. 绝佳进球机会',
    stat6PassesAcc: '6. 成功传球与准确率 %',
    stat7Tackles: '7. 抢断与拦截次数',
    stat8Saves: '8. 门将神勇扑救',
    stat9Corners: '9. 角球与定位球',
    stat10Fouls: '10. 犯规与越位',
    stat11Distance: '11. 全队跑动距离 (km)',
    stat12Stamina: '12. 平均剩余体能 (%)',
    motmBadge: '官方全场最佳球员 (MOTM)',
    settingsHeader: '游戏设置与50个独立存档管理',
    selectLangHeader: '选择界面语言与解说风格',
    advisorTitle: '俱乐部首席顾问',
    chipBestCr: '当前CR最高性价比投资方案',
    chipSquadChar: '升级球员与首发阵容',
    chipStadiumRoi: '球场与设施收益分析',
    chipMascot: '吉祥物领养与进化建议',
    chipSponsorFastCr: '最佳赞助商与快速赚CR',
    chipBeatRival: '如何击败下一场对手',
    chipLegendTips: '一球成名冲99总评技巧',
    advisorPlaceholder: '向俱乐部顾问提问：我的CR现在该升级阵容、球场、吉祥物还是签赞助商？',
    advisorSubmitBtn: '提问顾问',
    youLabel: '你',
  }),

  ar: makeLangDict({
    globalEdition: 'النسخة العالمية',
    advisor: 'المستشار',
    askAdvisor: 'اسأل المستشار',
    fullscreen: 'ملء الشاشة',
    exitFullscreen: 'إنهاء الملء',
    jukebox: 'الموسيقى',
    profiles: 'الملفات',
    settings: 'الإعدادات',
    help: 'مساعدة',
    language: 'اللغة',
    mainMenu: 'القائمة الرئيسية',
    prevMode: 'الوضع السابق',
    nextMode: 'الوضع التالي',
    prev: 'السابق',
    next: 'التالي',
    close: 'إغلاق',
    vs: 'ضد',
    kickOff: 'انطلاق',
    kickOffMatch: 'انطلاق المباراة!',
    instantSim: 'محاكاة فورية',
    peekPitch: 'معاينة الملعب',
    readiness: 'الجاهزية',
    teamsAndCups: 'الفرق والبطولات',
    bounty: 'مهمة',
    competitiveMode: 'تنافسي (1x–3.5x)',
    casualMode: 'لعب مريح',
    officialThemeSong: 'الأغنية الرسمية',
    mode01: '01. التشكيلة والأساسيين',
    mode02: '02. التكتيكات',
    mode03: '03. التدريبات',
    mode04: '04. الانتقالات',
    mode05: '05. الملعب والمرافق',
    mode06: '06. غرفة الملابس',
    mode07: '07. الاحتفالات',
    mode08: '08. صندوق الموسيقى',
    mode09: '09. البطولات (24)',
    mode10: '10. التواصل والإعلام',
    mode11: '11. تميمة النادي',
    mode12: '12. مسيرة الأسطورة',
    mode13: '13. الرعاة ومجلس الإدارة',
    mode14: '14. أطلس العالم',
    mode15: '15. خزانة الكؤوس',
    mode16: '16. جواز الحفظ',
    readinessTitle: 'الجاهزية التكتيكية قبل المباراة',
    battleOvr: 'قوة المعركة',
    tab9Pillars: 'الركائز الـ9 الحية',
    tabClashStage: 'منصة المواجهة التكتيكية',
    autoTacticBtn: 'تكتيك مضاد تلقائي (+18% أفضلية)',
    customizeSquadBtn: 'تخصيص التشكيلة والمهارات',
    returnToMenu: 'العودة للقائمة',
    lockInKickOff: 'اعتماد الخطة وانطلاق اللقاء!',
    clashStageHeadline: 'نفق اللاعبين والمواجهة التكتيكية المباشرة',
    callPass: 'اطلب تمريرة',
    encourage: 'تشجيع',
    demandMore: 'ضغط هجومي',
    tightenUp: 'تأمين دفاعي',
    sub: 'تبديل',
    replay: 'إعادة',
    heatmap: 'خريطة حرارية',
    options: 'خيارات',
    shootoutTitle: 'ركلات الترجيح',
    fullTimeReport: 'التقرير الرسمي لنهاية المباراة',
    slide1Stats: '1. إحصائيات اللقاء والأهداف',
    slide2Credits: '2. جوائز CR والرعاة',
    slide3Motm: '3. رجل المباراة ونقاط الخبرة',
    matchStatsHeader: 'إحصائيات البث التلفزيوني الكاملة',
    stat1Possession: '1. الاستحواذ على الكرة (%)',
    stat2Xg: '2. الأهداف المتوقعة (xG)',
    stat3Shots: '3. إجمالي التسديدات',
    stat4OnTarget: '4. تسديدات على المرمى',
    stat5BigChances: '5. فرص محققة',
    stat6PassesAcc: '6. التمريرات والدقة %',
    stat7Tackles: '7. افتكاك واعتراض الكرة',
    stat8Saves: '8. تصديات حارس المرمى',
    stat9Corners: '9. الركنيات والكرات الثابتة',
    stat10Fouls: '10. الأخطاء والتسلل',
    stat11Distance: '11. المسافة المقطوعة (كم)',
    stat12Stamina: '12. متوسط اللياقة المتبقية (%)',
    motmBadge: 'رجل المباراة الرسمي',
    settingsHeader: 'إعدادات اللعبة و50 ملف حفظ',
    selectLangHeader: 'اختر اللغة وأسلوب التعليق',
    advisorTitle: 'مستشار النادي التكتيكي',
    chipBestCr: 'أفضل استثمار لرصيدي الآن',
    chipSquadChar: 'تطوير الفريق واللاعبين',
    chipStadiumRoi: 'عائد الملعب والمرافق',
    chipMascot: 'نصائح تميمة النادي',
    chipSponsorFastCr: 'أفضل الرعاة وكسب CR سريع',
    chipBeatRival: 'كيف أهزم الخصم القادم',
    chipLegendTips: 'نصائح مسيرة الأسطورة',
    advisorSubmitBtn: 'اسأل',
    youLabel: 'أنت',
  }),

  hi: makeLangDict({
    globalEdition: 'ग्लोबल एडिशन',
    advisor: 'सलाहकार',
    askAdvisor: 'सलाहकार से पूछें',
    fullscreen: 'फ़ुलस्क्रीन',
    exitFullscreen: 'फ़ुलस्क्रीन बंद',
    jukebox: 'जूकबॉक्स',
    profiles: 'प्रोफ़ाइल',
    settings: 'सेटिंग्स',
    help: 'मदद',
    language: 'भाषा',
    mainMenu: 'मुख्य मेनू',
    prevMode: 'पिछला मोड',
    nextMode: 'अगला मोड',
    prev: 'पिछला',
    next: 'अगला',
    close: 'बंद करें',
    vs: 'बनाम',
    kickOff: 'किक-ऑफ़',
    kickOffMatch: 'मैच शुरू करें!',
    instantSim: 'तुरंत सिम',
    peekPitch: 'मैदान देखें',
    readiness: 'तैयारी',
    teamsAndCups: 'टीमें और कप',
    bounty: 'चुनौती',
    competitiveMode: 'प्रतिस्पर्धी (1x–3.5x)',
    casualMode: 'तनाव-मुक्त कैज़ुअल',
    mode01: '01. स्क्वाड और XI',
    mode02: '02. रणनीति',
    mode03: '03. ट्रेनिंग',
    mode04: '04. ट्रांसफ़र',
    mode05: '05. स्टेडियम',
    mode06: '06. लॉकर रूम',
    mode07: '07. जश्न (100)',
    mode08: '08. जूकबॉक्स',
    mode09: '09. टूर्नामेंट',
    mode10: '10. सोशल स्टूडियो',
    mode11: '11. क्लब शुभंकर',
    mode12: '12. लीजेंड करियर',
    mode13: '13. स्पॉन्सर',
    mode14: '14. वर्ल्ड एटलस',
    mode15: '15. ट्रॉफ़ी हॉल',
    mode16: '16. करियर पासपोर्ट',
    readinessTitle: 'प्री-मैच रणनीतिक तैयारी विश्लेषण',
    tab9Pillars: '9 लाइव तैयारी कार्ड',
    tabClashStage: 'हेड-टू-हेड क्लैश स्टेज',
    autoTacticBtn: '1-क्लिक असिस्टेंट काउंटर रणनीति (+18%)',
    customizeSquadBtn: 'स्क्वाड और प्लेस्टाइल बदलें',
    returnToMenu: 'मेनू पर लौटें',
    lockInKickOff: 'तैयारी लॉक करें और मैच शुरू करें!',
    callPass: 'पास मांगें',
    encourage: 'हौसला बढ़ाएं',
    demandMore: 'तेज़ हमला',
    tightenUp: 'रक्षा मज़बूत',
    sub: 'बदलाव',
    replay: 'रीप्ले',
    heatmap: 'हीटमैप',
    options: 'विकल्प',
    shootoutTitle: 'पेनल्टी शूटआउट',
    fullTimeReport: 'फ़ुल-टाइम ब्रॉडकास्ट रिपोर्ट',
    slide1Stats: '1. मैच आँकड़े और गोल',
    slide2Credits: '2. इनाम CR और स्पॉन्सर',
    slide3Motm: '3. मैन ऑफ़ द मैच और XP',
    matchStatsHeader: 'फ़ुल-टाइम मैच आँकड़े (12 श्रेणियाँ)',
    stat1Possession: '1. बॉल पज़ेशन (%)',
    stat2Xg: '2. संभावित गोल (xG)',
    stat3Shots: '3. कुल शॉट्स',
    stat4OnTarget: '4. टारगेट पर शॉट्स',
    stat5BigChances: '5. बड़े मौके',
    stat6PassesAcc: '6. पास और सटीकता %',
    stat7Tackles: '7. टैकल और इंटरसेप्शन',
    stat8Saves: '8. गोलकीपर बचाव',
    stat9Corners: '9. कॉर्नर और सेट-पीस',
    stat10Fouls: '10. फ़ाउल और ऑफ़साइड',
    stat11Distance: '11. तय दूरी (km)',
    stat12Stamina: '12. औसत शेष स्टैमिना (%)',
    settingsHeader: 'गेम सेटिंग्स और 50 सेव प्रोफ़ाइल',
    selectLangHeader: 'भाषा और कमेंट्री शैली चुनें',
    advisorTitle: 'क्लब रणनीतिक सलाहकार',
    chipBestCr: 'मेरे CR का सर्वोत्तम उपयोग',
    chipBeatRival: 'अगले प्रतिद्वंद्वी को कैसे हराएं',
    advisorSubmitBtn: 'पूछें',
    youLabel: 'आप',
  }),

  ru: makeLangDict({
    globalEdition: 'МИРОВОЕ ИЗДАНИЕ',
    advisor: 'Советник',
    askAdvisor: 'Спросить Советника',
    fullscreen: 'Полный Экран',
    exitFullscreen: 'Оконный Режим',
    jukebox: 'Музыка',
    profiles: 'Профили',
    settings: 'Настройки',
    help: 'Помощь',
    language: 'Язык',
    mainMenu: 'Главное Меню',
    prevMode: 'Пред. Режим',
    nextMode: 'След. Режим',
    prev: 'НАЗАД',
    next: 'ДАЛЕЕ',
    close: 'Закрыть',
    kickOff: 'Начать',
    kickOffMatch: 'НАЧАТЬ МАТЧ!',
    instantSim: 'Быстрая Сим.',
    peekPitch: 'Обзор Поля',
    readiness: 'Готовность',
    teamsAndCups: 'Клубы и Кубки',
    bounty: 'Задание',
    competitiveMode: 'Соревноват. (1x–3.5x)',
    casualMode: 'Казуальный Режим',
    mode01: '01. СОСТАВ И XI',
    mode02: '02. ТАКТИКА',
    mode03: '03. ТРЕНИРОВКИ',
    mode04: '04. ТРАНСФЕРЫ',
    mode05: '05. СТАДИОН',
    mode06: '06. РАЗДЕВАЛКА',
    mode07: '07. ПРАЗДНОВАНИЯ',
    mode08: '08. МУЗЫКА СТАДИОНА',
    mode09: '09. ТУРНИРЫ (24)',
    mode10: '10. СОЦСЕТИ И ПРЕССА',
    mode11: '11. ТАЛИСМАН КЛУБА',
    mode12: '12. СТАНЬ ЛЕГЕНДОЙ',
    mode13: '13. СПОНСОРЫ',
    mode14: '14. АТЛАС МИРА',
    mode15: '15. ЗАЛ ТРОФЕЕВ',
    mode16: '16. ПАСПОРТ КАРЬЕРЫ',
    readinessTitle: 'ПРЕДМАТЧЕВАЯ ТАКТИЧЕСКАЯ ГОТОВНОСТЬ',
    tab9Pillars: '9 Факторов Готовности',
    tabClashStage: 'Сцена Дуэли Команд',
    autoTacticBtn: 'Авто-Контртактика Ассистента (+18%)',
    customizeSquadBtn: 'Настроить Состав и Стили',
    returnToMenu: 'В Меню',
    lockInKickOff: 'ПОДТВЕРДИТЬ И НАЧАТЬ МАТЧ',
    callPass: 'Пас Мне',
    encourage: 'Подбодрить',
    demandMore: 'В Атаку',
    tightenUp: 'В Оборону',
    sub: 'Замена',
    replay: 'Повтор',
    heatmap: 'Теплокарта',
    options: 'Опции',
    shootoutTitle: 'СЕРИЯ ПЕНАЛЬТИ',
    fullTimeReport: 'ИТОГОВЫЙ ОТЧЕТ О МАТЧЕ',
    slide1Stats: '1. Статистика и Голы',
    slide2Credits: '2. Призовые CR и Спонсоры',
    slide3Motm: '3. Игрок Матча и Опыт',
    matchStatsHeader: 'ПОЛНАЯ СТАТИСТИКА МАТЧА (12 ПОКАЗАТЕЛЕЙ)',
    stat1Possession: '1. Владение мячом (%)',
    stat2Xg: '2. Ожидаемые голы (xG)',
    stat3Shots: '3. Всего ударов',
    stat4OnTarget: '4. Удары в створ',
    stat5BigChances: '5. Голевые моменты',
    stat6PassesAcc: '6. Передачи и точность %',
    stat7Tackles: '7. Отборы и перехваты',
    stat8Saves: '8. Сейвы вратаря',
    stat9Corners: '9. Угловые и стандарты',
    stat10Fouls: '10. Фолы и офсайды',
    stat11Distance: '11. Пробег команды (км)',
    stat12Stamina: '12. Средний остаток сил (%)',
    settingsHeader: 'НАСТРОЙКИ И 50 ПРОФИЛЕЙ СОХРАНЕНИЯ',
    selectLangHeader: 'ВЫБЕРИТЕ ЯЗЫК И СТИЛЬ КОММЕНТАРИЕВ',
    advisorTitle: 'Тактический Советник',
    chipBestCr: 'Лучшее вложение моих CR',
    chipBeatRival: 'Как обыграть соперника',
    advisorSubmitBtn: 'Спросить',
    youLabel: 'Вы',
  }),

  tr: makeLangDict({
    globalEdition: 'KÜRESEL SÜRÜM',
    advisor: 'Danışman',
    askAdvisor: 'Danışmana Sor',
    fullscreen: 'Tam Ekran',
    exitFullscreen: 'Tam Ekrandan Çık',
    jukebox: 'Müzik Kutusu',
    profiles: 'Profiller',
    settings: 'Ayarlar',
    help: 'Yardım',
    language: 'Dil',
    mainMenu: 'Ana Menü',
    prevMode: 'Önceki Mod',
    nextMode: 'Sonraki Mod',
    prev: 'ÖNCEKİ',
    next: 'SONRAKİ',
    close: 'Kapat',
    kickOff: 'Santra',
    kickOffMatch: 'MAÇA BAŞLA!',
    instantSim: 'Hızlı Simüle',
    peekPitch: 'Sahayı Gör',
    readiness: 'Hazırlık',
    teamsAndCups: 'Takımlar & Kupalar',
    bounty: 'Görev',
    competitiveMode: 'Rekabetçi (1x–3.5x)',
    casualMode: 'Rahat Mod',
    mode01: '01. KADRO & İLK 11',
    mode02: '02. TAKTİKLER',
    mode03: '03. ANTRENMAN',
    mode04: '04. TRANSFERLER',
    mode05: '05. STADYUM',
    mode06: '06. SOYUNMA ODASI',
    mode07: '07. GOL SEVİNÇLERİ',
    mode08: '08. MÜZİK KUTUSU',
    mode09: '09. TURNUVALAR',
    mode10: '10. SOSYAL MEDYA',
    mode11: '11. KULÜP MASKOTU',
    mode12: '12. EFSANE KARİYER',
    mode13: '13. SPONSORLAR',
    mode14: '14. DÜNYA ATLASI',
    mode15: '15. KUPA MÜZESİ',
    mode16: '16. KARİYER PASAPORTU',
    readinessTitle: 'MAÇ ÖNCESİ TAKTİK HAZIRLIK ANALİZİ',
    tab9Pillars: '9 Canlı Hazırlık Kartı',
    tabClashStage: 'Kafa Kafaya Taktik Sahnesi',
    autoTacticBtn: '1-Tık Asistan Karşı-Taktik (+%18 Üstünlük)',
    customizeSquadBtn: 'Kadroyu & Oyun Tarzını Düzenle',
    returnToMenu: 'Menüye Dön',
    lockInKickOff: 'ONAYLA VE MAÇA BAŞLA!',
    callPass: 'Pas İste',
    encourage: 'Motive Et',
    demandMore: 'Hücum Bas',
    tightenUp: 'Savunmayı Kapat',
    sub: 'Değişiklik',
    replay: 'Tekrar',
    heatmap: 'Isı Haritası',
    options: 'Seçenekler',
    shootoutTitle: 'PENALTI ATIŞLARI',
    fullTimeReport: 'MAÇ SONU YAYIN RAPORU',
    slide1Stats: '1. Maç İstatistikleri & Goller',
    slide2Credits: '2. Ödül CR & Sponsorlar',
    slide3Motm: '3. Maçın Adamı & XP',
    matchStatsHeader: 'MAÇ SONU RESMİ İSTATİSTİKLERİ',
    stat1Possession: '1. Topa Sahip Olma (%)',
    stat2Xg: '2. Gol Beklentisi (xG)',
    stat3Shots: '3. Toplam Şut',
    stat4OnTarget: '4. İsabetli Şut',
    stat5BigChances: '5. Net Gol Pozisyonu',
    stat6PassesAcc: '6. Pas & İsabet %',
    stat7Tackles: '7. Top Çalma & Pas Arası',
    stat8Saves: '8. Kaleci Kurtarışı',
    stat9Corners: '9. Korner & Duran Top',
    stat10Fouls: '10. Faul & Ofsayt',
    stat11Distance: '11. Koşu Mesafesi (km)',
    stat12Stamina: '12. Ort. Kalan Kondisyon (%)',
    settingsHeader: 'OYUN AYARLARI VE 50 KAYIT PROFİLİ',
    selectLangHeader: 'DİL VE SPİKER TARZINI SEÇİN',
    advisorTitle: 'Kulüp Danışmanı',
    chipBestCr: 'CR Bütçemi En İyi Nasıl Kullanırım?',
    chipBeatRival: 'Sıradaki Rakibi Nasıl Yenerim?',
    advisorSubmitBtn: 'Sor',
    youLabel: 'Sen',
  }),

  id: makeLangDict({
    globalEdition: 'EDISI GLOBAL',
    advisor: 'Penasihat',
    askAdvisor: 'Tanya Penasihat',
    fullscreen: 'Layar Penuh',
    exitFullscreen: 'Keluar Penuh',
    jukebox: 'Musik Stadion',
    profiles: 'Profil',
    settings: 'Pengaturan',
    help: 'Panduan',
    language: 'Bahasa',
    mainMenu: 'Menu Utama',
    prevMode: 'Mode Sblm',
    nextMode: 'Mode Lanjut',
    prev: 'SBLM',
    next: 'LANJUT',
    close: 'Tutup',
    kickOff: 'Kick Off',
    kickOffMatch: 'MULAI PERTANDINGAN!',
    instantSim: 'Simulasi Cepat',
    peekPitch: 'Lihat Lapangan',
    readiness: 'Kesiapan',
    teamsAndCups: 'Tim & Piala',
    bounty: 'Misi',
    competitiveMode: 'Kompetitif (1x–3.5x)',
    casualMode: 'Santai Tanpa Stres',
    mode01: '01. SKUAD & XI',
    mode02: '02. TAKTIK',
    mode03: '03. LATIHAN',
    mode04: '04. TRANSFER',
    mode05: '05. STADION',
    mode06: '06. RUANG GANTI',
    mode07: '07. SELEBRASI',
    mode08: '08. JUKEBOX',
    mode09: '09. TURNAMEN',
    mode10: '10. MEDIA SOSIAL',
    mode11: '11. MASKOT KLUB',
    mode12: '12. KARIER LEGENDA',
    mode13: '13. SPONSOR',
    mode14: '14. ATLAS DUNIA',
    mode15: '15. RUANG TROFI',
    mode16: '16. PASPOR KARIER',
    readinessTitle: 'KESIAPAN TAKTIK PRA-PERTANDINGAN',
    tab9Pillars: '9 Pilar Kesiapan Live',
    tabClashStage: 'Panggung Duel Taktik',
    autoTacticBtn: '1-Klik Taktik Counter Asisten (+18%)',
    customizeSquadBtn: 'Atur Skuad & PlayStyles',
    returnToMenu: 'Kembali ke Menu',
    lockInKickOff: 'KUNCI TAKTIK & KICK OFF!',
    callPass: 'Minta Umpan',
    encourage: 'Semangati',
    demandMore: 'Tekan Terus',
    tightenUp: 'Rapatkan Bek',
    sub: 'Ganti',
    replay: 'Replay',
    heatmap: 'Peta Panas',
    options: 'Opsi',
    shootoutTitle: 'ADU PENALTI',
    fullTimeReport: 'LAPORAN AKHIR PERTANDINGAN',
    slide1Stats: '1. Statistik & Gol',
    slide2Credits: '2. Hadiah CR & Sponsor',
    slide3Motm: '3. Pemain Terbaik & XP',
    matchStatsHeader: 'STATISTIK RESMI PERTANDINGAN (12 METRIK)',
    stat1Possession: '1. Penguasaan Bola (%)',
    stat2Xg: '2. Ekspektasi Gol (xG)',
    stat3Shots: '3. Total Tembakan',
    stat4OnTarget: '4. Tembakan Tepat Sasaran',
    stat5BigChances: '5. Peluang Emas',
    stat6PassesAcc: '6. Umpan & Akurasi %',
    stat7Tackles: '7. Tekel & Intersep',
    stat8Saves: '8. Penyelamatan Kiper',
    stat9Corners: '9. Sepak Pojok & Bola Mati',
    stat10Fouls: '10. Pelanggaran & Offside',
    stat11Distance: '11. Jarak Tempuh (km)',
    stat12Stamina: '12. Rata-rata Sisa Stamina (%)',
    settingsHeader: 'PENGATURAN & 50 PROFIL SIMPANAN',
    selectLangHeader: 'PILIH BAHASA & GAYA KOMENTATOR',
    advisorTitle: 'Direktur Penasihat Klub',
    chipBestCr: 'Rekomendasi Terbaik CR Saya',
    chipBeatRival: 'Cara Kalahkan Lawan Berikutnya',
    advisorSubmitBtn: 'Tanya',
    youLabel: 'Anda',
  }),

  th: makeLangDict({
    globalEdition: 'เวอร์ชันระดับโลก',
    advisor: 'ที่ปรึกษา',
    askAdvisor: 'ถามที่ปรึกษา',
    fullscreen: 'เต็มจอ',
    exitFullscreen: 'ออกเต็มจอ',
    jukebox: 'ตู้เพลงสนาม',
    profiles: 'โปรไฟล์',
    settings: 'ตั้งค่า',
    help: 'วิธีเล่น',
    language: 'ภาษา',
    mainMenu: 'เมนูหลัก',
    prevMode: 'โหมดก่อนหน้า',
    nextMode: 'โหมดถัดไป',
    prev: 'ก่อนหน้า',
    next: 'ถัดไป',
    close: 'ปิด',
    kickOff: 'เริ่มแข่ง',
    kickOffMatch: 'เริ่มการแข่งขัน!',
    instantSim: 'จำลองผลทันที',
    peekPitch: 'ดูสนาม',
    readiness: 'ความพร้อม',
    teamsAndCups: 'ทีม & ถ้วยรางวัล',
    bounty: 'ภารกิจ',
    competitiveMode: 'โหมดแข่งขัน (1x–3.5x)',
    casualMode: 'โหมดชิลล์ไม่เครียด',
    mode01: '01. ขุมกำลัง & 11 ตัวจริง',
    mode02: '02. แท็กติก',
    mode03: '03. สนามซ้อม',
    mode04: '04. ตลาดซื้อขาย',
    mode05: '05. สนามแข่งขัน',
    mode06: '06. ห้องแต่งตัว',
    mode07: '07. ท่าดีใจยิงประตู',
    mode08: '08. ตู้เพลงสเตเดียม',
    mode09: '09. ทัวร์นาเมนต์',
    mode10: '10. โซเชียลมีเดีย',
    mode11: '11. มาสคอตสโมสร',
    mode12: '12. ตำนานลูกหนัง',
    mode13: '13. สปอนเซอร์',
    mode14: '14. แผนที่ 214 ชาติ',
    mode15: '15. ตู้โชว์ถ้วยรางวัล',
    mode16: '16. พาสปอร์ตเซฟเกม',
    readinessTitle: 'วิเคราะห์ความพร้อมแท็กติกก่อนเกม',
    tab9Pillars: '9 เสาหลักความพร้อม (สด)',
    tabClashStage: 'เวทีประชันแท็กติกตัวต่อตัว',
    autoTacticBtn: '1 คลิกผู้ช่วยจัดแผนแก้ทาง (+18%)',
    customizeSquadBtn: 'ปรับแต่งทีม & เพลย์สไตล์',
    returnToMenu: 'กลับเมนูหลัก',
    lockInKickOff: 'ยืนยันแผน & เริ่มการแข่งขัน!',
    callPass: 'ขอบอล',
    encourage: 'กระตุ้นทีม',
    demandMore: 'สั่งบุกแหลก',
    tightenUp: 'ขันเกมรับ',
    sub: 'เปลี่ยนตัว',
    replay: 'รีเพลย์',
    heatmap: 'ฮีตแมป',
    options: 'ตัวเลือก',
    shootoutTitle: 'ดวลจุดโทษตัดสิน',
    fullTimeReport: 'รายงานสรุปผลหลังจบเกม',
    slide1Stats: '1. สถิติเกม & ไทม์ไลน์ประตู',
    slide2Credits: '2. เงินรางวัล CR & สปอนเซอร์',
    slide3Motm: '3. แมนออฟเดอะแมตช์ & XP',
    matchStatsHeader: 'สถิติการแข่งขันอย่างเป็นทางการ (12 รายการ)',
    stat1Possession: '1. เปอร์เซ็นต์ครองบอล (%)',
    stat2Xg: '2. ประตูที่คาดหวัง (xG)',
    stat3Shots: '3. ยิงทั้งหมด',
    stat4OnTarget: '4. ยิงเข้ากรอบ',
    stat5BigChances: '5. โอกาสทอง',
    stat6PassesAcc: '6. ส่งบอลสำเร็จ & แม่นยำ %',
    stat7Tackles: '7. เข้าสกัด & ตัดบอล',
    stat8Saves: '8. ผู้รักษาประตูเซฟ',
    stat9Corners: '9. เตะมุม & ลูกตั้งเตะ',
    stat10Fouls: '10. ฟาวล์ & ล้ำหน้า',
    stat11Distance: '11. ระยะทางวิ่งรวม (กม.)',
    stat12Stamina: '12. ความฟิตเฉลี่ยคงเหลือ (%)',
    settingsHeader: 'ตั้งค่าเกม & 50 โปรไฟล์เซฟ',
    selectLangHeader: 'เลือกภาษา & สไตล์ผู้บรรยาย',
    advisorTitle: 'ผู้อำนวยการที่ปรึกษาสโมสร',
    chipBestCr: 'ใช้ CR อย่างไรให้คุ้มที่สุดตอนนี้',
    chipBeatRival: 'วิธีเอาชนะคู่แข่งนัดต่อไป',
    advisorSubmitBtn: 'ถามเลย',
    youLabel: 'คุณ',
  }),

  pl: makeLangDict({
    globalEdition: 'EDYCJA GLOBALNA',
    advisor: 'Doradca',
    askAdvisor: 'Zapytaj Doradcę',
    fullscreen: 'Pełny Ekran',
    exitFullscreen: 'Zamknij Ekran',
    jukebox: 'Szafa Grająca',
    profiles: 'Profile',
    settings: 'Ustawienia',
    help: 'Pomoc',
    language: 'Język',
    mainMenu: 'Menu Główne',
    prevMode: 'Poprz. Tryb',
    nextMode: 'Nast. Tryb',
    prev: 'POPRZ.',
    next: 'NAST.',
    close: 'Zamknij',
    kickOff: 'Rozpocznij',
    kickOffMatch: 'ROZPOCZNIJ MECZ!',
    instantSim: 'Szybka Sym.',
    peekPitch: 'Podgląd Boiska',
    readiness: 'Gotowość',
    teamsAndCups: 'Drużyny i Puchary',
    bounty: 'Wyzwanie',
    competitiveMode: 'Turniejowy (1x–3.5x)',
    casualMode: 'Relaks Bez Stresu',
    mode01: '01. SKŁAD I XI',
    mode02: '02. TAKTYKA',
    mode03: '03. TRENING',
    mode04: '04. TRANSFERY',
    mode05: '05. STADION',
    mode06: '06. SZATNIA',
    mode07: '07. CIESZYNKI',
    mode08: '08. MUZYKA',
    mode09: '09. TURNIEJE',
    mode10: '10. SOCIAL MEDIA',
    mode11: '11. MASKOTKA',
    mode12: '12. ZOSTAŃ LEGENDĄ',
    mode13: '13. SPONSORZY',
    mode14: '14. ATLAS ŚWIATA',
    mode15: '15. TROFEA',
    mode16: '16. PASZPORT',
    readinessTitle: 'PRZEDMECZOWA GOTOWOŚĆ TAKTYCZNA',
    tab9Pillars: '9 Filarów na Żywo',
    tabClashStage: 'Scena Starcia Taktycznego',
    autoTacticBtn: '1-Klik Kontra Asystenta (+18%)',
    customizeSquadBtn: 'Edytuj Skład i Style',
    returnToMenu: 'Powrót do Menu',
    lockInKickOff: 'ZATWIERDŹ I GRAJ MECZ!',
    callPass: 'Podaj Piłkę',
    encourage: 'Wspieraj',
    demandMore: 'Więcej Walki',
    tightenUp: 'Zwieraj Szyki',
    sub: 'Zmiana',
    replay: 'Powtórka',
    heatmap: 'Mapa Ciepła',
    options: 'Opcje',
    shootoutTitle: 'SERIA RZUTÓW KARNYCH',
    fullTimeReport: 'RAPORT POMECZOWY TV',
    matchStatsHeader: 'OFICJALNE STATYSTYKI MECZU',
    stat1Possession: '1. Posiadanie piłki (%)',
    stat2Xg: '2. Gole oczekiwane (xG)',
    stat3Shots: '3. Strzały ogółem',
    stat4OnTarget: '4. Strzały celne',
    stat5BigChances: '5. Stuprocentowe okazje',
    stat6PassesAcc: '6. Podania i celność %',
    stat7Tackles: '7. Odbiory i przechwyty',
    stat8Saves: '8. Parady bramkarza',
    stat9Corners: '9. Rzuty rożne i wolne',
    stat10Fouls: '10. Faule i spalone',
    stat11Distance: '11. Przebiegnięty dystans (km)',
    stat12Stamina: '12. Śr. pozostała kondycja (%)',
    settingsHeader: 'USTAWIENIA GRY I 50 PROFILI ZAPISU',
    selectLangHeader: 'WYBIERZ JĘZYK I STYL KOMENTARZA',
    advisorTitle: 'Doradca Klubu',
    advisorSubmitBtn: 'Zapytaj',
    youLabel: 'Ty',
  }),

  nl: makeLangDict({
    globalEdition: 'WERELDEDITIE',
    advisor: 'Adviseur',
    askAdvisor: 'Vraag Adviseur',
    fullscreen: 'Volledig Scherm',
    exitFullscreen: 'Sluit Scherm',
    jukebox: 'Jukebox',
    profiles: 'Profielen',
    settings: 'Instellingen',
    help: 'Uitleg',
    language: 'Taal',
    mainMenu: 'Hoofdmenu',
    prevMode: 'Vorige Modus',
    nextMode: 'Volgende Modus',
    prev: 'VORIGE',
    next: 'VOLGENDE',
    close: 'Sluiten',
    kickOff: 'Aftrap',
    kickOffMatch: 'AFTRAP!',
    instantSim: 'Direct Simuleren',
    peekPitch: 'Bekijk Veld',
    readiness: 'Gereedheid',
    teamsAndCups: 'Teams & Bekers',
    bounty: 'Premie',
    competitiveMode: 'Competitief (1x–3.5x)',
    casualMode: 'Ontspannen Casual',
    mode01: '01. SELECTIE & XI',
    mode02: '02. TACTIEK',
    mode03: '03. TRAINING',
    mode04: '04. TRANSFERS',
    mode05: '05. STADION',
    mode06: '06. KLEEDKAMER',
    mode07: '07. VIERINGEN',
    mode08: '08. JUKEBOX',
    mode09: '09. TOERNOOIEN',
    mode10: '10. SOCIAL STUDIO',
    mode11: '11. CLUBMASCOTTE',
    mode12: '12. WORD EEN LEGENDE',
    mode13: '13. SPONSORS',
    mode14: '14. WERELDATLAS',
    mode15: '15. PRIJZENKAST',
    mode16: '16. PASPOORT',
    readinessTitle: 'TACTISCHE WEDSTRIJDVORBEREIDING',
    tab9Pillars: '9 Live Pijlers',
    tabClashStage: 'Head-to-Head Clash Podium',
    autoTacticBtn: '1-Klik Assistent Counter-Tactiek (+18%)',
    customizeSquadBtn: 'Selectie & PlayStyles Aanpassen',
    returnToMenu: 'Terug naar Menu',
    lockInKickOff: 'BEVESTIG & AFTRAP!',
    callPass: 'Vraag Bal',
    encourage: 'Aanmoedigen',
    demandMore: 'Meer Druk',
    tightenUp: 'Compact Spelen',
    sub: 'Wissel',
    replay: 'Herhaling',
    heatmap: 'Heatmap',
    options: 'Opties',
    shootoutTitle: 'STRAFSCHOPPENREEKS',
    fullTimeReport: 'EINDSTAND UITZENDRAPPORT',
    matchStatsHeader: 'OFFICIËLE WEDSTRIJDSTATISTIEKEN',
    stat1Possession: '1. Balbezit (%)',
    stat2Xg: '2. Expected Goals (xG)',
    stat3Shots: '3. Totaal Schoten',
    stat4OnTarget: '4. Schoten op Doel',
    stat5BigChances: '5. Grote Kansen',
    stat6PassesAcc: '6. Passes & Nauwkeurigheid %',
    stat7Tackles: '7. Tackles & Intercepties',
    stat8Saves: '8. Reddingen Keeper',
    stat9Corners: '9. Corners & Spelhervattingen',
    stat10Fouls: '10. Overtredingen & Buitenspel',
    stat11Distance: '11. Afgelegde Afstand (km)',
    stat12Stamina: '12. Gem. Resterende Conditie (%)',
    settingsHeader: 'SPELINSTELLINGEN & 50 OPSLAGPROFIELEN',
    selectLangHeader: 'KIES TAAL & COMMENTAARSTIJL',
    advisorTitle: 'Clubadviseur',
    advisorSubmitBtn: 'Vraag',
    youLabel: 'Jij',
  }),

  sv: makeLangDict({
    globalEdition: 'GLOBAL UTGÅVA',
    advisor: 'Rådgivare',
    askAdvisor: 'Fråga Rådgivare',
    fullscreen: 'Helskärm',
    exitFullscreen: 'Avsluta Helskärm',
    jukebox: 'Jukebox',
    profiles: 'Profiler',
    settings: 'Inställningar',
    help: 'Hjälp',
    language: 'Språk',
    mainMenu: 'Huvudmeny',
    prevMode: 'Föreg. Läge',
    nextMode: 'Nästa Läge',
    prev: 'FÖREG.',
    next: 'NÄSTA',
    close: 'Stäng',
    kickOff: 'Avspark',
    kickOffMatch: 'AVSPARK!',
    instantSim: 'Snabbsimulera',
    peekPitch: 'Se Planen',
    readiness: 'Beredskap',
    teamsAndCups: 'Lag & Cuper',
    bounty: 'Uppdrag',
    competitiveMode: 'Tävlingsläge (1x–3.5x)',
    casualMode: 'Stressfritt Casual',
    mode01: '01. TRUPP & STARTELVA',
    mode02: '02. TAKTIK',
    mode03: '03. TRÄNING',
    mode04: '04. ÖVERGÅNGAR',
    mode05: '05. ARENA',
    mode06: '06. OMKLÄDNINGSRUM',
    mode07: '07. MÅLFIRANDEN',
    mode08: '08. JUKEBOX',
    mode09: '09. TURNERINGAR',
    mode10: '10. SOCIALA MEDIER',
    mode11: '11. KLUBBMASKOT',
    mode12: '12. BLI EN LEGEND',
    mode13: '13. SPONSORER',
    mode14: '14. VÄRLDSATLAS',
    mode15: '15. TROFÉSKÅP',
    mode16: '16. KARRIÄRPASS',
    readinessTitle: 'TAKTISK MATCHBEREDSKAP',
    tab9Pillars: '9 Live-Pelare',
    tabClashStage: 'Head-to-Head Taktikscen',
    autoTacticBtn: '1-Klick Assistent-Kontring (+18%)',
    customizeSquadBtn: 'Anpassa Trupp & Spelstilar',
    returnToMenu: 'Tillbaka till Menyn',
    lockInKickOff: 'LÅS TAKTIK & AVSPARK!',
    callPass: 'Begär Pass',
    encourage: 'Peppa Laget',
    demandMore: 'Kräv Mer',
    tightenUp: 'Täta Bakåt',
    sub: 'Byte',
    replay: 'Repris',
    heatmap: 'Värmekarta',
    options: 'Val',
    shootoutTitle: 'STRAFFLÄGGNING',
    fullTimeReport: 'SLUTRAPPORT FRÅN SÄNDNINGEN',
    matchStatsHeader: 'OFFICIELL MATCHSTATISTIK',
    stat1Possession: '1. Bollinnehav (%)',
    stat2Xg: '2. Förväntade Mål (xG)',
    stat3Shots: '3. Skott Totalt',
    stat4OnTarget: '4. Skott på Mål',
    stat5BigChances: '5. Stora Målchanser',
    stat6PassesAcc: '6. Passningar & Träffsäkerhet %',
    stat7Tackles: '7. Tacklingar & Brytningar',
    stat8Saves: '8. Målvaktsräddningar',
    stat9Corners: '9. Hörnor & Fasta Situationer',
    stat10Fouls: '10. Frisparkar & Offside',
    stat11Distance: '11. Löpdistans (km)',
    stat12Stamina: '12. Snitt Kvarvarande Orka (%)',
    settingsHeader: 'SPELINSTÄLLNINGAR & 50 SPARPROFILER',
    selectLangHeader: 'VÄLJ SPRÅK & KOMMENTATORSTIL',
    advisorTitle: 'Klubbrådgivare',
    advisorSubmitBtn: 'Fråga',
    youLabel: 'Du',
  }),

  el: makeLangDict({
    globalEdition: 'ΠΑΓΚΟΣΜΙΑ ΕΚΔΟΣΗ',
    advisor: 'Σύμβουλος',
    askAdvisor: 'Ρώτα Σύμβουλο',
    fullscreen: 'Πλήρης Οθόνη',
    exitFullscreen: 'Έξοδος Οθόνης',
    jukebox: 'Μουσική',
    profiles: 'Προφίλ',
    settings: 'Ρυθμίσεις',
    help: 'Βοήθεια',
    language: 'Γλώσσα',
    mainMenu: 'Κύριο Μενού',
    prevMode: 'Προηγ. Λειτ.',
    nextMode: 'Επόμ. Λειτ.',
    prev: 'ΠΡΟΗΓ.',
    next: 'ΕΠΟΜ.',
    close: 'Κλείσιμο',
    kickOff: 'Σέντρα',
    kickOffMatch: 'ΣΕΝΤΡΑ ΑΓΩΝΑ!',
    instantSim: 'Άμεση Προσομ.',
    peekPitch: 'Προβολή Γηπέδου',
    readiness: 'Ετοιμότητα',
    teamsAndCups: 'Ομάδες & Κύπελλα',
    bounty: 'Αποστολή',
    competitiveMode: 'Ανταγωνιστικό (1x–3.5x)',
    casualMode: 'Χαλαρό Παιχνίδι',
    mode01: '01. ΡΟΣΤΕΡ & ΕΝΔΕΚΑΔΑ',
    mode02: '02. ΤΑΚΤΙΚΕΣ',
    mode03: '03. ΠΡΟΠΟΝΗΣΗ',
    mode04: '04. ΜΕΤΑΓΡΑΦΕΣ',
    mode05: '05. ΓΗΠΕΔΟ',
    mode06: '06. ΑΠΟΔΥΤΗΡΙΑ',
    mode07: '07. ΠΑΝΗΓΥΡΙΣΜΟΙ',
    mode08: '08. ΤΖΟΥΚΜΠΟΞ',
    mode09: '09. ΔΙΟΡΓΑΝΩΣΕΙΣ',
    mode10: '10. ΚΟΙΝΩΝΙΚΑ ΔΙΚΤΥΑ',
    mode11: '11. ΜΑΣΚΟΤ ΟΜΑΔΑΣ',
    mode12: '12. ΚΑΡΙΕΡΑ ΘΡΥΛΟΥ',
    mode13: '13. ΧΟΡΗΓΟΙ',
    mode14: '14. ΠΑΓΚΟΣΜΙΟΣ ΑΤΛΑΣ',
    mode15: '15. ΑΙΘΟΥΣΑ ΤΡΟΠΑΙΩΝ',
    mode16: '16. ΔΙΑΒΑΤΗΡΙΟ ΚΑΡΙΕΡΑΣ',
    readinessTitle: 'ΤΑΚΤΙΚΗ ΕΤΟΙΜΟΤΗΤΑ ΠΡΙΝ ΤΗ ΣΕΝΤΡΑ',
    tab9Pillars: '9 Ζωντανοί Πυλώνες',
    tabClashStage: 'Σκηνή Τακτικής Σύγκρουσης',
    autoTacticBtn: '1-Κλικ Αντίμετρο Βοηθού (+18%)',
    customizeSquadBtn: 'Προσαρμογή Ενδεκάδας',
    returnToMenu: 'Επιστροφή στο Μενού',
    lockInKickOff: 'ΚΛΕΙΔΩΜΑ & ΣΕΝΤΡΑ ΑΓΩΝΑ!',
    callPass: 'Ζήτα Πάσα',
    encourage: 'Εμψύχωση',
    demandMore: 'Πίεση Μπροστά',
    tightenUp: 'Σφιχτή Άμυνα',
    sub: 'Αλλαγή',
    replay: 'Ριπλέι',
    heatmap: 'Θερμικός Χάρτης',
    options: 'Επιλογές',
    shootoutTitle: 'ΔΙΑΔΙΚΑΣΙΑ ΠΕΝΑΛΤΙ',
    fullTimeReport: 'ΤΕΛΙΚΗ ΑΝΑΦΟΡΑ ΑΓΩΝΑ',
    matchStatsHeader: 'ΕΠΙΣΗΜΑ ΣΤΑΤΙΣΤΙΚΑ ΑΓΩΝΑ',
    stat1Possession: '1. Κατοχή Μπάλας (%)',
    stat2Xg: '2. Αναμενόμενα Γκολ (xG)',
    stat3Shots: '3. Συνολικά Σουτ',
    stat4OnTarget: '4. Σουτ στην Εστία',
    stat5BigChances: '5. Μεγάλες Ευκαιρίες',
    stat6PassesAcc: '6. Πάσες & Ακρίβεια %',
    stat7Tackles: '7. Τάκλιν & Κλεψίματα',
    stat8Saves: '8. Επεμβάσεις Τερματοφύλακα',
    stat9Corners: '9. Κόρνερ & Στημένες Φάσεις',
    stat10Fouls: '10. Φάουλ & Οφσάιντ',
    stat11Distance: '11. Απόσταση (χλμ.)',
    stat12Stamina: '12. Μέση Αντοχή (%)',
    settingsHeader: 'ΡΥΘΜΙΣΕΙΣ & 50 ΠΡΟΦΙλ ΑΠΟΘΗΚΕΥΣΗΣ',
    selectLangHeader: 'ΕΠΙΛΟΓΗ ΓΛΩΣΣΑΣ & ΣΧΟΛΙΑΣΜΟΥ',
    advisorTitle: 'Σύμβουλος Συλλόγου',
    advisorSubmitBtn: 'Ρώτα',
    youLabel: 'Εσύ',
  }),

  sw: makeLangDict({
    globalEdition: 'TOLEO LA KIMATAIFA',
    advisor: 'Mshauri',
    askAdvisor: 'Uliza Mshauri',
    fullscreen: 'Skrini Kamili',
    exitFullscreen: 'Ondoka Skrini',
    jukebox: 'Muziki',
    profiles: 'Wasifu',
    settings: 'Mipangilio',
    help: 'Msaada',
    language: 'Lugha',
    mainMenu: 'Menyu Kuu',
    prevMode: 'Hali Iliyopita',
    nextMode: 'Hali Inayofuata',
    prev: 'NYUMA',
    next: 'MBELE',
    close: 'Funga',
    kickOff: 'Anza',
    kickOffMatch: 'ANZA MECHI!',
    instantSim: 'Simulizi Haraka',
    peekPitch: 'Tazama Uwanja',
    readiness: 'Utayari',
    teamsAndCups: 'Timu na Makombe',
    bounty: 'Changamoto',
    competitiveMode: 'Ushindani (1x–3.5x)',
    casualMode: 'Burudani Bila Presha',
    mode01: '01. KIKOSI NA XI',
    mode02: '02. MBINU',
    mode03: '03. MAZOEZI',
    mode04: '04. USAJILI',
    mode05: '05. UWANJA',
    mode06: '06. CHUMBA CHA JEZI',
    mode07: '07. SHANGWE ZA BAO',
    mode08: '08. SANDUKU LA MUZIKI',
    mode09: '09. MASHINDANO',
    mode10: '10. MITANDAO',
    mode11: '11. KINYAGO CHA KLABU',
    mode12: '12. KUWA GWJI',
    mode13: '13. WADHAMINI',
    mode14: '14. RAMANI YA DUNIA',
    mode15: '15. MAKOMBE',
    mode16: '16. PASIPOTI YA HIFADHI',
    readinessTitle: 'UTAYARI WA MBINU KABLA YA MECHI',
    tab9Pillars: 'Nguzo 9 za Moja kwa Moja',
    tabClashStage: 'Jukwaa la Uso kwa Uso',
    autoTacticBtn: '1-Bofya Mbinu Mbadala (+18%)',
    customizeSquadBtn: 'Rekebisha Kikosi na Ujuzi',
    returnToMenu: 'Rudi Menyu',
    lockInKickOff: 'THIBITISHA NA ANZA MECHI!',
    callPass: 'Omba Pasi',
    encourage: 'Hamasisha',
    demandMore: 'Shambulia Zaidi',
    tightenUp: 'Imarisha Ulinzi',
    sub: 'Badilisha',
    replay: 'Marudio',
    heatmap: 'Ramani Joto',
    options: 'Chaguo',
    shootoutTitle: 'MIKWAJU YA PENALTI',
    fullTimeReport: 'RIPOTI KAMILI BAADA YA MECHI',
    matchStatsHeader: 'TAKWIMU RASMI ZA MECHI',
    stat1Possession: '1. Umiliki wa Mpira (%)',
    stat2Xg: '2. Mabao Yanayotarajiwa (xG)',
    stat3Shots: '3. Mashuti Yote',
    stat4OnTarget: '4. Mashuti Golini',
    stat5BigChances: '5. Nafasi Kubwa',
    stat6PassesAcc: '6. Pasi na Usahihi %',
    stat7Tackles: '7. Pokonya na Kuzuia',
    stat8Saves: '8. Okoa za Kipa',
    stat9Corners: '9. Kona naMipira Iliyotulia',
    stat10Fouls: '10. Faulo na Kuotea',
    stat11Distance: '11. Umbali Uliokimbiwa (km)',
    stat12Stamina: '12. Wastani wa Nguvu (%)',
    settingsHeader: 'MIPANGILIO NA WASIFU 50 WA HIFADHI',
    selectLangHeader: 'CHAGUA LUGHA NA MTINDO WA UTANGAZAJI',
    advisorTitle: 'Mshauri wa Klabu',
    advisorSubmitBtn: 'Uliza',
    youLabel: 'Wewe',
  }),

  tl: makeLangDict({
    globalEdition: 'GLOBAL EDITION',
    advisor: 'Advisor',
    askAdvisor: 'Tanungin Advisor',
    fullscreen: 'Buong Screen',
    exitFullscreen: 'Lumabas sa Screen',
    jukebox: 'Jukebox',
    profiles: 'Mga Profile',
    settings: 'Settings',
    help: 'Tulong',
    language: 'Wika',
    mainMenu: 'Main Menu',
    prevMode: 'Nakaraang Mode',
    nextMode: 'Susunod na Mode',
    prev: 'NAKARAAN',
    next: 'SUSUNOD',
    close: 'Isara',
    kickOff: 'Laro Na',
    kickOffMatch: 'SIMULAN ANG LABAN!',
    instantSim: 'Instant Sim',
    peekPitch: 'Silipin ang Pitch',
    readiness: 'Kahandaan',
    teamsAndCups: 'Mga Team at Cup',
    bounty: 'Misyon',
    competitiveMode: 'Competitive (1x–3.5x)',
    casualMode: 'Chill Casual Mode',
    mode01: '01. SQUAD AT XI',
    mode02: '02. TACTICS',
    mode03: '03. TRAINING',
    mode04: '04. TRANSFERS',
    mode05: '05. STADIUM',
    mode06: '06. LOCKER ROOM',
    mode07: '07. CELEBRATIONS',
    mode08: '08. JUKEBOX',
    mode09: '09. TOURNAMENT',
    mode10: '10. SOCIAL STUDIO',
    mode11: '11. CLUB MASCOT',
    mode12: '12. BECOME A LEGEND',
    mode13: '13. SPONSORS',
    mode14: '14. WORLD ATLAS',
    mode15: '15. TROPHIES',
    mode16: '16. PROFILE MANAGER',
    readinessTitle: 'PRE-MATCH TACTICAL KAHANDAAN',
    tab9Pillars: '9 Live Readiness Cards',
    tabClashStage: 'Head-to-Head Clash Stage',
    autoTacticBtn: '1-Click Assistant Counter Tactic (+18%)',
    customizeSquadBtn: 'Ayusin ang Squad at PlayStyles',
    returnToMenu: 'Balik sa Menu',
    lockInKickOff: 'I-LOCK IN AT SIMULAN ANG LABAN!',
    readinessFooterTip:
      'I-tap ang alinman sa 9 live animated readiness cards sa itaas para ayusin bago mag-kickoff!',
    clickCardToCustomize: 'I-tap para Ayusin',
    clashStageHeadline: 'TUNNEL WALKOUT AT TACTICAL HARAPAN',
    callPass: 'Hingi Pasa',
    encourage: 'Puso!',
    demandMore: 'Sugod Pa!',
    tightenUp: 'Higpitan Depensa',
    sub: 'Palit Tao',
    replay: 'Replay',
    heatmap: 'Heatmap',
    options: 'Options',
    shootoutTitle: 'PENALTY SHOOTOUT',
    fullTimeReport: 'FULL-TIME BROADCAST REPORT',
    slide1Stats: '1. Match Stats at Goals',
    slide2Credits: '2. Premyong CR at Sponsors',
    slide3Motm: '3. Best Player at XP',
    matchStatsHeader: 'OPISYAL NA MATCH STATISTICS',
    stat1Possession: '1. Ball Possession (%)',
    stat2Xg: '2. Expected Goals (xG)',
    stat3Shots: '3. Kabuuang Tira',
    stat4OnTarget: '4. Tira sa Goal',
    stat5BigChances: '5. Malalaking Tsansa',
    stat6PassesAcc: '6. Pasa at Accuracy %',
    stat7Tackles: '7. Tackle at Agaw',
    stat8Saves: '8. Saves ng Goalkeeper',
    stat9Corners: '9. Corner at Set Pieces',
    stat10Fouls: '10. Foul at Offside',
    stat11Distance: '11. Tinakbong Layo (km)',
    stat12Stamina: '12. Natitirang Stamina (%)',
    settingsHeader: 'GAME SETTINGS AT 50 SAVE PROFILES',
    selectLangHeader: 'PUMILI NG WIKA AT COMMENTARY STYLE',
    advisorTitle: 'Club Advisor',
    chipBestCr: 'Pinakasulit na Gamit ng CR Ko',
    chipBeatRival: 'Paano Talunin ang Susunod na Kalaban',
    advisorSubmitBtn: 'Magtanong',
    youLabel: 'Ikaw',
  }),
};

const HYDRATED_DICT_CACHE: Partial<Record<LanguageCode, UiTranslationDict>> = {};

export function getUiStrings(langCode?: LanguageCode | string): UiTranslationDict {
  const norm = normalizeLanguageCode(langCode);
  if (norm === 'en') return EN_UI;
  const cached = HYDRATED_DICT_CACHE[norm];
  if (cached) return cached;

  const baseDict = UI_STRINGS_BY_LANG[norm] || EN_UI;
  const hydrated = {...baseDict};
  (Object.keys(EN_UI) as Array<keyof UiTranslationDict>).forEach((key) => {
    if (hydrated[key] === EN_UI[key]) {
      const tr = translateGameText(EN_UI[key], norm);
      if (tr && tr !== EN_UI[key]) {
        hydrated[key] = tr;
      }
    }
  });
  HYDRATED_DICT_CACHE[norm] = hydrated;
  return hydrated;
}

/**
 * Translates any English UI string using both the active language's UI_STRINGS_BY_LANG
 * exact entries AND `translateGameText(text, langCode)`.
 */
const EN_VALUE_TO_KEY_MAP: Map<string, keyof UiTranslationDict> = (() => {
  const m = new Map<string, keyof UiTranslationDict>();
  (Object.keys(EN_UI) as Array<keyof UiTranslationDict>).forEach((k) => {
    const v = EN_UI[k].trim().toLowerCase();
    if (v && !m.has(v)) {
      m.set(v, k);
    }
  });
  return m;
})();

export function translateDomString(
  rawText: string,
  langCode: LanguageCode,
): string {
  if (!rawText || langCode === 'en') return rawText;
  const trimmed = rawText.trim();
  if (!trimmed) return rawText;

  const dict = getUiStrings(langCode);
  const directKey = EN_VALUE_TO_KEY_MAP.get(trimmed.toLowerCase());
  if (directKey) {
    const leadWs = rawText.match(/^\s*/)?.[0] || '';
    const trailWs = rawText.match(/\s*$/)?.[0] || '';
    return `${leadWs}${dict[directKey]}${trailWs}`;
  }

  return translateGameText(rawText, langCode);
}

export function localizeReadinessLayerTitle(
  modeCode: string,
  fallbackTitle: string,
  t: UiTranslationDict,
): string {
  switch (modeCode) {
    case '01':
      return t.layer01Title;
    case '02':
      return t.layer02Title;
    case '03':
      return t.layer03Title;
    case '04':
      return t.layer04Title;
    case '05':
      return t.layer05Title;
    case '06':
      return t.layer06Title;
    case '11':
      return t.layer11Title;
    case '12':
      return t.layer12Title;
    case '10/13':
      return t.layer1013Title;
    default:
      return fallbackTitle;
  }
}

export interface LanguageContextValue {
  langCode: LanguageCode;
  langSpec: LanguageSpec;
  t: UiTranslationDict;
  isRtl: boolean;
  onOpenLangModal?: () => void;
  onSelectLang?: (code: LanguageCode) => void;
}

const DEFAULT_LANG_CTX: LanguageContextValue = {
  langCode: 'en',
  langSpec: getLanguageSpec('en'),
  t: EN_UI,
  isRtl: false,
};

export const LanguageContext = createContext<LanguageContextValue>(DEFAULT_LANG_CTX);

/**
 * Instant 1-Click 22-Language Dropdown (`<select>`) for Top Navigation Bars & Modals.
 * Lists all 22 supported languages with their native names (`🌐 EN • English` ... `🌐 FIL • Filipino`)
 * and triggers `onSelectLang` immediately on change!
 */
export function InstantLanguageSelect({
  value,
  onChangeLang,
  className = '',
}: {
  value?: LanguageCode;
  onChangeLang?: (code: LanguageCode) => void;
  className?: string;
}) {
  const rawCtx: LanguageContextValue =
    useContext<LanguageContextValue>(LanguageContext);
  const ctx: LanguageContextValue = rawCtx || DEFAULT_LANG_CTX;
  const activeCode = normalizeLanguageCode(value || ctx.langCode);
  const handleSelect = onChangeLang || ctx.onSelectLang;

  return (
    <select
      data-i18n-skip="true"
      aria-label="Select Language (22 Languages)"
      title={`${ctx.t.language}: ${ctx.langSpec.nativeName} (${ctx.langSpec.englishName})`}
      value={activeCode}
      onChange={(e) => {
        const nextCode = normalizeLanguageCode(e.target.value);
        handleSelect?.(nextCode);
      }}
      className={
        className ||
        'h-9 w-[128px] xl:w-[142px] px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 text-xs font-bold cursor-pointer transition-colors shrink-0'
      }>
      {SUPPORTED_22_LANGUAGE_OPTIONS.map((opt) => (
        <option
          key={opt.code}
          value={opt.code}
          data-i18n-skip="true"
          className="bg-slate-950 text-slate-100 font-bold">
          {opt.optionText}
        </option>
      ))}
    </select>
  );
}

interface TextNodeTranslationRecord {
  canonicalEn: string;
  lastRenderedTranslated: string;
  lastLang: LanguageCode;
}

interface ElementAttrTranslationRecord {
  titleEn?: string;
  lastTitle?: string;
  placeholderEn?: string;
  lastPlaceholder?: string;
}

const SKIP_DOM_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'TEXTAREA',
  'CODE',
  'PRE',
]);

/**
 * Self-Mutation-Safe Live DOM Translation Bridge (`LiveI18nDOMBridge`):
 * - Tracks `{ canonicalEn, lastRenderedTranslated, lastLang }` per `Text` node in a `WeakMap`
 * - Guards `isApplyingTranslationRef.current = true` AND flushes `observer.takeRecords()` before
 *   resetting the guard so DOM writes NEVER self-trigger `MutationObserver` or corrupt `canonicalEn`!
 * - Detects genuine React updates (`textNode.nodeValue !== record.lastRenderedTranslated`), updates
 *   `record.canonicalEn` FIRST, and immediately translates into `langCode`!
 */
export function LiveI18nDOMBridge({
  langCode,
  rootRef,
}: {
  langCode: LanguageCode;
  rootRef: React.RefObject<HTMLElement | null>;
}) {
  const textRecordsRef = useRef<WeakMap<Text, TextNodeTranslationRecord>>(
    new WeakMap(),
  );
  const attrRecordsRef = useRef<WeakMap<Element, ElementAttrTranslationRecord>>(
    new WeakMap(),
  );
  const isApplyingTranslationRef = useRef<boolean>(false);
  const observerRef = useRef<MutationObserver | null>(null);
  const langRef = useRef<LanguageCode>(langCode);
  langRef.current = langCode;

  const shouldSkipNode = (node: Node | null): boolean => {
    let cur: Node | null = node;
    while (cur) {
      if (cur.nodeType === Node.ELEMENT_NODE) {
        const el = cur as Element;
        if (SKIP_DOM_TAGS.has(el.tagName)) return true;
        if (el.getAttribute('data-i18n-skip') === 'true') return true;
      }
      cur = cur.parentNode;
    }
    return false;
  };

  const applyTreeTranslation = (targetRoot: Node, targetLang: LanguageCode) => {
    if (!targetRoot || isApplyingTranslationRef.current) return;
    isApplyingTranslationRef.current = true;
    try {
      const textMap = textRecordsRef.current;
      const attrMap = attrRecordsRef.current;

      // 1. Walk Text nodes
      const walker = document.createTreeWalker(
        targetRoot,
        NodeFilter.SHOW_TEXT,
      );
      let curText = walker.nextNode() as Text | null;
      while (curText) {
        if (!shouldSkipNode(curText.parentNode)) {
          const currentVal = curText.nodeValue ?? '';
          if (currentVal.trim().length > 0) {
            let rec = textMap.get(curText);
            if (!rec) {
              rec = {
                canonicalEn: currentVal,
                lastRenderedTranslated: currentVal,
                lastLang: 'en',
              };
              textMap.set(curText, rec);
            } else if (currentVal !== rec.lastRenderedTranslated) {
              // React itself updated the underlying text node!
              rec.canonicalEn = currentVal;
              rec.lastRenderedTranslated = currentVal;
            }

            const desired =
              targetLang === 'en'
                ? rec.canonicalEn
                : translateDomString(rec.canonicalEn, targetLang);

            if (curText.nodeValue !== desired) {
              curText.nodeValue = desired;
            }
            rec.lastRenderedTranslated = desired;
            rec.lastLang = targetLang;
          }
        }
        curText = walker.nextNode() as Text | null;
      }

      // 2. Walk Element attributes (placeholder, title)
      if (targetRoot.nodeType === Node.ELEMENT_NODE) {
        const rootEl = targetRoot as Element;
        const elements = rootEl.querySelectorAll('[placeholder], [title]');
        elements.forEach((el) => {
          if (shouldSkipNode(el)) return;
          let aRec = attrMap.get(el);
          if (!aRec) {
            aRec = {};
            attrMap.set(el, aRec);
          }

          const curPlaceholder = el.getAttribute('placeholder');
          if (curPlaceholder !== null && curPlaceholder.trim()) {
            if (
              aRec.placeholderEn === undefined ||
              curPlaceholder !== aRec.lastPlaceholder
            ) {
              aRec.placeholderEn = curPlaceholder;
            }
            const nextPh =
              targetLang === 'en'
                ? aRec.placeholderEn
                : translateDomString(aRec.placeholderEn, targetLang);
            if (curPlaceholder !== nextPh) {
              el.setAttribute('placeholder', nextPh);
            }
            aRec.lastPlaceholder = nextPh;
          }

          const curTitle = el.getAttribute('title');
          if (curTitle !== null && curTitle.trim()) {
            if (aRec.titleEn === undefined || curTitle !== aRec.lastTitle) {
              aRec.titleEn = curTitle;
            }
            const nextTitle =
              targetLang === 'en'
                ? aRec.titleEn
                : translateDomString(aRec.titleEn, targetLang);
            if (curTitle !== nextTitle) {
              el.setAttribute('title', nextTitle);
            }
            aRec.lastTitle = nextTitle;
          }
        });
      }
    } finally {
      // Flush any mutation records caused by our own nodeValue/attribute writes BEFORE clearing guard!
      observerRef.current?.takeRecords();
      isApplyingTranslationRef.current = false;
    }
  };

  useLayoutEffect(() => {
    setActiveLanguage(langCode);
    const rootEl = rootRef.current || document.body;
    if (rootEl) {
      applyTreeTranslation(rootEl, langCode);
    }
  }, [langCode, rootRef]);

  useEffect(() => {
    const rootEl = rootRef.current || document.body;
    if (!rootEl || typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver((mutations) => {
      if (isApplyingTranslationRef.current) return;
      const curLang = langRef.current;
      // Even in 'en', record newly mounted canonical strings; in non-'en', translate newly mounted/updated nodes immediately!
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
          const parent = m.target.parentNode;
          if (parent && !shouldSkipNode(parent)) {
            applyTreeTranslation(parent, curLang);
          }
        } else if (m.type === 'childList' && m.addedNodes.length > 0) {
          m.addedNodes.forEach((added) => {
            if (!shouldSkipNode(added)) {
              applyTreeTranslation(
                added.nodeType === Node.TEXT_NODE
                  ? added.parentNode || rootEl
                  : added,
                curLang,
              );
            }
          });
        }
      }
    });

    observerRef.current = observer;
    observer.observe(rootEl, {
      subtree: true,
      childList: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      observerRef.current = null;
    };
  }, [rootRef]);

  return null;
}

export function LanguageProvider({
  langCode,
  onOpenLangModal,
  onSelectLang,
  children,
}: {
  langCode: LanguageCode;
  onOpenLangModal?: () => void;
  onSelectLang?: (code: LanguageCode) => void;
  children: React.ReactNode;
}) {
  const norm = normalizeLanguageCode(langCode);
  setActiveLanguage(norm);
  const rootRef = useRef<HTMLDivElement>(null);

  const value = useMemo<LanguageContextValue>(
    () => ({
      langCode: norm,
      langSpec: getLanguageSpec(norm),
      t: getUiStrings(norm),
      isRtl: norm === 'ar',
      onOpenLangModal,
      onSelectLang,
    }),
    [norm, onOpenLangModal, onSelectLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      <div ref={rootRef} dir={norm === 'ar' ? 'rtl' : 'ltr'} className="contents">
        {children}
      </div>
      <LiveI18nDOMBridge langCode={norm} rootRef={rootRef} />
    </LanguageContext.Provider>
  );
}

export function useI18n(): LanguageContextValue {
  return useContext(LanguageContext);
}
