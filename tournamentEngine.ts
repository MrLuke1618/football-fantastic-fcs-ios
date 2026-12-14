import {
  ClubData,
  findClubById,
  getTournamentClubs,
  getTournamentSpec,
  normalizeTournamentId,
  seededHash,
  WorldTournamentId,
  WorldTournamentSpec,
} from './clubsData';
import type {
  TournamentFixtureNode,
  TournamentGroupState,
  TournamentKnockoutRoundState,
  TournamentQualificationZone,
  TournamentRunState,
  TournamentStageId,
  TournamentStandingRow,
} from './types';

const GROUP_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L',
] as const;

export function getStageDisplayLabel(
  stage: TournamentStageId,
  spec?: WorldTournamentSpec,
  isSwissPlayoff = false,
): string {
  switch (stage) {
    case 'GROUP_STAGE':
      if (spec?.structureType === 'PURE_LEAGUE') return 'League Season';
      if (spec?.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT') {
        return 'League Phase';
      }
      return 'Group Stage';
    case 'ROUND_OF_32':
      return isSwissPlayoff ? 'Knockout Play-Off (R32)' : 'Round of 32';
    case 'ROUND_OF_16':
      return 'Round of 16';
    case 'QUARTER_FINAL':
      return 'Quarter-Final';
    case 'SEMI_FINAL':
      return 'Semi-Final';
    case 'FINAL':
      return spec?.finalStageLabel || 'Grand Final';
    case 'TOURNAMENT_COMPLETE':
      return 'Tournament Complete';
    default:
      return 'Matchday';
  }
}

export function isKnockoutStage(stage: TournamentStageId): boolean {
  return (
    stage === 'ROUND_OF_32' ||
    stage === 'ROUND_OF_16' ||
    stage === 'QUARTER_FINAL' ||
    stage === 'SEMI_FINAL' ||
    stage === 'FINAL'
  );
}

function createEmptyRow(clubId: string, groupId?: string): TournamentStandingRow {
  return {
    clubId,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    pts: 0,
    groupId,
  };
}

export function sortStandingRows(
  rows: TournamentStandingRow[],
): TournamentStandingRow[] {
  return [...rows].sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    const gdA = a.gf - a.ga;
    const gdB = b.gf - b.ga;
    if (gdB !== gdA) return gdB - gdA;
    if (b.gf !== a.gf) return b.gf - a.gf;
    const cA = findClubById(a.clubId);
    const cB = findClubById(b.clubId);
    return (cB.baseOvr || 75) - (cA.baseOvr || 75);
  });
}

function applyMatchToRows(
  rows: TournamentStandingRow[],
  homeId: string,
  awayId: string,
  homeGoals: number,
  awayGoals: number,
): TournamentStandingRow[] {
  const next = rows.map((r) => {
    if (r.clubId === homeId) {
      const won = homeGoals > awayGoals ? 1 : 0;
      const drawn = homeGoals === awayGoals ? 1 : 0;
      const lost = homeGoals < awayGoals ? 1 : 0;
      return {
        ...r,
        played: r.played + 1,
        won: r.won + won,
        drawn: r.drawn + drawn,
        lost: r.lost + lost,
        gf: r.gf + homeGoals,
        ga: r.ga + awayGoals,
        pts: r.pts + won * 3 + drawn,
      };
    }
    if (r.clubId === awayId) {
      const won = awayGoals > homeGoals ? 1 : 0;
      const drawn = homeGoals === awayGoals ? 1 : 0;
      const lost = awayGoals < homeGoals ? 1 : 0;
      return {
        ...r,
        played: r.played + 1,
        won: r.won + won,
        drawn: r.drawn + drawn,
        lost: r.lost + lost,
        gf: r.gf + awayGoals,
        ga: r.ga + homeGoals,
        pts: r.pts + won * 3 + drawn,
      };
    }
    return r;
  });
  return sortStandingRows(next);
}

/**
 * Calibrated AI vs AI match simulator using both clubs' Base OVR + slight home edge.
 */
export function simulateAiMatchResult(
  homeClubId: string,
  awayClubId: string,
  mustHaveWinner: boolean,
): {
  homeGoals: number;
  awayGoals: number;
  winnerId: string;
  penaltiesText?: string;
} {
  const hClub = findClubById(homeClubId);
  const aClub = findClubById(awayClubId);
  const diff = ((hClub.baseOvr || 76) + 1.2 - (aClub.baseOvr || 76)) / 7.5;

  const sampleGoals = (lambda: number) => {
    const r = Math.random();
    const clamped = Math.max(0.45, Math.min(2.85, lambda));
    if (r < Math.min(0.42, 0.28 / clamped)) return 0;
    if (r < 0.62) return 1;
    if (r < 0.85) return Math.max(1, Math.round(clamped));
    if (r < 0.96) return Math.min(4, Math.round(clamped) + 1);
    return Math.min(5, Math.round(clamped) + 2);
  };

  const homeGoals = sampleGoals(1.28 + diff * 0.45);
  const awayGoals = sampleGoals(1.18 - diff * 0.45);

  if (homeGoals !== awayGoals) {
    return {
      homeGoals,
      awayGoals,
      winnerId: homeGoals > awayGoals ? homeClubId : awayClubId,
    };
  }

  if (!mustHaveWinner) {
    return {
      homeGoals,
      awayGoals,
      winnerId: '',
    };
  }

  // Knockout penalty shootout tie-break
  const homeWinProb =
    0.5 + Math.max(-0.22, Math.min(0.22, ((hClub.baseOvr || 76) - (aClub.baseOvr || 76)) * 0.015));
  const homeWinsPens = Math.random() < homeWinProb;
  const penPairs: Array<[number, number]> = [
    [4, 2],
    [4, 3],
    [5, 3],
    [5, 4],
    [3, 1],
    [6, 5],
  ];
  const [wPen, lPen] = penPairs[Math.floor(Math.random() * penPairs.length)];
  const winnerId = homeWinsPens ? homeClubId : awayClubId;
  const winCode = homeWinsPens ? hClub.code : aClub.code;
  const hPen = homeWinsPens ? wPen : lPen;
  const aPen = homeWinsPens ? lPen : wPen;

  return {
    homeGoals,
    awayGoals,
    winnerId,
    penaltiesText: `(${winCode} ${hPen}-${aPen} pens)`,
  };
}

/**
 * Generates standard Berger / Circle-Method round-robin rounds for `clubIds`.
 * If `clubIds.length` is odd (e.g. 5 teams in ASEAN groups), inserts a `'__BYE__'` slot.
 */
function buildCircleMethodRounds(
  clubIds: string[],
  maxRounds?: number,
): Array<Array<{home: string; away: string}>> {
  const list = [...clubIds];
  if (list.length % 2 === 1) {
    list.push('__BYE__');
  }
  const n = list.length;
  if (n < 2) return [];
  const totalPossibleRounds = n - 1;
  const roundsToBuild =
    maxRounds !== undefined
      ? Math.min(maxRounds, totalPossibleRounds)
      : totalPossibleRounds;

  const rounds: Array<Array<{home: string; away: string}>> = [];
  const rotating = list.slice(0, n - 1);
  const fixed = list[n - 1];

  for (let r = 0; r < roundsToBuild; r++) {
    const pairs: Array<{home: string; away: string}> = [];
    const first = rotating[0];
    if (first !== '__BYE__' && fixed !== '__BYE__') {
      if (r % 2 === 0) {
        pairs.push({home: first, away: fixed});
      } else {
        pairs.push({home: fixed, away: first});
      }
    }
    for (let i = 1; i < n / 2; i++) {
      const a = rotating[i];
      const b = rotating[n - 1 - i];
      if (a !== '__BYE__' && b !== '__BYE__') {
        if ((r + i) % 2 === 0) {
          pairs.push({home: a, away: b});
        } else {
          pairs.push({home: b, away: a});
        }
      }
    }
    rounds.push(pairs);
    // Rotate clockwise
    const last = rotating.pop()!;
    rotating.unshift(last);
  }

  return rounds;
}

function buildGroupFixtures(
  groupId: string,
  clubIds: string[],
  groupMatchdays: number,
  userClubId: string,
): TournamentFixtureNode[] {
  // Special handling for 5-team groups (e.g. ASEAN 2x5, 4 Matchdays per team):
  // Circle method produces 5 rounds (each has 2 matches + 1 bye = 10 total matches).
  // Reorder rounds so the user's 4 active matches fall on MD 1, 2, 3, 4, and the 2 AI-only
  // matches from the user's bye round resolve alongside MD 4 so all 5 teams play 4 matches!
  if (clubIds.length === 5 && groupMatchdays === 4) {
    const raw5Rounds = buildCircleMethodRounds(clubIds, 5);
    const hasUser = clubIds.includes(userClubId);
    const activeRounds: Array<Array<{home: string; away: string}>> = [];
    let byeRoundPairs: Array<{home: string; away: string}> = [];

    if (hasUser) {
      for (const rnd of raw5Rounds) {
        const userPlays = rnd.some(
          (p) => p.home === userClubId || p.away === userClubId,
        );
        if (userPlays) {
          activeRounds.push(rnd);
        } else {
          byeRoundPairs = rnd;
        }
      }
    } else {
      for (let i = 0; i < raw5Rounds.length; i++) {
        if (i < 4) activeRounds.push(raw5Rounds[i]);
        else byeRoundPairs = raw5Rounds[i];
      }
    }

    const nodes: TournamentFixtureNode[] = [];
    activeRounds.slice(0, 4).forEach((pairs, rIdx) => {
      const md = rIdx + 1;
      pairs.forEach((pair, pIdx) => {
        nodes.push({
          id: `grp_${groupId}_md${md}_${pIdx}`,
          matchday: md,
          groupId,
          stageId: 'GROUP_STAGE',
          homeClubId: pair.home,
          awayClubId: pair.away,
          isPlayed: false,
        });
      });
    });
    // Attach the 2 extra AI matches to MD 2 and MD 4 so every team reaches 4 played matches cleanly
    byeRoundPairs.forEach((pair, bIdx) => {
      const targetMd = bIdx === 0 ? 2 : 4;
      nodes.push({
        id: `grp_${groupId}_md${targetMd}_extra_${bIdx}`,
        matchday: targetMd,
        groupId,
        stageId: 'GROUP_STAGE',
        homeClubId: pair.home,
        awayClubId: pair.away,
        isPlayed: false,
      });
    });
    return nodes;
  }

  const rounds = buildCircleMethodRounds(clubIds, groupMatchdays);
  const fixtures: TournamentFixtureNode[] = [];
  rounds.forEach((pairs, rIdx) => {
    const md = rIdx + 1;
    pairs.forEach((pair, pIdx) => {
      fixtures.push({
        id: `grp_${groupId}_md${md}_${pIdx}`,
        matchday: md,
        groupId,
        stageId: 'GROUP_STAGE',
        homeClubId: pair.home,
        awayClubId: pair.away,
        isPlayed: false,
      });
    });
  });
  return fixtures;
}

function buildEmptyKnockoutShells(
  stages: Array<
    'ROUND_OF_32' | 'ROUND_OF_16' | 'QUARTER_FINAL' | 'SEMI_FINAL' | 'FINAL'
  >,
  spec: WorldTournamentSpec,
): TournamentKnockoutRoundState[] {
  const isSwiss = spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT';
  return stages.map((st) => {
    const tieCount =
      st === 'ROUND_OF_32'
        ? isSwiss
          ? 8
          : 16
        : st === 'ROUND_OF_16'
          ? 8
          : st === 'QUARTER_FINAL'
            ? 4
            : st === 'SEMI_FINAL'
              ? 2
              : 1;
    const ties: TournamentFixtureNode[] = Array.from(
      {length: tieCount},
      (_, idx) => ({
        id: `ko_${st}_${idx}`,
        matchday: idx + 1,
        stageId: st,
        homeClubId: 'TBD',
        awayClubId: 'TBD',
        isPlayed: false,
      }),
    );
    return {
      stageId: st,
      stageLabel: getStageDisplayLabel(st, spec, isSwiss && st === 'ROUND_OF_32'),
      ties,
    };
  });
}

function seedKnockoutPairs(clubIds: string[]): Array<{home: string; away: string}> {
  const pairs: Array<{home: string; away: string}> = [];
  const half = Math.floor(clubIds.length / 2);
  for (let i = 0; i < half; i++) {
    const highSeed = clubIds[i] || clubIds[0];
    const lowSeed = clubIds[clubIds.length - 1 - i] || clubIds[1] || highSeed;
    if (i % 2 === 0) {
      pairs.push({home: highSeed, away: lowSeed});
    } else {
      pairs.push({home: lowSeed, away: highSeed});
    }
  }
  return pairs;
}

/**
 * Creates a fresh, authentic Multi-Stage Tournament Run for any of the 24 Competitions!
 */
export function createTournamentRun(
  rawTournamentId: WorldTournamentId | string,
  userClub: ClubData,
  season = 1,
): TournamentRunState {
  const tournamentId = normalizeTournamentId(rawTournamentId);
  const spec = getTournamentSpec(tournamentId);
  const participants = getTournamentClubs(tournamentId, userClub);

  // Deterministic pot shuffle seeded by season + tournament + userClub so draws feel alive
  const drawSeed = seededHash(`tourney_${tournamentId}_s${season}_${userClub.id}`);

  // Sort by OVR for pot seeding, then place userClub into a varied group
  const sortedByOvr = [...participants].sort((a, b) => {
    if (b.baseOvr !== a.baseOvr) return b.baseOvr - a.baseOvr;
    return (
      (seededHash(`${a.id}_${drawSeed}`) % 100) -
      (seededHash(`${b.id}_${drawSeed}`) % 100)
    );
  });

  // 1. PURE SINGLE-ELIMINATION KNOCKOUT (Historic English Knockout Cup 32, Finalissima 4)
  if (spec.structureType === 'PURE_KNOCKOUT') {
    const shuffled = [...sortedByOvr];
    const openingStage = spec.knockoutStages[0] || 'FINAL';
    const shells = buildEmptyKnockoutShells(spec.knockoutStages, spec);
    const pairs = seedKnockoutPairs(shuffled.map((c) => c.id));
    if (shells[0]) {
      shells[0].ties = pairs.map((p, idx) => ({
        id: `ko_${openingStage}_${idx}`,
        matchday: 1,
        stageId: openingStage,
        homeClubId: p.home,
        awayClubId: p.away,
        isPlayed: false,
      }));
    }
    const maxMatches = spec.knockoutStages.length;
    return {
      tournamentId,
      season,
      structureType: spec.structureType,
      teamCount: participants.length,
      phase: openingStage,
      currentGroupMatchday: 0,
      totalGroupMatchdays: 0,
      playerMatchesPlayed: 0,
      totalPlayerMaxMatches: maxMatches,
      userClubId: userClub.id,
      userGroupId: '',
      userStatus: 'ACTIVE',
      bannerHeadline: `${spec.icon} ${spec.name} — ${getStageDisplayLabel(openingStage, spec)}`,
      bannerDetail: `Single-elimination knockout (${participants.length} teams)! Draws at 90' go straight to Penalty Shootout.`,
      groups: [],
      knockoutRounds: shells,
    };
  }

  // 2. PURE DOMESTIC LEAGUE (20 Clubs / 19 MDs or 18 Clubs / 17 MDs)
  //    OR 36-CLUB SWISS LEAGUE PHASE (36 Clubs / 8 or 6 MDs)
  if (
    spec.structureType === 'PURE_LEAGUE' ||
    spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
  ) {
    // Interleave seeded clubs so early matchdays feature varied opponent strengths
    const orderedIds = [...sortedByOvr]
      .sort(
        (a, b) =>
          (seededHash(`${a.id}_pot_${drawSeed}`) % 997) -
          (seededHash(`${b.id}_pot_${drawSeed}`) % 997),
      )
      .map((c) => c.id);

    const groupName =
      spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
        ? `${participants.length}-Club League Phase`
        : `${spec.shortName} Table`;
    const fixtures = buildGroupFixtures(
      'LEAGUE',
      orderedIds,
      spec.groupMatchdays,
      userClub.id,
    );
    const rows = sortStandingRows(
      orderedIds.map((cid) => createEmptyRow(cid, 'LEAGUE')),
    );
    const koShells = buildEmptyKnockoutShells(spec.knockoutStages, spec);
    const maxMatches =
      spec.groupMatchdays + spec.knockoutStages.length;

    return {
      tournamentId,
      season,
      structureType: spec.structureType,
      teamCount: participants.length,
      phase: 'GROUP_STAGE',
      currentGroupMatchday: 1,
      totalGroupMatchdays: spec.groupMatchdays,
      playerMatchesPlayed: 0,
      totalPlayerMaxMatches: maxMatches,
      userClubId: userClub.id,
      userGroupId: 'LEAGUE',
      userStatus: 'ACTIVE',
      bannerHeadline:
        spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
          ? `${spec.icon} ${spec.name} — 36-Club League Phase (MD 1/${spec.groupMatchdays})`
          : `${spec.icon} ${spec.name} — Matchday 1/${spec.groupMatchdays}`,
      bannerDetail:
        spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
          ? 'Ranks 1–8 qualify directly to Round of 16 • Ranks 9–24 enter Knockout Play-Off • Ranks 25–36 Eliminated!'
          : `Full ${participants.length}-Club League Season (${spec.groupMatchdays} Matchdays) — #1 on Points & GD lifts the League Title!`,
      groups: [
        {
          id: 'LEAGUE',
          name: groupName,
          shortName:
            spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
              ? 'League Phase'
              : 'Standings',
          clubIds: orderedIds,
          rows,
          fixtures,
        },
      ],
      knockoutRounds: koShells,
    };
  }

  // 3. MULTI-GROUP + KNOCKOUT TOURNAMENTS (48->12x4, 32->8x4, 24->6x4 or 2x12, 16->4x4, 10->2x5)
  const groupCount = Math.max(1, spec.groupCount);
  const buckets: string[][] = Array.from({length: groupCount}, () => []);

  if (tournamentId === 'AEC' && groupCount === 2) {
    // West Region (first 12) & East Region (second 12)
    participants.forEach((c, idx) => {
      buckets[idx < 12 ? 0 : 1].push(c.id);
    });
  } else {
    // Pot-based serpentine draw so every group has 1 top seed, 1 pot-2, 1 pot-3, 1 pot-4!
    const potSize = groupCount;
    for (let p = 0; p < Math.ceil(sortedByOvr.length / potSize); p++) {
      const potSlice = sortedByOvr
        .slice(p * potSize, (p + 1) * potSize)
        .sort(
          (a, b) =>
            (seededHash(`${a.id}_p${p}_${drawSeed}`) % 991) -
            (seededHash(`${b.id}_p${p}_${drawSeed}`) % 991),
        );
      potSlice.forEach((clubItem, gIdx) => {
        if (buckets[gIdx]) {
          buckets[gIdx].push(clubItem.id);
        }
      });
    }
  }

  let userGroupId = 'A';
  const groups: TournamentGroupState[] = buckets.map((cIds, gIdx) => {
    const letter = GROUP_LETTERS[gIdx] || `G${gIdx + 1}`;
    if (cIds.includes(userClub.id)) {
      userGroupId = letter;
    }
    const isAec = tournamentId === 'AEC';
    const gName = isAec
      ? gIdx === 0
        ? 'Group A — West Region (12)'
        : 'Group B — East Region (12)'
      : `Group ${letter}`;
    const gShort = isAec
      ? gIdx === 0
        ? 'West Region'
        : 'East Region'
      : `Group ${letter}`;

    return {
      id: letter,
      name: gName,
      shortName: gShort,
      clubIds: cIds,
      rows: sortStandingRows(cIds.map((id) => createEmptyRow(id, letter))),
      fixtures: buildGroupFixtures(
        letter,
        cIds,
        spec.groupMatchdays,
        userClub.id,
      ),
    };
  });

  const koShells = buildEmptyKnockoutShells(spec.knockoutStages, spec);
  const maxMatches = spec.groupMatchdays + spec.knockoutStages.length;

  return {
    tournamentId,
    season,
    structureType: spec.structureType,
    teamCount: participants.length,
    phase: 'GROUP_STAGE',
    currentGroupMatchday: 1,
    totalGroupMatchdays: spec.groupMatchdays,
    playerMatchesPlayed: 0,
    totalPlayerMaxMatches: maxMatches,
    userClubId: userClub.id,
    userGroupId,
    userStatus: 'ACTIVE',
    bannerHeadline: `${spec.icon} Drawn into Group ${userGroupId} • Matchday 1/${spec.groupMatchdays}`,
    bannerDetail:
      spec.bestThirdPlaceAdvance > 0
        ? `Top ${spec.topPerGroupAdvance} in each group + ${spec.bestThirdPlaceAdvance} Best 3rd-Place teams qualify for ${getStageDisplayLabel(spec.knockoutStages[0], spec)}!`
        : `Top ${spec.topPerGroupAdvance} from each group advance to ${getStageDisplayLabel(spec.knockoutStages[0], spec)}!`,
    groups,
    knockoutRounds: koShells,
  };
}

/**
 * Computes the Best 3rd-Place table across all groups (for 48-team GWC and 24-team ENC/AFN/ANC).
 */
export function computeBestThirdPlaceTable(
  run: TournamentRunState,
): TournamentStandingRow[] {
  const thirds: TournamentStandingRow[] = [];
  for (const grp of run.groups) {
    const sorted = sortStandingRows(grp.rows);
    if (sorted[2]) {
      thirds.push({...sorted[2], groupId: grp.id});
    }
  }
  return sortStandingRows(thirds);
}

/**
 * Evaluates a row's qualification / relegation zone highlight for UI tables.
 */
export function getRowQualificationZone(
  run: TournamentRunState,
  spec: WorldTournamentSpec,
  rowIndex: number, // 0-based inside sorted group/league table
  totalRows: number,
): {
  zone: TournamentQualificationZone;
  badgeText: string;
  rowBgClass: string;
  rankPillClass: string;
} {
  void run;
  const rank = rowIndex + 1;

  if (spec.structureType === 'PURE_LEAGUE') {
    const relegStart = totalRows >= 20 ? 18 : 16;
    const contLimit = spec.id === 'BRA1' ? 6 : 4;
    if (rank === 1) {
      return {
        zone: 'QUALIFY_DIRECT',
        badgeText: '👑 Title Leader',
        rowBgClass: 'bg-emerald-950/60',
        rankPillClass: 'bg-amber-400 text-slate-950 font-black',
      };
    }
    if (rank <= contLimit) {
      return {
        zone: 'CONTINENTAL_SPOT',
        badgeText: '🔵 Continental',
        rowBgClass: 'bg-slate-900',
        rankPillClass: 'bg-sky-500 text-slate-950 font-black',
      };
    }
    if (rank >= relegStart) {
      return {
        zone: 'ELIMINATED_OR_RELEGATED',
        badgeText: '🔴 Relegation',
        rowBgClass: 'bg-rose-950/40',
        rankPillClass: 'bg-rose-600 text-white font-black',
      };
    }
    return {
      zone: 'NEUTRAL',
      badgeText: 'Mid-Table',
      rowBgClass: 'bg-slate-950',
      rankPillClass: 'bg-slate-800 text-slate-300 font-bold',
    };
  }

  if (spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT') {
    if (rank <= 8) {
      return {
        zone: 'QUALIFY_DIRECT',
        badgeText: '🟢 Direct R16',
        rowBgClass: 'bg-emerald-950/55',
        rankPillClass: 'bg-emerald-500 text-slate-950 font-black',
      };
    }
    if (rank <= 24) {
      return {
        zone: 'QUALIFY_PLAYOFF_OR_BEST3',
        badgeText: '🟡 Play-Off',
        rowBgClass: 'bg-slate-900',
        rankPillClass: 'bg-amber-400 text-slate-950 font-black',
      };
    }
    return {
      zone: 'ELIMINATED_OR_RELEGATED',
      badgeText: '🔴 Eliminated',
      rowBgClass: 'bg-rose-950/35',
      rankPillClass: 'bg-rose-600 text-white font-bold',
    };
  }

  // GROUP_AND_KNOCKOUT
  if (rank <= spec.topPerGroupAdvance) {
    return {
      zone: 'QUALIFY_DIRECT',
      badgeText: '🟢 Qualifies',
      rowBgClass: 'bg-emerald-950/55',
      rankPillClass: 'bg-emerald-500 text-slate-950 font-black',
    };
  }
  if (spec.bestThirdPlaceAdvance > 0 && rank === 3) {
    return {
      zone: 'QUALIFY_PLAYOFF_OR_BEST3',
      badgeText: '🟡 3rd Race',
      rowBgClass: 'bg-slate-900',
      rankPillClass: 'bg-amber-400 text-slate-950 font-black',
    };
  }
  return {
    zone: 'ELIMINATED_OR_RELEGATED',
    badgeText: '🔴 Out',
    rowBgClass: 'bg-rose-950/35',
    rankPillClass: 'bg-rose-600 text-white font-bold',
  };
}

/**
 * Resolves the user's current active fixture & stage badge text for Main Menu & Match HUD.
 */
export function getCurrentUserFixtureInfo(run: TournamentRunState): {
  fixture: TournamentFixtureNode | null;
  opponentClubId: string;
  isKnockout: boolean;
  stageShortBadge: string;
  stageFullLabel: string;
} {
  const spec = getTournamentSpec(run.tournamentId);

  if (run.phase === 'TOURNAMENT_COMPLETE') {
    const champClub = run.championClubId
      ? findClubById(run.championClubId)
      : undefined;
    return {
      fixture: null,
      opponentClubId: '',
      isKnockout: false,
      stageShortBadge:
        run.userStatus === 'CHAMPION'
          ? '🏆 CHAMPIONS!'
          : '🏁 CUP COMPLETE',
      stageFullLabel: champClub
        ? `Champion: ${champClub.name}`
        : 'Tournament Complete',
    };
  }

  if (run.userStatus === 'ELIMINATED') {
    return {
      fixture: null,
      opponentClubId: '',
      isKnockout: isKnockoutStage(run.phase),
      stageShortBadge: `⚠️ Eliminated (${run.eliminatedStageLabel || 'Out'})`,
      stageFullLabel: `Eliminated in ${run.eliminatedStageLabel || 'Tournament'}`,
    };
  }

  if (run.phase === 'GROUP_STAGE') {
    const userGrp =
      run.groups.find((g) => g.id === run.userGroupId) || run.groups[0];
    const md = run.currentGroupMatchday;
    const fx =
      userGrp?.fixtures.find(
        (f) =>
          f.matchday === md &&
          !f.isPlayed &&
          (f.homeClubId === run.userClubId || f.awayClubId === run.userClubId),
      ) ||
      userGrp?.fixtures.find(
        (f) =>
          !f.isPlayed &&
          (f.homeClubId === run.userClubId || f.awayClubId === run.userClubId),
      ) ||
      null;

    const oppId = fx
      ? fx.homeClubId === run.userClubId
        ? fx.awayClubId
        : fx.homeClubId
      : '';

    const shortBadge =
      spec.structureType === 'PURE_LEAGUE'
        ? `League • MD ${md}/${run.totalGroupMatchdays}`
        : spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
          ? `League Phase • MD ${md}/${run.totalGroupMatchdays}`
          : `${userGrp?.shortName || `Group ${run.userGroupId}`} • MD ${md}/${run.totalGroupMatchdays}`;

    return {
      fixture: fx,
      opponentClubId: oppId,
      isKnockout: false,
      stageShortBadge: shortBadge,
      stageFullLabel: `${spec.shortName} — ${shortBadge}`,
    };
  }

  // Knockout Stage
  const isSwissPlayoff =
    spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
    run.phase === 'ROUND_OF_32';
  const roundObj = run.knockoutRounds.find((r) => r.stageId === run.phase);
  const fx =
    roundObj?.ties.find(
      (t) =>
        !t.isPlayed &&
        (t.homeClubId === run.userClubId || t.awayClubId === run.userClubId),
    ) || null;
  const oppId = fx
    ? fx.homeClubId === run.userClubId
      ? fx.awayClubId
      : fx.homeClubId
    : '';

  const stageName = getStageDisplayLabel(run.phase, spec, isSwissPlayoff);
  const shortBadge =
    run.phase === 'FINAL' ? `🏆 ${stageName.toUpperCase()}` : `⚔️ ${stageName}`;

  return {
    fixture: fx,
    opponentClubId: oppId,
    isKnockout: true,
    stageShortBadge: shortBadge,
    stageFullLabel: `${spec.shortName} — ${stageName}`,
  };
}

/**
 * Transitions a finished GROUP_STAGE into the opening Knockout Round (or completes a Pure League).
 */
function transitionFromGroupStageToKnockout(
  run: TournamentRunState,
  spec: WorldTournamentSpec,
): {
  updatedRun: TournamentRunState;
  didWinTournament: boolean;
  didQualifyKnockout: boolean;
  didEliminateUser: boolean;
  userFinalLeagueRank?: number;
} {
  // Case A: PURE_LEAGUE (20 or 18 clubs) -> Crown #1 League Champion!
  if (spec.structureType === 'PURE_LEAGUE') {
    const leagueGrp = run.groups[0];
    const sorted = sortStandingRows(leagueGrp?.rows || []);
    const champId = sorted[0]?.clubId || run.userClubId;
    const userIdx = sorted.findIndex((r) => r.clubId === run.userClubId);
    const userRank = userIdx >= 0 ? userIdx + 1 : 1;
    const userWon = champId === run.userClubId;
    const champClub = findClubById(champId);

    return {
      updatedRun: {
        ...run,
        phase: 'TOURNAMENT_COMPLETE',
        championClubId: champId,
        userStatus: userWon ? 'CHAMPION' : 'ELIMINATED',
        eliminatedStageLabel: userWon ? undefined : `Finished #${userRank}`,
        bannerHeadline: userWon
          ? `🏆 LEAGUE CHAMPIONS! ${champClub.name.toUpperCase()} LIFTS ${spec.name.toUpperCase()}!`
          : `🏁 SEASON COMPLETE — ${champClub.name} Crowned Champion (You Finished #${userRank}/${sorted.length})`,
        bannerDetail: userWon
          ? `Finished #1 with ${sorted[0]?.pts || 0} PTS (+${spec.prizeCredits.toLocaleString()} CR Title Prize)!`
          : `Final League Standing: #${userRank} of ${sorted.length} clubs.`,
      },
      didWinTournament: userWon,
      didQualifyKnockout: false,
      didEliminateUser: !userWon,
      userFinalLeagueRank: userRank,
    };
  }

  // Case B: 36-CLUB SWISS LEAGUE PHASE (Top 8 Direct R16, Ranks 9–24 Play-Off R32)
  if (spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT') {
    const swissGrp = run.groups[0];
    const sorted = sortStandingRows(swissGrp?.rows || []);
    const top8Ids = sorted.slice(0, 8).map((r) => r.clubId);
    const playoff16Ids = sorted.slice(8, 24).map((r) => r.clubId);
    const userRankIdx = sorted.findIndex((r) => r.clubId === run.userClubId);
    const userRank = userRankIdx >= 0 ? userRankIdx + 1 : 36;

    const playoffPairs = seedKnockoutPairs(playoff16Ids);
    const nextRounds = run.knockoutRounds.map((kr) => ({
      ...kr,
      ties: kr.ties.map((t) => ({...t})),
    }));
    const r32Idx = nextRounds.findIndex((r) => r.stageId === 'ROUND_OF_32');
    const r16Idx = nextRounds.findIndex((r) => r.stageId === 'ROUND_OF_16');

    if (userRank <= 8) {
      // User earned Top-8 Direct Seed to Round of 16! Simulate the 8 AI Play-Off ties automatically!
      const playoffWinners: string[] = [];
      if (r32Idx >= 0) {
        nextRounds[r32Idx].ties = playoffPairs.map((pair, idx) => {
          const sim = simulateAiMatchResult(pair.home, pair.away, true);
          playoffWinners.push(sim.winnerId);
          return {
            id: `ko_ROUND_OF_32_${idx}`,
            matchday: 1,
            stageId: 'ROUND_OF_32',
            homeClubId: pair.home,
            awayClubId: pair.away,
            homeScore: sim.homeGoals,
            awayScore: sim.awayGoals,
            penaltiesText: sim.penaltiesText,
            winnerId: sim.winnerId,
            isPlayed: true,
          };
        });
      }
      if (r16Idx >= 0) {
        nextRounds[r16Idx].ties = top8Ids.map((seedClubId, idx) => {
          const challengerId =
            playoffWinners[playoffWinners.length - 1 - idx] ||
            playoffWinners[idx] ||
            seedClubId;
          return {
            id: `ko_ROUND_OF_16_${idx}`,
            matchday: 2,
            stageId: 'ROUND_OF_16',
            homeClubId: seedClubId,
            awayClubId: challengerId,
            isPlayed: false,
          };
        });
      }
      return {
        updatedRun: {
          ...run,
          phase: 'ROUND_OF_16',
          justQualifiedKnockout: true,
          userStatus: 'ACTIVE',
          knockoutRounds: nextRounds,
          bannerHeadline: `🎉 TOP-8 SWISS SEED (#${userRank}/36)! QUALIFIED DIRECTLY FOR ROUND OF 16!`,
          bannerDetail:
            'Knockout Play-Off completed — your club bypassed R32 straight into the Round of 16!',
        },
        didWinTournament: false,
        didQualifyKnockout: true,
        didEliminateUser: false,
      };
    }

    if (userRank <= 24) {
      // User enters Knockout Play-Off (Round of 32)!
      if (r32Idx >= 0) {
        nextRounds[r32Idx].ties = playoffPairs.map((pair, idx) => ({
          id: `ko_ROUND_OF_32_${idx}`,
          matchday: 1,
          stageId: 'ROUND_OF_32',
          homeClubId: pair.home,
          awayClubId: pair.away,
          isPlayed: false,
        }));
      }
      return {
        updatedRun: {
          ...run,
          phase: 'ROUND_OF_32',
          justQualifiedKnockout: true,
          userStatus: 'ACTIVE',
          knockoutRounds: nextRounds,
          bannerHeadline: `🎉 QUALIFIED FOR KNOCKOUT PLAY-OFF (RANK #${userRank}/36)!`,
          bannerDetail:
            'Win this do-or-die Knockout Play-Off tie to join the Top 8 seeds in the Round of 16!',
        },
        didWinTournament: false,
        didQualifyKnockout: true,
        didEliminateUser: false,
      };
    }

    // Eliminated (Ranks 25..36)
    if (r32Idx >= 0) {
      nextRounds[r32Idx].ties = playoffPairs.map((pair, idx) => ({
        id: `ko_ROUND_OF_32_${idx}`,
        matchday: 1,
        stageId: 'ROUND_OF_32',
        homeClubId: pair.home,
        awayClubId: pair.away,
        isPlayed: false,
      }));
    }
    return {
      updatedRun: {
        ...run,
        phase: 'ROUND_OF_32',
        userStatus: 'ELIMINATED',
        eliminatedStageLabel: `League Phase (#${userRank}/36)`,
        knockoutRounds: nextRounds,
        bannerHeadline: `⚠️ ELIMINATED IN 36-CLUB LEAGUE PHASE (FINISHED #${userRank}/36)`,
        bannerDetail:
          'Top 24 clubs advanced to the Knockout Bracket. Simulate the rest of the cup to crown the AI winner or start a new campaign!',
      },
      didWinTournament: false,
      didQualifyKnockout: false,
      didEliminateUser: true,
    };
  }

  // Case C: MULTI-GROUP + KNOCKOUT (48->32, 32->16, 24->16, 16->8, 10->4)
  const winners: TournamentStandingRow[] = [];
  const runnersUp: TournamentStandingRow[] = [];
  const extraQualifiers: TournamentStandingRow[] = [];

  for (const grp of run.groups) {
    const sorted = sortStandingRows(grp.rows);
    if (sorted[0]) winners.push({...sorted[0], groupId: grp.id});
    if (spec.topPerGroupAdvance >= 2 && sorted[1]) {
      runnersUp.push({...sorted[1], groupId: grp.id});
    }
    if (spec.topPerGroupAdvance > 2) {
      for (let k = 2; k < spec.topPerGroupAdvance; k++) {
        if (sorted[k]) extraQualifiers.push({...sorted[k], groupId: grp.id});
      }
    }
  }

  const bestThirds =
    spec.bestThirdPlaceAdvance > 0
      ? computeBestThirdPlaceTable(run).slice(0, spec.bestThirdPlaceAdvance)
      : [];

  let bracketPairs: Array<{home: string; away: string}> = [];

  if (spec.bestThirdPlaceAdvance > 0 || spec.topPerGroupAdvance > 2) {
    // Rank group winners, runners-up, and best 3rd-place qualifiers cleanly
    const rankedWinners = sortStandingRows(winners).map((r) => r.clubId);
    const rankedRunners = sortStandingRows(runnersUp).map((r) => r.clubId);
    const rankedExtras = sortStandingRows([
      ...extraQualifiers,
      ...bestThirds,
    ]).map((r) => r.clubId);
    const allQualifiedIds = [
      ...rankedWinners,
      ...rankedRunners,
      ...rankedExtras,
    ];
    bracketPairs = seedKnockoutPairs(allQualifiedIds);
  } else {
    // Classic Cross-Group Pairing: A1 vs B2, C1 vs D2, ..., B1 vs A2, D1 vs C2!
    const gCount = run.groups.length;
    const leftHalf: Array<{home: string; away: string}> = [];
    const rightHalf: Array<{home: string; away: string}> = [];
    for (let i = 0; i < gCount; i += 2) {
      const gA = sortStandingRows(run.groups[i]?.rows || []);
      const gB = sortStandingRows(run.groups[i + 1]?.rows || []);
      const a1 = gA[0]?.clubId || run.userClubId;
      const a2 = gA[1]?.clubId || a1;
      const b1 = gB[0]?.clubId || a2;
      const b2 = gB[1]?.clubId || b1;
      leftHalf.push({home: a1, away: b2});
      rightHalf.push({home: b1, away: a2});
    }
    bracketPairs = [...leftHalf, ...rightHalf];
  }

  const qualifiedSet = new Set<string>();
  bracketPairs.forEach((p) => {
    qualifiedSet.add(p.home);
    qualifiedSet.add(p.away);
  });

  const openingKoStage = spec.knockoutStages[0] || 'FINAL';
  const openingLabel = getStageDisplayLabel(openingKoStage, spec);
  const nextRounds = run.knockoutRounds.map((kr) => ({
    ...kr,
    ties: kr.ties.map((t) => ({...t})),
  }));
  const openIdx = nextRounds.findIndex((r) => r.stageId === openingKoStage);
  if (openIdx >= 0) {
    nextRounds[openIdx].ties = bracketPairs.map((p, idx) => ({
      id: `ko_${openingKoStage}_${idx}`,
      matchday: idx + 1,
      stageId: openingKoStage,
      homeClubId: p.home,
      awayClubId: p.away,
      isPlayed: false,
    }));
  }

  const userQualified = qualifiedSet.has(run.userClubId);
  const userGrpObj = run.groups.find((g) => g.id === run.userGroupId);
  const userGrpRank =
    (userGrpObj
      ? sortStandingRows(userGrpObj.rows).findIndex(
          (r) => r.clubId === run.userClubId,
        )
      : 0) + 1;

  if (userQualified) {
    return {
      updatedRun: {
        ...run,
        phase: openingKoStage,
        justQualifiedKnockout: true,
        userStatus: 'ACTIVE',
        knockoutRounds: nextRounds,
        bannerHeadline: `🎉 QUALIFIED FOR ${openingLabel.toUpperCase()}! (${userGrpObj?.shortName || `Group ${run.userGroupId}`} Rank #${userGrpRank})`,
        bannerDetail: `The Knockout Stage begins! Draws at 90' go straight to Penalty Shootout.`,
      },
      didWinTournament: false,
      didQualifyKnockout: true,
      didEliminateUser: false,
    };
  }

  return {
    updatedRun: {
      ...run,
      phase: openingKoStage,
      userStatus: 'ELIMINATED',
      eliminatedStageLabel: `Group ${run.userGroupId} (#${userGrpRank})`,
      knockoutRounds: nextRounds,
      bannerHeadline: `⚠️ ELIMINATED IN GROUP STAGE (Group ${run.userGroupId} Rank #${userGrpRank})`,
      bannerDetail:
        'Your campaign ended in the Group Stage. Simulate the knockout bracket to crown the AI champion or launch a new tournament!',
    },
    didWinTournament: false,
    didQualifyKnockout: false,
    didEliminateUser: true,
  };
}

/**
 * Records the user's match result (Home/User vs Away/Opponent), simulates all concurrent
 * group/league/knockout fixtures for the current matchday or round, and advances the stage!
 */
export function resolveUserTournamentMatch(
  run: TournamentRunState,
  userGoals: number,
  oppGoals: number,
  penaltyWinner?: 'HOME' | 'AWAY',
): {
  nextRun: TournamentRunState;
  didWinTournament: boolean;
  didQualifyKnockout: boolean;
  didEliminateUser: boolean;
  userFinalLeagueRank?: number;
} {
  const spec = getTournamentSpec(run.tournamentId);

  // ---------------- 1. GROUP STAGE / SWISS / PURE LEAGUE MATCHDAY ----------------
  if (run.phase === 'GROUP_STAGE') {
    const md = run.currentGroupMatchday;
    const updatedGroups: TournamentGroupState[] = run.groups.map((grp) => {
      let rows = grp.rows.map((r) => ({...r}));
      const fixtures = grp.fixtures.map((fx) => {
        if (fx.isPlayed || fx.matchday !== md) return fx;

        const isUserHome = fx.homeClubId === run.userClubId;
        const isUserAway = fx.awayClubId === run.userClubId;

        if (isUserHome || isUserAway) {
          const hG = isUserHome ? userGoals : oppGoals;
          const aG = isUserHome ? oppGoals : userGoals;
          rows = applyMatchToRows(rows, fx.homeClubId, fx.awayClubId, hG, aG);
          return {
            ...fx,
            homeScore: hG,
            awayScore: aG,
            winnerId:
              hG > aG ? fx.homeClubId : aG > hG ? fx.awayClubId : undefined,
            isPlayed: true,
          };
        }

        const sim = simulateAiMatchResult(fx.homeClubId, fx.awayClubId, false);
        rows = applyMatchToRows(
          rows,
          fx.homeClubId,
          fx.awayClubId,
          sim.homeGoals,
          sim.awayGoals,
        );
        return {
          ...fx,
          homeScore: sim.homeGoals,
          awayScore: sim.awayGoals,
          winnerId: sim.winnerId || undefined,
          isPlayed: true,
        };
      });

      return {
        ...grp,
        rows: sortStandingRows(rows),
        fixtures,
      };
    });

    const nextPlayedCount = run.playerMatchesPlayed + 1;

    // Check if Group Stage / League Season is still ongoing
    if (md < run.totalGroupMatchdays) {
      const nextMd = md + 1;
      const userGrp =
        updatedGroups.find((g) => g.id === run.userGroupId) || updatedGroups[0];
      const userRank =
        (userGrp
          ? sortStandingRows(userGrp.rows).findIndex(
              (r) => r.clubId === run.userClubId,
            )
          : 0) + 1;

      const stagePrefix =
        spec.structureType === 'PURE_LEAGUE'
          ? `League Rank #${userRank}/${userGrp?.rows.length || spec.teamCount}`
          : spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
            ? `Swiss Rank #${userRank}/36`
            : `${userGrp?.shortName || `Group ${run.userGroupId}`} Rank #${userRank}`;

      return {
        nextRun: {
          ...run,
          groups: updatedGroups,
          currentGroupMatchday: nextMd,
          playerMatchesPlayed: nextPlayedCount,
          justQualifiedKnockout: false,
          bannerHeadline: `${spec.icon} ${stagePrefix} • Matchday ${nextMd}/${run.totalGroupMatchdays}`,
          bannerDetail: spec.formatDescription,
        },
        didWinTournament: false,
        didQualifyKnockout: false,
        didEliminateUser: false,
      };
    }

    // Group Stage / League Season has finished all matchdays!
    const transitioned = transitionFromGroupStageToKnockout(
      {
        ...run,
        groups: updatedGroups,
        playerMatchesPlayed: nextPlayedCount,
      },
      spec,
    );
    return {
      nextRun: transitioned.updatedRun,
      didWinTournament: transitioned.didWinTournament,
      didQualifyKnockout: transitioned.didQualifyKnockout,
      didEliminateUser: transitioned.didEliminateUser,
      userFinalLeagueRank: transitioned.userFinalLeagueRank,
    };
  }

  // ---------------- 2. KNOCKOUT ROUND RESOLUTION ----------------
  if (isKnockoutStage(run.phase)) {
    const activeStage = run.phase;
    const isSwissPlayoff =
      spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
      activeStage === 'ROUND_OF_32';
    const currentStageLabel = getStageDisplayLabel(
      activeStage,
      spec,
      isSwissPlayoff,
    );

    const nextRounds = run.knockoutRounds.map((kr) => ({
      ...kr,
      ties: kr.ties.map((t) => ({...t})),
    }));
    const rIdx = nextRounds.findIndex((r) => r.stageId === activeStage);
    if (rIdx < 0) {
      return {
        nextRun: run,
        didWinTournament: false,
        didQualifyKnockout: false,
        didEliminateUser: false,
      };
    }

    let userWonTie = false;
    const winnersOfRound: string[] = [];

    nextRounds[rIdx].ties = nextRounds[rIdx].ties.map((tie) => {
      const isUserHome = tie.homeClubId === run.userClubId;
      const isUserAway = tie.awayClubId === run.userClubId;

      if (isUserHome || isUserAway) {
        const hG = isUserHome ? userGoals : oppGoals;
        const aG = isUserHome ? oppGoals : userGoals;
        // Note: In App.tsx Live Play / Shootout, 'HOME' means userClub and 'AWAY' means opponentClub!
        const userWon =
          userGoals > oppGoals ||
          (userGoals === oppGoals && penaltyWinner !== 'AWAY');
        userWonTie = userWon;
        const winClubId = userWon
          ? run.userClubId
          : isUserHome
            ? tie.awayClubId
            : tie.homeClubId;
        winnersOfRound.push(winClubId);
        const winClubObj = findClubById(winClubId);
        const pensStr =
          hG === aG ? `(${winClubObj.code} won on pens)` : undefined;

        return {
          ...tie,
          homeScore: hG,
          awayScore: aG,
          penaltiesText: pensStr,
          winnerId: winClubId,
          isPlayed: true,
        };
      }

      const sim = simulateAiMatchResult(tie.homeClubId, tie.awayClubId, true);
      winnersOfRound.push(sim.winnerId);
      return {
        ...tie,
        homeScore: sim.homeGoals,
        awayScore: sim.awayGoals,
        penaltiesText: sim.penaltiesText,
        winnerId: sim.winnerId,
        isPlayed: true,
      };
    });

    const nextPlayedCount = run.playerMatchesPlayed + 1;

    // Check if this was the GRAND FINAL!
    if (activeStage === 'FINAL' || rIdx === nextRounds.length - 1) {
      const finalWinnerId = winnersOfRound[0] || run.userClubId;
      const champClub = findClubById(finalWinnerId);
      const didWin = finalWinnerId === run.userClubId;
      return {
        nextRun: {
          ...run,
          phase: 'TOURNAMENT_COMPLETE',
          playerMatchesPlayed: nextPlayedCount,
          justQualifiedKnockout: false,
          championClubId: finalWinnerId,
          userStatus: didWin ? 'CHAMPION' : 'ELIMINATED',
          eliminatedStageLabel: didWin ? undefined : currentStageLabel,
          knockoutRounds: nextRounds,
          bannerHeadline: didWin
            ? `🏆 CHAMPIONS! ${champClub.name.toUpperCase()} LIFTS ${spec.name.toUpperCase()}!`
            : `🥈 RUNNER-UP IN ${currentStageLabel.toUpperCase()} — ${champClub.name} Lifts the Trophy`,
          bannerDetail: didWin
            ? `Conquered all ${run.teamCount} contenders to claim +${spec.prizeCredits.toLocaleString()} CR Prize!`
            : `Fell just short in the ${currentStageLabel}. Start a new campaign anytime!`,
        },
        didWinTournament: didWin,
        didQualifyKnockout: false,
        didEliminateUser: !didWin,
      };
    }

    // Seed the NEXT Knockout Round!
    const nextRoundState = nextRounds[rIdx + 1];
    const nextStageId = nextRoundState.stageId;
    const nextStageLabel = getStageDisplayLabel(nextStageId, spec);

    if (
      spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
      activeStage === 'ROUND_OF_32' &&
      nextStageId === 'ROUND_OF_16'
    ) {
      // Pair Top 8 Swiss League seeds against the 8 Play-Off winners!
      const swissSorted = sortStandingRows(run.groups[0]?.rows || []);
      const top8Ids = swissSorted.slice(0, 8).map((r) => r.clubId);
      nextRounds[rIdx + 1].ties = top8Ids.map((seedId, idx) => ({
        id: `ko_ROUND_OF_16_${idx}`,
        matchday: idx + 1,
        stageId: 'ROUND_OF_16',
        homeClubId: seedId,
        awayClubId:
          winnersOfRound[winnersOfRound.length - 1 - idx] ||
          winnersOfRound[idx] ||
          seedId,
        isPlayed: false,
      }));
    } else {
      const nextTies: TournamentFixtureNode[] = [];
      for (let i = 0; i < winnersOfRound.length; i += 2) {
        const homeW = winnersOfRound[i] || run.userClubId;
        const awayW = winnersOfRound[i + 1] || homeW;
        nextTies.push({
          id: `ko_${nextStageId}_${i / 2}`,
          matchday: i / 2 + 1,
          stageId: nextStageId,
          homeClubId: homeW,
          awayClubId: awayW,
          isPlayed: false,
        });
      }
      nextRounds[rIdx + 1].ties = nextTies;
    }

    if (userWonTie) {
      return {
        nextRun: {
          ...run,
          phase: nextStageId,
          playerMatchesPlayed: nextPlayedCount,
          justQualifiedKnockout: true,
          userStatus: 'ACTIVE',
          knockoutRounds: nextRounds,
          bannerHeadline: `🎉 ADVANCED TO ${nextStageLabel.toUpperCase()}!`,
          bannerDetail: `${spec.name} Knockout Stage — every match is do-or-die!`,
        },
        didWinTournament: false,
        didQualifyKnockout: true,
        didEliminateUser: false,
      };
    }

    return {
      nextRun: {
        ...run,
        phase: nextStageId,
        playerMatchesPlayed: nextPlayedCount,
        justQualifiedKnockout: false,
        userStatus: 'ELIMINATED',
        eliminatedStageLabel: currentStageLabel,
        knockoutRounds: nextRounds,
        bannerHeadline: `⚠️ KNOCKED OUT IN ${currentStageLabel.toUpperCase()}`,
        bannerDetail:
          'Simulate the remaining knockout rounds to crown the AI champion, or start a new tournament campaign!',
      },
      didWinTournament: false,
      didQualifyKnockout: false,
      didEliminateUser: true,
    };
  }

  return {
    nextRun: run,
    didWinTournament: false,
    didQualifyKnockout: false,
    didEliminateUser: false,
  };
}

/**
 * Simulates all remaining unplayed Group Matchdays & Knockout Rounds to crown the AI Tournament Champion!
 */
export function simulateRemainderOfTournament(
  initialRun: TournamentRunState,
): TournamentRunState {
  const spec = getTournamentSpec(initialRun.tournamentId);
  let cur: TournamentRunState = {
    ...initialRun,
    groups: initialRun.groups.map((g) => ({
      ...g,
      rows: g.rows.map((r) => ({...r})),
      fixtures: g.fixtures.map((f) => ({...f})),
    })),
    knockoutRounds: initialRun.knockoutRounds.map((kr) => ({
      ...kr,
      ties: kr.ties.map((t) => ({...t})),
    })),
  };

  let guard = 0;
  while (cur.phase !== 'TOURNAMENT_COMPLETE' && guard < 30) {
    guard += 1;
    if (cur.phase === 'GROUP_STAGE') {
      const md = cur.currentGroupMatchday;
      cur.groups = cur.groups.map((grp) => {
        let rows = grp.rows.map((r) => ({...r}));
        const fixtures = grp.fixtures.map((fx) => {
          if (fx.isPlayed || fx.matchday !== md) return fx;
          const sim = simulateAiMatchResult(fx.homeClubId, fx.awayClubId, false);
          rows = applyMatchToRows(
            rows,
            fx.homeClubId,
            fx.awayClubId,
            sim.homeGoals,
            sim.awayGoals,
          );
          return {
            ...fx,
            homeScore: sim.homeGoals,
            awayScore: sim.awayGoals,
            winnerId: sim.winnerId || undefined,
            isPlayed: true,
          };
        });
        return {...grp, rows: sortStandingRows(rows), fixtures};
      });

      if (md < cur.totalGroupMatchdays) {
        cur.currentGroupMatchday = md + 1;
      } else {
        const trans = transitionFromGroupStageToKnockout(cur, spec);
        cur = {
          ...trans.updatedRun,
          userStatus:
            initialRun.userStatus === 'ELIMINATED'
              ? 'ELIMINATED'
              : trans.updatedRun.userStatus,
          eliminatedStageLabel:
            initialRun.eliminatedStageLabel ||
            trans.updatedRun.eliminatedStageLabel,
        };
      }
    } else if (isKnockoutStage(cur.phase)) {
      const rIdx = cur.knockoutRounds.findIndex((r) => r.stageId === cur.phase);
      if (rIdx < 0) break;
      const winners: string[] = [];
      cur.knockoutRounds[rIdx].ties = cur.knockoutRounds[rIdx].ties.map(
        (tie) => {
          if (tie.isPlayed && tie.winnerId) {
            winners.push(tie.winnerId);
            return tie;
          }
          const sim = simulateAiMatchResult(
            tie.homeClubId,
            tie.awayClubId,
            true,
          );
          winners.push(sim.winnerId);
          return {
            ...tie,
            homeScore: sim.homeGoals,
            awayScore: sim.awayGoals,
            penaltiesText: sim.penaltiesText,
            winnerId: sim.winnerId,
            isPlayed: true,
          };
        },
      );

      if (cur.phase === 'FINAL' || rIdx === cur.knockoutRounds.length - 1) {
        const champId = winners[0] || cur.userClubId;
        const champClub = findClubById(champId);
        cur = {
          ...cur,
          phase: 'TOURNAMENT_COMPLETE',
          championClubId: champId,
          bannerHeadline: `🏆 ${champClub.name.toUpperCase()} CROWNED ${spec.shortName.toUpperCase()} CHAMPION!`,
          bannerDetail: `All knockout rounds simulated (${cur.eliminatedStageLabel ? `Your Run: ${cur.eliminatedStageLabel}` : 'Tournament Complete'}). Click Start New Campaign to compete again!`,
        };
      } else {
        const nextStage = cur.knockoutRounds[rIdx + 1].stageId;
        if (
          spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
          cur.phase === 'ROUND_OF_32' &&
          nextStage === 'ROUND_OF_16'
        ) {
          const top8Ids = sortStandingRows(cur.groups[0]?.rows || [])
            .slice(0, 8)
            .map((r) => r.clubId);
          cur.knockoutRounds[rIdx + 1].ties = top8Ids.map((seedId, idx) => ({
            id: `ko_ROUND_OF_16_${idx}`,
            matchday: idx + 1,
            stageId: 'ROUND_OF_16',
            homeClubId: seedId,
            awayClubId:
              winners[winners.length - 1 - idx] || winners[idx] || seedId,
            isPlayed: false,
          }));
        } else {
          const nextTies: TournamentFixtureNode[] = [];
          for (let i = 0; i < winners.length; i += 2) {
            nextTies.push({
              id: `ko_${nextStage}_${i / 2}`,
              matchday: i / 2 + 1,
              stageId: nextStage,
              homeClubId: winners[i] || cur.userClubId,
              awayClubId: winners[i + 1] || winners[i] || cur.userClubId,
              isPlayed: false,
            });
          }
          cur.knockoutRounds[rIdx + 1].ties = nextTies;
        }
        cur.phase = nextStage;
      }
    }
  }

  return cur;
}
