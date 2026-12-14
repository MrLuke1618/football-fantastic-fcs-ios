import {
  BUYABLE_STADIUMS_CATALOG,
  BuyableStadiumId,
  CLUB_FACILITIES_CATALOG,
  CLUB_MASCOTS_CATALOG,
  ClubData,
  ClubFacilitiesState,
  ClubMascotState,
  computeAssistantAutoTacticAdvice,
  computeCommercialPerMatchPayout,
  computeFacilityMatchdayUpkeepCr,
  computeLegendOverall,
  CustomLegendProfile,
  evaluateDressingRoomCliques,
  evaluateLegendRelationships,
  FORMATION_LIST,
  FormationName,
  FORMATIONS,
  getBuyableStadiumSpec,
  getClubMascotSpec,
  getMascotEvolutionStage,
  MANAGER_ACHIEVEMENTS_CATALOG,
  OutfitItemId,
  PHYSIO_REHAB_COST_PER_MD,
  PlayModeType,
  SPONSOR_CONTRACTS_CATALOG,
  SquadPlayer,
  TACTICAL_PHILOSOPHIES,
  TacticalCounterEvaluation,
  TacticalPhilosophyId,
  TeamSynergyBreakdownSpec,
  TrainingDrill12Id,
  getTrainingDrill12Spec,
  StakeholderRelationsState,
  WorldTournamentId,
  getTournamentSpec,
} from './clubsData';
import type { LanguageCode } from './i18nData';
import { getUiStrings } from './i18nUiStrings';
import {
  ActiveHeatTalkBuffState,
  computeCreatorMonetizePayout,
} from './scenariosBank';

export type AdvisorHubDestination =
  | 'BENTO_HOME'
  | 'SQUAD'
  | 'TACTICS_2026'
  | 'TRAINING_GROUND'
  | 'TRANSFERS'
  | 'CLUB_FACILITIES'
  | 'DRESSING_ROOM'
  | 'STICKMAN_ANIMATIONS'
  | 'MUSIC_LIBRARY'
  | 'LEAGUE'
  | 'SOCIAL_FLEX'
  | 'CLUB_MASCOT'
  | 'BECOME_A_LEGEND'
  | 'SPONSORS_PRESS'
  | 'WORLD_ATLAS'
  | 'TROPHY_VAULT'
  | 'PASSPORT';

export type AdvisorQuickActionId =
  | 'NAVIGATE'
  | 'APPLY_AUTO_COUNTER_TACTIC';

export interface AdvisorActionButton {
  id: string;
  label: string;
  actionType: AdvisorQuickActionId;
  targetTab?: AdvisorHubDestination;
  tone?: 'emerald' | 'amber' | 'sky';
}

export interface AdvisorChatMessage {
  id: string;
  sender: 'ADVISOR' | 'USER';
  topicBadge?: string;
  headline?: string;
  bullets: string[];
  userText?: string;
  actions?: AdvisorActionButton[];
  timestampLabel: string;
}

export type AdvisorTopicId =
  | 'ROOKIE_START_GUIDE'
  | 'CONTROLS_AND_SET_PIECES'
  | 'OFFSIDE_AND_VAR'
  | 'BEST_CR_NOW'
  | 'SQUAD_CHARACTER'
  | 'STADIUM_ROI'
  | 'MASCOT_ADVICE'
  | 'SPONSOR_FAST_CR'
  | 'BEAT_NEXT_RIVAL'
  | 'LEGEND_TIPS';

export interface AdvisorLiveTelemetryContext {
  credits: number;
  dynastyScore: number;
  matchday: number;
  season: number;
  playMode: PlayModeType;
  userClub: ClubData;
  awayClub: ClubData;
  userSquad: SquadPlayer[];
  formation: FormationName;
  tacticalPhilosophy: TacticalPhilosophyId;
  tacticalCounterEval: TacticalCounterEvaluation;
  homeSynergy: TeamSynergyBreakdownSpec;
  activeNextMatchDrillId: TrainingDrill12Id | null;
  equippedStadiumId: BuyableStadiumId;
  ownedStadiumIds: BuyableStadiumId[];
  clubFacilities: ClubFacilitiesState;
  ownedOutfitIds: OutfitItemId[];
  mascotState: ClubMascotState;
  customLegend: CustomLegendProfile;
  stakeholderRelations: StakeholderRelationsState;
  clubFollowers: number;
  unlockedAchievementIds: string[];
  claimedAchievementIds: string[];
  activeHeatTalkBuff: ActiveHeatTalkBuffState | null;
  activeTournamentId: WorldTournamentId;
  liveStageBadge: string;
  transferTargets: SquadPlayer[];
  youthWonderkids: SquadPlayer[];
}

export interface AdvisorTelemetryDiagnostics {
  unclaimedMilestonesCount: number;
  unclaimedMilestonesCr: number;
  freeStakeholderActionsCr: number;
  readyStakeholderTargets: string[];
  signableSponsorsNow: Array<{
    brandName: string;
    advanceCr: number;
    perMatchCr: number;
    clauseBonusCr: number;
  }>;
  socialClipPayoutCr: number;
  outOfPositionStarters: Array<{
    shirtNumber: number;
    name: string;
    naturalPos: string;
    slotLabel: string;
  }>;
  fatiguedStarters: SquadPlayer[];
  injuredStarters: SquadPlayer[];
  startersMissingPlayStyles: SquadPlayer[];
  legendOvr: number;
  hasInvestorDiscount: boolean;
}

function nowTimeBadge(): string {
  try {
    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Live';
  }
}

export function inspectLiveTelemetry(
  ctx: AdvisorLiveTelemetryContext,
): AdvisorTelemetryDiagnostics {
  const unclaimedSpecs = MANAGER_ACHIEVEMENTS_CATALOG.filter(
    (a) =>
      ctx.unlockedAchievementIds.includes(a.id) &&
      !ctx.claimedAchievementIds.includes(a.id),
  );
  const unclaimedMilestonesCount = unclaimedSpecs.length;
  const unclaimedMilestonesCr = unclaimedSpecs.reduce(
    (sum, a) => sum + a.rewardCredits,
    0,
  );

  const rel = ctx.stakeholderRelations;
  const readyStakeholderTargets: string[] = [];
  let freeStakeholderActionsCr = 0;
  if (rel.lastMediaActionMd !== ctx.matchday) {
    readyStakeholderTargets.push('Media Day (+600 CR)');
    freeStakeholderActionsCr += 600;
  }
  if (rel.lastInvestorActionMd !== ctx.matchday) {
    readyStakeholderTargets.push('Investor ROI Pitch (+800 CR)');
    freeStakeholderActionsCr += 800;
  }
  if (rel.lastHoldersActionMd !== ctx.matchday) {
    readyStakeholderTargets.push('Nation Holders Open Day (+700 CR)');
    freeStakeholderActionsCr += 700;
  }

  const signableSponsorsNow = SPONSOR_CONTRACTS_CATALOG.filter(
    (sp) =>
      !rel.signedSponsorIds.includes(sp.id) &&
      rel.pressApproval >= sp.reqPressApproval &&
      rel.investorApproval >= sp.reqInvestorApproval &&
      rel.holdersApproval >= sp.reqHoldersApproval,
  ).map((sp) => ({
    brandName: `${sp.icon} ${sp.brandName}`,
    advanceCr: sp.signingAdvanceCr,
    perMatchCr: sp.perMatchCr,
    clauseBonusCr: sp.clauseBonusCr,
  }));

  const socialClipPayoutCr = computeCreatorMonetizePayout(ctx.clubFollowers);

  const slots = FORMATIONS[ctx.formation] || FORMATIONS['4-3-3'];
  const xi = ctx.userSquad.slice(0, 11);
  const outOfPositionStarters: Array<{
    shirtNumber: number;
    name: string;
    naturalPos: string;
    slotLabel: string;
  }> = [];

  xi.forEach((p, idx) => {
    const sl = slots[idx] || slots[0];
    if (sl.role !== p.position) {
      outOfPositionStarters.push({
        shirtNumber: p.shirtNumber,
        name: p.shortName || p.fullName,
        naturalPos: p.position,
        slotLabel: sl.label,
      });
    }
  });

  const fatiguedStarters = xi.filter(
    (p) => (p.injuryDaysRemaining || 0) === 0 && (p.stamina ?? 100) < 65,
  );
  const injuredStarters = xi.filter((p) => (p.injuryDaysRemaining || 0) > 0);
  const startersMissingPlayStyles = xi.filter(
    (p) => (p.playStyles?.length || 0) < 3,
  );

  const comm = computeCommercialPerMatchPayout(rel);

  return {
    unclaimedMilestonesCount,
    unclaimedMilestonesCr,
    freeStakeholderActionsCr,
    readyStakeholderTargets,
    signableSponsorsNow,
    socialClipPayoutCr,
    outOfPositionStarters,
    fatiguedStarters,
    injuredStarters,
    startersMissingPlayStyles,
    legendOvr: computeLegendOverall(ctx.customLegend),
    hasInvestorDiscount: comm.hasInvestorUpgradeDiscount,
  };
}

export function buildAdvisorWelcomeGreeting(
  ctx: AdvisorLiveTelemetryContext,
  langCode: LanguageCode = 'en',
): AdvisorChatMessage {
  const ui = getUiStrings(langCode);
  const diag = inspectLiveTelemetry(ctx);
  const bullets: string[] = [];
  const actions: AdvisorActionButton[] = [];

  bullets.push(
    `📊 Live Club Telemetry: ${ctx.userClub.name} (${ctx.homeSynergy.effectiveMatchOvr} EFF OVR) • Treasury: ${ctx.credits.toLocaleString()} CR • Stage: ${ctx.liveStageBadge} vs ${ctx.awayClub.name} (${ctx.awayClub.baseOvr} OVR).`,
  );

  if (diag.unclaimedMilestonesCount > 0) {
    bullets.push(
      `🎁 Instant Free CR Alert: You have ${diag.unclaimedMilestonesCount} unclaimed Milestone(s) worth +${diag.unclaimedMilestonesCr.toLocaleString()} CR waiting in 15. Trophies!`,
    );
    actions.push({
      id: 'welcome_claim_milestones',
      label: `➔ Claim +${diag.unclaimedMilestonesCr.toLocaleString()} CR in 15. Trophies`,
      actionType: 'NAVIGATE',
      targetTab: 'TROPHY_VAULT',
      tone: 'amber',
    });
  }

  if (ctx.credits < 250 && diag.freeStakeholderActionsCr > 0) {
    bullets.push(
      `💼 Zero-Cost Treasury Boost: Run ${diag.readyStakeholderTargets.join(' + ')} in 13. Sponsors right now for +${diag.freeStakeholderActionsCr.toLocaleString()} CR before kickoff!`,
    );
    actions.push({
      id: 'welcome_sponsors',
      label: `➔ Collect +${diag.freeStakeholderActionsCr.toLocaleString()} CR in 13. Sponsors`,
      actionType: 'NAVIGATE',
      targetTab: 'SPONSORS_PRESS',
      tone: 'emerald',
    });
  } else if (diag.signableSponsorsNow.length > 0) {
    const topSp = diag.signableSponsorsNow[0];
    bullets.push(
      `✍️ Sponsor Ready to Sign: ${topSp.brandName} is unlocked in 13. Sponsors for an instant +${topSp.advanceCr.toLocaleString()} CR Advance (+${topSp.perMatchCr} CR/match)!`,
    );
    actions.push({
      id: 'welcome_sign_sponsor',
      label: `➔ Sign ${topSp.brandName} (+${topSp.advanceCr.toLocaleString()} CR)`,
      actionType: 'NAVIGATE',
      targetTab: 'SPONSORS_PRESS',
      tone: 'amber',
    });
  }

  if (diag.outOfPositionStarters.length > 0) {
    const firstOop = diag.outOfPositionStarters[0];
    bullets.push(
      `🟡 Lineup Synergy Alert: ${diag.outOfPositionStarters.length} starter(s) out of natural position (e.g. #${firstOop.shirtNumber} ${firstOop.name} [${firstOop.naturalPos}] in ${firstOop.slotLabel} [-8%]). Use 🎯 Auto-Fit in 01. Squad & XI for a free boost!`,
    );
    actions.push({
      id: 'welcome_fix_squad',
      label: '➔ Fix Lineup Synergy in 01. Squad',
      actionType: 'NAVIGATE',
      targetTab: 'SQUAD',
      tone: 'emerald',
    });
  }

  if (ctx.matchday <= 2 && ctx.dynastyScore < 500) {
    bullets.push(
      '🧭 New Manager Fast-Start: (1) Collect free CR in 13. Sponsors, (2) Apply Auto-Counter in 02. Tactics, and (3) Use ⚡ Through (T) & 🎯 Cross (X) during live play!',
    );
  }

  if (ctx.tacticalCounterEval.verdict !== 'HARD_COUNTER_ADVANTAGE') {
    const rec = computeAssistantAutoTacticAdvice({
      homeClub: ctx.userClub,
      awayClub: ctx.awayClub,
    });
    bullets.push(
      `🧠 Rival Scout (${ctx.awayClub.code}): Deploy ${rec.counterFamily.icon} ${rec.counterFamily.shortName} (${rec.formation}) to unlock a +18% Hard-Counter edge!`,
    );
    actions.push({
      id: 'welcome_auto_counter',
      label: `⚡ Apply ${rec.formation} Counter vs ${ctx.awayClub.code}`,
      actionType: 'APPLY_AUTO_COUNTER_TACTIC',
      tone: 'sky',
    });
  }

  if (actions.length === 0) {
    actions.push(
      {
        id: 'welcome_squad',
        label: '➔ Open 01. Squad & XI',
        actionType: 'NAVIGATE',
        targetTab: 'SQUAD',
        tone: 'emerald',
      },
      {
        id: 'welcome_stadium',
        label: '➔ Open 05. Stadium',
        actionType: 'NAVIGATE',
        targetTab: 'CLUB_FACILITIES',
        tone: 'amber',
      },
    );
  }

  return {
    id: `adv_welcome_${Date.now()}`,
    sender: 'ADVISOR',
    topicBadge: `🤖 ${ui.advisorBadgeLive}`,
    headline: `${ui.advisorOnlineHeadline} (${ctx.credits.toLocaleString()} CR)`,
    bullets,
    actions: actions.slice(0, 3),
    timestampLabel: nowTimeBadge(),
  };
}

export function generateAdvisorTopicReply(
  topic: AdvisorTopicId,
  ctx: AdvisorLiveTelemetryContext,
  langCode: LanguageCode = 'en',
): AdvisorChatMessage {
  const ui = getUiStrings(langCode);
  const diag = inspectLiveTelemetry(ctx);
  const cr = ctx.credits;
  const discountMult = diag.hasInvestorDiscount ? 0.85 : 1;

  if (topic === 'ROOKIE_START_GUIDE') {
    return {
      id: `adv_rookie_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: '🧭 ROOKIE 5-MINUTE START GUIDE',
      headline: `First-Matchday Fast-Start Checklist (MD ${ctx.matchday})`,
      bullets: [
        `1️⃣ Grab Free Starting CR: Open 13. Sponsors to run Matchday PR/Investor actions (+${diag.freeStakeholderActionsCr.toLocaleString()} CR) and sign an eligible Sponsor for an instant cash advance!`,
        `2️⃣ Manage Your 25-Man Squad & Cliques: Check 01. Squad for out-of-position starters (-8% OVR) and Dressing Room Clique friction (${evaluateDressingRoomCliques(ctx.userSquad).badgeLabel}), then pick one of ${FORMATION_LIST.length} Formations & 32 Counter-Tactics in 02. Tactics!`,
        `3️⃣ Lock +18% Tactical Edge & Watch Trade-Offs: Tap ⚡ Apply Auto-Counter below before kickoff. In Competitive Mode, Facility Upgrades cost 20 CR/Lv upkeep and Legend 4-Way Relationships (Boss/Team/Fans/Life) affect selection & passing!`,
        `4️⃣ Live Match RPG & Swipe-to-Curve: On Free Kicks & Penalties, swipe an arc on the pitch to bend around the wall (-15% speed trade-off). At 28' & 67', the clock pauses for 3-choice Special Match Situations!`,
      ],
      actions: [
        {
          id: 'rk_sponsors',
          label: '➔ Step 1: Free CR in 13. Sponsors',
          actionType: 'NAVIGATE',
          targetTab: 'SPONSORS_PRESS',
          tone: 'amber',
        },
        {
          id: 'rk_counter',
          label: `⚡ Step 2: Auto-Counter vs ${ctx.awayClub.code}`,
          actionType: 'APPLY_AUTO_COUNTER_TACTIC',
          tone: 'emerald',
        },
        {
          id: 'rk_legend',
          label: '➔ Step 3: 12. Become A Legend',
          actionType: 'NAVIGATE',
          targetTab: 'BECOME_A_LEGEND',
          tone: 'sky',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'CONTROLS_AND_SET_PIECES') {
    return {
      id: `adv_ctrl_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: '🎮 MATCH CONTROLS & SET PIECES',
      headline: 'Live Pitch Commands, Set-Piece Mini-Games & Controller Map',
      bullets: [
        '⚡ Through Ball [T] & 🎯 Wing Cross [X]: Tap these HUD buttons when your team has possession to thread lead passes behind the defense or whip curved aerial crosses into the 6-yard box!',
        '🙋 Call for Pass [C / Space] & Shouts [Q / W / E]: Call teammates to feed your Created Legend immediately, or fire Encourage / Demand More / Tighten Up touchline shouts.',
        '🎯 Behind-the-Shooter Free Kicks & Penalties: Direct Free Kicks (18–30m) and Penalties shift behind the taker—aim with tap/arrows, pick Left/Knuckleball/Right curl, and lock the Power Bar!',
        '🎮 Bluetooth Controller Support: Pair any MFi/Xbox/PS controller and tap the bottom-right Controller Ready pill anytime for the button map.',
      ],
      actions: [
        {
          id: 'ctrl_tactics',
          label: '➔ Assign Set-Piece Takers (02. Tactics)',
          actionType: 'NAVIGATE',
          targetTab: 'TACTICS_2026',
          tone: 'emerald',
        },
        {
          id: 'ctrl_legend',
          label: '➔ Practice in 12. Become A Legend',
          actionType: 'NAVIGATE',
          targetTab: 'BECOME_A_LEGEND',
          tone: 'amber',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'OFFSIDE_AND_VAR') {
    return {
      id: `adv_var_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: '🚩 OFFSIDE LINESMAN & 📺 VAR',
      headline: 'How Offsides, Linesman Flags & VAR Reviews Work',
      bullets: [
        '🚩 True Second-Last-Defender Tracking: Whenever a Through Ball or forward pass is kicked in the opponent half, the engine snapshots the second-last defender X-line.',
        '📏 Clear Offside (> 1.5m): The assistant referee raises a checkered flag, a dashed Offside Laser Line flashes on the turf, and the defense gets an indirect free kick.',
        '📺 Semi-Automated VAR Checks: Razor-thin offsides ending in a goal, penalty-box contact, or last-man fouls trigger a 2.5-second VAR review where you can 🙌 Appeal to Ref or 🧊 Calm Squad!',
        '⚙️ Customizable: You can switch VAR Review Frequency between Realistic, High Drama, or Off inside ⚙️ Settings → Match & Gameplay.',
      ],
      actions: [
        {
          id: 'var_tactics',
          label: '➔ Tune Line Height (02. Tactics)',
          actionType: 'NAVIGATE',
          targetTab: 'TACTICS_2026',
          tone: 'emerald',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'BEST_CR_NOW') {
    const bullets: string[] = [];
    const actions: AdvisorActionButton[] = [];

    if (cr < 120) {
      bullets.push(
        `🪙 Treasury Check (${cr.toLocaleString()} CR): Don't worry about expensive items yet—you have instant ZERO-COST CR sources available right now!`,
      );
      if (diag.unclaimedMilestonesCount > 0) {
        bullets.push(
          `1️⃣ Claim ${diag.unclaimedMilestonesCount} unlocked Milestone(s) in 15. Trophies for an instant +${diag.unclaimedMilestonesCr.toLocaleString()} CR!`,
        );
        actions.push({
          id: 'cr0_milestones',
          label: `➔ Claim +${diag.unclaimedMilestonesCr.toLocaleString()} CR (15. Trophies)`,
          actionType: 'NAVIGATE',
          targetTab: 'TROPHY_VAULT',
          tone: 'amber',
        });
      }
      if (diag.freeStakeholderActionsCr > 0) {
        bullets.push(
          `2️⃣ Trigger ${diag.readyStakeholderTargets.join(' + ')} in 13. Sponsors for +${diag.freeStakeholderActionsCr.toLocaleString()} CR instantly!`,
        );
        actions.push({
          id: 'cr0_stakeholders',
          label: `➔ Get +${diag.freeStakeholderActionsCr.toLocaleString()} CR (13. Sponsors)`,
          actionType: 'NAVIGATE',
          targetTab: 'SPONSORS_PRESS',
          tone: 'emerald',
        });
      }
      if (diag.signableSponsorsNow.length > 0) {
        const sp = diag.signableSponsorsNow[0];
        bullets.push(
          `3️⃣ Sign ${sp.brandName} in 13. Sponsors for +${sp.advanceCr.toLocaleString()} CR Signing Advance + ${sp.perMatchCr} CR/match!`,
        );
      }
      bullets.push(
        `4️⃣ Monetize a highlight clip in 10. Social (+${diag.socialClipPayoutCr} CR per post) and run a free Training Drill in 03. Training before kickoff (+1,200 CR per win)!`,
      );
      actions.push({
        id: 'cr0_social',
        label: `➔ Monetize Clip (+${diag.socialClipPayoutCr} CR in 10. Social)`,
        actionType: 'NAVIGATE',
        targetTab: 'SOCIAL_FLEX',
        tone: 'sky',
      });
      if (cr >= 100 && ctx.customLegend.isEnabled) {
        bullets.push(
          `💡 With your ${cr} CR right now, you can already buy +2 Stat Upgrade (100 CR) in 12. Legend Career or Sports Science Recovery (100 CR)!`,
        );
      }
    } else if (cr < 500) {
      bullets.push(
        `🪙 Smart Early-Budget Plan (${cr.toLocaleString()} CR): Prioritize permanent OVR & passive match income!`,
      );
      if (cr >= 250) {
        const stLv = ctx.clubFacilities.stadiumLevel || 1;
        const stLv2Cost = Math.round(250 * discountMult);
        bullets.push(
          `🏆 #1 Best ROI (250 CR): Whole-Squad Training Camp (+1 OVR & +1 All Stats to EVERY player in 01. Squad / 03. Training)!`,
        );
        if (stLv === 1) {
          bullets.push(
            `🏟️ #2 Passive Income (${stLv2Cost} CR): Upgrade Stadium & Tifo Wing to Lv.2 in 05. Stadium for +100 CR every single match!`,
          );
        }
        actions.push({
          id: 'cr_low_squad',
          label: '➔ Whole-Squad +1 OVR (250 CR • 01. Squad)',
          actionType: 'NAVIGATE',
          targetTab: 'SQUAD',
          tone: 'emerald',
        });
      } else {
        bullets.push(
          `⚡ Best Immediate Buy (120–180 CR): Upgrade your ${ctx.customLegend.position} Position Line (+1 OVR for 120 CR) OR equip a Synergy PlayStyle Badge (150 CR, +1 OVR) in 01. Squad!`,
        );
        actions.push({
          id: 'cr_120_line',
          label: '➔ Position Unit +1 OVR (120 CR • 01. Squad)',
          actionType: 'NAVIGATE',
          targetTab: 'SQUAD',
          tone: 'emerald',
        });
      }
      const mascotLvCost = ctx.mascotState.level * 180;
      if (ctx.mascotState.level < 10 && cr >= mascotLvCost) {
        bullets.push(
          `🐉 Mascot Evolution (${mascotLvCost} CR): Evolve your Mascot to Lv.${ctx.mascotState.level + 1}/10 in 11. Mascot for stronger team aura & injury protection!`,
        );
        actions.push({
          id: 'cr_low_mascot',
          label: `➔ Evolve Mascot (${mascotLvCost} CR • 11. Mascot)`,
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_MASCOT',
          tone: 'amber',
        });
      }
      const affordableWonderkid = ctx.youthWonderkids.find(
        (w) => w.creditCost <= cr,
      );
      if (affordableWonderkid) {
        bullets.push(
          `🌱 Wonderkid Gem (${affordableWonderkid.creditCost} CR): Promote ${affordableWonderkid.fullName} (${affordableWonderkid.rating} OVR ➔ ${affordableWonderkid.potential} POT) in 04. Transfers!`,
        );
        actions.push({
          id: 'cr_low_wk',
          label: '➔ Promote Wonderkid (04. Transfers)',
          actionType: 'NAVIGATE',
          targetTab: 'TRANSFERS',
          tone: 'sky',
        });
      }
    } else if (cr < 1500) {
      const brickStad = getBuyableStadiumSpec('STAD_BRICK_TERRACE');
      const brickPrice = Math.round(brickStad.priceCredits * discountMult);
      const ownsBrick = ctx.ownedStadiumIds.includes('STAD_BRICK_TERRACE');
      bullets.push(
        `🪙 Mid-Tier Warchest Plan (${cr.toLocaleString()} CR): Lock in permanent Fortress OVR + Whole-XI Gear!`,
      );
      if (!ownsBrick && cr >= brickPrice) {
        bullets.push(
          `🏟️ #1 Top ROI (${brickPrice.toLocaleString()} CR): Buy Tier 2 Brick Terrace Fortress in 05. Stadium (+80 CR/match gate revenue + +1 Home Fortress OVR)!`,
        );
        actions.push({
          id: 'cr_mid_stad',
          label: `➔ Buy Tier 2 Stadium (${brickPrice} CR • 05. Stadium)`,
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_FACILITIES',
          tone: 'emerald',
        });
      }
      bullets.push(
        `👕 Whole-XI Gear Multiplier (600–950 CR): Unlock Emerald Speed-Blades (600 CR) or Aero-Mesh Shirt (900 CR) in 06. Locker Room—once bought, tap "✨ Equip XI" to boost ALL 11 starters for free!`,
      );
      actions.push({
        id: 'cr_mid_locker',
        label: '➔ Buy Once & Equip Entire XI (06. Locker)',
        actionType: 'NAVIGATE',
        targetTab: 'DRESSING_ROOM',
        tone: 'amber',
      });
      bullets.push(
        `⬆️ Combine with Whole-Squad Camp (250 CR) in 01. Squad or Bargain Gems (400–880 CR, up to 87 POT) in 04. Transfers!`,
      );
      actions.push({
        id: 'cr_mid_squad',
        label: '➔ Upgrade Squad (+1 OVR • 250 CR)',
        actionType: 'NAVIGATE',
        targetTab: 'SQUAD',
        tone: 'sky',
      });
    } else {
      const nextUnownedStad = BUYABLE_STADIUMS_CATALOG.find(
        (s) =>
          s.priceCredits > 0 &&
          !ctx.ownedStadiumIds.includes(s.id) &&
          Math.round(s.priceCredits * discountMult) <= cr,
      );
      bullets.push(
        `💎 Championship Warchest (${cr.toLocaleString()} CR): Scale your Dynasty OVR ceiling and passive per-match CR!`,
      );
      if (nextUnownedStad) {
        const effP = Math.round(nextUnownedStad.priceCredits * discountMult);
        bullets.push(
          `🏟️ #1 Arena Upgrade (${effP.toLocaleString()} CR): Unlock Tier ${nextUnownedStad.tier} ${nextUnownedStad.name} (+${nextUnownedStad.gateBonusCr} CR/match & ${nextUnownedStad.pitchBuffLabel}) in 05. Stadium!`,
        );
        actions.push({
          id: 'cr_high_stad',
          label: `➔ Buy ${nextUnownedStad.shortName} (${effP.toLocaleString()} CR)`,
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_FACILITIES',
          tone: 'emerald',
        });
      }
      const topAffordableStar = [...ctx.transferTargets]
        .filter((t) => t.creditCost <= cr)
        .sort((a, b) => b.rating - a.rating)[0];
      if (topAffordableStar) {
        bullets.push(
          `🌍 Marquee Signing (${topAffordableStar.creditCost.toLocaleString()} CR): Sign [${topAffordableStar.position}] ${topAffordableStar.fullName} (${topAffordableStar.rating} OVR • ${topAffordableStar.potential} POT) in 04. Transfers!`,
        );
        actions.push({
          id: 'cr_high_transfer',
          label: `➔ Sign ${topAffordableStar.shortName} (${topAffordableStar.rating} OVR)`,
          actionType: 'NAVIGATE',
          targetTab: 'TRANSFERS',
          tone: 'amber',
        });
      }
      if (
        !ctx.mascotState.unlockedMascotIds.includes(
          'MASCOT_50_COSMIC_STARBALL_CHIMERA',
        ) &&
        cr >= 1500
      ) {
        bullets.push(
          `✨ Mythic Mascot (1,500 CR): Adopt #50 Cosmic Starball Chimera (+15% All-Around Aura & +80 CR/match) in 11. Mascot!`,
        );
        actions.push({
          id: 'cr_high_chimera',
          label: '➔ Adopt #50 Starball Chimera (1,500 CR)',
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_MASCOT',
          tone: 'sky',
        });
      }
    }

    return {
      id: `adv_cr_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `🪙 ${ui.chipBestCr.toUpperCase()} (${cr.toLocaleString()} CR)`,
      headline: `${ui.chipBestCr} (${cr.toLocaleString()} CR)`,
      bullets,
      actions: actions.slice(0, 3),
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'SQUAD_CHARACTER') {
    const bullets: string[] = [];
    const actions: AdvisorActionButton[] = [];

    bullets.push(
      `🛡️ Current Squad Rating: Starting XI Avg ${ctx.homeSynergy.currentXiAvgOvr} OVR ➔ 🔥 ${ctx.homeSynergy.effectiveMatchOvr} Effective Match OVR (+${ctx.homeSynergy.pillar1SquadUpgradeOvr}/14 Squad Upgrade OVR).`,
    );

    if (diag.injuredStarters.length > 0 || diag.fatiguedStarters.length > 0) {
      bullets.push(
        `💊 Fitness Alert: ${diag.injuredStarters.length} injured starter(s) and ${diag.fatiguedStarters.length} tired starter(s) (<65% stamina). Rotate fresh Subs in 01. Squad (free +35% recovery) or run Whole-Squad Recovery (100 CR) / Physio (${PHYSIO_REHAB_COST_PER_MD} CR/MD)!`,
      );
    }

    if (diag.outOfPositionStarters.length > 0) {
      const oop = diag.outOfPositionStarters[0];
      bullets.push(
        `🎯 Free Instant Fix: #${oop.shirtNumber} ${oop.name} (${oop.naturalPos}) is playing out of position in ${oop.slotLabel} (-8% stats). Click "🎯 Auto-Fit Slot" in 01. Squad Sub-Deck 1 for 100% familiarity!`,
      );
    } else {
      bullets.push(
        `🟢 Positional Familiarity: All 11 starters are in 100% natural roles for ${ctx.formation}!`,
      );
    }

    bullets.push(
      `⬆️ Best Character & Squad Upgrades: Whole-Squad Camp (+1 OVR to all players = 250 CR), Position Unit +1 OVR (120 CR), 3-Slot PlayStyle Synergy Badges (150 CR in 01. Squad Deck 3), and Whole-XI Gear in 06. Locker Room!`,
    );

    actions.push(
      {
        id: 'sq_open_squad',
        label: '➔ Customize XI & PlayStyles (01. Squad)',
        actionType: 'NAVIGATE',
        targetTab: 'SQUAD',
        tone: 'emerald',
      },
      {
        id: 'sq_open_locker',
        label: '➔ Equip Gear to Entire XI (06. Locker)',
        actionType: 'NAVIGATE',
        targetTab: 'DRESSING_ROOM',
        tone: 'amber',
      },
      {
        id: 'sq_open_transfers',
        label: '➔ Scout Transfers & Youth (04. Transfers)',
        actionType: 'NAVIGATE',
        targetTab: 'TRANSFERS',
        tone: 'sky',
      },
    );

    return {
      id: `adv_squad_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `⚡ ${ui.chipSquadChar.toUpperCase()}`,
      headline: ui.chipSquadChar,
      bullets,
      actions,
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'STADIUM_ROI') {
    const curStad = getBuyableStadiumSpec(ctx.equippedStadiumId);
    const nextStad = BUYABLE_STADIUMS_CATALOG.find(
      (s) => s.tier === curStad.tier + 1,
    );
    const cliqueEval = evaluateDressingRoomCliques(ctx.userSquad);
    const legRel = evaluateLegendRelationships(ctx.customLegend, ctx.playMode === 'COMPETITIVE');
    const upkeepCr = computeFacilityMatchdayUpkeepCr(ctx.clubFacilities, ctx.playMode === 'COMPETITIVE');
    const bullets: string[] = [
      `👥 25-Man Squad & Cliques: ${cliqueEval.badgeLabel} — ${cliqueEval.summary}`,
      `⭐ Legend 4-Way Balance (${legRel.statusTag}): Boss ${legRel.boss}% • Team ${legRel.teammates}% • Fans ${legRel.fans}% • Life ${legRel.lifestyle}%${ctx.playMode === 'COMPETITIVE' ? ' (Penalties Active in Competitive!)' : ' (Casual: No Penalties)'}.`,
      `🏟️ Equipped Arena: Tier ${curStad.tier}/8 ${curStad.name} (+${curStad.gateBonusCr + (ctx.clubFacilities.stadiumLevel || 1) * 50} CR/match gate • Upkeep: ${upkeepCr} CR/MD).`,
    ];

    if (nextStad) {
      const effCost = Math.round(nextStad.priceCredits * discountMult);
      bullets.push(
        `🚀 Next Arena Target: Tier ${nextStad.tier}/8 ${nextStad.name} costs ${effCost.toLocaleString()} CR${diag.hasInvestorDiscount ? ' (-15% Investor Discount active!)' : ''} and boosts gate payout to +${nextStad.gateBonusCr} CR/match (${nextStad.pitchBuffLabel}).`,
      );
    } else {
      bullets.push(
        `👑 Maximum Tier 8 World Cathedral Unlocked! Focus on maxing all 4 Facility Wings to Lv.5/5.`,
      );
    }

    const lowestWing = [...CLUB_FACILITIES_CATALOG].sort(
      (a, b) => (ctx.clubFacilities[a.id] || 1) - (ctx.clubFacilities[b.id] || 1),
    )[0];
    const wingLv = ctx.clubFacilities[lowestWing.id] || 1;
    if (wingLv < 5) {
      const wingCost = Math.round(
        (lowestWing.levelCosts[wingLv] || 250) * discountMult,
      );
      bullets.push(
        `🏗️ Best Facility Wing Next: Upgrade ${lowestWing.icon} ${lowestWing.shortTitle} from Lv.${wingLv} ➔ Lv.${wingLv + 1}/5 (${wingCost.toLocaleString()} CR) — ${lowestWing.effectPerLevelText(wingLv + 1)}!`,
      );
    }

    if (!diag.hasInvestorDiscount) {
      bullets.push(
        `💡 Pro Tip: Raise Club Investors Approval to 70%+ in 13. Sponsors first to unlock a permanent -15% CR discount on ALL Stadiums & Facility Wings!`,
      );
    }

    return {
      id: `adv_stad_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `🏟️ ${ui.chipStadiumRoi.toUpperCase()}`,
      headline: ui.chipStadiumRoi,
      bullets,
      actions: [
        {
          id: 'stad_open_05',
          label: '➔ Open 05. Stadium & Facilities',
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_FACILITIES',
          tone: 'emerald',
        },
        {
          id: 'stad_investors',
          label: '➔ Boost Investors for -15% Discount (13. Sponsors)',
          actionType: 'NAVIGATE',
          targetTab: 'SPONSORS_PRESS',
          tone: 'amber',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'MASCOT_ADVICE') {
    const curMascot = getClubMascotSpec(ctx.mascotState.activeMascotId);
    const evo = getMascotEvolutionStage(ctx.mascotState.level);
    const evolveCost = ctx.mascotState.level * 180;
    const bullets: string[] = [
      `${curMascot.icon} Active Guardian: #${curMascot.number}/50 ${curMascot.name} — Lv.${ctx.mascotState.level}/10 (${evo.title} • +${evo.ovrBonus} Team OVR Aura when energized • Energy ${ctx.mascotState.energy}%).`,
      `🔥 Active Species Buff: ${curMascot.buffSummary} (-${curMascot.injuryProtectionPct}% Injury Risk & +${curMascot.matchCreditBonusCr} CR/match).`,
    ];

    if (ctx.mascotState.energy < 50 || !ctx.mascotState.isRoarBuffActive) {
      bullets.push(
        `🍖 Urgent Care (50 CR): Your Mascot's Energy is ${ctx.mascotState.energy}%! Feed a Power Feast (50 CR) or run a free Trick Drill in 11. Mascot so your +${evo.ovrBonus} Roar OVR buff stays active!`,
      );
    } else if (ctx.mascotState.level < 10) {
      bullets.push(
        `⬆️ Next Evolution (${evolveCost.toLocaleString()} CR): Level up to Lv.${ctx.mascotState.level + 1}/10${ctx.mascotState.level === 3 ? ' (Unlocks Stage 2 Stadium Guardian +1.0 OVR!)' : ctx.mascotState.level === 6 ? ' (Unlocks Stage 3 Mythic Legend +1.5 OVR!)' : ctx.mascotState.level === 8 ? ' (Unlocks +2.0 Max Roar OVR!)' : ''}!`,
      );
    }

    const topPicks = CLUB_MASCOTS_CATALOG.filter(
      (m) => !ctx.mascotState.unlockedMascotIds.includes(m.id),
    ).slice(0, 2);
    if (topPicks.length > 0) {
      bullets.push(
        `🌟 Recommended Adoptions: #47 Emerald Hummingbird (380 CR, +16% Sprint Speed), #10 Taeguk White Tiger (350 CR, -20% Injury Risk), or #50 Cosmic Starball Chimera (1,500 CR, +15% All Stats & +80 CR/match)!`,
      );
    }

    return {
      id: `adv_mascot_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `🐉 ${ui.chipMascot.toUpperCase()}`,
      headline: ui.chipMascot,
      bullets,
      actions: [
        {
          id: 'masc_open_11',
          label: '➔ Open 11. Club Mascot Sanctuary',
          actionType: 'NAVIGATE',
          targetTab: 'CLUB_MASCOT',
          tone: 'emerald',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'SPONSOR_FAST_CR') {
    const comm = computeCommercialPerMatchPayout(ctx.stakeholderRelations);
    const bullets: string[] = [
      `💼 Current Commercial Yield: +${comm.totalCommercialPerMatchCr.toLocaleString()} CR/match (${ctx.stakeholderRelations.signedSponsorIds.length}/10 Sponsors signed • Press ${ctx.stakeholderRelations.pressApproval}% • Investors ${ctx.stakeholderRelations.investorApproval}% • Holders ${ctx.stakeholderRelations.holdersApproval}%).`,
    ];

    if (diag.unclaimedMilestonesCount > 0) {
      bullets.push(
        `🎁 Fastest CR #1 (+${diag.unclaimedMilestonesCr.toLocaleString()} CR): Claim ${diag.unclaimedMilestonesCount} completed Milestone(s) in 15. Trophies!`,
      );
    }
    if (diag.freeStakeholderActionsCr > 0) {
      bullets.push(
        `🏛️ Fastest CR #2 (+${diag.freeStakeholderActionsCr.toLocaleString()} CR): Trigger ${diag.readyStakeholderTargets.join(', ')} in 13. Sponsors—each also pushes approvals toward 70%+ (+35% Ad Mult, +400 CR/MD Dividend & +500 CR/MD Grant)!`,
      );
    }
    if (diag.signableSponsorsNow.length > 0) {
      const listStr = diag.signableSponsorsNow
        .slice(0, 2)
        .map((s) => `${s.brandName} (+${s.advanceCr.toLocaleString()} CR Adv)`)
        .join(' & ');
      bullets.push(
        `✍️ Fastest CR #3 (Instant Advance): Sign ${listStr} in 13. Sponsors Sub-Tab 3—all signed brands stack their per-match CR and performance clauses simultaneously!`,
      );
    }
    bullets.push(
      `📱 Bonus Matchday CR: Monetize viral clips in 10. Social (+${diag.socialClipPayoutCr} CR/post) and lock in a Pre-Match Heat Talk bet (up to +1,500 CR on win)!`,
    );

    return {
      id: `adv_sponsors_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `💼 ${ui.chipSponsorFastCr.toUpperCase()}`,
      headline: ui.chipSponsorFastCr,
      bullets,
      actions: [
        {
          id: 'sp_open_13',
          label: '➔ Open 13. Sponsors & Stakeholders',
          actionType: 'NAVIGATE',
          targetTab: 'SPONSORS_PRESS',
          tone: 'emerald',
        },
        {
          id: 'sp_open_15',
          label:
            diag.unclaimedMilestonesCount > 0
              ? `➔ Claim +${diag.unclaimedMilestonesCr.toLocaleString()} CR (15. Trophies)`
              : '➔ Open 15. Trophies & Milestones',
          actionType: 'NAVIGATE',
          targetTab: 'TROPHY_VAULT',
          tone: 'amber',
        },
        {
          id: 'sp_open_10',
          label: `➔ Viral Clips & Heat Talk (10. Social)`,
          actionType: 'NAVIGATE',
          targetTab: 'SOCIAL_FLEX',
          tone: 'sky',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (topic === 'BEAT_NEXT_RIVAL') {
    const rec = computeAssistantAutoTacticAdvice({
      homeClub: ctx.userClub,
      awayClub: ctx.awayClub,
    });
    const activePhil =
      TACTICAL_PHILOSOPHIES.find((p) => p.id === ctx.tacticalPhilosophy) ||
      TACTICAL_PHILOSOPHIES[0];
    const activeDrill = getTrainingDrill12Spec(ctx.activeNextMatchDrillId);
    const tourneySpec = getTournamentSpec(ctx.activeTournamentId);

    const bullets: string[] = [
      `⚔️ Next Fixture (${tourneySpec.shortName} • ${ctx.liveStageBadge}): ${ctx.userClub.name} (${ctx.homeSynergy.effectiveMatchOvr} EFF OVR) vs ${ctx.awayClub.name} (${ctx.awayClub.baseOvr} OVR • Coach ${ctx.awayClub.coach.name}).`,
      `📡 Rival System: ${ctx.awayClub.code} plays ${ctx.awayClub.preferredFormation} in the ${rec.rivalFamily.icon} ${rec.rivalFamily.shortName} family. Your current ${ctx.formation} ${activePhil.shortName} is: ${ctx.tacticalCounterEval.badgeText}.`,
      `🧠 Exact Hard-Counter: Switch to ${rec.counterFamily.icon} ${rec.counterFamily.shortName} (${rec.formation}, Line ${rec.sliders.lineHeight}%, Press ${rec.sliders.pressTrigger}%) for +18% Possession Break, +20% Interceptions & +15% Shot Creation!`,
      activeDrill
        ? `🎯 Pre-Match Drill Ready: #${activeDrill.number} ${activeDrill.shortTitle} (${activeDrill.boostLabel}) is locked in.`
        : `🎯 Free Pre-Match Boost: Run Drill #18 (Video Room Anti-Meta) or Drill #2 (Top-Bins Clinic) in 03. Training for a free +18–20% match boost, and lock a Pre-Match Heat Talk buff in 10. Social!`,
    ];

    return {
      id: `adv_rival_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `🧠 ${ui.chipBeatRival.toUpperCase()} (${ctx.awayClub.code})`,
      headline: `${ui.chipBeatRival}: ${ctx.awayClub.name} (${ctx.awayClub.preferredFormation})`,
      bullets,
      actions: [
        {
          id: 'riv_apply_counter',
          label: `⚡ 1-Click Apply ${rec.formation} Hard-Counter Now`,
          actionType: 'APPLY_AUTO_COUNTER_TACTIC',
          tone: 'emerald',
        },
        {
          id: 'riv_open_drill',
          label: '➔ Set Pre-Match Drill (03. Training)',
          actionType: 'NAVIGATE',
          targetTab: 'TRAINING_GROUND',
          tone: 'amber',
        },
        {
          id: 'riv_open_heat',
          label: '➔ Lock Mic Buff vs Rival (10. Social)',
          actionType: 'NAVIGATE',
          targetTab: 'SOCIAL_FLEX',
          tone: 'sky',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  // LEGEND_TIPS
  const leg = ctx.customLegend;
  const bullets: string[] = [
    `🌟 Star Status: #${leg.shirtNumber} ${leg.firstName} ${leg.lastName} (${leg.position} • ${diag.legendOvr} OVR • Lv.${leg.level}/50 • ${leg.careerGoals}G / ${leg.careerAssists}A) — ${leg.isEnabled ? 'Starting XI Active (4x Teammate Pass Priority!)' : 'Currently OFF — Enable Starting XI toggle in 12. Legend Career!'}.`,
  ];

  if (leg.skillPoints > 0) {
    bullets.push(
      `⚡ Unspent Skill Points: You have ${leg.skillPoints} SP ready to spend for FREE (+${leg.skillPoints * 2} attribute points) in 12. Legend Career ➔ Tab 3 (Stat Grind)!`,
    );
  } else {
    bullets.push(
      `📈 Fast OVR Grind: Upgrade primary ${leg.position} stats (${leg.position === 'FWD' ? 'Shooting & Pace' : leg.position === 'MID' ? 'Passing & Dribbling' : 'Tackling & Pace'}) for 100 CR or 1 SP (+2 per upgrade). PlayStyle Slot 2 unlocks at 75 OVR and Slot 3 at 85 OVR!`,
    );
  }

  bullets.push(
    `🎮 Live Match Secret: Press [Spacebar] or [C] (or tap "🙋 Call Pass") during Live Matches so teammates immediately ping a laser pass to your Legend's feet!`,
  );

  return {
    id: `adv_legend_${Date.now()}`,
    sender: 'ADVISOR',
    topicBadge: `🌟 ${ui.chipLegendTips.toUpperCase()}`,
    headline: `${ui.chipLegendTips} (${diag.legendOvr} ➔ 99 OVR)`,
    bullets,
    actions: [
      {
        id: 'leg_open_12',
        label:
          leg.skillPoints > 0
            ? `➔ Spend ${leg.skillPoints} Free SP in 12. Become A Legend`
            : '➔ Open 12. Become A Legend',
        actionType: 'NAVIGATE',
        targetTab: 'BECOME_A_LEGEND',
        tone: 'emerald',
      },
      {
        id: 'leg_open_06',
        label: '➔ Upgrade Legend Boots & Gear (06. Locker)',
        actionType: 'NAVIGATE',
        targetTab: 'DRESSING_ROOM',
        tone: 'amber',
      },
    ],
    timestampLabel: nowTimeBadge(),
  };
}

/**
 * Natural Free-Text Question Router — analyzes player questions and maps them
 * to accurate, live-telemetry-backed tactical & financial recommendations.
 */
export function answerAdvisorFreeTextQuestion(
  rawQuestion: string,
  ctx: AdvisorLiveTelemetryContext,
  langCode: LanguageCode = 'en',
): AdvisorChatMessage {
  const q = (rawQuestion || '').trim().toLowerCase();
  const ui = getUiStrings(langCode);

  // Keep strictly in-universe as a non-sentient Club Tactical & Budget Assistant
  if (
    /\b(are you real|sentient|alive|love me|date me|marry|human|feelings|lonely)\b/i.test(
      q,
    )
  ) {
    const base = generateAdvisorTopicReply('BEST_CR_NOW', ctx, langCode);
    return {
      ...base,
      topicBadge: `🤖 ${ui.advisorBadgeLive}`,
      headline: ui.advisorOnlineHeadline,
      bullets: [
        '🤖 I am your in-game Club Tactical & Budget Assistant—an automated football analytics module tracking your squad synergy, tactics, and CR treasury.',
        ...base.bullets.slice(0, 2),
      ],
    };
  }

  // Check multi-topic comparative questions (e.g. "Should I upgrade stadium, mascot, or character?")
  const asksComparison =
    (q.includes('stadium') ? 1 : 0) +
    (q.includes('mascot') ? 1 : 0) +
    (q.includes('character') || q.includes('squad') || q.includes('player') || q.includes('legend')
      ? 1
      : 0) +
    (q.includes('sponsor') ? 1 : 0) >=
    2;

  if (asksComparison) {
    const diag = inspectLiveTelemetry(ctx);
    const cr = ctx.credits;
    const curStad = getBuyableStadiumSpec(ctx.equippedStadiumId);
    const mascotLvCost = ctx.mascotState.level * 180;
    const bullets: string[] = [
      `⚖️ Head-to-Head ROI Comparison for Your ${cr.toLocaleString()} CR:`,
    ];
    const actions: AdvisorActionButton[] = [];

    if (cr < 150) {
      bullets.push(
        `1️⃣ First Collect Free CR: Before buying, grab ${diag.unclaimedMilestonesCount > 0 ? `+${diag.unclaimedMilestonesCr.toLocaleString()} CR in 15. Trophies` : ''}${diag.freeStakeholderActionsCr > 0 ? ` +${diag.freeStakeholderActionsCr.toLocaleString()} CR in 13. Sponsors` : ` +${diag.socialClipPayoutCr} CR in 10. Social`}!`,
      );
      actions.push({
        id: 'cmp_sponsors',
        label: '➔ Collect Free CR in 13. Sponsors',
        actionType: 'NAVIGATE',
        targetTab: 'SPONSORS_PRESS',
        tone: 'amber',
      });
    }

    bullets.push(
      `⚡ Character / Squad (100–250 CR): Best immediate pitch impact! Whole-Squad +1 OVR (250 CR) boosts all 11 starters at once, or 100 CR gives +2 stats to your Legend (${diag.legendOvr} OVR${ctx.customLegend.skillPoints > 0 ? `, plus ${ctx.customLegend.skillPoints} FREE SP waiting!` : ''}).`,
    );
    bullets.push(
      `🏟️ Stadium & Facilities (250–900 CR): Best passive CR snow-ball! Currently Tier ${curStad.tier}/8; upgrading Stadium Wing Lv.2 (250 CR) or Tier 2 Brick Fortress (900 CR) pays extra CR after every single match.`,
    );
    bullets.push(
      `🐉 Mascot (${mascotLvCost} CR / 300–400 CR): Currently Lv.${ctx.mascotState.level}/10 (${ctx.mascotState.energy}% Energy). Great value at Lv.4 (+1.0 OVR) & Lv.7–9 (+1.5–2.0 OVR) plus injury protection!`,
    );

    const verdict =
      cr >= 900 && curStad.tier === 1
        ? '🏆 Verdict Right Now: Buy Tier 2 Stadium first for permanent +80 CR/match, then Whole-Squad +1 OVR (250 CR)!'
        : cr >= 250
          ? '🏆 Verdict Right Now: Run Whole-Squad +1 OVR (250 CR) or Stadium Wing Lv.2 (250 CR) first, then Mascot Evolution!'
          : '🏆 Verdict Right Now: Grab free Sponsor/Milestone CR first, spend any free Legend SP, then hit 250 CR Whole-Squad +1 OVR!';
    bullets.push(verdict);

    actions.push(
      {
        id: 'cmp_squad',
        label: '➔ Upgrade Squad / Character (01. Squad)',
        actionType: 'NAVIGATE',
        targetTab: 'SQUAD',
        tone: 'emerald',
      },
      {
        id: 'cmp_stad',
        label: '➔ Upgrade Stadium (05. Stadium)',
        actionType: 'NAVIGATE',
        targetTab: 'CLUB_FACILITIES',
        tone: 'amber',
      },
      {
        id: 'cmp_mascot',
        label: '➔ Evolve Mascot (11. Mascot)',
        actionType: 'NAVIGATE',
        targetTab: 'CLUB_MASCOT',
        tone: 'sky',
      },
    );

    return {
      id: `adv_cmp_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: `⚖️ PRIORITY COMPARISON (${cr.toLocaleString()} CR)`,
      headline: 'Character vs. Stadium vs. Mascot vs. Sponsors Priority',
      bullets,
      actions: actions.slice(0, 3),
      timestampLabel: nowTimeBadge(),
    };
  }

  if (
    /\b(start|new player|beginner|rookie|how to play|what do i do|first match|tips for new|tutorial)\b/i.test(
      q,
    ) ||
    /(mới chơi|bắt đầu|hướng dẫn|tân thủ)/i.test(q)
  ) {
    return generateAdvisorTopicReply('ROOKIE_START_GUIDE', ctx, langCode);
  }

  if (
    /\b(control|through ball|cross|free kick|penalty|corner|controller|gamepad|keyboard|hotkey|curl)\b/i.test(
      q,
    ) ||
    /(điều khiển|chọc khe|tạt cánh|đá phạt|phạt đền|phạt góc|tay cầm)/i.test(q)
  ) {
    return generateAdvisorTopicReply('CONTROLS_AND_SET_PIECES', ctx, langCode);
  }

  if (
    /\b(offside|var|linesman|red card|yellow card|foul)\b/i.test(q) ||
    /(việt vị|trọng tài|thẻ đỏ|phạm lỗi)/i.test(q)
  ) {
    return generateAdvisorTopicReply('OFFSIDE_AND_VAR', ctx, langCode);
  }

  if (/\b(save|backup|export|import|profile|slot)\b/i.test(q) || /(lưu|sao lưu|hồ sơ)/i.test(q)) {
    return {
      id: `adv_save_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: '💾 PROFILE MANAGER & BACKUP',
      headline: '50 Isolated Save Slots & Offline JSON Backup',
      bullets: [
        '🪪 Mode 16. Profile Manager lets you run up to 50 separate careers without mixing progress.',
        '📤 Export / Import (.json): Open ⚙️ Settings → Language & Atlas to export a full JSON backup of all your saves or restore from a file anytime!',
      ],
      actions: [
        {
          id: 'save_open_16',
          label: '➔ Open 16. Profile Manager',
          actionType: 'NAVIGATE',
          targetTab: 'PASSPORT',
          tone: 'emerald',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (
    /\b(0 cr|broke|no credit|no money|earn|fast cr|make cr|get cr|sponsor|investor|press|holder|boardroom|milestone|claim)\b/i.test(
      q,
    ) ||
    /(tài trợ|kiếm tiền|kiếm cr|スポンサー|お金|赞助|스폰서|patrocin|sponsor)/i.test(q)
  ) {
    return generateAdvisorTopicReply(
      ctx.credits < 200 && !q.includes('sponsor')
        ? 'BEST_CR_NOW'
        : 'SPONSOR_FAST_CR',
      ctx,
      langCode,
    );
  }

  if (
    /\b(mascot|dragon|lion|tiger|pet|animal|roar|evolve|chimera)\b/i.test(q) ||
    /(linh vật|マスコット|吉祥物|마스코트|mascota|mascotte)/i.test(q)
  ) {
    return generateAdvisorTopicReply('MASCOT_ADVICE', ctx, langCode);
  }

  if (
    /\b(stadium|arena|cathedral|facility|facilities|wing|youth lab|science|analytics|gate)\b/i.test(
      q,
    ) ||
    /(sân vận động|nâng sân|スタジアム|球场|경기장|estadio|estádio|stade|stadion)/i.test(
      q,
    )
  ) {
    return generateAdvisorTopicReply('STADIUM_ROI', ctx, langCode);
  }

  if (
    /\b(legend|my player|my star|sp\b|skill point|call for pass|99 ovr|career)\b/i.test(
      q,
    ) ||
    /(huyền thoại|レジェンド|传奇|一球成名|레전드|leyenda|lenda|légende)/i.test(q)
  ) {
    return generateAdvisorTopicReply('LEGEND_TIPS', ctx, langCode);
  }

  if (
    /\b(tactic|formation|4-3-3|4-2-3-1|4-4-2|gegenpress|beat|opponent|rival|next match|counter|drill|train)\b/i.test(
      q,
    ) ||
    /(chiến thuật|đối thủ|戦術|フォーメーション|战术|阵型|전술|táctica|tática|taktik)/i.test(
      q,
    )
  ) {
    return generateAdvisorTopicReply('BEAT_NEXT_RIVAL', ctx, langCode);
  }

  if (/\b(transfer|wonderkid|scout|sign|market|bargain|youth)\b/i.test(q)) {
    const cr = ctx.credits;
    const bestWk = [...ctx.youthWonderkids]
      .filter((w) => w.creditCost <= Math.max(350, cr))
      .sort((a, b) => (b.potential || 90) - (a.potential || 90))[0];
    const bestTm = [...ctx.transferTargets]
      .filter((t) => t.creditCost <= Math.max(480, cr))
      .sort((a, b) => b.rating - a.rating)[0];

    const bullets = [
      `🔭 Transfer & Youth Scouting Report (Budget: ${cr.toLocaleString()} CR • Youth Lab Lv.${ctx.clubFacilities.youthLabLevel}/5):`,
      bestWk
        ? `🌱 Top Wonderkid Pick: [${bestWk.position}] ${bestWk.fullName} (Age ${bestWk.age} • ${bestWk.rating} OVR ➔ 🚀 ${bestWk.potential} POT) for ${bestWk.creditCost.toLocaleString()} CR—gains +1 OVR Breakthrough Evolution from wins/draws!`
        : `🌱 Dispatch your 1 FREE Youth Scout per matchday in 04. Transfers to refresh 24 Wonderkids across 6 regions!`,
      bestTm
        ? `🌍 Best Global Market Value: [${bestTm.position}] ${bestTm.fullName} (${bestTm.rating} OVR • ${bestTm.potential} POT) for ${bestTm.creditCost.toLocaleString()} CR!`
        : `🌍 Matchday-1 Bargain Gems start at just 400–480 CR (74–76 OVR, up to 87 POT) in 04. Transfers!`,
      `💡 Note: Promoting 2–3 Wonderkids into your Starting XI also unlocks up to +2 Youth Golden Generation Synergy OVR!`,
    ];

    return {
      id: `adv_transfers_${Date.now()}`,
      sender: 'ADVISOR',
      topicBadge: '🌱 TRANSFERS & WONDERKIDS',
      headline: `Best Signings & Wonderkids for ${cr.toLocaleString()} CR`,
      bullets,
      actions: [
        {
          id: 'tr_open_04',
          label: '➔ Open 04. Transfers & Youth Academy',
          actionType: 'NAVIGATE',
          targetTab: 'TRANSFERS',
          tone: 'emerald',
        },
        {
          id: 'tr_open_01',
          label: '➔ Manage Roster in 01. Squad & XI',
          actionType: 'NAVIGATE',
          targetTab: 'SQUAD',
          tone: 'amber',
        },
      ],
      timestampLabel: nowTimeBadge(),
    };
  }

  if (
    /\b(character|squad|player|xi|stamina|tired|injur|position|playstyle|gear|boot|shirt|kit|locker|upgrade)\b/i.test(
      q,
    ) ||
    /(đội hình|cầu thủ|選手|スカッド|阵容|球员|스쿼드|선발|plantilla|elenco|kader)/i.test(
      q,
    )
  ) {
    return generateAdvisorTopicReply('SQUAD_CHARACTER', ctx, langCode);
  }

  // Default comprehensive smart budget & next-step advisor response
  return generateAdvisorTopicReply('BEST_CR_NOW', ctx, langCode);
}
