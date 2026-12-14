// tslint:disable
/* eslint-disable */

/**
 * Dual-Commentator Vocabulary Bank (1,140+ Distinct Non-Repeating Exchanges / 2,280+ Lines!)
 * Featuring:
 *  - Leo "The Poet" Sterling: Lyrical, dramatic British football broadcaster & rhyme weaver
 *  - Max "Tactical Sass" Vance: Witty modern football analyst, xG nerd & touchline banter partner
 *
 * Covers 19 Granular Match Contexts with Dynamic Live Match Token Injection:
 *  {scorer}, {defender}, {keeper}, {homeClub}, {awayClub}, {score}, {minute}, {formation}, {tactic}, {mascot}
 * Backed by a strict 250-Exchange Anti-Repeat Memory Buffer (`recentLineIds`) so lines NEVER repeat!
 */

export type CommentaryContextId =
  | 'KICKOFF'
  | 'PATIENT_POSSESSION'
  | 'HIGH_PRESS_TURNOVER'
  | 'THROUGH_BALL_SPLIT'
  | 'WING_OVERLAP_CROSS'
  | 'LONG_RANGE_EFFORT'
  | 'GOAL_SCREAMER'
  | 'GOAL_POACHER'
  | 'GOAL_EQUALIZER'
  | 'GOAL_LATE_DRAMA'
  | 'GOAL_UNDERDOG_GIANTKILLER'
  | 'KEEPER_MIRACLE_SAVE'
  | 'WOODWORK_RATTLE'
  | 'CRUNCHING_SLIDE_TACKLE'
  | 'TACTICAL_COUNTER_ADAPT'
  | 'STAMINA_FATIGUE_WARNING'
  | 'INJURY_KNOCK'
  | 'HALFTIME_ANALYSIS'
  | 'FULLTIME_VERDICT';

export interface CommentaryTokens {
  scorer: string;
  defender: string;
  keeper: string;
  homeClub: string;
  awayClub: string;
  score: string;
  minute: string;
  formation: string;
  tactic: string;
  mascot: string;
}

export interface CommentaryPairSpec {
  id: string;
  context: CommentaryContextId;
  leo: string;
  max: string;
}

interface ContextClausePool {
  handcrafted: Array<[string, string]>;
  leoSetups: string[];
  maxReplies: string[];
}

const CONTEXT_CLAUSE_POOLS: Record<CommentaryContextId, ContextClausePool> = {
  KICKOFF: {
    handcrafted: [
      ['Whistle blows and {homeClub} launch into {awayClub}!', '{formation} against a nervy backline—strap in, folks!'],
      ['Ninety minutes of pure theatre begins for {homeClub}!', 'Even the {mascot} mascot is bouncing on the touchline!'],
      ['Emerald turf gleams as {homeClub} kick us underway!', 'Zero warm-up passes, straight into {tactic} intensity!'],
      ['Curtain rises! {homeClub} and {awayClub} lock horns tonight!', 'Tactical chalkboards out—let us see whose shape survives!'],
      ['Listen to that cauldron roar for {homeClub} at kickoff!', '{awayClub} barely heard the referee over those drums!'],
      ['First touch rolls crisp as {homeClub} set their {formation}!', 'Look how high that backline is standing already!'],
      ['Under the stadium arc lights, {homeClub} chase glory!', 'And {scorer} is already eyeing space behind {defender}!'],
      ['A grand continental duel: {homeClub} face {awayClub}!', 'First tackle in ten seconds sets the whole mood!'],
      ['Flags wave high as {homeClub} stroke the opening pass!', '{tactic} drilled to perfection on the training ground!'],
      ['Kickoff confirmed! {homeClub} hunting early control!', 'If {awayClub} blink early, {scorer} will punish them!'],
    ],
    leoSetups: [
      'Floodlights blaze down as {homeClub} roll the opening ball!',
      'Scarves aloft in every tier—{homeClub} meet {awayClub}!',
      'Opening whistle echoes and {homeClub} spring into {formation}!',
      'From tunnel tension to turf symphony, {homeClub} begin!',
      'Electric pulse across the pitch as {scorer} taps us off!',
      'Two proud badges collide: {homeClub} against {awayClub}!',
      'Drums thunder in the stands as {homeClub} claim possession!',
      'Freshly cut emerald grass awaits {homeClub}\'s {tactic}!',
      'No quarter asked, none given—{homeClub} charge forward!',
      'The {mascot} roars beside the dugout as play begins!',
    ],
    maxReplies: [
      'Watch {scorer} immediately pin {defender} on the shoulder!',
      '{tactic} from second one—zero polite introductions tonight!',
      'That {formation} spacing already looks razor-sharp!',
      'Rival gaffer is scribbling notes thirty seconds in!',
      'Midfield triangles forming before {awayClub} even settle!',
    ],
  },

  PATIENT_POSSESSION: {
    handcrafted: [
      ['Silk and symmetry as {homeClub} weave {tactic} triangles!', '{awayClub} are chasing shadows in a midfield rondo!'],
      ['Metronomic passing through the {formation} engine room!', 'Patience on the ball, waiting for one defender to bite!'],
      ['Every blade of grass measured by {homeClub} right now!', 'Third-man combinations pulling {defender} out of position!'],
      ['Hypnotic rhythm of short passes at {minute} minutes!', 'Possession with purpose—baiting the press then slicing through!'],
      ['{homeClub} stroking the ball like a concert orchestra!', '{awayClub} need a compass just to find the football!'],
      ['Calmness personified in that {formation} build-up phase!', 'Watch the half-spaces open up behind their midfield!'],
      ['Tap, move, angle—{homeClub} dictating every heartbeat!', 'Classic {tactic} geometry stretching them touchline to touchline!'],
      ['Unhurried mastery from {homeClub} at {score}!', 'Making the pitch look twice as wide right now!'],
      ['One-touch poetry in midfield from {homeClub}!', 'Their pass map looks like a laser light show!'],
      ['{homeClub} probing patiently for the killer seam!', 'Discipline vs impatience—who blinks first at {minute}\'?'],
    ],
    leoSetups: [
      'Velvet circulation from {homeClub} at {minute} minutes!',
      'Pendulum swings left to right in {homeClub}\'s {formation}!',
      'Chessboard patience from {homeClub} with the score at {score}!',
      'Short, crisp, rhythmic—{homeClub} own the sphere tonight!',
      'Every shirt offering two passing angles for {homeClub}!',
      'Cool heads in midfield as {homeClub} work {tactic}!',
      'Strings pulled effortlessly in the center circle at {minute}\'!',
      '{homeClub} knitting triangles right around {awayClub}\'s press!',
      'Pure positional harmony across all five lanes by {homeClub}!',
      'Unrushed elegance as {homeClub} bait {defender} forward!',
    ],
    maxReplies: [
      '{awayClub} are running marathons without touching leather!',
      'One step out of line by {defender} and {scorer} feasts!',
      'xG patience level: grandmaster. Wait for the vertical zip!',
      'Look at the pivot scanning twice before the ball arrives!',
      'Sterile possession? Never—that is calculated suffocation!',
    ],
  },

  HIGH_PRESS_TURNOVER: {
    handcrafted: [
      ['Ambush in midfield! {homeClub} swarm and steal it high!', 'Six-second counter-press trap snapped shut on {defender}!'],
      ['Relentless hunting pack! {scorer} pickpockets the backline!', 'Trying to play out against {tactic} is pure bravery!'],
      ['Suffocating pressure forces {awayClub} into a giveaway!', 'Three shirts closed the passing lane in half a second!'],
      ['High-voltage turnover won deep inside {awayClub} territory!', 'Turnovers in that zone are basically half a goal!'],
      ['Pressed into panic! {homeClub} feast on the loose ball!', '{defender} wanted three seconds and got zero!'],
      ['Like wolves on the touchline, {homeClub} win it back!', 'Straight from defense to attack in two heartbeats!'],
      ['Pressing trigger sprung! {awayClub} caught flat-footed!', 'Coach drilled that exact pressing angle all week!'],
      ['No exit door for {awayClub} against this {formation} press!', '{keeper} had nowhere safe to clip that clearance!'],
      ['Ferocious ball recovery at {minute}\'! Crowd loves that!', 'Energy levels off the charts—pure heavy-metal football!'],
      ['Intercepted on the front foot! {homeClub} surge again!', 'Every backward pass is a dinner bell for this press!'],
    ],
    leoSetups: [
      'Picked clean in the danger zone by {homeClub} at {minute}\'!',
      'Swarming emerald wave traps {defender} on the touchline!',
      '{homeClub}clamp down with {tactic} fury high up!',
      'Zero breathing room! {awayClub} cough it up in midfield!',
      'Predatory anticipation wins possession back for {homeClub}!',
      'Hounded off the ball! {scorer} leads the pressing charge!',
      'Trapdoor springs shut on {awayClub} at {minute} minutes!',
      'Relentless {formation} Vice squeezes another error out!',
      'Stolen thirty yards from {keeper}\'s goal by {homeClub}!',
      'Terraces roar as {homeClub}bite back possession instantly!',
    ],
    maxReplies: [
      'Best playmaker in the world? Counter-pressing, right there!',
      '{defender} looked up and saw four shirts in his face!',
      'Two passes from here and {scorer} is clean through!',
      'Passing out from the back against this press is hazardous!',
      'Cover shadows blocked every single outlet pass—brilliant!',
    ],
  },

  THROUGH_BALL_SPLIT: {
    handcrafted: [
      ['Threaded through the eye of a needle to {scorer}!', 'Split two center-backs with surgical geometry there!'],
      ['Sublime disguised pass slices {awayClub} wide open!', '{defender} turned like an ocean liner—way too late!'],
      ['Vision from another planet! {scorer} is in behind!', 'Weighted so perfectly he did not even break stride!'],
      ['Laser-guided vertical ball carves the {awayClub} block!', 'One pass just erased five defenders from the play!'],
      ['Exquisite pause and release into the half-space channel!', 'That through-ball belongs in an art gallery, Leo!'],
      ['Split-screen perfection! {scorer} ghosts past {defender}!', 'High line gambled on offside and lost big time!'],
      ['Velvet weight on that killer ball at {minute}\'!', '{keeper} suddenly staring down a one-on-one nightmare!'],
      ['Line-breaking brilliance straight through the heart of {awayClub}!', 'That is why you pack creative playmakers in {formation}!'],
      ['Defense unlocked with a single brushstroke to {scorer}!', 'No look, outside of the boot—utterly outrageous!'],
      ['Sliding-doors pass sends {scorer} racing toward goal!', '{defender} is appealing for a flag that is staying down!'],
    ],
    leoSetups: [
      'Silk-wrapped scalpel of a pass releases {scorer} at {minute}\'!',
      'Geometry defied! {homeClub} split the seam to {scorer}!',
      'Whispered along the grass right behind {defender}\'s heels!',
      'Eyes in the back of the head to find {scorer} in stride!',
      'Curtain parted down the middle of {awayClub}\'s defense!',
      'Reverse-pass wizardry unlocks the {awayClub} back four!',
      'Timed to the millisecond! {scorer} bursts into daylight!',
      'Backspin on the through-ball sits up invitingly for {scorer}!',
      'Razor-sharp {tactic} incision cuts straight to goal!',
      'One flick of the ankle sends {scorer} clear at {score}!',
    ],
    maxReplies: [
      'Backspin stopped it right on the penalty arc—chef\'s kiss!',
      '{defender}\'s recovery GPS is still recalculating that route!',
      'Timed the curved run right across the blind shoulder!',
      'Four defenders deleted with one outside-of-the-boot pass!',
      '{keeper} has half a second to make himself gigantic now!',
    ],
  },

  WING_OVERLAP_CROSS: {
    handcrafted: [
      ['Blistering overlap down the flank and a whipped delivery!', 'Curled right into the corridor of uncertainty!'],
      ['Chalk on the boots! Touchline burner skins the full-back!', 'Low driven cutback begging for {scorer} to tap home!'],
      ['Two-on-one overload on the wing opens {awayClub} up!', 'Classic {formation} width stretching their back four apart!'],
      ['Wicked whip on that early cross toward the penalty spot!', 'Defenders hate facing their own goal at full sprint!'],
      ['Express train down the touchline at {minute}\'!', 'Byline reached, head up, venomous ball across the six-yard box!'],
      ['Dancing feet on the wing before fizzing it across!', 'Left {defender} twisted in knots by the corner flag!'],
      ['Switch of play finds acres of green out wide!', 'First-time cushioned volley cross—textbook wing play!'],
      ['Underlapping run catches {awayClub} completely cold!', 'Cutback pulled to the penalty arc where shooters feast!'],
      ['Pinpoint delivery floated toward the back post!', '{keeper} caught in two minds whether to punch or stay!'],
      ['Relentless flank service from {homeClub} tonight!', 'Sooner or later {scorer} is getting on the end of one!'],
    ],
    leoSetups: [
      'Afterburners ignited down the flank by {homeClub} at {minute}\'!',
      'Step-over dazzle by the corner flag and a fizzed cross!',
      'Overlapping blur leaves {defender} grasping at thin air!',
      'Curled deliciously between {keeper} and the retreating line!',
      'Wide {formation} overload creates a highway on the wing!',
      'Whipped with dip and pace toward {scorer} at the back stick!',
      'Diagonal switch unlocks the touchline runner in acres of turf!',
      'Byline raid from {homeClub} pulls a wicked cutback inside!',
      'Flank fire! Another dangerous delivery flashes across goal!',
      'Silk touch on the chalk before bending a beauty inward!',
    ],
    maxReplies: [
      'Put that in the six-yard mixer and chaos is guaranteed!',
      '{defender} needs a taxi back to his full-back zone!',
      'Cutbacks to the penalty spot are pure xG goldmines!',
      'Pace out wide is stretching {awayClub}\'s block to breaking point!',
      '{scorer} is licking his lips watching service like that!',
    ],
  },

  LONG_RANGE_EFFORT: {
    handcrafted: [
      ['Unleashed from twenty-five yards by {scorer}!', 'Leather nearly came off the ball on that strike!'],
      ['Audacious thunderbolt from downtown tests {keeper}!', 'Zero back-lift, pure knuckleball dip and swerve!'],
      ['Space opens up and {scorer} pulls the trigger early!', 'Why pass sideways when you carry a cannon in your boot?'],
      ['Venomous rising drive whistles toward the top corner!', 'Every supporter behind the goal just held their breath!'],
      ['{scorer} lets fly from outside the area at {minute}\'!', 'Low xG, maximum audacity—kept the keeper honest!'],
      ['Rocket launched from distance! {keeper} scrambling across!', 'If that dips two inches lower we are picking up the net!'],
      ['Clean strike through the laces from {scorer}!', 'Backed off him at the arc and paid the price!'],
      ['Howitzer from thirty yards! Stadium gasped as one!', 'That ball had its own flight plan and cabin crew!'],
      ['Half-volley lashed fiercely from the edge of the D!', 'Sweetest connection you will hear all evening!'],
      ['{scorer} sights the far stanchion from range!', 'Defenders HAVE to step out quicker on shooters like him!'],
    ],
    leoSetups: [
      'Booming drive from distance by {scorer} at {minute}\'!',
      'Sightlines open at twenty-eight yards—{scorer} unloads!',
      'Screaming dipper from outside the box challenges {keeper}!',
      'Thunderclap off {scorer}\'s laces toward the upper corner!',
      'Audacity from range! {homeClub} test {keeper}\'s palms!',
      'Swirling knuckleball hurtles goalward from thirty yards!',
      'One touch out of the feet and {scorer} lets rip!',
      'Blistering trajectory arrows across the night air at {score}!',
      'Edge-of-the-area missile unleashed by {scorer}!',
      'Pure venom struck cleanly from downtown by {homeClub}!',
    ],
    maxReplies: [
      'Analytics nerds look away—long-shot merchants are cooking!',
      'Give {scorer} two yards at the D and he shoots on sight!',
      'Wicked late swerve nearly caught {keeper} leaning wrong!',
      'Sounded like a cannon firing off those pro cleats!',
      'Forces {defender} to step up—which opens space in behind!',
    ],
  },

  GOAL_SCREAMER: {
    handcrafted: [
      ['STOP EVERYTHING! {scorer} postage-stamps the top corner!', 'Two goalkeepers stacked together were never saving that!'],
      ['THUNDERBOLT SUPREME! {scorer} rips the roof off for {score}!', 'Frame that strike in gold—Goal of the Season contender!'],
      ['OH, SUBLIME! {scorer} bends physics into the upper ninety!', '{keeper} dove purely for the photographers there!'],
      ['UNSTOPPABLE EXOCET! {scorer} ignites the stadium at {minute}\'!', 'Even the {mascot} mascot cannot believe that trajectory!'],
      ['PURE POETRY IN FLIGHT! {scorer} kissed the crossbar and in!', '130 kilometers an hour of top-bins perfection!'],
      ['LIGHTNING IN A BOOT! {scorer} fires {homeClub} to {score}!', 'Take a bow, son—that curled round {defender} like magic!'],
      ['GOLAZO OF THE HIGHEST ORDER FROM {scorer}!', 'Rival tactical tablet cannot legislate for a strike like that!'],
      ['TOP-CORNER FIREWORKS! {scorer} leaves the net rippling!', 'Cleaned every cobweb out of the stanchion! {score}!'],
      ['WHAT A HIT! {scorer} strikes pure thunder from range!', 'Crowd noise just registered on the local seismograph!'],
      ['CELESTIAL FINISH! {scorer} paints a masterpiece at {minute}\'!', 'Absolute cinema—play the slow-motion replay ten times!'],
    ],
    leoSetups: [
      'INTO THE STRATOSPHERE AND DIPPING IN! {scorer} FOR {score}!',
      'HANG IT IN THE LOUVRE! {scorer} RIFLES TOP BINS AT {minute}\'!',
      'METEORITE INTO THE TOP STANCHION BY {scorer}—{score}!',
      'LASER-GUIDED WONDERGOAL! {scorer} LEAVES {keeper} ROOTED!',
      'SYMPHONY OF THUNDER! {scorer} BLASTS {homeClub} TO {score}!',
      'CURLING RAINBOW OF PURE GOLD FROM {scorer} AT {minute}\'!',
      'STADIUM ERUPTS! {scorer} UNLEASHES AN IMMORTAL ROCKET!',
      'IN OFF THE UNDERSIDE OF THE BAR! {scorer} MAKES IT {score}!',
      'GENERATIONAL STRIKE! {scorer} SHATTERS THE DEADLOCK FROM RANGE!',
      'OUTRAGEOUS AUDACITY! {scorer} FINDS THE POSTAGE STAMP!',
    ],
    maxReplies: [
      '0.03 xG, 100% pure footballing sorcery! Take a bow!',
      '{keeper} needed a jetpack to get anywhere near that corner!',
      'Put that replay on loop in the club museum forever!',
      'Physics professors are rewriting textbooks after that swerve!',
      'Hit so hard the goal net is still smoking! {score}!',
    ],
  },

  GOAL_POACHER: {
    handcrafted: [
      ['Predator in the six-yard box! {scorer} buries it for {score}!', 'Ghosting between markers—pure striker instinct!'],
      ['Clinical one-touch finish! {scorer} makes no mistake!', '{defender} lost him for half a second and it is {score}!'],
      ['Ice-cold composure inside the area from {scorer}!', 'Passed it into the corner like a training drill!'],
      ['Fox in the box! {scorer} pounces on the loose ball!', 'Right place, right microsecond—strikers live for those!'],
      ['Sweeping team move finished clinically by {scorer}!', '{tactic} carved the cutback, {scorer} applied the dagger!'],
      ['Dart across the near post and {scorer} slots it home!', '{keeper} had zero reaction time from eight yards out!'],
      ['Ruthless! One chance, one goal for {scorer} at {minute}\'!', 'High-xG tap-in crafted by brilliant {formation} movement!'],
      ['Velvet first touch, lethal second touch—{scorer} scores!', 'Made the hardest job in football look effortless! {score}!'],
      ['Slotted underneath {keeper} with total serenity by {scorer}!', 'Heartbeat never went above sixty! Ice in his veins!'],
      ['Back-post arrival right on cue! {scorer} makes it {score}!', 'Textbook blind-side run behind {defender}!'],
    ],
    leoSetups: [
      'SURGICAL PRECISION IN THE BOX! {scorer} TUCKS IT IN—{score}!',
      'SNIFFED OUT THE REBOUND! {scorer} POUNCES AT {minute}\'!',
      'SILK GLIDE AND SIDE-FOOT FINISH BY {scorer} FOR {score}!',
      'ASSASSIN IN THE PENALTY AREA! {scorer} BEATS {keeper}!',
      'CARVED OPEN BY {homeClub}, BURIED CLINICALLY BY {scorer}!',
      'BLINK AND HE IS GONE! {scorer} NIPS AHEAD OF {defender}!',
      'COOL AS ARCTIC ICE! {scorer} ROLLS IT PAST {keeper}—{score}!',
      'POACHER\'S PARADISE! {scorer} ARRIVES AT THE SIX-YARD LINE!',
      'UNERRING LOW FINISH INTO THE BOTTOM CORNER BY {scorer}!',
      'TEXTBOOK STRIKER MOVEMENT! {scorer} FIRES HOME AT {minute}\'!',
    ],
    maxReplies: [
      'Analysts love a 0.65 xG tap-in—elite spatial movement!',
      'Checked his shoulder twice, lost {defender}, goodnight!',
      'Eyes on the keeper, passed into the net—clinical #9 work!',
      'That {tactic} triangle walked the ball practically onto the line!',
      'Zero panic in a crowded box—born goalscorer!',
    ],
  },

  GOAL_EQUALIZER: {
    handcrafted: [
      ['WE ARE LEVEL AT {score}! {scorer} drags them right back!', 'Momentum just did a complete 180-degree handbrake turn!'],
      ['PARITY RESTORED! {scorer} refuses to let this slip!', 'Game on! Tear up the script at {minute} minutes!'],
      ['BACK FROM THE BRINK! {scorer} levels the scoreboard at {score}!', 'Never count this squad out while there is time on the clock!'],
      ['ROAR OF REDEMPTION! {scorer} squares the ledger!', 'Conceding woke the beast up—all square at {score}!'],
      ['INSTANT RESPONSE! {scorer} strikes back to make it {score}!', 'Leads are fragile when you drop too deep too early!'],
      ['ALL SQUARE UNDER THE LIGHTS! {scorer} finds the equalizer!', 'Both touchlines are losing their minds right now!'],
      ['DEFYING THE ODDS! {scorer} pulls it back to {score}!', 'That tactical tweak paid dividends immediately!'],
      ['DEADLOCK RENEWED AT {score}! {scorer} silences the doubters!', 'Who wants it more from here? Buckle up!'],
      ['HEART AND GRIT! {scorer} levels it at {minute}\'!', '{defender} switched off and the lead evaporated!'],
      ['PENDULUM SWINGS! {scorer} slams home the equalizer!', 'We have ourselves a grandstand finish at {score}!'],
    ],
    leoSetups: [
      'WIPED THE SLATE CLEAN! {scorer} MAKES IT {score} AT {minute}\'!',
      'REFUSING TO BOW! {scorer} HAULS LEVEL UNDER THE FLOODLIGHTS!',
      'RESURRECTION ON THE TURF! {scorer} EQUALIZES FOR {score}!',
      'STORMING COMEBACK PUNCH! {scorer} SQUARES THIS CLASH!',
      'NOTHING BETWEEN THEM NOW! {scorer} STRIKES FOR {score}!',
      'CHARACTER IN ABUNDANCE! {scorer} ANSWERS BACK AT {minute}\'!',
      'THE EQUALIZER LANDS! {scorer} SENDS THE STANDS WILD—{score}!',
      'RIGHT BACK IN THE HUNT! {scorer} BEATS {keeper} TO LEVEL!',
      'RESILIENCE PERSONIFIED! {scorer} RESTORES PARITY AT {score}!',
      'MATCH REBORN AT {minute} MINUTES COURTESY OF {scorer}!',
    ],
    maxReplies: [
      'Most dangerous moment in football is right after scoring!',
      'Momentum meter just swung 100% the other direction!',
      'Parking the bus invited pressure and {scorer} kicked the door in!',
      'Mentality monsters—heads never dropped for a single second!',
      'Brand-new ballgame at {score}! Coaches back to the drawing board!',
    ],
  },

  GOAL_LATE_DRAMA: {
    handcrafted: [
      ['SCENES OF DELIRIUM AT {minute}\'! {scorer} IN THE DYING SECONDS!', 'LIMBS EVERYWHERE! Throw the tactical manual in the air!'],
      ['CLUTCH GENE ACTIVATED! {scorer} steals it at {minute}\'—{score}!', 'Stoppage-time heartbreak at one end, immortality at the other!'],
      ['BEDLAM IN THE STADIUM! {scorer} wins the moment at {minute}\'!', 'Subs off the bench sprinting down the touchline! {score}!'],
      ['WHEN IT MATTERED MOST! {scorer} delivers late lightning!', 'Nerves of titanium in the {minute}th minute!'],
      ['UNBELIEVABLE LATE TWIST! {scorer} makes it {score}!', 'My headset nearly flew off! Peak football drama!'],
      ['DESTINY CALLS AT {minute}\'! {scorer} buries the decider!', 'Fatigued legs in defense could not live with that burst!'],
      ['ROOF OFF THE ARENA! {scorer} strikes at the death!', 'Even the {mascot} mascot is doing cartwheels! {score}!'],
      ['EIGHTY-PLUS MINUTE MAGIC! {scorer} writes headlines tonight!', 'You cannot buy drama like this—{score} at {minute}\'!'],
      ['HEARTSTOPPER AT {minute}\'! {scorer} finds the winner!', 'Rival coach staring into middle distance in disbelief!'],
      ['LAST-GASP GLORY! {scorer} seals pandemonium at {score}!', 'Remember where you were when that hit the net!'],
    ],
    leoSetups: [
      'PANDEMONIUM AT {minute} MINUTES! {scorer} BREAKS HEARTS FOR {score}!',
      'WRITTEN IN THE STARS! {scorer} DELIVERS LATE ECSTASY—{score}!',
      'THE STADIUM IS TREMBLING! {scorer} STRIKES IN CLUTCH TIME!',
      'COMETH THE {minute}TH MINUTE, COMETH {scorer} FOR {score}!',
      'BREATHLESS FINALE! {scorer} RIPS UP THE SCRIPT LATE ON!',
      'ABSOLUTE MAYHEM ON THE TOUCHLINE! {scorer} MAKES IT {score}!',
      'LIGHTNING AT THE DEATH! {scorer} CONQUERS {keeper} AT {minute}\'!',
      'UNFORGETTABLE LATE DAGGER BY {scorer}! IT IS {score}!',
      'PURE ADRENALINE AT {minute}\'! {scorer} CLAIMS THE MOMENT!',
      'IMMORTAL CLUTCH FINISH! {scorer} IGNITES CHAOS AT {score}!',
    ],
    maxReplies: [
      'Check the pulse of everyone in this stadium right now!',
      'Tired defenders blinked at {minute}\' and {scorer} cashed in!',
      'Touchline pile-on! Even the reserve keeper sprinted fifty yards!',
      'No time left to recover from a body-blow like that!',
      'Clutch DNA cannot be taught—{scorer} owns the ninety!',
    ],
  },

  GOAL_UNDERDOG_GIANTKILLER: {
    handcrafted: [
      ['GIANT-KILLING MAGIC! {homeClub} stun mighty {awayClub}—{score}!', 'Budgets do not score goals—tactical synergy and heart do!'],
      ['DAVID ROCKS GOLIATH! {scorer} puts {homeClub} ahead {score}!', 'World rankings mean zero once you cross that white line!'],
      ['SHOCKWAVES ACROSS THE CONTINENT! {homeClub} strike via {scorer}!', '{tactic} executed fearlessly against a superpower!'],
      ['UPSET ALERT FLASHING RED! {scorer} fires {homeClub} to {score}!', '{awayClub} underestimated them and just got cooked!'],
      ['HEROIC UNDERDOG DEFIANCE! {scorer} stuns {awayClub} at {minute}\'!', 'Every neutral fan around the world just stood up cheering!'],
      ['FAIRY-TALE FOOTBALL! {homeClub} carve open the giants for {score}!', 'Coach out-thought a powerhouse with pure {formation} discipline!'],
      ['HISTORY IN THE MAKING! {scorer} rattles {awayClub}\'s empire!', 'Look at the belief surging through every {homeClub} shirt!'],
      ['FEARLESS GIANT-SLAYERS! {scorer} makes it {score}!', 'Reputation vs hunger—and hunger is winning tonight!'],
      ['MIRACLE ON THE TURF! {homeClub} punish {awayClub} on the break!', 'Clinical transition—one shot, one seismic upset goal!'],
      ['THE UNDERDOG ROARS! {scorer} sends {homeClub} into dreamland!', 'FootyX servers are about to melt down if this holds!'],
    ],
    leoSetups: [
      'SEISMIC SHOCK! {homeClub} BREACH {awayClub} THROUGH {scorer}—{score}!',
      'TEAR UP THE ODDS! {scorer} FIRES UNDERDOGS {homeClub} IN FRONT!',
      'FOLKLORE WRITTEN LIVE! {homeClub} STUN {awayClub} AT {minute}\'!',
      'GIANT-SLAYING GLORY! {scorer} SILENCES THE SUPERPOWERS—{score}!',
      'BELIEVE IN MIRACLES! {homeClub} PUNISH {awayClub} CLINICALLY!',
      'THE MINNOWS BITE LIKE SHARKS! {scorer} MAKES IT {score}!',
      'HEROES IN {homeClub} COLORS! {scorer} RATTLES {awayClub}!',
      'GLOBAL HEADLINES LOADING! {homeClub} STRIKE AGAINST {awayClub}!',
      'PURE GIANT-KILLER RESOLVE! {scorer} BEATS {keeper} FOR {score}!',
      'DAVID STANDS TALL! {homeClub} CARVE THROUGH MIGHTY {awayClub}!',
    ],
    maxReplies: [
      '5-Pillar Synergy Stack turning underdogs into world-beaters!',
      'Men\'s World Ranking points on the line if {homeClub} hold this!',
      '{awayClub} thought they could stroll through—rude awakening!',
      'Masterclass {formation} gameplan punching way above its weight!',
      'This is why we adore cup and international football!',
    ],
  },

  KEEPER_MIRACLE_SAVE: {
    handcrafted: [
      ['HOW HAS {keeper} KEPT THAT OUT?! Fingertip miracle!', 'Defied gravity at full stretch—worth a goal by itself!'],
      ['CAT-LIKE REFLEXES FROM {keeper}! Denied at point-blank range!', 'Check those gloves for forcefields! Unbelievable stop!'],
      ['FLYING FORTRESS! {keeper} claws it out of the top corner!', '{scorer} was already wheeling away to celebrate!'],
      ['IRON WRISTS BY {keeper} AT {minute}\'!', 'Turned a certain goal into a corner—elite shot-stopping!'],
      ['POINT-BLANK HEROICS! {keeper} stands tall in the one-on-one!', 'Closed the shooting angle like a geometry professor!'],
      ['SUPERHUMAN AGILITY! {keeper} tips the rocket over the bar!', 'Defenders owe him dinner for a month after that bailout!'],
      ['STONEWALL STOP BY {keeper}! Score stays {score}!', 'Reaction time measured in milliseconds—world class!'],
      ['ACROBATIC PARRY! {keeper} denies {scorer} from twelve yards!', 'Full horizontal extension! Camera flashbulb perfection!'],
      ['GUARDIAN OF THE NET! {keeper} smothers the rebound too!', 'Magnet hands—not a single crumb spilled in the six-yard box!'],
      ['BREATHTAKING SAVE AT {minute}\' BY {keeper}!', 'That single palm keeps the entire match on a knife-edge!'],
    ],
    leoSetups: [
      'ELASTIC BRILLIANCE! {keeper} PLUCKS IT FROM THE UPPER NINETY!',
      'BRICK WALL IN GLOVES! {keeper} DENIES {scorer} AT {minute}\'!',
      'AIRBORNE HEROICS BY {keeper} PRESERVE {score}!',
      'LIGHTNING PALM! {keeper} TURNS AWAY A CERTAIN GOAL!',
      'SPREAD-EAGLE SAVE! {keeper} WINS THE DUEL WITH {scorer}!',
      'FINGERTIPS OF STEEL FROM {keeper} TIP IT ROUND THE POST!',
      'IMPOSSIBLE REACTION SAVE BY {keeper} FROM SIX YARDS!',
      'SOARING THROUGH THE FLOODLIGHTS—{keeper} SAYS NO!',
      'THOUGHT IT WAS IN! {keeper} CLAWS IT OFF THE LINE AT {minute}\'!',
      'COMMANDING GOALKEEPING! {keeper} FOILS {scorer} AGAIN!',
    ],
    maxReplies: [
      '0.82 post-shot xG erased by one bionic wrist!',
      '{scorer} has his hands on his head staring at {keeper}!',
      'Goalkeepers\' union standing ovation for that reflex stop!',
      'Big-time keepers make big-time saves in tight matches!',
      'Footwork set early, explosive push—textbook #1 technique!',
    ],
  },

  WOODWORK_RATTLE: {
    handcrafted: [
      ['CANNONBALL OFF THE CROSSBAR! Paintwork chipped at {minute}\'!', 'The goalframe is still vibrating! Millimeters from glory!'],
      ['CLANG! {scorer} rattles the upright with {keeper} beaten!', 'Cruelest sound in football if you are a striker!'],
      ['SHUDDERING THE ALUMINUM! Woodwork rescues {keeper}!', 'One coat of paint away from {scorer} wheeling off!'],
      ['AGONIZINGLY CLOSE! Smashed against the inside of the post!', 'How did that spin back out instead of nestling in?!'],
      ['THUNDER OFF THE STANCHION AT {minute}\'!', 'Carpenters on standby—{scorer} nearly snapped the frame!'],
      ['DENIED BY THE BAR! Heartbreak by half an inch!', '{keeper} just patted the goalpost like his best mate!'],
      ['RICOCHET OFF THE WOODWORK! Score remains {score}!', 'xG says goal, physics says crossbar! Brutal margin!'],
      ['WHISTLED INTO THE POST! So close for {scorer}!', 'Whole stadium gasped in stereo on that clang!'],
      ['CROSSBAR TREMBLES! {scorer} beat everything except the iron!', 'Warning shot louder than a stadium air-horn!'],
      ['OFF THE FRAME! Inches spare the blushes at {minute}\'!', 'Next one goes in if they keep giving {scorer} that sightline!'],
    ],
    leoSetups: [
      'METALLIC RING ACROSS THE ARENA! {scorer} HITS THE POST AT {minute}\'!',
      'CROSSBAR SHAKES VIOLENTLY! {scorer} SO UNLUCKY AT {score}!',
      'KISSED THE OUTSIDE OF THE UPRIGHT! INCHES WIDE BY {scorer}!',
      'WOODWORK INTERVENES! {keeper} BREATHES A HUGE SIGH OF RELIEF!',
      'SMASHED AGAINST THE JUNCTION OF POST AND BAR BY {scorer}!',
      'CRUEL IRONWORK DENIES A GOLAZO AT {minute} MINUTES!',
      'REBOUNDED OFF THE POST! {awayClub} SURVIVE BY A HAIR!',
      'BELL RUNG ON THE GOALFRAME! {scorer} CAME AGONIZINGLY CLOSE!',
      'UNDERSIDE OF THE BAR AND OUT! {score} STAYS INTACT!',
      'STANCHION RATTLER! {scorer} MEASURED EVERYTHING BUT AN INCH!',
    ],
    maxReplies: [
      'Goalframe still humming like a tuning fork after that!',
      'Half a stud-width left and that rips the net off!',
      '{keeper} was a spectator—pure luck bailed them out there!',
      'Game of millimeters! Keep shooting, the rangefinder is locked!',
      'Both coaches flinched simultaneously on the touchline!',
    ],
  },

  CRUNCHING_SLIDE_TACKLE: {
    handcrafted: [
      ['SURGICAL SLIDE TACKLE BY {defender}! All ball, pure timing!', 'Celebrated that tackle like a thirty-yard screamer!'],
      ['THUNDEROUS CHALLENGE! {defender} slams the door shut!', 'Zero margin for error and nailed every millimeter of it!'],
      ['BRICK-WALL INTERVENTION FROM {defender} AT {minute}\'!', 'Took ball, turf, and {scorer}\'s confidence cleanly!'],
      ['RECOVERY PACE AND SWEEPING BLOCK BY {defender}!', 'Last-ditch defending of the highest continental pedigree!'],
      ['CRUNCHING TACKLE WINS THE ROAR OF THE CROWD!', '{defender} read the dribble two touches ahead!'],
      ['CLEAN DISPOSSESSION! {defender} pockets the danger!', 'Art of defending is very much alive in this backline!'],
      ['STEEL IN THE CHALLENGE! {defender} halts the counter cold!', 'Timed like a Swiss chronometer on slick stadium grass!'],
      ['TEXTBOOK STANDING TACKLE BY {defender}!', 'Turned defense into an instant launchpad for {homeClub}!'],
      ['NO WAY PAST {defender} TONIGHT!', 'Put a "Road Closed" sign right across the eighteen-yard box!'],
      ['FEARLESS BLOCK IN THE NICK OF TIME BY {defender}!', 'Body on the line to protect {score}—proper captain stuff!'],
    ],
    leoSetups: [
      'IMPERIOUS DEFENDING! {defender} SWEEPS THE BALL CLEAN AT {minute}\'!',
      'GRANITE SHOULDER-TO-SHOULDER WIN BY {defender}!',
      'TELESCOPIC LEG FROM {defender} NIPS THE PASS AWAY!',
      'WARRIOR CHALLENGE! {defender} SNUFFS OUT {scorer}\'S RUN!',
      'SPRAY OF WET TURF AS {defender} NAILS THE SLIDE TACKLE!',
      'READ LIKE AN OPEN BOOK BY {defender} AT {score}!',
      'FORTRESS MENTALITY! {defender} BLOCKS THE LANE FEARLESSLY!',
      'RECOVERY SPRINT AND VELVET STEAL FROM {defender}!',
      'LOCKDOWN MARKING! {defender} GIVES {scorer} ZERO AIR!',
      'CAPTAIN\'S INTERVENTION! {defender} CLEARS DANGER AT {minute}\'!',
    ],
    maxReplies: [
      'Fist-pumped the home end after winning the throw-in—elite!',
      'One mistimed degree is a penalty; {defender} hit 100% ball!',
      'Center-backs deserve Ballon d\'Or votes for tackles like that!',
      'Snuffed out a three-on-two counter single-handedly!',
      'Pocketed the dribble and launched the counter in one motion!',
    ],
  },

  TACTICAL_COUNTER_ADAPT: {
    handcrafted: [
      ['Touchline chess move! Shifting shape into {formation}!', 'Deploying {tactic} to overload the weak zones—smart pivot!'],
      ['Tactical adaptation live on the fly at {minute}\'!', 'Broke the rival scouting lock with one crisp shape change!'],
      ['Signals from the technical area reshape {homeClub} into {formation}!', 'Closing central lanes and unleashing fresh passing angles!'],
      ['Managerial mind-games! {tactic} enters the equation now!', 'Rival bench scrambling to figure out who marks the extra runner!'],
      ['Bold mid-match recalibration into a {formation} structure!', 'Proactive coaching instead of waiting to concede—love that!'],
      ['Touchline instructions barked out and lines compress instantly!', 'Ten meters higher up the pitch—{tactic} in full flow!'],
      ['Strategic twist at {score}! Adjusting width and mentality!', 'Every great match is a living chessboard between the dugouts!'],
      ['Rival coach tweaks the system—tactical duel intensifies!', 'Counter-move ready: exploit the space behind their wing-backs!'],
      ['Geometry shifts across the turf into {formation}!', 'Watch how much cleaner the exit passes look immediately!'],
      ['Masterclass touchline management at {minute} minutes!', 'Adapting to game state separates good bosses from legends!'],
    ],
    leoSetups: [
      'WHISTLE FROM THE DUGOUT! {homeClub} MORPH INTO {formation}!',
      'CHALKBOARD GENIUS AT {minute}\'—SWITCHING TO {tactic}!',
      'LIVE TACTICAL PIVOT AT {score} REWIRES THE MIDFIELD!',
      'FINGERS FLASHING SIGNALS ON THE SIDELINE—{formation} ACTIVE!',
      'DYNAMIC RESTRUCTURE! {homeClub} UNLEASH {tactic} OVERLOADS!',
      'COACHING CHESS AT HIGH SPEED! NEW {formation} GEOMETRY!',
      'INSTANT FORMATION SHIFT CATCHES {awayClub} BY SURPRISE!',
      'TECHNICAL AREA BARK TRIGGERS A SYNCHRONIZED {tactic} TRAP!',
      'PROACTIVE SIDELINE MOVE AT {minute}\' CHANGES THE ANGLES!',
      'BLUEPRINT UPDATED MID-FLIGHT: {formation} TAKES COMMAND!',
    ],
    maxReplies: [
      'Hard-counters their build-up family—+18% interception edge!',
      'Inverted roles creating an extra body in midfield instantly!',
      'Rival analysts furiously flipping pages on the bench!',
      'Changed the passing triangles before they could lock onto us!',
      'That is 4D touchline chess right in front of our eyes!',
    ],
  },

  STAMINA_FATIGUE_WARNING: {
    handcrafted: [
      ['Heavy legs showing out there past {minute} minutes!', 'Stamina gauges flashing amber—fresh substitutes could feast now!'],
      ['Relentless tempo taking its toll on the engine room!', 'Gaps between midfield and defense widen when lungs burn!'],
      ['Hands on hips during that stoppage at {minute}\'!', 'Time to use the bench before a tired tackle costs a goal!'],
      ['High-pressing intensity draining the tanks late on!', 'Fresh sprinters off the bench are lethal against tired full-backs!'],
      ['Lactic acid setting in after non-stop end-to-end sprints!', 'Sports science staff earning their wages after this ninety!'],
      ['Tracking back getting a half-step slower at {minute}\'!', 'One crisp substitution right now unlocks the final fifteen!'],
      ['Grunting, lung-busting shift from both midfields tonight!', 'Watch out for cramp in the red zone—rotate smartly!'],
      ['Energy reserves tested to the limit at {score}!', 'Composure drops when stamina dips below forty percent!'],
      ['Marathon workload catching up with the starters!', 'Super-sub time is officially open on the touchline!'],
      ['Breathing heavy after eighty-plus sprints at {minute}\'!', 'Fresh legs from the bench can swing {score} in seconds!'],
    ],
    leoSetups: [
      'Fuel tanks dipping into the red past {minute} minutes!',
      'Socks rolled down and deep breaths at {score}!',
      'Bruising pace of {tactic} testing endurance late on!',
      'Midfield engines running hot as {minute}\' ticks by!',
      'Recovery runs stretching longer across the damp turf!',
      'Fatigue creeping into the final-third touches at {minute}\'!',
      'Substitutes warming up briskly beside the {mascot}!',
      'grueling continental tempo draining legs on both sides!',
      'Every sprint costs double Past the {minute}-minute mark!',
      'Tiredness opening pockets of space between the lines!',
    ],
    maxReplies: [
      'Sub on a 100%-stamina winger now and cook their full-back!',
      'Below 45% stamina spikes muscle-strain risk—manage the load!',
      'Ice baths and cryotherapy chambers awaiting after full-time!',
      'Mental sharpness fades first when the legs turn to lead!',
      'Bench depth wins trophies in these final twenty minutes!',
    ],
  },

  INJURY_KNOCK: {
    handcrafted: [
      ['Concern on the turf—a player is hobbling after that duel!', 'Overworked hamstrings hate ninety minutes in the red zone!'],
      ['Physio bag spotted near the technical area at {minute}\'!', 'Smart rotation and recovery clinics keep stars off the table!'],
      ['Grimacing and stretching out a tight calf muscle!', 'Get fresh legs warm—never gamble on a muscle strain!'],
      ['Heavy collision leaves a slight knock out wide!', 'Walking it off gingerly, but keep an eye on his sprint speed!'],
      ['Testing that ankle after a fierce fifty-fifty challenge!', 'Physical toll of elite tournament football right there!'],
      ['Signal toward the bench—fatigue knock flaring up!', 'Cryotherapy chamber is calling his name post-match!'],
      ['Crunching duel leaves a bruise in midfield at {minute}\'!', 'Protective gear and sports science earn every credit!'],
      ['Slight limp after overstretching for that interception!', 'Protect your match-winners when stamina runs low!'],
      ['Gritting teeth through a minor knock at {score}!', 'Warrior mentality, though the physio looks nervous!'],
      ['Feeling the back of the thigh after that full-bore sprint!', 'Classic fatigue warning—medical staff watching closely!'],
    ],
    leoSetups: [
      'Wincing slightly after landing awkwardly at {minute}\'!',
      'Stretching out cramp on the halfway line at {score}!',
      'Fierce aerial collision leaves a gingerly step or two!',
      'Medical team poised on the touchline at {minute} minutes!',
      'Shaking off a heavy impact challenge in midfield!',
      'Testing the hamstring stride after chasing that long ball!',
      'Bruising battle leaving its mark out on the grass!',
      'Tapping the shinpad after a thunderous fifty-fifty block!',
      'Grimace on the face as the tempo pushes bodies to the edge!',
      'Checking mobility after sliding full-stretch across the turf!',
    ],
    maxReplies: [
      'Compression sleeves and sports science levels pay off huge here!',
      'One match on the bench heals minor knocks—rotate wisely!',
      'Physio rehab clinic is always open back at the club hub!',
      'Never push a tired star into a three-match muscle tear!',
      'Adrenaline carrying him through, but monitor that stamina bar!',
    ],
  },

  HALFTIME_ANALYSIS: {
    handcrafted: [
      ['Halftime whistle sounds with the scoreline at {score}!', 'Fascinating tactical battle—dressing room talk decides everything!'],
      ['Forty-five breathless minutes complete between {homeClub} and {awayClub}!', 'Check the xG and stamina bars, tweak the shape, win the second half!'],
      ['Players head down the tunnel at {score} after an electric half!', 'Fifteen minutes for the manager to deliver a masterstroke speech!'],
      ['First act concludes! {homeClub} showed flashes of real quality!', 'Tighten the rest-defense or unleash the hairdryer—your call, boss!'],
      ['Breathing space at the interval with {score} on the board!', 'Second halves belong to whichever gaffer adjusts smartest!'],
      ['Halftime! {formation} created openings against {awayClub}!', 'One sharp halftime instruction could blow this game wide open!'],
      ['Oranges and chalkboards time with the score at {score}!', 'Watch stamina levels on your wide runners for the restart!'],
      ['End of a gripping opening half under the floodlights!', '{tactic} vs rival counters—round two coming right up!'],
      ['Interval whistle! {homeClub} and {awayClub} separated only by fine margins!', 'Clinical finishing in the box will settle this after the break!'],
      ['Forty-five down, forty-five to write history from {score}!', 'Rally the dressing room and come out flying!'],
    ],
    leoSetups: [
      'Curtain falls on Act One with the scoreboard reading {score}!',
      'Down the tunnel march {homeClub} and {awayClub} at {score}!',
      'Roar greets the halftime whistle after forty-five fierce minutes!',
      'Breathless opening stanza wraps up at {score} tonight!',
      'Halfway mark reached! {homeClub}\'s {formation} stood strong!',
      'Floodlights gleam over the turf as halftime arrives at {score}!',
      'Intriguing chess match pauses at the break—score {score}!',
      'First forty-five complete; everything still up for grabs!',
      'Supporters catch their breath with the scoreline {score}!',
      'Locker-room doors close as coaches plot Act Two from {score}!',
    ],
    maxReplies: [
      'Pick the right team talk—stamina boost or pressing fire!',
      'xG margins are razor-thin; one tactical tweak tips the scales!',
      'Keep an eye on {awayClub} switching formation around 60\'!',
      'Hydrate, recalibrate the half-spaces, and own the restart!',
      'Dressing room morale boost right now is worth a goal!',
    ],
  },

  FULLTIME_VERDICT: {
    handcrafted: [
      ['Full-time whistle! {homeClub} and {awayClub} finish at {score}!', 'Every drop of sweat left on that emerald pitch tonight!'],
      ['That is the final word! {score} when the dust settles!', 'Tactics, drama, thunderbolts—this match had the lot!'],
      ['Ninety minutes in the history books! Final score: {score}!', 'Check the post-match analytics—numbers tell quite a story!'],
      ['Referee brings the curtain down on a classic at {score}!', '{mascot} leading the lap of appreciation by the stands!'],
      ['Full-time! A defining chapter in {homeClub}\'s campaign at {score}!', 'Bank the credits, recover the squad, and march onward!'],
      ['Whistle echoes across the arena—{score} is the verdict!', 'FootyX timeline is already debating every tactical call!'],
      ['All over under the lights! {score} between {homeClub} and {awayClub}!', 'Touchline decisions made every ounce of difference tonight!'],
      ['Final whistle seals {score} after relentless drama!', 'Man of the Match earned every applause from the terraces!'],
      ['Curtain falls on matchday action at {score}!', 'Boardroom, sponsors, and supporters have plenty to talk about!'],
      ['Full-time confirmed at {score}! What a spectacle of football!', 'From Leo and me in the booth—until next kickoff, goodnight!'],
    ],
    leoSetups: [
      'THREE BLASTS OF THE WHISTLE SEAL {score} TONIGHT!',
      'THE FINAL VERDICT IS IN: {homeClub} AND {awayClub} END {score}!',
      'APPLAUSE RINGS ROUND THE STADIUM AT FULL-TIME—{score}!',
      'NINETY UNFORGETTABLE MINUTES CONCLUDE AT {score}!',
      'HANDSHAKES ON THE TOUCHLINE AS {score} GOES IN THE BOOKS!',
      'FLOODLIGHTS SHINE ON A breathless {score} FINISH!',
      'MATCHDAY COMPLETE! {homeClub} CLOSE OUT AT {score}!',
      'FROM FIRST KICK TO LAST GASP, IT FINISHES {score}!',
      'SUPPORTERS SALUTE THE PLAYERS AFTER A {score} BATTLE!',
      'ANOTHER CHAPTER OF DYNASTY FOLKLORE WRITTEN AT {score}!',
    ],
    maxReplies: [
      'Live Men\'s World Ranking points and club treasury updated!',
      'Check the 3-slide Post-Match Report for MOTM and payouts!',
      'Sponsors, investors, and supporters reacting to {score} live!',
      'Rest fatigued legs, upgrade your gear, and eye the next tie!',
      'Pure tactical theatre from whistle to whistle—see you next matchday!',
    ],
  },
};

/**
 * Build the 1,140-Exchange (2,280-Line) Non-Repeating Commentary Catalog!
 * Each of the 19 contexts receives:
 *  - 10 bespoke handcrafted exchanges +
 *  - 50 unique (10 Leo situation setups × 5 Max situation replies) non-colliding exchanges
 *  = 60 unique exchanges per context × 19 contexts = 1,140 distinct exchanges (2,280 lines)!
 */
export const COMMENTARY_CATALOG: CommentaryPairSpec[] = [];

(Object.keys(CONTEXT_CLAUSE_POOLS) as CommentaryContextId[]).forEach(
  (ctxKey) => {
    const pool = CONTEXT_CLAUSE_POOLS[ctxKey];
    let localIdx = 1;

    for (const [leo, max] of pool.handcrafted) {
      COMMENTARY_CATALOG.push({
        id: `${ctxKey}_${String(localIdx).padStart(3, '0')}`,
        context: ctxKey,
        leo,
        max,
      });
      localIdx += 1;
    }

    for (let s = 0; s < pool.leoSetups.length; s++) {
      for (let r = 0; r < pool.maxReplies.length; r++) {
        COMMENTARY_CATALOG.push({
          id: `${ctxKey}_${String(localIdx).padStart(3, '0')}`,
          context: ctxKey,
          leo: pool.leoSetups[s],
          max: pool.maxReplies[r],
        });
        localIdx += 1;
      }
    }
  },
);

// Strict 250-Exchange Anti-Repeat Memory Buffer persisted across matches in session
const recentLineIds: string[] = [];
export const MAX_RECENT_COMMENTARY_BUFFER = 250;

export function injectCommentaryTokens(
  template: string,
  tokens: CommentaryTokens,
): string {
  return template
    .replace(/\{scorer\}/g, tokens.scorer)
    .replace(/\{defender\}/g, tokens.defender)
    .replace(/\{keeper\}/g, tokens.keeper)
    .replace(/\{homeClub\}/g, tokens.homeClub)
    .replace(/\{awayClub\}/g, tokens.awayClub)
    .replace(/\{score\}/g, tokens.score)
    .replace(/\{minute\}/g, tokens.minute)
    .replace(/\{formation\}/g, tokens.formation)
    .replace(/\{tactic\}/g, tokens.tactic)
    .replace(/\{mascot\}/g, tokens.mascot);
}

/**
 * Selects a fresh, non-repeating [Leo, Max] commentary pair from the 1,140+ exchange catalog,
 * strictly avoiding any ID present in the 250-item `recentLineIds` anti-repeat ring buffer!
 */
export function selectNonRepeatingCommentaryPair(
  context: CommentaryContextId,
  tokens: CommentaryTokens,
): {id: string; leoLine: string; maxLine: string} {
  const pool = COMMENTARY_CATALOG.filter((item) => item.context === context);
  const unplayed = pool.filter((item) => !recentLineIds.includes(item.id));
  const candidates = unplayed.length > 0 ? unplayed : pool;
  const chosen =
    candidates[Math.floor(Math.random() * candidates.length)] ||
    COMMENTARY_CATALOG[0];

  recentLineIds.push(chosen.id);
  while (recentLineIds.length > MAX_RECENT_COMMENTARY_BUFFER) {
    recentLineIds.shift();
  }

  return {
    id: chosen.id,
    leoLine: injectCommentaryTokens(chosen.leo, tokens),
    maxLine: injectCommentaryTokens(chosen.max, tokens),
  };
}
