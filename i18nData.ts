// tslint:disable
/* eslint-disable */

export type LanguageCode =
  | 'en'
  | 'vi'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'it'
  | 'ja'
  | 'ko'
  | 'zh'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'tr'
  | 'id'
  | 'th'
  | 'pl'
  | 'nl'
  | 'sv'
  | 'el'
  | 'sw'
  | 'tl';

export interface LanguageSpec {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  flag: string;
  toneLabel: string;
  ui: {
    squadTab: string;
    tacticsTab: string;
    transfersTab: string;
    leagueTab: string;
    cupTab: string;
    socialFlexTab: string;
    kickOff: string;
    instantSim: string;
    shootout: string;
    peekPitch: string;
    autoSub: string;
    autoManage: string;
    hardcoreTactics: string;
    matchDuration: string;
    startCampaign: string;
    howToPlay: string;
    menu: string;
    victoryTitle: string;
    drawTitle: string;
    defeatTitle: string;
    continueBtn: string;
    coachHeatTalk: string;
    fanSocialFeed: string;
  };
  commentary: {
    kickoff: (stadium: string, home: string, away: string) => string;
    goalHome: (minute: number, scorer: string, home: string, hScore: number, aScore: number) => string;
    goalAway: (minute: number, scorer: string, away: string, hScore: number, aScore: number) => string;
    save: (minute: number, gk: string) => string;
    tackle: (minute: number, tackler: string, victim: string) => string;
    woodwork: (minute: number, club: string) => string;
    halftime: (home: string, hScore: number, aScore: number, away: string) => string;
    rivalTacticShift: (coach: string, away: string, fmt: string, phil: string) => string;
    goalShoutBubble: string;
    missShoutBubble: string;
    crowdChants: string[];
  };
  heatTalk: {
    rivalChallenge: (rivalCoach: string, rivalClub: string, userClub: string) => string;
    clapbacks: Array<{label: string; quote: string; moraleBoost: string}>;
  };
  socialTemplates: {
    winPosts: (userClub: string, oppClub: string, score: string, coach: string, star: string) => Array<{handle: string; badge: string; text: string; likes: string;reposts: string}>;
    drawPosts: (userClub: string, oppClub: string, score: string, coach: string) => Array<{handle: string; badge: string; text: string; likes: string; reposts: string}>;
    lossPosts: (userClub: string, oppClub: string, score: string, coach: string) => Array<{handle: string; badge: string; text: string; likes: string; reposts: string}>;
  };
}

export const MATCH_DURATION_OPTIONS: Array<{
  seconds: number;
  label: string;
  shortLabel: string;
  badge: string;
}> = [
  {seconds: 90, label: 'Quick (1.5 Mins)', shortLabel: '1.5m Quick', badge: 'Arcade'},
  {seconds: 180, label: 'Standard (3 Mins)', shortLabel: '3m Standard', badge: 'Balanced'},
  {seconds: 300, label: 'Full Tactical (5 Mins)', shortLabel: '5m Tactical', badge: 'Authentic'},
  {seconds: 480, label: 'Extended Broadcast (8 Mins)', shortLabel: '8m Broadcast', badge: 'Pro Sim'},
];

export interface DynastyFlexItem {
  id: string;
  title: string;
  subtitle: string;
  hashtag: string;
  rewardCredits: number;
  accentColor: string;
  iconType: 'GOAT' | 'RING' | 'SUIT' | 'BUS' | 'CARD' | 'BOARD';
  unlockConditionText: string;
}

export const DYNASTY_FLEX_CATALOG: DynastyFlexItem[] = [
  {
    id: 'FLEX_GOAT_BADGE',
    title: 'Golden Tactical GOAT Badge',
    subtitle: 'Mastermind of the 2026 Touchline',
    hashtag: '#TacticalGOAT #BuiltDifferent',
    rewardCredits: 350,
    accentColor: '#fbbf24',
    iconType: 'GOAT',
    unlockConditionText: 'Win any match using a 2026 Tactical Philosophy',
  },
  {
    id: 'FLEX_DIAMOND_SUIT',
    title: 'Diamond Touchline Gaffer Suit',
    subtitle: 'Bespoke Floodlight Sideline Drip',
    hashtag: '#TouchlineDrip #GafferAura',
    rewardCredits: 500,
    accentColor: '#38bdf8',
    iconType: 'SUIT',
    unlockConditionText: 'Score 2+ goals in a single match or win on Penalties',
  },
  {
    id: 'FLEX_VIRAL_CARD',
    title: 'Viral "Built Different" Shareable Card',
    subtitle: '100K Reposts on FootyFeed & FootyLive',
    hashtag: '#FootballFantasticFCs #TotalFootball2026',
    rewardCredits: 600,
    accentColor: '#10b981',
    iconType: 'CARD',
    unlockConditionText: 'Win a Knockout Cup Round or Top-3 Clash',
  },
  {
    id: 'FLEX_CHALKBOARD',
    title: 'Invincible Galaxy-Brain Chalkboard',
    subtitle: '4D Chess Half-Space Geometry',
    hashtag: '#GalaxyBrainTactics #Escadinhas',
    rewardCredits: 750,
    accentColor: '#a855f7',
    iconType: 'BOARD',
    unlockConditionText: 'Win a match with >55% possession or Hardcore Tactics',
  },
  {
    id: 'FLEX_BUS_PARADE',
    title: 'Champions Open-Top Bus Parade Poster',
    subtitle: 'City-Wide Confetti & Stadium Tifo',
    hashtag: '#ChampionsParade #CityIsOurs',
    rewardCredits: 1000,
    accentColor: '#f43f5e',
    iconType: 'BUS',
    unlockConditionText: 'Reach Quarter-Finals or Top 2 in League Standings',
  },
  {
    id: 'FLEX_TREBLE_RING',
    title: 'Treble Crown Dynasty Ring',
    subtitle: 'Immortal 64-Club World Champion Crest',
    hashtag: '#DynastyImmortal #CrownJewel',
    rewardCredits: 1500,
    accentColor: '#eab308',
    iconType: 'RING',
    unlockConditionText: 'Win the League Title or 64-Club Dynasty Cup Trophy',
  },
];

export const LANGUAGES_LIST: LanguageSpec[] = [
  // 1. ENGLISH
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    flag: '🇬🇧',
    toneLabel: 'UK/Global Prime Broadcast',
    ui: {
      squadTab: 'Squad & Kits',
      tacticsTab: '20 Tactics & Ball',
      transfersTab: 'Transfers',
      leagueTab: 'League Table',
      cupTab: 'World Dynasty Cup',
      socialFlexTab: 'Trophy & Social Flex',
      kickOff: 'KICK OFF MATCH',
      instantSim: 'Instant Sim',
      shootout: 'Shootout',
      peekPitch: 'Peek Pitch',
      autoSub: 'Auto-Sub',
      autoManage: 'Auto-Coach',
      hardcoreTactics: 'Hardcore Tactician',
      matchDuration: 'Duration',
      startCampaign: 'START DYNASTY CAMPAIGN',
      howToPlay: 'How to Play',
      menu: 'Menu',
      victoryTitle: 'MAGNIFICENT VICTORY!',
      drawTitle: 'HARD-FOUGHT DRAW!',
      defeatTitle: 'TOUGH DEFEAT ON THE TOUCHLINE',
      continueBtn: 'CONTINUE TO NEXT MATCHDAY',
      coachHeatTalk: 'PRE-MATCH COACH HEAT TALK',
      fanSocialFeed: 'FOOTBALL: FANTASTIC FCS • FOOTYFEED FAN BATTLES',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `KICK-OFF at ${stadium}! ${home} vs ${away} — the roar of the crowd is deafening!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' GOOOAAAL! Clinical finish by ${scorer} for ${home}! The stadium erupts! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' GOAL! ${scorer} strikes for ${away} against the run of play! (${h}-${a})`,
      save: (min, gk) => `${min}' WORLD-CLASS SAVE! ${gk} fingertips that rocket round the post!`,
      tackle: (min, t, v) => `${min}' CRUNCHING TACKLE! ${t} dispossesses ${v} cleanly!`,
      woodwork: (min, club) => `${min}' OFF THE WOODWORK! ${club} rattles the crossbar!`,
      halftime: (home, h, a, away) =>
        `45' HALF-TIME: ${home} ${h} - ${a} ${away}. Huge tactical 45 minutes ahead!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `TACTICAL ALERT: Rival Coach ${coach} switches ${away} to ${fmt} (${phil})!`,
      goalShoutBubble: 'GET IN!! YES!',
      missShoutBubble: 'HOW?! FOCUS!',
      crowdChants: ['OLÉ! OLÉ! OLÉ!', 'COME ON YOU REDS!', 'STAND UP FOR THE CHAMPIONS!', 'ATTACK! ATTACK!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `Coach ${rivalCoach} (${rivalClub}): "Everyone talks about ${userClub}'s 2026 tactics on paper, but when our high press hits them, their chalkboard won't save them!"`,
      clapbacks: [
        {
          label: '🔥 Spicy Clapback',
          quote: '"We’ll do our talking on the scoreboard. Bring your notebook so you can take notes!"',
          moraleBoost: '+Squad Attacking Confidence',
        },
        {
          label: '🧠 Galaxy-Brain Mind Game',
          quote: '"We already simulated 14 variations of their press. Our inverted pivots will feast."',
          moraleBoost: '+Tactical Passing Cohesion',
        },
        {
          label: '🛡️ Classy Respect',
          quote: '"They are a top side, which makes beating them in front of our fans even sweeter."',
          moraleBoost: '+Team Discipline & Stamina',
        },
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {
          handle: `@${u.replace(/\s+/g, '')}Ultras`,
          badge: 'Verified Ultras',
          text: `BUILT DIFFERENT! ${u} ${s} ${o}! Coach ${c} cooked up a 2026 tactical masterclass and ${star} ran the show! 🐐🔥 #FootballFantasticFCs`,
          likes: '48.2K',
          reposts: '12.4K',
        },
        {
          handle: '@TacticalPundit2026',
          badge: 'Analyst',
          text: `Look at the half-space geometry from ${u} today. ${o} chased shadows for 90 minutes. Give Coach ${c} the Tactical GOAT badge right now! 📈👏`,
          likes: '19.8K',
          reposts: '4.1K',
        },
        {
          handle: `@Salty${o.replace(/\s+/g, '')}Fan`,
          badge: 'Rival Fan',
          text: `Our coach watched ${star} dance through our defense and just kicked a water bottle on the touchline 😭 Fair play ${u}, unreal atmosphere.`,
          likes: '9.4K',
          reposts: '1.8K',
        },
      ],
      drawPosts: (u, o, s, c) => [
        {
          handle: '@FootyFeedBreaking',
          badge: 'Broadcast',
          text: `ABSOLUTE CHESS MATCH! ${u} and ${o} share the spoils (${s}). Both stickman coaches refused to blink on the touchline! 🤝⚡`,
          likes: '22.1K',
          reposts: '3.9K',
        },
        {
          handle: `@${u.replace(/\s+/g, '')}Daily`,
          badge: 'Fan Page',
          text: `A point is a point, but that crossbar clang still hurts! Coach ${c}'s late tactical switch kept us solid. On to the next matchday! 💪`,
          likes: '11.3K',
          reposts: '1.5K',
        },
      ],
      lossPosts: (u, o, s, c) => [
        {
          handle: `@${o.replace(/\s+/g, '')}Official`,
          badge: 'Rival Club',
          text: `Three points secured on the road (${s})! Huge respect to ${u} for a fierce battle under the floodlights! 🌟`,
          likes: '31.5K',
          reposts: '6.2K',
        },
        {
          handle: `@${u.replace(/\s+/g, '')}Tactics`,
          badge: 'Supporter',
          text: `Tough result (${s}), the rain cloud over Coach ${c}'s dugout says it all 🌧️ Time to hit the Hardcore Tactician sliders and bounce back stronger!`,
          likes: '8.7K',
          reposts: '1.1K',
        },
      ],
    },
  },

  // 2. VIETNAMESE
  {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    flag: '🇻🇳',
    toneLabel: 'Bình Luận Viên Máu Lửa & Cảm Xúc',
    ui: {
      squadTab: 'Đội Hình & Áo Đấu',
      tacticsTab: 'Chiến Thuật 2026 & Bóng',
      transfersTab: 'Chuyển Nhượng',
      leagueTab: 'Bảng Xếp Hạng',
      cupTab: 'Cúp 64 CLB',
      socialFlexTab: 'Phòng Cúp & Flex MXH',
      kickOff: 'KHAI CUỘC TRẬN ĐẤU',
      instantSim: 'Mô Phỏng Nhanh',
      shootout: 'Đá Luân Lưu',
      peekPitch: 'Xem Sân',
      autoSub: 'Tự Thay Người',
      autoManage: 'Trợ Lý AI',
      hardcoreTactics: 'Chiến Thuật Chuyên Sâu',
      matchDuration: 'Thời Lượng',
      startCampaign: 'BẮT ĐẦU TRIỀU ĐẠI CLB',
      howToPlay: 'Hướng Dẫn',
      menu: 'Menu',
      victoryTitle: 'CHIẾN THẮNG ĐỈNH NÓC KỊCH TRẦN!',
      drawTitle: 'KỊCH TÍNH BẤT PHÂN THẮNG BẠI!',
      defeatTitle: 'THẤT BẠI ĐÁNG TIẾC — LÀM LẠI TRẬN SAU!',
      continueBtn: 'TIẾP TỤC VÒNG ĐẤU TIẾP THEO',
      coachHeatTalk: 'ĐẤU KHẨU HLV TRƯỚC GIỜ BÓNG LĂN',
      fanSocialFeed: 'BÃO MẠNG XÃ HỘI & CĐV TRANH LUẬN',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `TIẾNG CÒI KHAI CUỘC vang lên tại chảo lửa ${stadium}! ${home} đại chiến ${away} — không khí nóng hơn bao giờ hết!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' VÀOOOOO!! Không thể cản phá! ${scorer} dứt điểm cháy lưới cho ${home}! Cả khán đài nổ tung! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' BÀN THẮNG cho ${away}! ${scorer} tận dụng sơ hở ghi bàn mở điểm! (${h}-${a})`,
      save: (min, gk) => `${min}' CỨU THUA XUẤT THẦN! Đôi tay nhựa của ${gk} vừa làm nản lòng các chân sút!`,
      tackle: (min, t, v) => `${min}' XOẠC BÓNG QUÁ GẮT! ${t} đoạt bóng ngay trong chân ${v}!`,
      woodwork: (min, club) => `${min}' BÓNG DỘI XÀ NGANG! Quá đáng tiếc cho siêu phẩm của ${club}!`,
      halftime: (home, h, a, away) =>
        `45' HẾT HIỆP 1: ${home} ${h} - ${a} ${away}. Hai HLV đang toan tính những nước cờ chiến thuật cực gắt!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `BIẾN SỐ CHIẾN THUẬT: HLV đối thủ ${coach} bất ngờ đổi ${away} sang sơ đồ ${fmt} (${phil})!`,
      goalShoutBubble: 'VÀOOO!! QUÁ ĐỈNH!',
      missShoutBubble: 'TRỜI ƠI! TẬP TRUNG!',
      crowdChants: ['VIỆT NAM VÔ ĐỊCH!', 'TIẾN LÊN ĐỘI NHÀ!', 'CHÁY LÊN ĐI!', 'OLÉ OLÉ OLÉ!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `HLV ${rivalCoach} (${rivalClub}): "Chiến thuật 2026 của ${userClub} nhìn trên sa bàn thì đẹp đấy, nhưng vào sân gặp lối đá rát của chúng tôi là tắt điện ngay!"`,
      clapbacks: [
        {
          label: '🔥 Đáp Trả Cực Gắt',
          quote: '"Nói trước bước không qua! Để xem sau 90 phút ai mới là người phải nhìn bảng tỷ số mà tiếc nuối!"',
          moraleBoost: '+Hưng Phấn Hàng Công',
        },
        {
          label: '🧠 Đấu Trí Cao Tay',
          quote: '"Chúng tôi đã đọc vị toàn bộ bài pressing của họ. Hôm nay sẽ là buổi trình diễn kiểm soát không gian!"',
          moraleBoost: '+Độ Chính Xác Ban Bật',
        },
        {
          label: '🛡️ Bản Lĩnh Điềm Tĩnh',
          quote: '"Họ là đối thủ mạnh, nhưng tại thánh địa của chúng tôi, 3 điểm sẽ ở lại!"',
          moraleBoost: '+Kỷ Luật & Thể Lực Toàn Đội',
        },
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {
          handle: `@HoiCDV_${u.replace(/\s+/g, '')}`,
          badge: 'Hội CĐV Chính Thức',
          text: `ĐỈNH NÓC KỊCH TRẦN BAY PHẤP PHỚI! ${u} ${s} ${o}! HLV ${c} bày binh bố trận quá out trình, còn ${star} đá như lên đồng! 🐐🔥 #FootballFantasticFCs`,
          likes: '68.9K',
          reposts: '19.2K',
        },
        {
          handle: '@BLV_ChienThuat247',
          badge: 'Chuyên Gia',
          text: `Phải ngả mũ trước cách ${u} vận hành sơ đồ 2026 hôm nay. Đội bạn pressing trong vô vọng suốt 90 phút! Trao ngay huy hiệu GOAT cho HLV ${c}! 📈👏`,
          likes: '34.5K',
          reposts: '7.8K',
        },
        {
          handle: `@FanRuot_${o.replace(/\s+/g, '')}`,
          badge: 'CĐV Đối Thủ',
          text: `Nhìn ông HLV đội nhà đá văng bình nước ngoài đường biên mà thương 😭 Công nhận ${u} hôm nay phối hợp quá mượt, tâm phục khẩu phục.`,
          likes: '14.2K',
          reposts: '2.9K',
        },
      ],
      drawPosts: (u, o, s, c) => [
        {
          handle: '@TinNongBongDa24h',
          badge: 'Truyền Hình',
          text: `KỊCH TÍNH ĐẾN PHÚT CHÓT! ${u} và ${o} bất phân thắng bại (${s}). Hai HLV đấu trí căng như dây đàn ngoài đường pitch! 🤝⚡`,
          likes: '28.4K',
          reposts: '4.5K',
        },
        {
          handle: `@GocChienThuat_${u.replace(/\s+/g, '')}`,
          badge: 'Fan Page',
          text: `Tiếc quả bóng dội xà ngang quá anh em ơi! Nhưng 1 điểm trước đối thủ cứng cựa cũng ổn rồi, trận sau lấy lại cả vốn lẫn lời! 💪`,
          likes: '15.1K',
          reposts: '2.1K',
        },
      ],
      lossPosts: (u, o, s, c) => [
        {
          handle: `@${o.replace(/\s+/g, '')}_FC`,
          badge: 'CLB Đối Thủ',
          text: `Chiến thắng cảm xúc (${s})! Cảm ơn chảo lửa của ${u} đã tạo nên một trận cầu mãn nhãn! 🌟`,
          likes: '29.0K',
          reposts: '5.4K',
        },
        {
          handle: `@TamSuFan_${u.replace(/\s+/g, '')}`,
          badge: 'Cổ Động Viên',
          text: `Thua keo này ta bày keo khác (${s})! Nhìn đám mây mưa trên đầu HLV ${c} mà vừa thương vừa buồn cười 🌧️ Chỉnh lại thanh Hardcore Tactician phục thù trận tới thôi!`,
          likes: '12.6K',
          reposts: '1.4K',
        },
      ],
    },
  },

  // 3. SPANISH
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    flag: '🇪🇸',
    toneLabel: '¡GOLAZO! Pasión & Drama Latino',
    ui: {
      squadTab: 'Plantilla y Kits',
      tacticsTab: 'Táctica 2026 y Balón',
      transfersTab: 'Fichajes',
      leagueTab: 'Clasificación',
      cupTab: 'Copa 64 Clubes',
      socialFlexTab: 'Trofeos y Redes',
      kickOff: '¡EMPEZAR PARTIDO!',
      instantSim: 'Simular Ya',
      shootout: 'Penaltis',
      peekPitch: 'Ver Campo',
      autoSub: 'Auto-Cambios',
      autoManage: 'Asistente IA',
      hardcoreTactics: 'Táctica Avanzada',
      matchDuration: 'Duración',
      startCampaign: 'INICIAR DINASTÍA',
      howToPlay: 'Cómo Jugar',
      menu: 'Menú',
      victoryTitle: '¡VICTORIA ESPECTACULAR!',
      drawTitle: '¡EMPATE DE INFARTO!',
      defeatTitle: 'DERROTA DURA EN EL BANQUILLO',
      continueBtn: 'CONTINUAR A LA SIGUIENTE JORNADA',
      coachHeatTalk: 'RUEDA DE PRENSA PICANTE',
      fanSocialFeed: 'DEBATE VIRAL EN REDES SOCIALES',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `¡ARRANCA EL PARTIDAZO en ${stadium}! ${home} contra ${away} — ¡qué ambiente de fútbol total!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' ¡GOOOOLAZOOO! ¡Qué definición de ${scorer} para ${home}! ¡Se cae el estadio! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' ¡GOL de ${away}! ${scorer} silencia la grada con un disparo letal. (${h}-${a})`,
      save: (min, gk) => `${min}' ¡PARADÓN MONUMENTAL! ¡San ${gk} vuela de palo a palo!`,
      tackle: (min, t, v) => `${min}' ¡ROBO LIMPIO! ${t} anticipa de maravilla a ${v}!`,
      woodwork: (min, club) => `${min}' ¡AL PALOOO! ¡Tiembla el larguero tras el cañonazo de ${club}!`,
      halftime: (home, h, a, away) =>
        `45' DESCANSO: ${home} ${h} - ${a} ${away}. ¡Pizarra caliente en los vestuarios!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `¡CAMBIO TÁCTICO! El técnico ${coach} mueve el tablero de ${away} a ${fmt} (${phil})!`,
      goalShoutBubble: '¡VAMOS! ¡GOLAZO!',
      missShoutBubble: '¡NO ME LO CREO!',
      crowdChants: ['¡OLÉ, OLÉ, OLÉ!', '¡SÍ SE PUEDE!', '¡VAMOS CAMPEONES!', '¡A POR ELLOS!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `DT ${rivalCoach} (${rivalClub}): "Mucho tiki-taka moderno en ${userClub}, pero cuando sientan nuestra presión alta veremos de qué están hechos."`,
      clapbacks: [
        {label: '🔥 Respuesta Picante', quote: '"En la cancha hablan los goles. ¡Prepárense para correr detrás del balón!"', moraleBoost: '+Confianza Ofensiva'},
        {label: '🧠 Pizarra Maestra', quote: '"Su presión deja autopistas libres a la espalda. Hoy daremos cátedra."', moraleBoost: '+Precisión de Pase'},
        {label: '🛡️ Elegancia Total', quote: '"Respetamos al rival, pero nuestra afición merece una noche mágica."', moraleBoost: '+Disciplina Táctica'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@Hinchada_${u.replace(/\s+/g, '')}`, badge: 'Ultras', text: `¡QUÉ LOCURA DE EQUIPO! ${u} ${s} ${o}! El Profe ${c} dio una clase magistral y ${star} bailó toda la noche! 🐐🔥 #Golazo`, likes: '54.1K', reposts: '14.3K'},
        {handle: '@PizarraTotal2026', badge: 'Analista', text: `Lo de ${u} hoy es fútbol champagne. Triángulos, laterales invertidos y victoria total. 📈👏`, likes: '21.4K', reposts: '4.9K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@FutbolTotalLive', badge: 'Prensa', text: `¡Partidazo de poder a poder (${s}) entre ${u} y ${o}! Nadie regaló un centímetro. 🤝⚡`, likes: '19.8K', reposts: '3.1K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Fieles_${u.replace(/\s+/g, '')}`, badge: 'Afición', text: `Hoy no quiso entrar (${s}). Toca ajustar la pizarra con el DT ${c} y levantar cabeza! 🌧️💪`, likes: '11.2K', reposts: '1.4K'},
      ],
    },
  },

  // 4. PORTUGUESE
  {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    flag: '🇧🇷',
    toneLabel: 'Joga Bonito & Emoção Brasileira/Lusa',
    ui: {
      squadTab: 'Elenco e Mantos',
      tacticsTab: 'Tática 2026 e Bola',
      transfersTab: 'Mercado',
      leagueTab: 'Tabela da Liga',
      cupTab: 'Copa 64 Clubes',
      socialFlexTab: 'Troféus e Resenha',
      kickOff: 'ROLA A BOLA!',
      instantSim: 'Simular Jogo',
      shootout: 'Pênaltis',
      peekPitch: 'Ver Gramado',
      autoSub: 'Auto-Subst.',
      autoManage: 'Auxiliar IA',
      hardcoreTactics: 'Tática Hardcore',
      matchDuration: 'Duração',
      startCampaign: 'INICIAR DINASTIA',
      howToPlay: 'Como Jogar',
      menu: 'Menu',
      victoryTitle: 'VITÓRIA COM ARTE E RAÇA!',
      drawTitle: 'EMPATE ELETRIZANTE!',
      defeatTitle: 'TROPEÇO DURO — FOCO NO PRÓXIMO!',
      continueBtn: 'AVANÇAR PARA A PRÓXIMA RODADA',
      coachHeatTalk: 'RESENHA QUENTE DOS TREINADORES',
      fanSocialFeed: 'RESENHA DA TORCIDA NAS REDES',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `AUTORIZA O ÁRBITRO no ${stadium}! ${home} x ${away} — haja coração, amigo!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' É GOOOOOL! Que pintura de ${scorer} para o ${home}! A arquibancada vem abaixo! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' GOL do ${away}! ${scorer} manda pro fundo da rede! (${h}-${a})`,
      save: (min, gk) => `${min}' MILAGRE DO GOLEIRO! ${gk} busca onde a coruja dorme!`,
      tackle: (min, t, v) => `${min}' DESARME CIRÚRGICO! ${t} ganha na bola de ${v}!`,
      woodwork: (min, club) => `${min}' NO TRAVESSÃO! Quase um golaço antológico do ${club}!`,
      halftime: (home, h, a, away) =>
        `45' FIM DE PRIMEIRO TEMPO: ${home} ${h} x ${a} ${away}. Jogo aberto e muita tática!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `MEXIDA TÁTICA: Professor ${coach} muda o ${away} para ${fmt} (${phil})!`,
      goalShoutBubble: 'GOLAÇO! VAMO!',
      missShoutBubble: 'NÃO ACREDITO!',
      crowdChants: ['OLÊ, OLÊ, OLÊ!', 'VAMOS VIRAR!', 'O CAMPEÃO VOLTOU!', 'JOGA BONITO!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `Prof. ${rivalCoach} (${rivalClub}): "O ${userClub} gosta de tabelinha e escadinha, mas quero ver furar a nossa marcação pressão!"`,
      clapbacks: [
        {label: '🔥 Resposta na Bola', quote: '"Futebol se resolve na bola na rede. Hoje tem baile nosso!"', moraleBoost: '+Ginga & Finalização'},
        {label: '🧠 Nó Tático', quote: '"Preparamos uma armadilha tática que vai deixar eles tontos."', moraleBoost: '+Tabelas & Passe'},
        {label: '🛡️ Respeito e Raça', quote: '"Grande adversário, mas a nossa torcida faz a diferença!"', moraleBoost: '+Raça & Fôlego'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@Nacao_${u.replace(/\s+/g, '')}`, badge: 'Torcida', text: `NÓ TÁTICO DO PROFESSOR ${c}! ${u} ${s} ${o}! ${star} jogou de terno hoje! 🐐🔥 #JogaBonito`, likes: '58.4K', reposts: '15.1K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@ResenhaTatica', badge: 'Analista', text: `Jogaço equilibrado (${s}) entre ${u} e ${o}! Detalhes decidiram cada lance. 🤝⚡`, likes: '18.2K', reposts: '2.9K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Torcida_${u.replace(/\s+/g, '')}`, badge: 'Apoio', text: `Dia difícil (${s}), até nuvem de chuva apareceu no banco do Prof. ${c} 🌧️ Bola pra frente!`, likes: '10.9K', reposts: '1.2K'},
      ],
    },
  },

  // 5. FRENCH
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    flag: '🇫🇷',
    toneLabel: 'Élégance Tactique & Soirée de Gala',
    ui: {
      squadTab: 'Effectif & Maillots',
      tacticsTab: 'Tactique 2026 & Ballon',
      transfersTab: 'Mercato',
      leagueTab: 'Classement',
      cupTab: 'Coupe 64 Clubs',
      socialFlexTab: 'Trophées & Réseaux',
      kickOff: 'COUP D’ENVOI',
      instantSim: 'Simuler Match',
      shootout: 'Tirs au But',
      peekPitch: 'Voir Terrain',
      autoSub: 'Rempl. Auto',
      autoManage: 'Adjoint IA',
      hardcoreTactics: 'Tactique Expert',
      matchDuration: 'Durée',
      startCampaign: 'LANCER LA DYNASTIE',
      howToPlay: 'Guide de Jeu',
      menu: 'Menu',
      victoryTitle: 'VICTOIRE MAGNIFIQUE !',
      drawTitle: 'MATCH NUL HÉROÏQUE !',
      defeatTitle: 'DÉFAITE CRUELLE SUR LE BANC',
      continueBtn: 'JOURNÉE SUIVANTE',
      coachHeatTalk: 'CONFÉRENCE DE PRESSE CHAUDE',
      fanSocialFeed: 'DÉBATS DES SUPPORTERS EN DIRECT',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `COUP D'ENVOI à ${stadium} ! ${home} affronte ${away} dans une ambiance électrique !`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' BUUUUT MAGNIFIQUE ! ${scorer} fait chavirer ${home} ! Quel chef-d'œuvre ! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' BUT pour ${away} ! ${scorer} trompe le gardien d'une frappe sèche ! (${h}-${a})`,
      save: (min, gk) => `${min}' ARRÊT EXCEPTIONNEL ! ${gk} réalise une parade de classe mondiale !`,
      tackle: (min, t, v) => `${min}' INTERCEPTION PARFAITE ! ${t} reprend le ballon à ${v} !`,
      woodwork: (min, club) => `${min}' SUR LA BARRE ! Quelle occasion brûlante pour ${club} !`,
      halftime: (home, h, a, away) =>
        `45' MI-TEMPS : ${home} ${h} - ${a} ${away}. Un duel tactique de très haut vol !`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `AJUSTEMENT TACTIQUE : Le coach ${coach} réorganise ${away} en ${fmt} (${phil}) !`,
      goalShoutBubble: 'MAGNIFIQUE ! OUI !',
      missShoutBubble: 'INCROYABLE !',
      crowdChants: ['ALLEZ LES BLEUS !', 'ON VA GAGNER !', 'QUI NE SAUTE PAS !', 'OLÉ OLÉ !'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `Coach ${rivalCoach} (${rivalClub}) : "Le projet de jeu 2026 de ${userClub} est séduisant, mais face à notre impact athlétique, ils vont craquer."`,
      clapbacks: [
        {label: '🔥 Réponse Punchline', quote: '"Le football se joue avec le cerveau autant qu’avec les jambes. Rendez-vous au coup de sifflet final !"', moraleBoost: '+Confiance Offensive'},
        {label: '🧠 Maîtrise Tactique', quote: '"Nos pistons inversés ont déjà la clé de leur bloc défensif."', moraleBoost: '+Fluidité Collective'},
        {label: '🛡️ Grand Respect', quote: '"Un beau défi en perspective devant notre public en fusion."', moraleBoost: '+Sérénité & Endurance'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@Collectif_${u.replace(/\s+/g, '')}`, badge: 'Ultras', text: `MA-GNI-FI-QUE ! ${u} ${s} ${o} ! Masterclass tactique du Coach ${c} et récital de ${star} ! 🐐🔥`, likes: '41.2K', reposts: '10.8K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@FootTactiqueFR', badge: 'Expert', text: `Duel d'échecs passionnant (${s}) entre ${u} et ${o} ! 🤝⚡`, likes: '15.4K', reposts: '2.2K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Fans_${u.replace(/\s+/g, '')}`, badge: 'Supporter', text: `Soirée frustrante (${s}), le nuage de pluie au-dessus de Coach ${c} résume tout 🌧️ On rebondit au prochain match !`, likes: '9.1K', reposts: '1.0K'},
      ],
    },
  },

  // 6. GERMAN
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    flag: '🇩🇪',
    toneLabel: 'Vollgas-Gegenpressing & Flutlicht-Power',
    ui: {
      squadTab: 'Kader & Trikots',
      tacticsTab: 'Taktik 2026 & Ball',
      transfersTab: 'Transfermarkt',
      leagueTab: 'Ligatabelle',
      cupTab: '64-Club Pokal',
      socialFlexTab: 'Trophäen & Social Flex',
      kickOff: 'ANPFIFF!',
      instantSim: 'Sofort-Sim',
      shootout: 'Elfmeterschießen',
      peekPitch: 'Rasen-Blick',
      autoSub: 'Auto-Wechsel',
      autoManage: 'KI-Co-Trainer',
      hardcoreTactics: 'Profi-Taktikregler',
      matchDuration: 'Spieldauer',
      startCampaign: 'DYNASTIE STARTEN',
      howToPlay: 'Spielanleitung',
      menu: 'Menü',
      victoryTitle: 'ÜBERRAGENDER HEIMSIEG!',
      drawTitle: 'PACKENDES UNENTSCHIEDEN!',
      defeatTitle: 'BITTERE NIEDERLAGE AN DER SEITENLINIE',
      continueBtn: 'WEITER ZUM NÄCHSTEN SPIELTAG',
      coachHeatTalk: 'TRAINER-PK & STICHELEIEN',
      fanSocialFeed: 'FAN-KURVE & SOCIAL MEDIA ECHO',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `ANPFIFF im ${stadium}! ${home} gegen ${away} — Gänsehaut-Atmosphäre unter Flutlicht!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' TOOOOR! Eiskalt verwandelt von ${scorer} für ${home}! Das Stadion bebt! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' TOR für ${away}! ${scorer} trifft präzise ins Eck! (${h}-${a})`,
      save: (min, gk) => `${min}' WELTKLASSE-PARADE! ${gk} kratzt den Ball von der Linie!`,
      tackle: (min, t, v) => `${min}' STARKES ZWEIKAMPFVERHALTEN! ${t} stoppt ${v} fair!`,
      woodwork: (min, club) => `${min}' ALUMINIUM! Der Hammer von ${club} klatscht an die Latte!`,
      halftime: (home, h, a, away) =>
        `45' HALBZEIT: ${home} ${h} - ${a} ${away}. Hochintensive Taktikschlacht!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `TAKTIK-UMSTELLUNG: Trainer ${coach} stellt ${away} auf ${fmt} (${phil}) um!`,
      goalShoutBubble: 'JAAA! TOR!!',
      missShoutBubble: 'GIBT ES DOCH NICHT!',
      crowdChants: ['VORWÄRTS!', 'HIER REGIERT DERCLUB!', 'STEHT AUF!', 'OLÉ OLÉ!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `Trainer ${rivalCoach} (${rivalClub}): "${userClub} redet viel über 2026-Halbräume, aber gegen unser Vollgas-Pressing zählt nur Mentalität!"`,
      clapbacks: [
        {label: '🔥 Konter-Ansage', quote: '"Die Wahrheit liegt auf dem Platz! Wir werden 90 Minuten Vollgas geben!"', moraleBoost: '+Abschlussstärke'},
        {label: '🧠 Taktik-Schachmatt', quote: '"Wir haben für jede ihrer Pressingfallen die perfekte Überzahl-Lösung."', moraleBoost: '+Passsicherheit'},
        {label: '🛡️ Souveräner Fokus', quote: '"Ein starker Gegner — genau solche Flutlichtspiele lieben unsere Fans!"', moraleBoost: '+Ausdauer & Disziplin'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@Kurve_${u.replace(/\s+/g, '')}`, badge: 'Ultras', text: `TAKTIK-MEISTERWERK! ${u} ${s} ${o}! Trainer ${c} mit dem 4D-Schach und ${star} einfach Weltklasse! 🐐🔥`, likes: '44.0K', reposts: '11.2K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@TaktikTafelDE', badge: 'Analyse', text: `Intensives Spitzenspiel (${s}) zwischen ${u} und ${o}! Keiner schenkt einen Meter her. 🤝⚡`, likes: '16.5K', reposts: '2.4K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Fanblock_${u.replace(/\s+/g, '')}`, badge: 'Support', text: `Bitteres ${s} heute. Die Regenwolke über Coach ${c} sagt alles 🌧️ Mund abputzen, nächstes Spiel gewinnen!`, likes: '8.9K', reposts: '1.1K'},
      ],
    },
  },

  // 7. ITALIAN
  {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    flag: '🇮🇹',
    toneLabel: 'Grande Calcio & Maestria Tattica',
    ui: {
      squadTab: 'Rosa e Maglie',
      tacticsTab: 'Tattica 2026 e Pallone',
      transfersTab: 'Calciomercato',
      leagueTab: 'Classifica',
      cupTab: 'Coppa 64 Club',
      socialFlexTab: 'Trofei e Social',
      kickOff: 'CALCIO D’INIZIO',
      instantSim: 'Simula Ora',
      shootout: 'Rigori',
      peekPitch: 'Vedi Campo',
      autoSub: 'Cambi Auto',
      autoManage: 'Vice IA',
      hardcoreTactics: 'Tattica Master',
      matchDuration: 'Durata',
      startCampaign: 'INIZIA LA DINASTIA',
      howToPlay: 'Guida Tattica',
      menu: 'Menu',
      victoryTitle: 'VITTORIA STRAORDINARIA!',
      drawTitle: 'PAREGGIO D’ALTRI TEMPI!',
      defeatTitle: 'SCONFITTA AMARA IN PANCHINA',
      continueBtn: 'AVANTI ALLA PROSSIMA GIORNATA',
      coachHeatTalk: 'SFIDA VERBALE IN CONFERENZA',
      fanSocialFeed: 'CURVA & SOCIAL TIFOSI IN DIRETTA',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `FISCHIO D'INIZIO al ${stadium}! ${home} contro ${away} — spettacolo puro sugli spalti!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' RETEEEE! Gol meraviglioso di ${scorer} per ${home}! Esplode la curva! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' GOL di ${away}! ${scorer} firma una stoccata micidiale! (${h}-${a})`,
      save: (min, gk) => `${min}' MIRACOLO DI ${gk}! Una parata semplicemente prodigiosa!`,
      tackle: (min, t, v) => `${min}' CHIUSURA DA MANUALE! ${t} ferma ${v} col tempo perfetto!`,
      woodwork: (min, club) => `${min}' TRAVERSA PIENA! Che brivido sul tiro di ${club}!`,
      halftime: (home, h, a, away) =>
        `45' INTERVALLO: ${home} ${h} - ${a} ${away}. Una partita a scacchi tra due grandi mister!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `MOSSA TATTICA: Mister ${coach} ridisegna ${away} con il ${fmt} (${phil})!`,
      goalShoutBubble: 'DAI!! CHE GOL!',
      missShoutBubble: 'MA COME SI FA?!',
      crowdChants: ['FORZA RAGAZZI!', 'OLÉ OLÉ!', 'NOI VOGLIAMO QUESTA VITTORIA!', 'AVANTI!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `Mister ${rivalCoach} (${rivalClub}): "Il calcio relazionale di ${userClub} è bello in teoria, ma contro la nostra organizzazione difensiva non passeranno!"`,
      clapbacks: [
        {label: '🔥 Risposta da Maestro', quote: '"Abbiamo preparato le chiavi giuste per scardinare il loro fortino!"', moraleBoost: '+Cinismo Sotto Porta'},
        {label: '🧠 Scacco Matto Tattico', quote: '"I nostri terzini dentro al campo creeranno superiorità numerica ovunque."', moraleBoost: '+Geometrie di Passaggio'},
        {label: '🛡️ Stile ed Equilibrio', quote: '"Partita affascinante, la nostra curva ci spingerà alla vittoria."', moraleBoost: '+Grinta & Tenuta'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@Curva_${u.replace(/\s+/g, '')}`, badge: 'Ultras', text: `CAPOLAVORO TATTICO! ${u} ${s} ${o}! Mister ${c} incarta la partita e ${star} dipinge calcio! 🐐🔥 #Calcio2026`, likes: '46.3K', reposts: '11.9K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@LavagnaTatticaIT', badge: 'Analisi', text: `Sfida ad altissima tensione (${s}) tra ${u} e ${o}. Equilibrio totale! 🤝⚡`, likes: '17.0K', reposts: '2.5K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Tifosi_${u.replace(/\s+/g, '')}`, badge: 'Curva', text: `Giornata storta (${s}), la nuvoletta di pioggia su Mister ${c} dice tutto 🌧️ Ripartiamo subito!`, likes: '9.5K', reposts: '1.1K'},
      ],
    },
  },

  // 8. JAPANESE
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    flag: '🇯🇵',
    toneLabel: '熱血ドラマチック実況 & 戦術バトル',
    ui: {
      squadTab: 'スカッド & ユニフォーム',
      tacticsTab: '2026戦術 & ボール',
      transfersTab: '移籍市場',
      leagueTab: 'リーグ順位表',
      cupTab: '64クラブ杯',
      socialFlexTab: 'トロフィー & SNS自慢',
      kickOff: 'キックオフ！',
      instantSim: '高速シム',
      shootout: 'PK戦',
      peekPitch: 'ピッチ確認',
      autoSub: '自動交代',
      autoManage: 'AI副監督',
      hardcoreTactics: '詳細戦術スライダー',
      matchDuration: '試合時間',
      startCampaign: 'クラブ王朝を築く',
      howToPlay: '遊び方ガイド',
      menu: 'メニュー',
      victoryTitle: '劇的勝利！スタジアム大熱狂！',
      drawTitle: '白熱のドロー決着！',
      defeatTitle: '悔しい敗戦…次節でリベンジ！',
      continueBtn: '次のマッチデーへ進む',
      coachHeatTalk: '試合前・監督記者会見バトル',
      fanSocialFeed: 'サポーターSNSタイムライン',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `${stadium}でキックオフ！ ${home} 対 ${away}、運命の一戦が始まります！`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' ゴーーール！！ ${scorer}の閃光のような一撃！ ${home}が均衡を破った！(${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' ゴール！ ${away}の${scorer}が決めた！(${h}-${a})`,
      save: (min, gk) => `${min}' 神セーブ！！ 守護神${gk}が超反応でゴールを死守！`,
      tackle: (min, t, v) => `${min}' 完璧なデュエル勝利！ ${t}が${v}からボールを奪取！`,
      woodwork: (min, club) => `${min}' クロスバー直撃！！ ${club}のシュートは惜しくも枠に嫌われた！`,
      halftime: (home, h, a, away) =>
        `45' 前半終了：${home} ${h} - ${a} ${away}。後半の戦術修正が勝負を分けます！`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `戦術変更アラート：敵将${coach}が${away}を${fmt}（${phil}）へシフト！`,
      goalShoutBubble: 'よし！！最高だ！',
      missShoutBubble: 'なぜ入らない！？',
      crowdChants: ['バモス！ニッポン！', 'オーレ！オーレ！', '行け！ゴールを奪え！', '勝つぞ！！'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `${rivalCoach}監督 (${rivalClub})：「${userClub}の2026戦術は話題だが、我々のハイプレスの前では机上の空論に終わるだろう！」`,
      clapbacks: [
        {label: '🔥 強気な宣戦布告', quote: '「ピッチ上のスコアボードで答えを見せよう。瞬き厳禁だ！」', moraleBoost: '+決定力＆攻撃意識UP'},
        {label: '🧠 戦術的マインドゲーム', quote: '「彼らのプレスの裏を突く偽SBのビルドアップはすでに完成している。」', moraleBoost: '+パス連携＆視野UP'},
        {label: '🛡️ 敬意と自信', quote: '「素晴らしい好敵手だ。サポーターと共に最高の勝利を掴み取る！」', moraleBoost: '+スタミナ＆規律UP'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@${u.replace(/\s+/g, '')}_Supporters`, badge: '公式サポ', text: `神試合キター！！ ${u} ${s} ${o}！ ${c}監督の2026戦術が完全ハマり、${star}が覚醒ゴール！🐐🔥 #FootballFantasticFCs`, likes: '62.1K', reposts: '18.4K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@TacticsLab_JP', badge: '戦術分析', text: `${u}と${o}の知略がぶつかり合う名勝負（${s}）！両監督の采配が光った。🤝⚡`, likes: '21.0K', reposts: '3.6K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Fan_${u.replace(/\s+/g, '')}`, badge: 'サポーター', text: `悔しい敗戦（${s}）…ベンチの${c}監督の頭上に雨雲が見える🌧️ 次節こそ絶対勝とう！`, likes: '11.4K', reposts: '1.3K'},
      ],
    },
  },

  // 9. KOREAN
  {
    code: 'ko',
    nativeName: '한국어',
    englishName: 'Korean',
    flag: '🇰🇷',
    toneLabel: '초고속 하이라이트 & 전술 중계 톤',
    ui: {
      squadTab: '스쿼드 & 유니폼',
      tacticsTab: '2026 전술 & 매치볼',
      transfersTab: '이적 시장',
      leagueTab: '리그 순위표',
      cupTab: '64강 다이너스티컵',
      socialFlexTab: '트로피 & SNS 플렉스',
      kickOff: '경기 킥오프!',
      instantSim: '즉시 시뮬',
      shootout: '승부차기',
      peekPitch: '경기장 보기',
      autoSub: '자동 교체',
      autoManage: 'AI 수석코치',
      hardcoreTactics: '하드코어 세부 전술',
      matchDuration: '경기 시간',
      startCampaign: '다이너스티 시즌 시작',
      howToPlay: '플레이 가이드',
      menu: '메뉴',
      victoryTitle: '완벽한 전술적 승리!',
      drawTitle: '손에 땀을 쥐는 무승부!',
      defeatTitle: '아쉬운 패배 — 다음 라운드 반등!',
      continueBtn: '다음 매치데이로 이동',
      coachHeatTalk: '경기 전 감독 신경전 & 미디어데이',
      fanSocialFeed: '실시간 팬 커뮤니티 & SNS 반응',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `${stadium}에서 휘슬이 울립니다! ${home} 대 ${away}, 빅매치 시작됩니다!`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' 골골골!! ${scorer}의 환상적인 원더골! ${home} 팬들이 열광합니다! (${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' ${away}의 골! ${scorer} 선수가 침착하게 마무리합니다! (${h}-${a})`,
      save: (min, gk) => `${min}' 슈퍼 세이브!! ${gk} 골키퍼가 동물적인 반사신경으로 막아냅니다!`,
      tackle: (min, t, v) => `${min}' 깔끔한 태클! ${t} 선수가 ${v}의 공을 완벽히 차단합니다!`,
      woodwork: (min, club) => `${min}' 골대 강타!! ${club}의 슈팅이 크로스바를 때립니다!`,
      halftime: (home, h, a, away) =>
        `45' 전반 종료: ${home} ${h} - ${a} ${away}. 후반전 치열한 수싸움이 예상됩니다!`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `전술 변화 감지: 상대 ${coach} 감독이 ${away}의 진형을 ${fmt} (${phil})로 변경합니다!`,
      goalShoutBubble: '나이스!! 골이다!',
      missShoutBubble: '아! 이게 안 들어가네!',
      crowdChants: ['대~한민국!', '오필승 코리아!', '골을 넣어라!', '올레 올레!'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `${rivalCoach} 감독 (${rivalClub}): "${userClub}의 2026 전술이 화려하다고 들었지만, 우리의 압박 강도를 버티진 못할 겁니다!"`,
      clapbacks: [
        {label: '🔥 사이다 맞대응', quote: '"결과로 증명하겠습니다. 오늘 스코어보드를 기대하세요!"', moraleBoost: '+골 결정력 상승'},
        {label: '🧠 천재적 전술 예고', quote: '"상대 압박을 역이용하는 인버티드 빌드업이 이미 준비되어 있습니다."', moraleBoost: '+패스 성공률 상승'},
        {label: '🛡️ 품격 있는 자신감', quote: '"좋은 팀과의 대결은 언제나 환영입니다. 홈 팬들에게 승리를 바치겠습니다!"', moraleBoost: '+체력 & 집중력 상승'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@${u.replace(/\s+/g, '')}_Fans`, badge: '서포터즈', text: `폼 미쳤다!! ${u} ${s} ${o}! ${c} 감독님 전술 천재 인증하고 ${star} 하드캐리! 🐐🔥`, likes: '53.7K', reposts: '15.9K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@KLeagueTactics', badge: '전술분석', text: `${u}와 ${o}의 숨막히는 공방전 (${s})! 두 감독의 지략 대결이 빛났습니다. 🤝⚡`, likes: '18.9K', reposts: '3.0K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@Ultra_${u.replace(/\s+/g, '')}`, badge: '팬페이지', text: `아쉬운 결과 (${s})… ${c} 감독님 머리 위 먹구름이 내 마음 같네 🌧️ 다음 경기 무조건 잡자!`, likes: '10.1K', reposts: '1.2K'},
      ],
    },
  },

  // 10. MANDARIN CHINESE (SIMPLIFIED)
  {
    code: 'zh',
    nativeName: '中文 (简体)',
    englishName: 'Chinese (Simplified)',
    flag: '🇨🇳',
    toneLabel: '激情黄金解说 & 战术大师风',
    ui: {
      squadTab: '阵容与球衣',
      tacticsTab: '2026战术与用球',
      transfersTab: '转会市场',
      leagueTab: '联赛积分榜',
      cupTab: '64强王朝杯',
      socialFlexTab: '荣誉室与社媒炫耀',
      kickOff: '开球出战！',
      instantSim: '快速模拟',
      shootout: '点球大战',
      peekPitch: '查看球场',
      autoSub: '自动换人',
      autoManage: 'AI助教托管',
      hardcoreTactics: '硬核战术微调',
      matchDuration: '比赛时长',
      startCampaign: '开启俱乐部王朝',
      howToPlay: '玩法指南',
      menu: '菜单',
      victoryTitle: '酣畅淋漓的胜利！',
      drawTitle: '惊心动魄的平局！',
      defeatTitle: '遗憾失利——重整旗鼓！',
      continueBtn: '进入下一比赛日',
      coachHeatTalk: '赛前主帅交锋发布会',
      fanSocialFeed: '球迷社媒热议榜',
    },
    commentary: {
      kickoff: (stadium, home, away) =>
        `主裁判吹响哨声！${stadium}座无虚席，${home}迎战${away}！`,
      goalHome: (min, scorer, home, h, a) =>
        `${min}' 球进啦！！理论上的死角！${scorer}为${home}轰入世界波！全场沸腾！(${h}-${a})`,
      goalAway: (min, scorer, away, h, a) =>
        `${min}' ${away}破门得分！${scorer}抓住机会一剑封喉！(${h}-${a})`,
      save: (min, gk) => `${min}' 神勇扑救！！门神${gk}飞身将必进球拒之门外！`,
      tackle: (min, t, v) => `${min}' 精准卡位断球！${t}干净利落地化解了${v}的推进！`,
      woodwork: (min, club) => `${min}' 击中横梁！！${club}这脚爆射差之毫厘！`,
      halftime: (home, h, a, away) =>
        `45' 半场战罢：${home} ${h} - ${a} ${away}。双方主帅下半场必有后招！`,
      rivalTacticShift: (coach, away, fmt, phil) =>
        `战术变阵提醒：对手主帅${coach}将${away}切换为 ${fmt}（${phil}）！`,
      goalShoutBubble: '好球！！漂亮！',
      missShoutBubble: '太可惜了！专注！',
      crowdChants: ['加油！必胜！', '进一个！进一个！', '冠军属于我们！', '欧莱欧莱！'],
    },
    heatTalk: {
      rivalChallenge: (rivalCoach, rivalClub, userClub) =>
        `${rivalCoach}主帅 (${rivalClub})：“${userClub}的2026先进战术很有名，但在我们的高强度逼抢下，他们很难从容出球！”`,
      clapbacks: [
        {label: '🔥 霸气回击', quote: '“绿茵场上用比分说话，今晚让你们见识真正的进攻风暴！”', moraleBoost: '+全队射门自信提升'},
        {label: '🧠 战术降维打击', quote: '“我们的内收边卫和肋部三角早已算透了他们的防线空当。”', moraleBoost: '+传切配合默契提升'},
        {label: '🛡️ 大将之风', quote: '“非常值得尊敬的对手，我们会为主场球迷奉献一场经典胜利！”', moraleBoost: '+体能与防守纪律提升'},
      ],
    },
    socialTemplates: {
      winPosts: (u, o, s, c, star) => [
        {handle: `@${u.replace(/\s+/g, '')}球迷会`, badge: '官方球迷', text: `大师级执教！！${u} ${s} ${o}！${c}指导的2026战术完美压制，${star}简直是球王表现！🐐🔥`, likes: '71.3K', reposts: '20.5K'},
      ],
      drawPosts: (u, o, s) => [
        {handle: '@战术板研究院', badge: '资深评论', text: `${u}与${o}联袂献上高水平战术博弈（${s}），双方主帅临场指挥拉满！🤝⚡`, likes: '24.2K', reposts: '4.1K'},
      ],
      lossPosts: (u, o, s, c) => [
        {handle: `@死忠_${u.replace(/\s+/g, '')}`, badge: '球迷', text: `今天运气差了点（${s}），看替补席上${c}指导头顶的小乌云太真实了🌧️ 下场调好战术杀回来！`, likes: '13.8K', reposts: '1.6K'},
      ],
    },
  },

];

export function getLanguageSpec(code: LanguageCode | string): LanguageSpec {
  const raw = (code || 'en').trim().toLowerCase();
  const normalized =
    raw === 'zh-cn' || raw === 'zh-tw' || raw.startsWith('zh')
      ? 'zh'
      : raw === 'fil' || raw === 'tl-ph'
        ? 'tl'
        : raw.split('-')[0];
  return LANGUAGES_LIST.find((l) => l.code === normalized) || LANGUAGES_LIST[0];
}

export interface SupportedLanguageDropdownOption {
  code: LanguageCode;
  displayCode: string;
  nativeLabel: string;
  optionText: string;
}

export const SUPPORTED_22_LANGUAGE_OPTIONS: SupportedLanguageDropdownOption[] = [
  {code: 'en', displayCode: 'EN', nativeLabel: 'English', optionText: '🌐 EN • English'},
  {code: 'vi', displayCode: 'VI', nativeLabel: 'Tiếng Việt', optionText: '🌐 VI • Tiếng Việt'},
  {code: 'es', displayCode: 'ES', nativeLabel: 'Español', optionText: '🌐 ES • Español'},
  {code: 'pt', displayCode: 'PT', nativeLabel: 'Português', optionText: '🌐 PT • Português'},
  {code: 'fr', displayCode: 'FR', nativeLabel: 'Français', optionText: '🌐 FR • Français'},
  {code: 'de', displayCode: 'DE', nativeLabel: 'Deutsch', optionText: '🌐 DE • Deutsch'},
  {code: 'it', displayCode: 'IT', nativeLabel: 'Italiano', optionText: '🌐 IT • Italiano'},
  {code: 'ja', displayCode: 'JA', nativeLabel: '日本語', optionText: '🌐 JA • 日本語'},
  {code: 'ko', displayCode: 'KO', nativeLabel: '한국어', optionText: '🌐 KO • 한국어'},
  {code: 'zh', displayCode: 'ZH', nativeLabel: '简体中文', optionText: '🌐 ZH • 简体中文'},
];

let activeGlobalLanguage: LanguageCode = 'en';

export function setActiveLanguage(code: LanguageCode | string): void {
  activeGlobalLanguage = getLanguageSpec(code).code;
}

export function getActiveLanguage(): LanguageCode {
  return activeGlobalLanguage;
}

/**
 * Compact 21-language tuple table (ordered identically to NON_EN_LANGS below)
 * mapping canonical English game terms & phrases across all 22 languages!
 */
const NON_EN_LANGS: readonly Exclude<LanguageCode, 'en'>[] = [
  'vi', 'es', 'pt', 'fr', 'de', 'it', 'ja', 'ko', 'zh', 'ar',
  'hi', 'ru', 'tr', 'id', 'th', 'pl', 'nl', 'sv', 'el', 'sw', 'tl',
];

type Lang21Tuple = readonly [
  string, string, string, string, string, string, string,
  string, string, string, string, string, string, string,
  string, string, string, string, string, string, string,
];

const PHRASE_TABLE_21: Record<string, Lang21Tuple> = {
  // Genre & Core Headers
  'save profiles': ['Hồ Sơ Lưu', 'Perfiles', 'Perfis', 'Profils', 'Profile', 'Profili', 'セーブ枠', '저장 프로필', '存档管理', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles', 'Save Profiles'],
  'audio & voice mixer': ['Âm Thanh & Giọng Nói', 'Audio y Voz', 'Áudio e Voz', 'Audio & Voix', 'Audio & Stimme', 'Audio e Voce', '音声ミキサー', '오디오 & 음성', '音效与解说', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio', 'Audio'],
  'match & gameplay': ['Luật Đấu & Gameplay', 'Partido y Juego', 'Jogo e Regras', 'Match & Jeu', 'Spiel & Regeln', 'Partita e Gioco', '試合＆ゲーム設定', '경기 & 게임플레이', '比赛与玩法', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay', 'Gameplay'],
  'language & atlas': ['Ngôn Ngữ & Bản Đồ', 'Idioma y Atlas', 'Idioma e Atlas', 'Langue & Atlas', 'Sprache & Atlas', 'Lingua e Atlante', '言語＆世界図鑑', '언어 & 아틀라스', '语言与图鉴', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language', 'Language'],
  '10-language broadcast localization': ['BẢN ĐỊA HÓA 10 NGÔN NGỮ', 'LOCALIZACIÓN EN 10 IDIOMAS', 'LOCALIZAÇÃO EM 10 IDIOMAS', 'LOCALISATION 10 LANGUES', '10-SPRACHEN-LOKALISIERUNG', 'LOCALIZZAZIONE IN 10 LINGUE', '10言語ローカライズ', '10개 언어 현지화', '10国语言本地化', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages', '10 Languages'],
  'export career backup': ['Xuất Sao Lưu (.json)', 'Exportar Copia (.json)', 'Exportar Backup (.json)', 'Exporter Sauvegarde (.json)', 'Backup Exportieren (.json)', 'Esporta Backup (.json)', 'バックアップ出力 (.json)', '백업 내보내기 (.json)', '导出存档备份 (.json)', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export', 'Export'],
  'import career backup': ['Nhập Sao Lưu (.json)', 'Importar Copia (.json)', 'Importar Backup (.json)', 'Importer Sauvegarde (.json)', 'Backup Importieren (.json)', 'Importa Backup (.json)', 'バックアップ読込 (.json)', '백업 가져오기 (.json)', '导入存档备份 (.json)', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import', 'Import'],
  'native haptic feedback (taptic engine)': ['Rung Phản Hồi Xúc Giác (Taptic Engine)', 'Vibración Háptica (Taptic Engine)', 'Vibração Tátil (Taptic Engine)', 'Retour Haptique (Taptic Engine)', 'Haptisches Feedback (Taptic Engine)', 'Feedback Aptico (Taptic Engine)', '触覚フィードバック (Taptic Engine)', '햅틱 피드백 (Taptic Engine)', '触觉震动反馈 (Taptic Engine)', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics', 'Haptics'],
  '30 fps battery saver mode': ['Chế Độ Tiết Kiệm Pin 30 FPS', 'Modo Ahorro 30 FPS', 'Modo Economia 30 FPS', 'Mode Éco Batterie 30 FPS', '30 FPS Energiesparmodus', 'Risparmio Batteria 30 FPS', '30 FPS 省電力モード', '30 FPS 배터리 절약', '30 FPS 省电模式', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS', '30 FPS'],
  'var review frequency': ['Tần Suất Kiểm Tra VAR', 'Frecuencia del VAR', 'Frequência do VAR', 'Fréquence VAR', 'VAR-Häufigkeit', 'Frequenza VAR', 'VAR判定頻度', 'VAR 판독 빈도', 'VAR 回放频率', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR', 'VAR'],
  'privacy policy:': ['Chính Sách Bảo Mật:', 'Política de Privacidad:', 'Política de Privacidade:', 'Confidentialité :', 'Datenschutz:', 'Privacy Policy:', 'プライバシーポリシー:', '개인정보 처리방침:', '隐私政策：', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:', 'Privacy:'],
  '100% offline single-player game. zero personal data collected, zero third-party tracking or analytics. all 50 career slots and settings are stored locally on your device.': ['Trò chơi ngoại tuyến 100%. Không thu thập dữ liệu cá nhân, không theo dõi bên thứ ba. Mọi 50 hồ sơ và cài đặt được lưu trực tiếp trên thiết bị.', 'Juego 100% sin conexión. Cero datos personales recopilados, cero rastreo. Tus 50 perfiles se guardan localmente.', 'Jogo 100% offline. Zero coleta de dados, zero rastreamento. Todos os 50 perfis ficam salvos no dispositivo.', 'Jeu 100% hors ligne. Aucune donnée personnelle collectée, aucun suivi. Les 50 profils sont stockés localement.', '100% Offline-Spiel. Keine Datenerfassung, kein Tracking. Alle 50 Profile werden lokal gespeichert.', 'Gioco 100% offline. Zero dati raccolti, zero tracciamento. Tutti i 50 profili restano sul dispositivo.', '100%オフラインゲーム。個人情報の収集や追跡は一切なく、全50セーブ枠は端末内に保存されます。', '100% 오프라인 싱글 게임. 개인정보 수집 및 추적 없이 50개 슬롯이 기기에 저장됩니다.', '100% 离线单机游戏。不收集任何个人数据，无第三方追踪，全部 50 个存档保存在本地设备。', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline', 'Offline'],
  'realistic': ['Thực Tế', 'Realista', 'Realista', 'Réaliste', 'Realistisch', 'Realistico', 'リアル', '현실적', '真实', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic', 'Realistic'],
  'high drama': ['Kịch Tính Cao', 'Alto Drama', 'Alto Drama', 'Haute Tension', 'Viel Drama', 'Alta Tensione', 'ドラマ多め', '고긴장', '高戏剧性', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama', 'High Drama'],
  'set-piece specialists & club captain': ['Chuyên Gia Đá Phạt & Đội Trưởng', 'Especialistas y Capitán', 'Especialistas e Capitão', 'Tireurs & Capitaine', 'Standardschützen & Kapitän', 'Specialisti e Capitano', 'セットプレー担当＆主将', '세트피스 전담 & 주장', '定位球手与队长', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists', 'Specialists'],
  'global edition': ['PHIÊN BẢN TOÀN CẦU', 'EDICIÓN GLOBAL', 'EDIÇÃO GLOBAL', 'ÉDITION MONDIALE', 'GLOBALE EDITION', 'EDIZIONE GLOBALE', 'グローバル版', '글로벌 에디션', '全球旗舰版', 'النسخة العالمية', 'ग्लोबल एडिशन', 'МИРОВОЕ ИЗДАНИЕ', 'KÜRESEL SÜRÜM', 'EDISI GLOBAL', 'เวอร์ชันระดับโลก', 'EDYCJA GLOBALNA', 'WERELDEDITIE', 'GLOBAL UTGÅVA', 'ΠΑΓΚΟΣΜΙΑ ΕΚΔΟΣΗ', 'TOLEO LA KIMATAIFA', 'GLOBAL NA EDISYON'],
  'sports': ['Thể Thao', 'Deportes', 'Esportes', 'Sports', 'Sport', 'Sport', 'スポーツ', '스포츠', '体育', 'رياضة', 'स्पोर्ट्स', 'Спорт', 'Spor', 'Olahraga', 'กีฬา', 'Sport', 'Sport', 'Sport', 'Αθλητικά', 'Michezo', 'Isports'],
  'arcade': ['Arcade', 'Arcade', 'Arcade', 'Arcade', 'Arcade', 'Arcade', 'アーケード', '아케이드', '街机', 'آركيد', 'आर्केड', 'Аркада', 'Arcade', 'Arkade', 'อาร์เคด', 'Arcade', 'Arcade', 'Arkad', 'Αρκέιντ', 'Arkedi', 'Arcade'],
  'single player': ['Chơi Đơn', 'Un Jugador', 'Um Jogador', 'Solo', 'Einzelspieler', 'Giocatore Singolo', 'シングルプレイ', '싱글 플레이어', '单人模式', 'لاعب واحد', 'सिंगल प्लेयर', 'Одиночная', 'Tek Oyunculu', 'Pemain Tunggal', 'ผู้เล่นคนเดียว', 'Jeden Gracz', 'Singleplayer', 'Enspelare', 'Ένας Παίκτης', 'Mchezaji Mmoja', 'Isang Manlalaro'],
  'simulation': ['Mô Phỏng', 'Simulación', 'Simulação', 'Simulation', 'Simulation', 'Simulazione', 'シミュレーション', '시뮬레이션', '模拟经营', 'محاكاة', 'सिमुलेशन', 'Симулятор', 'Simülasyon', 'Simulasi', 'ซิมูเลชัน', 'Symulacja', 'Simulatie', 'Simulering', 'Προσομοίωση', 'Uigaji', 'Simulasyon'],
  'all playable teams': ['Tất Cả Đội Chơi Được', 'Todos los Equipos Jugables', 'Todos os Times Jogáveis', 'Toutes les Équipes Jouables', 'Alle Spielbaren Teams', 'Tutte le Squadre Giocabili', '全プレイ可能チーム', '전체 플레이 가능 팀', '全部可用球队', 'جميع الفرق القابلة للعب', 'सभी खेलने योग्य टीमें', 'Все доступные команды', 'Tüm Oynanabilir Takımlar', 'Semua Tim Dapat Dimainkan', 'ทีมที่เล่นได้ทั้งหมด', 'Wszystkie Grywalne Drużyny', 'Alle Speelbare Teams', 'Alla Spelbara Lag', 'Όλες οι Ομάδες', 'Timu Zote Zinazochezeka', 'Lahatang Playable Teams'],
  'all teams': ['Tất Cả Đội', 'Todos los Equipos', 'Todos os Times', 'Toutes les Équipes', 'Alle Teams', 'Tutte le Squadre', '全チーム', '모든 팀', '全部球队', 'كل الفرق', 'सभी टीमें', 'Все команды', 'Tüm Takımlar', 'Semua Tim', 'ทุกทีม', 'Wszystkie Drużyny', 'Alle Teams', 'Alla Lag', 'Όλες οι Ομάδες', 'Timu Zote', 'Lahat ng Team'],
  'clubs & domestic': ['CLB & Giải Quốc Nội', 'Clubes y Ligas', 'Clubes e Ligas', 'Clubs & Championnats', 'Klubs & Ligen', 'Club e Campionati', 'クラブ＆国内リーグ', '클럽 & 국내 리그', '俱乐部与联赛', 'الأندية والدوريات', 'क्लब और घरेलू लीग', 'Клубы и лиги', 'Kulüpler ve Ligler', 'Klub & Domestik', 'สโมสรและลีกในประเทศ', 'Kluby i Ligi', 'Clubs & Competities', 'Klubbar & Ligor', 'Σύλλογοι & Πρωταθλήματα', 'Vilabu na Ligi', 'Mga Club at Liga'],
  'world nations': ['Đội Tuyển Quốc Gia', 'Selecciones Nacionales', 'Seleções Nacionais', 'Équipes Nationales', 'Nationalteams', 'Nazionali del Mondo', '世界代表チーム', '세계 국가대표', '世界国家队', 'المنتخبات الوطنية', 'विश्व राष्ट्रीय टीमें', 'Сборные мира', 'Milli Takımlar', 'Tim Nasional Dunia', 'ทีมชาติทั่วโลก', 'Reprezentacje Świata', 'Nationale Teams', 'Landslag', 'Εθνικές Ομάδες', 'Timu za Taifa', 'Mga Bansang Koponan'],
  'domestic & continental clubs': ['CLB Quốc Nội & Châu Lục', 'Clubes Nacionales y Continentales', 'Clubes Nacionais e Continentais', 'Clubs Nationaux & Continentaux', 'Nationale & Kontinentale Klubs', 'Club Nazionali e Continentali', '国内＆大陸クラブ', '국내 & 대륙 클럽', '国内与洲际俱乐部', 'الأندية المحلية والقارية', 'घरेलू और महाद्वीपीय क्लब', 'Клубы лиг и континентов', 'Lig ve Kıta Kulüpleri', 'Klub Domestik & Kontinental', 'สโมสรในประเทศและทวีป', 'Kluby Krajowe i Kontynentalne', 'Binnenlandse & Continentale Clubs', 'Inhemska & Kontinentala Klubbar', 'Εγχώριοι & Ηπειρωτικοί Σύλλογοι', 'Vilabu vya Ndani na Bara', 'Mga Lokal at Kontinental na Club'],
  'global & world cups': ['Cúp Thế Giới & Liên Lục Địa', 'Copas Mundiales y Globales', 'Copas Mundiais e Globais', 'Coupes Mondiales & Globales', 'Welt- & Globale Pokale', 'Coppe Mondiali e Globali', '世界＆グローバル大会', '글로벌 & 월드컵', '全球与世界杯赛', 'البطولات العالمية وكأس العالم', 'ग्लोबल और वर्ल्ड कप', 'Мировые кубки', 'Küresel ve Dünya Kupaları', 'Piala Dunia & Global', 'ถ้วยระดับโลกและเวิลด์คัพ', 'Puchary Światowe', 'Wereldbekers & Mondiaal', 'Globala & Världscuper', 'Παγκόσμια Κύπελλα', 'Makombe ya Dunia', 'Mga Global at World Cup'],
  'continental nations': ['Giải Đội Tuyển Châu Lục', 'Selecciones Continentales', 'Seleções Continentais', 'Nations Continentales', 'Kontinental-Nationen', 'Nazionali Continentali', '大陸別代表大会', '대륙별 국가대표', '洲际国家队杯赛', 'منتخبات القارات', 'महाद्वीपीय राष्ट्रीय कप', 'Континентальные сборные', 'Kıta Milli Kupaları', 'Timnas Kontinental', 'ทีมชาติระดับทวีป', 'Reprezentacje Kontynentów', 'Continentale Landentoernooien', 'Kontinentala Landslag', 'Ηπειρωτικές Εθνικές', 'Mataifa ya Bara', 'Mga Kontinental na Bansa'],
  'continental clubs': ['Cúp C1/C2 CLB Châu Lục', 'Copas Continentales de Clubes', 'Copas Continentais de Clubes', 'Coupes Continentales des Clubs', 'Kontinentale Klub-Pokale', 'Coppe Continentali per Club', '大陸クラブ選手権', '대륙 클럽 대항전', '洲际俱乐部杯赛', 'بطولات الأندية القارية', 'महाद्वीपीय क्लब कप', 'Континентальные кубки клубов', 'Kıta Kulüp Kupaları', 'Piala Klub Kontinental', 'สโมสรระดับทวีป', 'Kontynentalne Puchary Klubów', 'Continentale Clubbekers', 'Kontinentala Klubbcuper', 'Ηπειρωτικά Κύπελλα Συλλόγων', 'Vilabu vya Bara', 'Mga Kontinental na Club'],
  'top-flight leagues': ['Giải VĐQG Hàng Đầu', 'Ligas de Primera División', 'Ligas da Elite Nacional', 'Championnats d’Élite', 'Top-Ligen & Pokale', 'Campionati di Massima Serie', '各国トップリーグ', '최상위 프로 리그', '顶级职业联赛', 'دوريات الدرجة الأولى', 'शीर्ष घरेलू लीग', 'Высшие лиги', 'Üst Düzey Ligler', 'Liga Kasta Tertinggi', 'ลีกสูงสุดในประเทศ', 'Najwyższe Ligi', 'Topcompetities', 'Toppligor', 'Κορυφαία Πρωταθλήματα', 'Ligi Kuu za Juu', 'Mga Top-Flight League'],
  'rules': ['Luật Đấu', 'Reglas', 'Regras', 'Règles', 'Regeln', 'Regole', 'ルール', '규칙', '规则', 'القواعد', 'नियम', 'Правила', 'Kurallar', 'Aturan', 'กติกา', 'Zasady', 'Regels', 'Regler', 'Κανόνες', 'Kanuni', 'Mga Patakaran'],
  'squad xi': ['Đội Hình XI', 'Once Titular', 'Time Titular XI', 'Onze de Départ', 'Startelf XI', 'Undici Titolare', 'スタメンXI', '선발 XI', '首发XI', 'التشكيلة الأساسية', 'स्क्वाड XI', 'Старт XI', 'İlk 11', 'Skuad XI', '11 ตัวจริง', 'Skład XI', 'Basis XI', 'Startelva XI', 'Ενδεκάδα XI', 'Kikosi XI', 'Squad XI'],
  'reset save': ['Xóa Lưu', 'Reiniciar Partida', 'Resetar Save', 'Réinitialiser', 'Spielstand Reset', 'Resetta Salvataggio', 'セーブ初期化', '세이브 초기화', '重置存档', 'إعادة ضبط الحفظ', 'सेव रीसेट करें', 'Сброс сохранения', 'Kaydı Sıfırla', 'Reset Simpanan', 'รีเซ็ตเซฟ', 'Resetuj Zapis', 'Reset Opslag', 'Återställ Sparfil', 'Επαναφορά', 'Futa Hifadhi', 'I-reset ang Save'],
  'resume saved career': ['TIẾP TỤC SỰ NGHIỆP ĐÃ LƯU', 'REANUDAR CARRERA GUARDADA', 'CONTINUAR CARREIRA SALVA', 'REPRENDRE LA CARRIÈRE', 'GESPEICHERTE KARRIERE FORTSETZEN', 'RIPRENDI CARRIERA SALVATA', 'セーブしたキャリアを再開', '저장된 커리어 이어하기', '继续已保存的生涯', 'استئناف المسيرة المحفوظة', 'सेव किया करियर जारी रखें', 'ПРОДОЛЖИТЬ КАРЬЕРУ', 'KAYITLI KARİYERE DEVAM ET', 'LANJUTKAN KARIER TERSIMPAN', 'เล่นต่ออาชีพที่เซฟไว้', 'WZNÓW ZAPISANĄ KARIERĘ', 'HERVAT OPGESLAGEN CARRIÈRE', 'ÅTERUPPTA SPARAD KARRIÄR', 'ΣΥΝΕΧΙΣΕ ΑΠΟΘΗΚΕΥΜΕΝΗ ΚΑΡΙΕΡΑ', 'ENDELEA NA KAZI ILIYOHIFADHIWA', 'ITULOY ANG NA-SAVE NA CAREER'],
  'clubs': ['CLB', 'Clubes', 'Clubes', 'Clubs', 'Klubs', 'Club', 'クラブ', '클럽', '俱乐部', 'أندية', 'क्लब', 'Клубы', 'Kulüpler', 'Klub', 'สโมสร', 'Kluby', 'Clubs', 'Klubbar', 'Σύλλογοι', 'Vilabu', 'Mga Club'],
  'nations': ['Quốc Gia', 'Naciones', 'Seleções', 'Nations', 'Nationen', 'Nazioni', '代表', '국가', '国家队', 'منتخبات', 'राष्ट्र', 'Сборные', 'Ülkeler', 'Negara', 'ทีมชาติ', 'Kraje', 'Landen', 'Nationer', 'Έθνη', 'Mataifa', 'Mga Bansa'],
  'club': ['CLB', 'Club', 'Clube', 'Club', 'Klub', 'Club', 'クラブ', '클럽', '俱乐部', 'نادي', 'क्लब', 'Клуб', 'Kulüp', 'Klub', 'สโมสร', 'Klub', 'Club', 'Klubb', 'Σύλλογος', 'Klabu', 'Club'],
  'nation': ['ĐTQG', 'Selección', 'Seleção', 'Nation', 'Nation', 'Nazionale', '代表', '대표팀', '国家队', 'منتخب', 'राष्ट्र', 'Сборная', 'Milli', 'Timnas', 'ทีมชาติ', 'Kraj', 'Land', 'Landslag', 'Εθνική', 'Taifa', 'Bansa'],

  // Top & Match Command Bar
  'advisor': ['Cố Vấn', 'Asesor', 'Consultor', 'Conseiller', 'Berater', 'Consulente', 'アドバイザー', '어드바이저', '顾问', 'المستشار', 'सलाहकार', 'Советник', 'Danışman', 'Penasihat', 'ที่ปรึกษา', 'Doradca', 'Adviseur', 'Rådgivare', 'Σύμβουλος', 'Mshauri', 'Tagapayo'],
  'ask advisor': ['Hỏi Cố Vấn', 'Consultar Asesor', 'Falar c/ Consultor', 'Conseiller IA', 'Berater fragen', 'Chiedi al Consulente', 'AI参謀に相談', '조언 구하기', '咨询顾问', 'اسأل المستشار', 'सलाहकार से पूछें', 'Спросить советника', 'Danışmana Sor', 'Tanya Penasihat', 'ถามที่ปรึกษา', 'Zapytaj Doradcę', 'Vraag Adviseur', 'Fråga Rådgivare', 'Ρώτα Σύμβουλο', 'Uliza Mshauri', 'Tanungin ang Tagapayo'],
  'fullscreen': ['Toàn Màn Hình', 'Pantalla Completa', 'Tela Cheia', 'Plein Écran', 'Vollbild', 'Schermo Intero', '全画面', '전체화면', '全屏', 'ملء الشاشة', 'फ़ुलस्क्रीन', 'Полный экран', 'Tam Ekran', 'Layar Penuh', 'เต็มจอ', 'Pełny Ekran', 'Volledig Scherm', 'Helskärm', 'Πλήρης Οθόνη', 'Skrini Kamili', 'Buong Screen'],
  'exit fullscreen': ['Thoát Toàn Màn', 'Salir Pantalla', 'Sair Tela Cheia', 'Quitter Écran', 'Vollbild Ende', 'Esci Schermo', '全画面終了', '전체화면 종료', '退出全屏', 'إنهاء الملء', 'फ़ुलस्क्रीन बंद', 'Оконный режим', 'Tam Ekrandan Çık', 'Keluar Penuh', 'ออกเต็มจอ', 'Zamknij Ekran', 'Sluit Scherm', 'Avsluta Helskärm', 'Έξοδος Οθόνης', 'Ondoka Skrini', 'Lumabas sa Screen'],
  'profiles': ['Hồ Sơ', 'Perfiles', 'Perfis', 'Profils', 'Profile', 'Profili', 'セーブ管理', '프로필', '存档管理', 'الملفات', 'प्रोफ़ाइल', 'Профили', 'Profiller', 'Profil', 'โปรไฟล์', 'Profile', 'Profielen', 'Profiler', 'Προφίλ', 'Wasifu', 'Mga Profile'],
  'settings': ['Cài Đặt', 'Ajustes', 'Ajustes', 'Options', 'Optionen', 'Impostazioni', '設定', '설정', '设置', 'الإعدادات', 'सेटिंग्स', 'Настройки', 'Ayarlar', 'Pengaturan', 'ตั้งค่า', 'Ustawienia', 'Instellingen', 'Inställningar', 'Ρυθμίσεις', 'Mipangilio', 'Mga Setting'],
  'help': ['Hướng Dẫn', 'Ayuda', 'Ajuda', 'Aide', 'Hilfe', 'Guida', '遊び方', '도움말', '指南', 'مساعدة', 'मदद', 'Помощь', 'Yardım', 'Panduan', 'วิธีเล่น', 'Pomoc', 'Uitleg', 'Hjälp', 'Βοήθεια', 'Msaada', 'Tulong'],
  'main menu': ['Menu Chính', 'Menú Principal', 'Menu Principal', 'Menu Principal', 'Hauptmenü', 'Menu Principale', 'メインメニュー', '메인 메뉴', '主菜单', 'القائمة الرئيسية', 'मुख्य मेनू', 'Главное меню', 'Ana Menü', 'Menu Utama', 'เมนูหลัก', 'Menu Główne', 'Hoofdmenu', 'Huvudmeny', 'Κύριο Μενού', 'Menyu Kuu', 'Pangunahing Menu'],
  'prev': ['TRƯỚC', 'ANT.', 'ANT.', 'PRÉC.', 'ZURÜCK', 'PREC.', '前へ', '이전', '上一个', 'السابق', 'पिछला', 'НАЗАД', 'ÖNCEKİ', 'SBLM', 'ก่อนหน้า', 'POPRZ.', 'VORIGE', 'FÖREG.', 'ΠΡΟΗΓ.', 'NYUMA', 'NAKARAAN'],
  'next': ['TIẾP', 'SIG.', 'PRÓX.', 'SUIV.', 'WEITER', 'SUCC.', '次へ', '다음', '下一个', 'التالي', 'अगला', 'ДАЛЕЕ', 'SONRAKİ', 'LANJUT', 'ถัดไป', 'NAST.', 'VOLGENDE', 'NÄSTA', 'ΕΠΟΜ.', 'MBELE', 'SUSUNOD'],
  'close': ['Đóng', 'Cerrar', 'Fechar', 'Fermer', 'Schließen', 'Chiudi', '閉じる', '닫기', '关闭', 'إغلاق', 'बंद करें', 'Закрыть', 'Kapat', 'Tutup', 'ปิด', 'Zamknij', 'Sluiten', 'Stäng', 'Κλείσιμο', 'Funga', 'Isara'],
  'readiness': ['Sẵn Sàng', 'Preparación', 'Prontidão', 'Préparation', 'Bereitschaft', 'Prontezza', '戦力診断', '전력 분석', '赛前战力', 'الجاهزية', 'तैयारी', 'Готовность', 'Hazırlık', 'Kesiapan', 'ความพร้อม', 'Gotowość', 'Gereedheid', 'Beredskap', 'Ετοιμότητα', 'Utayari', 'Kahandaan'],
  'teams & cups': ['Đội & Giải Đấu', 'Equipos y Copas', 'Times e Copas', 'Équipes & Coupes', 'Teams & Pokale', 'Squadre e Coppe', 'チーム＆大会', '팀 & 대회', '球队与杯赛', 'الفرق والبطولات', 'टीमें और कप', 'Клубы и кубки', 'Takımlar & Kupalar', 'Tim & Piala', 'ทีม & ถ้วยรางวัล', 'Drużyny i Puchary', 'Teams & Bekers', 'Lag & Cuper', 'Ομάδες & Κύπελλα', 'Timu na Makombe', 'Mga Team at Cup'],
  'peek pitch': ['Xem Sân', 'Ver Campo', 'Ver Gramado', 'Voir Terrain', 'Rasen-Blick', 'Vedi Campo', 'ピッチ確認', '경기장 보기', '查看球场', 'معاينة الملعب', 'मैदान देखें', 'Обзор поля', 'Sahayı Gör', 'Lihat Lapangan', 'ดูสนาม', 'Podgląd Boiska', 'Bekijk Veld', 'Se Planen', 'Προβολή Γηπέδου', 'Tazama Uwanja', 'Silipin ang Pitch'],
  'instant sim': ['Mô Phỏng Nhanh', 'Simular Ya', 'Simular Jogo', 'Simuler Match', 'Sofort-Sim', 'Simula Ora', '高速シム', '즉시 시뮬', '快速模拟', 'محاكاة فورية', 'तुरंत सिम', 'Быстрая сим.', 'Hızlı Simüle', 'Simulasi Cepat', 'จำลองผลทันที', 'Szybka Sym.', 'Direct Simuleren', 'Snabbsimulera', 'Άμεση Προσομ.', 'Simulizi Haraka', 'Mabilis na Sim'],
  'kick off match': ['KHAI CUỘC TRẬN ĐẤU', '¡EMPEZAR PARTIDO!', 'ROLA A BOLA!', 'COUP D’ENVOI', 'ANPFIFF!', 'CALCIO D’INIZIO', 'キックオフ！', '경기 킥오프!', '开球出战！', 'انطلاق المباراة!', 'मैच शुरू करें!', 'НАЧАТЬ МАТЧ!', 'MAÇA BAŞLA!', 'MULAI PERTANDINGAN!', 'เริ่มการแข่งขัน!', 'ROZPOCZNIJ MECZ!', 'AFTRAP!', 'AVSPARK!', 'ΣΕΝΤΡΑ ΑΓΩΝΑ!', 'ANZA MECHI!', 'SIMULAN ANG LABAN!'],
  'kick off': ['Đá Ngay', 'Jugar', 'Jogar', 'Coup d’Envoi', 'Anpfiff', 'Calcio d’Inizio', '試合開始', '킥오프', '开球', 'انطلاق', 'किक-ऑफ़', 'Начать', 'Santra', 'Mulai', 'เริ่มแข่ง', 'Rozpocznij', 'Aftrap', 'Avspark', 'Σέντρα', 'Anza', 'Laro Na'],
  'competitive': ['Đua Top', 'Competitivo', 'Competitivo', 'Compétitif', 'Kompetitiv', 'Competitivo', '競技モード', '경쟁 모드', '竞技模式', 'تنافسي', 'प्रतिस्पर्धी', 'Соревноват.', 'Rekabetçi', 'Kompetitif', 'โหมดแข่งขัน', 'Turniejowy', 'Competitief', 'Tävlingsläge', 'Ανταγωνιστικό', 'Ushindani', 'Kompetitibo'],
  'stress-free': ['Thư Giãn', 'Sin Estrés', 'Sem Estresse', 'Sans Stress', 'Entspannt', 'Senza Stress', '気楽モード', '스트레스 프리', '轻松无压力', 'بلا ضغوط', 'तनाव-मुक्त', 'Без стресса', 'Stressiz', 'Tanpa Stres', 'ไม่เครียด', 'Bez Stresu', 'Zonder Stress', 'Stressfritt', 'Χωρίς Άγχος', 'Bila Presha', 'Walang Stress'],
  'official theme song': ['Bài Hát Chủ Đề', 'Himno Oficial', 'Música Tema Oficial', 'Hymne Officiel', 'Offizielle Hymne', 'Inno Ufficiale', '公式テーマ曲', '공식 테마곡', '官方主题曲', 'الأغنية الرسمية', 'आधिकारिक थीम गीत', 'Официальный гимн', 'Resmi Tema Şarkısı', 'Lagu Tema Resmi', 'เพลงธีมทางการ', 'Oficjalny Hymn', 'Officieel Thema', 'Officiell Låt', 'Επίσημος Ύμνος', 'Wimbo Rasmi', 'Opisyal na Awit'],
  'group': ['Bảng', 'Grupo', 'Grupo', 'Groupe', 'Gruppe', 'Girone', 'グループ', '그룹', '小组', 'المجموعة', 'ग्रुप', 'Группа', 'Grup', 'Grup', 'กลุ่ม', 'Grupa', 'Groep', 'Grupp', 'Όμιλος', 'Kundi', 'Grupo'],

  // Units & Card Metrics
  'players': ['Cầu Thủ', 'Jugadores', 'Jogadores', 'Joueurs', 'Spieler', 'Giocatori', '名', '선수', '名球员', 'لاعبين', 'खिलाड़ी', 'Игроков', 'Oyuncu', 'Pemain', 'ผู้เล่น', 'Piłkarzy', 'Spelers', 'Spelare', 'Παίκτες', 'Wachezaji', 'Manlalaro'],
  'forms': ['Sơ Đồ', 'Formas', 'Formações', 'Schémas', 'Formationen', 'Moduli', '布陣', '포메이션', '阵型', 'خطط', 'फ़ॉर्मेशन', 'Схемы', 'Diziliş', 'Formasi', 'แผน', 'Formacje', 'Formaties', 'Formationer', 'Σχηματισμοί', 'Mifumo', 'Pormasyon'],
  'systems': ['Hệ Thống', 'Sistemas', 'Sistemas', 'Systèmes', 'Systeme', 'Sistemi', '戦術', '전술', '套体系', 'أنظمة', 'प्रणाली', 'Систем', 'Sistem', 'Sistem', 'ระบบ', 'Systemy', 'Systemen', 'System', 'Συστήματα', 'Mifumo', 'Sistema'],
  'drills': ['Bài Tập', 'Ejercicios', 'Treinos', 'Ateliers', 'Übungen', 'Esercizi', '種', '훈련', '项训练', 'تمارين', 'ड्रिल', 'Упражн.', 'Antrenman', 'Latihan', 'แบบฝึก', 'Ćwiczenia', 'Oefeningen', 'Övningar', 'Ασκήσεις', 'Mazoezi', 'Pagsasanay'],
  'drill': ['Bài Tập', 'Ejercicio', 'Treino', 'Atelier', 'Übung', 'Esercizio', '練習', '훈련', '训练', 'تمرين', 'ड्रिल', 'Упражн.', 'İdman', 'Latihan', 'ฝึก', 'Ćwicz.', 'Oefening', 'Övning', 'Άσκηση', 'Zoezi', 'Drill'],
  'stars': ['Ngôi Sao', 'Estrellas', 'Craques', 'Stars', 'Stars', 'Stelle', '選手', '스타', '球星', 'نجوم', 'सितारे', 'Звезд', 'Yıldız', 'Bintang', 'สตาร์', 'Gwiazdy', 'Sterren', 'Stjärnor', 'Αστέρια', 'Nyota', 'Bituin'],
  'youth': ['Trẻ', 'Juveniles', 'Base', 'Pépites', 'Jugend', 'Primavera', '若手', '유스', '新星', 'شباب', 'युवा', 'Юниоры', 'Genç', 'Muda', 'ดาวรุ่ง', 'Młodzież', 'Jeugd', 'Ungdom', 'Νέοι', 'Chipukizi', 'Kabataan'],
  'tier': ['Cấp', 'Nivel', 'Nível', 'Niveau', 'Stufe', 'Livello', '段階', '티어', '级', 'مستوى', 'स्तर', 'Ур.', 'Kademe', 'Tingkat', 'ระดับ', 'Poziom', 'Niveau', 'Nivå', 'Επίπεδο', 'Ngazi', 'Antas'],
  'styles': ['Phong Cách', 'Estilos', 'Estilos', 'Styles', 'Stile', 'Stili', '衣装', '스타일', '款造型', 'أزياء', 'स्टाइल', 'Стилей', 'Stil', 'Gaya', 'สไตล์', 'Style', 'Stijlen', 'Stilar', 'Στυλ', 'Mitindo', 'Estilo'],
  'gear': ['Trang Bị', 'Equipo', 'Itens', 'Équip.', 'Ausrüstung', 'Equip.', '装備', '장비', '件装备', 'معدات', 'गियर', 'Экипир.', 'Ekipman', 'Perlengkapan', 'อุปกรณ์', 'Sprzęt', 'Uitrusting', 'Utrustning', 'Εξοπλισμός', 'Vifaa', 'Gamit'],
  'dances': ['Điệu Nhảy', 'Bailes', 'Danças', 'Danses', 'Jubel', 'Esultanze', '種', '세리머니', '种庆祝', 'احتفالات', 'जश्न', 'Танцев', 'Sevinç', 'Selebrasi', 'ท่าดีใจ', 'Cieszynki', 'Dansjes', 'Firanden', 'Πανηγυρισμοί', 'Shangwe', 'Sayaw'],
  'songs': ['Bài Hát', 'Canciones', 'Músicas', 'Chansons', 'Songs', 'Brani', '曲', '곡', '首金曲', 'أغاني', 'गाने', 'Песен', 'Şarkı', 'Lagu', 'เพลง', 'Utwory', 'Nummers', 'Låtar', 'Τραγούδια', 'Nyimbo', 'Kanta'],
  'teams': ['Đội', 'Equipos', 'Times', 'Équipes', 'Teams', 'Squadre', 'チーム', '팀', '支球队', 'فرق', 'टीमें', 'Команд', 'Takım', 'Tim', 'ทีม', 'Drużyny', 'Teams', 'Lag', 'Ομάδες', 'Timu', 'Koponan'],
  'fans': ['Fan', 'Fans', 'Fãs', 'Fans', 'Fans', 'Tifosi', 'ファン', '팬', '粉丝', 'متابع', 'फ़ैंस', 'Фанатов', 'Taraftar', 'Penggemar', 'แฟนคลับ', 'Fani', 'Fans', 'Fans', 'Φίλαθλοι', 'Mashabiki', 'Tagahanga'],
  'followers': ['Người Theo Dõi', 'Seguidores', 'Seguidores', 'Abonnés', 'Follower', 'Follower', 'フォロワー', '팔로워', '粉丝', 'متابعين', 'फ़ॉलोअर्स', 'Подписчиков', 'Takipçi', 'Pengikut', 'ผู้ติดตาม', 'Obserwujący', 'Volgers', 'Följare', 'Ακόλουθοι', 'Wafuasi', 'Tagasubaybay'],
  'brands': ['Hãng', 'Marcas', 'Marcas', 'Marques', 'Marken', 'Marchi', '社', '브랜드', '家品牌', 'علامات', 'ब्रांड', 'Брендов', 'Marka', 'Merek', 'แบรนด์', 'Marki', 'Merken', 'Varumärken', 'Μάρκες', 'Chapa', 'Brand'],
  'cups': ['Cúp', 'Copas', 'Copas', 'Coupes', 'Pokale', 'Coppe', '冠', '컵', '座奖杯', 'كؤوس', 'कप', 'Кубков', 'Kupa', 'Piala', 'ถ้วย', 'Puchary', 'Bekers', 'Cuper', 'Κύπελλα', 'Makombe', 'Kopa'],
  'posts': ['Bài Đăng', 'Posts', 'Posts', 'Posts', 'Beiträge', 'Post', '投稿', '게시물', '动态', 'منشورات', 'पोस्ट', 'Постов', 'Gönderi', 'Postingan', 'โพสต์', 'Posty', 'Berichten', 'Inlägg', 'Αναρτήσεις', 'Machapisho', 'Mga Post'],
  'mascots': ['Linh Vật', 'Mascotas', 'Mascotes', 'Mascottes', 'Maskottchen', 'Mascotte', '体', '마스코트', '吉祥物', 'تمائم', 'शुभंकर', 'Талисманов', 'Maskot', 'Maskot', 'มาสคอต', 'Maskotki', 'Mascottes', 'Maskotar', 'Μασκότ', 'Vinyago', 'Maskot'],
  'slot': ['Ô Lưu', 'Ranura', 'Slot', 'Empl.', 'Platz', 'Slot', '枠', '슬롯', '存档', 'خانة', 'स्लॉट', 'Слот', 'Yuva', 'Slot', 'ช่อง', 'Slot', 'Slot', 'Plats', 'Θέση', 'Nafasi', 'Slot'],
  'slots': ['Ô Lưu', 'Ranuras', 'Slots', 'Empl.', 'Plätze', 'Slot', '枠', '슬롯', '个存档', 'خانات', 'स्लॉट', 'Слотов', 'Yuva', 'Slot', 'ช่อง', 'Sloty', 'Slots', 'Platser', 'Θέσεις', 'Nafasi', 'Mga Slot'],

  // Mode Steppers & Action Buttons across All 16 Modes + Canvas Stage Labels
  'prev player': ['CẦU THỦ TRƯỚC', 'JUGADOR ANT.', 'JOGADOR ANT.', 'JOUEUR PRÉC.', 'VORH. SPIELER', 'GIOC. PREC.', '前の選手', '이전 선수', '上一球员', 'اللاعب السابق', 'पिछला खिलाड़ी', 'ПРЕД. ИГРОК', 'ÖNCEKİ OYUNCU', 'PEMAIN SBLM', 'ผู้เล่นก่อนหน้า', 'POPRZ. GRACZ', 'VORIGE SPELER', 'FÖREG. SPELARE', 'ΠΡΟΗΓ. ΠΑΙΚΤΗΣ', 'MCHEZAJI NYUMA', 'NAKARAANG PLAYER'],
  'next player': ['CẦU THỦ TIẾP', 'SIG. JUGADOR', 'PRÓX. JOGADOR', 'JOUEUR SUIV.', 'NÄCHST. SPIELER', 'GIOC. SUCC.', '次の選手', '다음 선수', '下一球员', 'اللاعب التالي', 'अगला खिलाड़ी', 'СЛЕД. ИГРОК', 'SONRAKİ OYUNCU', 'PEMAIN LANJUT', 'ผู้เล่นถัดไป', 'NAST. GRACZ', 'VOLGENDE SPELER', 'NÄSTA SPELARE', 'ΕΠΟΜ. ΠΑΙΚΤΗΣ', 'MCHEZAJI MBELE', 'SUSUNOD NA PLAYER'],
  'prev deck': ['MỤC TRƯỚC', 'PANEL ANT.', 'ABA ANT.', 'ONGLET PRÉC.', 'VORH. DECK', 'SCHEDA PREC.', '前のデッキ', '이전 탭', '上一面板', 'القسم السابق', 'पिछला डेक', 'ПРЕД. ВКЛАДКА', 'ÖNCEKİ SEKME', 'DEK SBLM', 'หมวดก่อนหน้า', 'POPRZ. KARTA', 'VORIG DEK', 'FÖREG. FLIK', 'ΠΡΟΗΓ. ΚΑΡΤΕΛΑ', 'SEHEMU NYUMA', 'NAKARAANG DECK'],
  'next deck': ['MỤC TIẾP', 'SIG. PANEL', 'PRÓX. ABA', 'ONGLET SUIV.', 'NÄCHST. DECK', 'SCHEDA SUCC.', '次のデッキ', '다음 탭', '下一面板', 'القسم التالي', 'अगला डेक', 'СЛЕД. ВКЛАДКА', 'SONRAKİ SEKME', 'DEK LANJUT', 'หมวดถัดไป', 'NAST. KARTA', 'VOLGEND DEK', 'NÄSTA FLIK', 'ΕΠΟΜ. ΚΑΡΤΕΛΑ', 'SEHEMU MBELE', 'SUSUNOD NA DECK'],
  'prev drill': ['BÀI TẬP TRƯỚC', 'EJERC. ANT.', 'TREINO ANT.', 'ATELIER PRÉC.', 'VORH. ÜBUNG', 'ESERC. PREC.', '前の練習', '이전 훈련', '上一训练', 'التمرين السابق', 'पिछली ड्रिल', 'ПРЕД. УПР.', 'ÖNCEKİ İDMAN', 'LATIHAN SBLM', 'ฝึกก่อนหน้า', 'POPRZ. ĆWICZ.', 'VORIGE OEF.', 'FÖREG. ÖVNING', 'ΠΡΟΗΓ. ΑΣΚΗΣΗ', 'ZOEZI NYUMA', 'NAKARAANG DRILL'],
  'next drill': ['BÀI TẬP TIẾP', 'SIG. EJERC.', 'PRÓX. TREINO', 'ATELIER SUIV.', 'NÄCHST. ÜBUNG', 'ESERC. SUCC.', '次の練習', '다음 훈련', '下一训练', 'التمرين التالي', 'अगली ड्रिल', 'СЛЕД. УПР.', 'SONRAKİ İDMAN', 'LATIHAN LANJUT', 'ฝึกถัดไป', 'NAST. ĆWICZ.', 'VOLGENDE OEF.', 'NÄSTA ÖVNING', 'ΕΠΟΜ. ΑΣΚΗΣΗ', 'ZOEZI MBELE', 'SUSUNOD NA DRILL'],
  'prev arena': ['SÂN TRƯỚC', 'ESTADIO ANT.', 'ARENA ANT.', 'STADE PRÉC.', 'VORH. ARENA', 'STADIO PREC.', '前のスタジアム', '이전 경기장', '上一球场', 'الملعب السابق', 'पिछला स्टेडियम', 'ПРЕД. АРЕНА', 'ÖNCEKİ STAT', 'ARENA SBLM', 'สนามก่อนหน้า', 'POPRZ. ARENA', 'VORIG STADION', 'FÖREG. ARENA', 'ΠΡΟΗΓ. ΓΗΠΕΔΟ', 'UWANJA NYUMA', 'NAKARAANG ARENA'],
  'next arena': ['SÂN TIẾP', 'SIG. ESTADIO', 'PRÓX. ARENA', 'STADE SUIV.', 'NÄCHST. ARENA', 'STADIO SUCC.', '次のスタジアム', '다음 경기장', '下一球场', 'الملعب التالي', 'अगला स्टेडियम', 'СЛЕД. АРЕНА', 'SONRAKİ STAT', 'ARENA LANJUT', 'สนามถัดไป', 'NAST. ARENA', 'VOLGEND STADION', 'NÄSTA ARENA', 'ΕΠΟΜ. ΓΗΠΕΔΟ', 'UWANJA MBELE', 'SUSUNOD NA ARENA'],
  'prev gear': ['ĐỒ TRƯỚC', 'EQUIPO ANT.', 'ITEM ANT.', 'ÉQUIP. PRÉC.', 'VORH. ITEM', 'OGG. PREC.', '前の装備', '이전 장비', '上一装备', 'المعدة السابقة', 'पिछला गियर', 'ПРЕД. ЭКИП.', 'ÖNCEKİ EKİPMAN', 'ITEM SBLM', 'อุปกรณ์ก่อนหน้า', 'POPRZ. SPRZĘT', 'VORIG ITEM', 'FÖREG. UTR.', 'ΠΡΟΗΓ. ΕΞΟΠΛ.', 'KIFAA NYUMA', 'NAKARAANG GAMIT'],
  'next gear': ['ĐỒ TIẾP', 'SIG. EQUIPO', 'PRÓX. ITEM', 'ÉQUIP. SUIV.', 'NÄCHST. ITEM', 'OGG. SUCC.', '次の装備', '다음 장비', '下一装备', 'المعدة التالية', 'अगला गियर', 'СЛЕД. ЭКИП.', 'SONRAKİ EKİPMAN', 'ITEM LANJUT', 'อุปกรณ์ถัดไป', 'NAST. SPRZĘT', 'VOLGEND ITEM', 'NÄSTA UTR.', 'ΕΠΟΜ. ΕΞΟΠΛ.', 'KIFAA MBELE', 'SUSUNOD NA GAMIT'],
  'prev cup': ['CÚP TRƯỚC', 'COPA ANT.', 'COPA ANT.', 'COUPE PRÉC.', 'VORH. POKAL', 'COPPA PREC.', '前の大会', '이전 대회', '上一杯赛', 'الكأس السابقة', 'पिछला कप', 'ПРЕД. КУБОК', 'ÖNCEKİ KUPA', 'PIALA SBLM', 'ถ้วยก่อนหน้า', 'POPRZ. PUCHAR', 'VORIGE BEKER', 'FÖREG. CUP', 'ΠΡΟΗΓ. ΚΥΠΕΛΛΟ', 'KOMBE NYUMA', 'NAKARAANG CUP'],
  'next cup': ['CÚP TIẾP', 'SIG. COPA', 'PRÓX. COPA', 'COUPE SUIV.', 'NÄCHST. POKAL', 'COPPA SUCC.', '次の大会', '다음 대회', '下一杯赛', 'الكأس التالية', 'अगला कप', 'СЛЕД. КУБОК', 'SONRAKİ KUPA', 'PIALA LANJUT', 'ถ้วยถัดไป', 'NAST. PUCHAR', 'VOLGENDE BEKER', 'NÄSTA CUP', 'ΕΠΟΜ. ΚΥΠΕΛΛΟ', 'KOMBE MBELE', 'SUSUNOD NA CUP'],
  'prev nation': ['ĐT TRƯỚC', 'PAÍS ANT.', 'PAÍS ANT.', 'PAYS PRÉC.', 'VORH. NATION', 'NAZ. PREC.', '前の国', '이전 국가', '上一国家', 'المنتخب السابق', 'पिछला देश', 'ПРЕД. СТРАНА', 'ÖNCEKİ ÜLKE', 'NEGARA SBLM', 'ชาติก่อนหน้า', 'POPRZ. KRAJ', 'VORIG LAND', 'FÖREG. LAND', 'ΠΡΟΗΓ. ΧΩΡΑ', 'TAIFA NYUMA', 'NAKARAANG BANSA'],
  'next nation': ['ĐT TIẾP', 'SIG. PAÍS', 'PRÓX. PAÍS', 'PAYS SUIV.', 'NÄCHST. NATION', 'NAZ. SUCC.', '次の国', '다음 국가', '下一国家', 'المنتخب التالي', 'अगला देश', 'СЛЕД. СТРАНА', 'SONRAKİ ÜLKE', 'NEGARA LANJUT', 'ชาติถัดไป', 'NAST. KRAJ', 'VOLGEND LAND', 'NÄSTA LAND', 'ΕΠΟΜ. ΧΩΡΑ', 'TAIFA MBELE', 'SUSUNOD NA BANSA'],
  'prev profile': ['HỒ SƠ TRƯỚC', 'PERFIL ANT.', 'PERFIL ANT.', 'PROFIL PRÉC.', 'VORH. PROFIL', 'PROFILO PREC.', '前のセーブ', '이전 프로필', '上一存档', 'الملف السابق', 'पिछली प्रोफ़ाइल', 'ПРЕД. ПРОФИЛЬ', 'ÖNCEKİ PROFİL', 'PROFIL SBLM', 'โปรไฟล์ก่อนหน้า', 'POPRZ. PROFIL', 'VORIG PROFIEL', 'FÖREG. PROFIL', 'ΠΡΟΗΓ. ΠΡΟΦΙΛ', 'WASIFU NYUMA', 'NAKARAANG PROFILE'],
  'next profile': ['HỒ SƠ TIẾP', 'SIG. PERFIL', 'PRÓX. PERFIL', 'PROFIL SUIV.', 'NÄCHST. PROFIL', 'PROFILO SUCC.', '次のセーブ', '다음 프로필', '下一存档', 'الملف التالي', 'अगली प्रोफ़ाइल', 'СЛЕД. ПРОФИЛЬ', 'SONRAKİ PROFİL', 'PROFIL LANJUT', 'โปรไฟล์ถัดไป', 'NAST. PROFIL', 'VOLGEND PROFIEL', 'NÄSTA PROFIL', 'ΕΠΟΜ. ΠΡΟΦΙΛ', 'WASIFU MBELE', 'SUSUNOD NA PROFILE'],
  'shirts': ['Áo Đấu', 'Camisetas', 'Camisas', 'Maillots', 'Trikots', 'Maglie', 'ユニフォーム', '유니폼', '球衣', 'قمصان', 'जर्सी', 'Футболки', 'Formalar', 'Jersey', 'เสื้อแข่ง', 'Koszulki', 'Shirts', 'Tröjor', 'Φανέλες', 'Jezi', 'Mga Damit'],
  'boots': ['Giày Đấu', 'Botas', 'Chuteiras', 'Crampons', 'Schuhe', 'Scarpini', 'スパイク', '축구화', '战靴', 'أحذية', 'बूट्स', 'Бутсы', 'Kramponlar', 'Sepatu', 'สตั๊ด', 'Korki', 'Schoenen', 'Fotbollsskor', 'Παπούτσια', 'Viatu', 'Sapatos'],
  'shirt': ['Áo Đấu', 'Camiseta', 'Camisa', 'Maillot', 'Trikot', 'Maglia', 'シャツ', '유니폼', '球衣', 'قميص', 'जर्सी', 'Футболка', 'Forma', 'Jersey', 'เสื้อ', 'Koszulka', 'Shirt', 'Tröja', 'Φανέλα', 'Jezi', 'Damit'],
  'owned': ['Đã Có', 'Adquirido', 'Adquirido', 'Possédé', 'Besitz', 'Posseduto', '所持済', '보유중', '已拥有', 'مملوك', 'स्वामित्व', 'Куплено', 'Sahip', 'Dimiliki', 'มีแล้ว', 'Posiadane', 'In Bezit', 'Ägd', 'Κεκτημένο', 'Inamilikiwa', 'Pag-aari'],
  'equipped': ['Đang Dùng', 'Equipado', 'Equipado', 'Équipé', 'Ausgerüstet', 'Equipaggiato', '装備中', '장착중', '已装备', 'مجهز', 'लगा हुआ', 'Надето', 'Kuşanıldı', 'Dipakai', 'สวมใส่แล้ว', 'Założone', 'Uitgerust', 'Utrustad', 'Εξοπλισμένο', 'Imevaliwa', 'Suot Na'],
  'equip': ['Trang Bị', 'Equipar', 'Equipar', 'Équiper', 'Ausrüsten', 'Equipaggia', '装備する', '장착', '装备', 'تجهيز', 'लगाएं', 'Надеть', 'Kuşan', 'Pakai', 'สวมใส่', 'Załóż', 'Uitrusten', 'Utrusta', 'Εξόπλισε', 'Vaa', 'Isuot'],
  'equip xi': ['Trang Bị Cả XI', 'Equipar XI', 'Equipar XI', 'Équiper XI', 'Startelf Ausr.', 'Equipaggia XI', 'スタメン全員装備', '선발 전원 장착', '全队首发装备', 'تجهيز التشكيلة', 'पूरी XI को पहनाएं', 'Надеть на XI', 'İlk 11 Kuşan', 'Pakai ke XI', 'ใส่ทั้ง 11 ตัวจริง', 'Załóż XI', 'Rust XI Uit', 'Utrusta XI', 'Εξόπλισε XI', 'Valisha XI', 'Isuot sa XI'],
  'formations': ['Sơ Đồ', 'Formaciones', 'Formações', 'Formations', 'Formationen', 'Moduli', 'フォーメーション', '포메이션', '阵型', 'التشكيلات', 'फ़ॉर्मेशन', 'Схемы', 'Dizilişler', 'Formasi', 'แผนการเล่น', 'Formacje', 'Formaties', 'Formationer', 'Σχηματισμοί', 'Mifumo', 'Mga Pormasyon'],
  'match balls': ['Bóng Thi Đấu', 'Balones', 'Bolas', 'Ballons', 'Spielbälle', 'Palloni', '試合球', '매치볼', '比赛用球', 'كرات اللعب', 'मैच बॉल', 'Мячи', 'Maç Topları', 'Bola Pertandingan', 'ลูกฟุตบอล', 'Piłki Meczowe', 'Wedstrijdballen', 'Matchbollar', 'Μπάλες Αγώνα', 'Mipira', 'Mga Bola'],
  'coach & sliders': ['HLV & Thanh Trượt', 'DT y Ajustes', 'Técnico e Sliders', 'Coach & Réglages', 'Trainer & Regler', 'Mister e Cursori', '監督＆スライダー', '감독 & 슬라이더', '主帅与滑块', 'المدرب والمنزلقات', 'कोच और स्लाइडर', 'Тренер и ползунки', 'Hoca & Ayarlar', 'Pelatih & Slider', 'โค้ชและสไลเดอร์', 'Trener i Suwaki', 'Coach & Schuiven', 'Tränare & Reglage', 'Κόουτς & Μπάρες', 'Kocha na Vitelezi', 'Coach at Sliders'],
  'auto-counter': ['Khắc Chế Tự Động', 'Auto-Contra', 'Auto-Contra', 'Auto-Contre', 'Auto-Konter', 'Auto-Contromossa', '自動カウンター', '자동 카운터', '自动克制', 'مضاد تلقائي', 'ऑटो-काउंटर', 'Авто-контр', 'Oto-Karşı Taktik', 'Auto-Counter', 'แก้ทางอัตโนมัติ', 'Auto-Kontra', 'Auto-Counter', 'Auto-Kontring', 'Αυτόμ. Αντίμετρο', 'Mbinu Otomatiki', 'Auto-Kontra'],
  'table': ['Bảng Điểm', 'Tabla', 'Tabela', 'Classement', 'Tabelle', 'Classifica', '順位表', '순위표', '积分榜', 'الترتيب', 'अंक तालिका', 'Таблица', 'Puan Tablosu', 'Klasemen', 'ตารางคะแนน', 'Tabela', 'Stand', 'Tabell', 'Βαθμολογία', 'Msimamo', 'Talaan'],
  'bracket': ['Nhánh Đấu', 'Cuadro', 'Chaveamento', 'Tableau', 'Turnierbaum', 'Tabellone', 'トーナメント表', '대진표', '淘汰赛对阵', 'شجرة البطولة', 'ब्रैकेट', 'Сетка', 'Eşleşmeler', 'Bagan', 'สายการแข่งขัน', 'Drabinka', 'Schema', 'Slutspelsträd', 'Διασταυρώσεις', 'Mtoano', 'Bracket'],
  'fixtures': ['Lịch Đấu', 'Calendario', 'Jogos', 'Calendrier', 'Spielplan', 'Calendario', '日程', '일정', '赛程', 'المباريات', 'मैच सूची', 'Календарь', 'Fikstür', 'Jadwal', 'โปรแกรมแข่ง', 'Terminarz', 'Speelschema', 'Spelschema', 'Πρόγραμμα', 'Ratiba', 'Iskedyul'],
  'scorers & rules': ['Vua Phá Lưới & Luật', 'Goleadores y Reglas', 'Artilheiros e Regras', 'Buteurs & Règles', 'Torjäger & Regeln', 'Marcatori e Regole', '得点王＆大会規定', '득점왕 & 규칙', '射手榜与规则', 'الهدافون والقواعد', 'स्कोरर और नियम', 'Бомбардиры и правила', 'Gol Krallığı & Kurallar', 'Top Skor & Aturan', 'ดาวซัลโวและกติกา', 'Strzelcy i Zasady', 'Topscorers & Regels', 'Skytteliga & Regler', 'Σκόρερ & Κανόνες', 'Wafungaji na Kanuni', 'Scorers at Rules'],
  'ranks': ['Hạng Huyền Thoại', 'Rangos', 'Rankings', 'Rangs', 'Ränge', 'Gradi', '殿堂ランク', '명예 랭크', '名人堂等级', 'المراتب', 'रैंक', 'Ранги', 'Sıralama', 'Peringkat', 'อันดับตำนาน', 'Rangi', 'Rangen', 'Ranker', 'Βαθμίδες', 'Viwango', 'Mga Ranggo'],
  'captain': ['ĐỘI TRƯỞNG', 'CAPITÁN', 'CAPITÃO', 'CAPITAINE', 'KAPITÄN', 'CAPITANO', 'キャプテン', '주장', '队长', 'القائد', 'कप्तान', 'КАПИТАН', 'KAPTAN', 'KAPTEN', 'กัปตัน', 'KAPITAN', 'AANVOERDER', 'KAPTEN', 'ΑΡΧΗΓΟΣ', 'NAHODHA', 'KAPITAN'],
  'coach': ['HLV', 'DT', 'TÉCNICO', 'COACH', 'TRAINER', 'MISTER', '監督', '감독', '主帅', 'المدرب', 'कोच', 'ТРЕНЕР', 'HOCA', 'PELATIH', 'โค้ช', 'TRENER', 'COACH', 'TRÄNARE', 'ΚΟΟΥΤΣ', 'KOCHA', 'COACH'],
  'home kit': ['ÁO SÂN NHÀ', 'KIT LOCAL', 'MANTO CASA', 'MAILLOT DOM.', 'HEIMTRIKOT', 'MAGLIA CASA', 'ホームキット', '홈 유니폼', '主场球衣', 'الطقم الأساسي', 'होम किट', 'ДОМ. ФОРМА', 'İÇ SAHA FORMA', 'JERSEY KANDANG', 'ชุดเหย้า', 'STRÓJ DOMOWY', 'THUISTENUE', 'HEMMASTÄLL', 'ΕΝΤΟΣ ΕΔΡΑΣ', 'JEZI YA NYUMBANI', 'HOME JERSEY'],
  'away kit': ['ÁO SÂN KHÁCH', 'KIT VISITANTE', 'MANTO FORA', 'MAILLOT EXT.', 'AUSWÄRTSTRIKOT', 'MAGLIA TRASF.', 'アウェイキット', '원정 유니폼', '客场球衣', 'الطقم الاحتياطي', 'अवे किट', 'ГОСТ. ФОРМА', 'DEPLASMAN FORMA', 'JERSEY TANDANG', 'ชุดเยือน', 'STRÓJ WYJAZDOWY', 'UITTENUE', 'BORTASTÄLL', 'ΕΚΤΟΣ ΕΔΡΑΣ', 'JEZI YA UGENINI', 'AWAY JERSEY'],
  'world rank': ['HẠNG THẾ GIỚI', 'RANKING MUNDIAL', 'RANKING MUNDIAL', 'RANG MONDIAL', 'WELTRANGLISTE', 'RANKING MONDIALE', '世界ランク', '세계 랭킹', '世界排名', 'التصنيف العالمي', 'विश्व रैंक', 'МИРОВОЙ РЕЙТИНГ', 'DÜNYA SIRALAMASI', 'PERINGKAT DUNIA', 'อันดับโลก', 'RANKING ŚWIATOWY', 'WERELDRANGLIJST', 'VÄRLDSRANKING', 'ΠΑΓΚΟΣΜΙΑ ΚΑΤΑΤΑΞΗ', 'ORODHA YA DUNIA', 'WORLD RANK'],
  'club treasury': ['NGÂN QUỸ CLB', 'TESORERÍA DEL CLUB', 'TESOURARIA DO CLUBE', 'TRÉSORERIE DU CLUB', 'VEREINSKASSE', 'TESORERIA CLUB', 'クラブ資金', '클럽 자금', '俱乐部金库', 'خزينة النادي', 'क्लब खज़ाना', 'КАЗНА КЛУБА', 'KULÜP HAZİNESİ', 'KAS KLUB', 'คลังสโมสร', 'SKARBIEC KLUBU', 'CLUBKAS', 'KLUBBKASSA', 'ΤΑΜΕΙΟ ΣΥΛΛΟΓΟΥ', 'HAZINA YA KLABU', 'PONDO NG CLUB'],
  'dynasty score': ['ĐIỂM TRIỀU ĐẠI', 'PUNTOS DINASTÍA', 'PONTOS DINASTIA', 'SCORE DYNASTIE', 'DYNASTIE-PUNKTE', 'PUNTEGGIO DINASTIA', '王朝スコア', '왕조 점수', '王朝积分', 'نقاط السلالة', 'डायनेस्टी स्कोर', 'ОЧКИ ДИНАСТИИ', 'HANEDAN PUANI', 'SKOR DINASTI', 'คะแนนไดนาสตี้', 'PUNKTY DYNASTII', 'DYNASTIE-SCORE', 'DYNASTIPOÄNG', 'ΒΑΘΜΟΙ ΔΥΝΑΣΤΕΙΑΣ', 'ALAMA ZA UTAWALA', 'DYNASTY SCORE'],
  'official career passport': ['HỘ CHIẾU SỰ NGHIỆP', 'PASAPORTE DE CARRERA', 'PASSAPORTE DE CARREIRA', 'PASSEPORT CARRIÈRE', 'KARRIERE-REISEPASS', 'PASSAPORTO CARRIERA', '公式キャリアパスポート', '공식 커리어 패스포트', '官方生涯护照', 'جواز المسيرة الرسمي', 'आधिकारिक करियर पासपोर्ट', 'ПАСПОРТ КАРЬЕРЫ', 'RESMİ KARİYER PASAPORTU', 'PASPOR KARIER RESMI', 'พาสปอร์ตอาชีพทางการ', 'OFICJALNY PASZPORT', 'OFFICIEEL CARRIÈREPASPOORT', 'OFFICIELLT KARRIÄRPASS', 'ΕΠΙΣΗΜΟ ΔΙΑΒΑΤΗΡΙΟ', 'PASIPOTI RASMI', 'OPISYAL NA PASAPORTE'],
  'chief scout': ['TRƯỞNG TUYỂN TRẠCH', 'JEFE DE OJEADORES', 'OLHEIRO-CHEFE', 'CHEF RECRUTEUR', 'CHEF-SCOUT', 'CAPO OSSERVATORE', 'チーフスカウト', '수석 스카우트', '首席球探', 'كبير الكشافين', 'मुख्य स्काउट', 'ГЛАВНЫЙ СКАУТ', 'BAŞ GÖZLEMCİ', 'PEMANDU BAKAT', 'หัวหน้าแมวมอง', 'SZEF SKAUTÓW', 'HOOFDSCOUT', 'CHEFSCOUT', 'ΑΡΧΙΣΚΑΟΥΤ', 'MSKAUTI MKUU', 'PUNONG SCOUT'],
  'golden boot': ['CHIẾC GIÀY VÀNG', 'BOTA DE ORO', 'CHUTEIRA DE OURO', 'SOULIER D’OR', 'GOLDENER SCHUH', 'SCARPA D’ORO', 'ゴールデンブーツ', '골든부트', '金靴奖', 'الحذاء الذهبي', 'गोल्डन बूट', 'ЗОЛОТАЯ БУТСА', 'ALTIN AYAKKABI', 'SEPATU EMAS', 'รองเท้าทองคำ', 'ZŁOTY BUT', 'GOUDEN SCHOEN', 'GULDSKON', 'ΧΡΥΣΟ ΠΑΠΟΥΤΣΙ', 'KIATU CHA DHAHABU', 'GOLDEN BOOT'],
  'champions!': ['NHÀ VÔ ĐỊCH!', '¡CAMPEONES!', 'CAMPEÕES!', 'CHAMPIONS !', 'CHAMPIONS!', 'CAMPIONI!', '優勝チャンピオン！', '챔피언 등극!', '荣耀冠军！', 'الأبطال!', 'चैंपियंस!', 'ЧЕМПИОНЫ!', 'ŞAMPİYONLAR!', 'JUARA!', 'แชมป์เปี้ยน!', 'MISTRZOWIE!', 'KAMPIOENEN!', 'MÄSTARE!', 'ΠΡΩΤΑΘΛΗΤΕΣ!', 'MABINGWA!', 'MGA KAMPEON!'],
  'prize': ['THƯỞNG', 'PREMIO', 'PRÊMIO', 'PRIME', 'PRÄMIE', 'PREMIO', '賞金', '상금', '奖金', 'الجائزة', 'इनाम', 'ПРИЗ', 'ÖDÜL', 'HADIAH', 'เงินรางวัล', 'NAGRODA', 'PRIJS', 'PRIS', 'ΕΠΑΘΛΟ', 'ZAWADI', 'PREMYO'],
  'random': ['Ngẫu Nhiên', 'Aleatorio', 'Aleatório', 'Aléatoire', 'Zufällig', 'Casuale', 'ランダム', '랜덤', '随机', 'عشوائي', 'रैंडम', 'Случайно', 'Rastgele', 'Acak', 'สุ่ม', 'Losowo', 'Willekeurig', 'Slumpa', 'Τυχαίο', 'Bahati', 'Random'],
  'refresh': ['Làm Mới', 'Actualizar', 'Atualizar', 'Actualiser', 'Aktualisieren', 'Aggiorna', '更新', '새로고침', '刷新', 'تحديث', 'रीफ़्रेश', 'Обновить', 'Yenile', 'Segarkan', 'รีเฟรช', 'Odśwież', 'Vernieuwen', 'Uppdatera', 'Ανανέωση', 'Onyesha Upya', 'I-refresh'],
  'scout': ['Do Thám', 'Ojear', 'Olheiro', 'Recruter', 'Scouten', 'Osserva', 'スカウト', '스카우트', '球探', 'كشاف', 'स्काउट', 'Скаут', 'Gözlemle', 'Pantau', 'สเกาต์', 'Skaut', 'Scout', 'Scouta', 'Σκάουτ', 'Skauti', 'Mag-scout'],
  'free': ['MIỄN PHÍ', 'GRATIS', 'GRÁTIS', 'GRATUIT', 'GRATIS', 'GRATIS', '無料', '무료', '免费', 'مجاني', 'मुफ़्त', 'БЕСПЛ.', 'ÜCRETSİZ', 'GRATIS', 'ฟรี', 'GRATIS', 'GRATIS', 'GRATIS', 'ΔΩΡΕΑΝ', 'BURE', 'LIBRE'],
  'all pos': ['Mọi Vị Trí', 'Todas Pos.', 'Todas Pos.', 'Tous Postes', 'Alle Pos.', 'Tutti Ruoli', '全ポジション', '모든 포지션', '全部位置', 'كل المراكز', 'सभी पोज़िशन', 'Все поз.', 'Tüm Mevkiler', 'Semua Posisi', 'ทุกตำแหน่ง', 'Wszystkie Poz.', 'Alle Pos.', 'Alla Pos.', 'Όλες οι Θέσεις', 'Nafasi Zote', 'Lahat ng Pos'],
  'all tiers': ['Mọi Hạng', 'Todos Niveles', 'Todos Níveis', 'Tous Niveaux', 'Alle Stufen', 'Tutti Livelli', '全ランク', '모든 등급', '全部档次', 'كل الفئات', 'सभी स्तर', 'Все уровни', 'Tüm Kademeler', 'Semua Tingkat', 'ทุกระดับ', 'Wszystkie Poz.', 'Alle Niveaus', 'Alla Nivåer', 'Όλες οι Βαθμίδες', 'Ngazi Zote', 'Lahat ng Tier'],
  'affordable': ['Đủ Tiền Mua', 'Asequible', 'Acessível', 'Abordable', 'Bezahlbar', 'Accessibile', '購入可能', '구매 가능', '买得起', 'ضمن الميزانية', 'बजट में', 'Доступные', 'Alınabilir', 'Terjangkau', 'ซื้อไหว', 'Dostępne', 'Betaalbaar', 'Prisvärda', 'Προσιτοί', 'Bei Nafuu', 'Abot-Kaya'],
  'all 6 camps': ['Cả 6 Học Viện', 'Los 6 Campos', 'Os 6 Centros', 'Les 6 Centres', 'Alle 6 Camps', 'Tutti i 6 Centri', '全6地域キャンプ', '6대 유스 캠프', '全部6大青训营', 'كل الـ6 معسكرات', 'सभी 6 कैंप', 'Все 6 академий', 'Tüm 6 Kamp', 'Semua 6 Kamp', 'ทั้ง 6 แคมป์', 'Wszystkie 6 Obozów', 'Alle 6 Kampen', 'Alla 6 Läger', 'Και τα 6 Καμπ', 'Kambi Zote 6', 'Lahat ng 6 Camp'],
  'scout report:': ['Báo Cáo Tuyển Trạch:', 'Informe de Ojeador:', 'Relatório do Olheiro:', 'Rapport du Recruteur:', 'Scout-Bericht:', 'Rapporto Osservatore:', 'スカウト報告:', '스카우트 리포트:', '球探报告:', 'تقرير الكشاف:', 'स्काउट रिपोर्ट:', 'Отчет скаута:', 'Gözlemci Raporu:', 'Laporan Pemandu:', 'รายงานแมวมอง:', 'Raport Skauta:', 'Scoutrapport:', 'Scoutrapport:', 'Αναφορά Σκάουτ:', 'Ripoti ya Skauti:', 'Ulat ng Scout:'],
  'promote wonderkid': ['Đôn Thần Đồng Lên Đội 1', 'Ascender Joya Juvenil', 'Promover Joia da Base', 'Promouvoir Pépite', 'Wunderkind Befördern', 'Promuovi Talento', 'ワンダーキッド昇格', '원더키드 콜업', '提拔青训神童', 'تصعيد الموهبة الشابة', 'वंडरकिड प्रमोट करें', 'Подписать вундеркинда', 'Genç Yıldızı Terfi Ettir', 'Promosikan Wonderkid', 'ดันดาวรุ่งขึ้นชุดใหญ่', 'Promuj Talent', 'Promoveer Wonderkind', 'Flytta Upp Talang', 'Προώθησε Ταλέντο', 'Pandisha Chipukizi', 'I-promote ang Wonderkid'],
  'sign global star': ['Ký Hợp Đồng Ngôi Sao', 'Fichar Estrella Mundial', 'Contratar Craque Global', 'Signer Star Mondiale', 'Weltstar Verpflichten', 'Ingaggia Stella', '世界的スター獲得', '글로벌 스타 영입', '签下全球球星', 'التعاقد مع نجم عالمي', 'ग्लोबल स्टार साइन करें', 'Подписать звезду', 'Dünya Yıldızını İmzala', 'Rekrut Bintang Dunia', 'เซ็นสัญญาซุปตาร์', 'Podpisz Gwiazdę', 'Teken Wereldster', 'Värva Världsstjärna', 'Υπέγραψε Αστέρι', 'Sajili Nyota', 'Papirmahin ang Star'],
  'buy stadium': ['Mua Sân Vận Động', 'Comprar Estadio', 'Comprar Estádio', 'Acheter Stade', 'Stadion Kaufen', 'Acquista Stadio', 'スタジアム購入', '경기장 구매', '购买球场', 'شراء الملعب', 'स्टेडियम खरीदें', 'Купить стадион', 'Stadyumu Satın Al', 'Beli Stadion', 'ซื้อสนามแข่งขัน', 'Kup Stadion', 'Koop Stadion', 'Köp Arena', 'Αγορά Γηπέδου', 'Nunua Uwanja', 'Bilhin ang Stadium'],
  'equipped home stadium': ['Đang Là Sân Nhà Chính', 'Estadio Local Activo', 'Estádio Titular Ativo', 'Stade Domicile Actif', 'Aktives Heimstadion', 'Stadio di Casa Attivo', '現在のホームスタジアム', '현재 홈 경기장', '当前主场球场', 'الملعب الأساسي الحالي', 'सक्रिय होम स्टेडियम', 'Активный стадион', 'Aktif İç Saha Stadı', 'Stadion Kandang Aktif', 'สนามเหย้าปัจจุบัน', 'Aktywny Stadion Domowy', 'Actief Thuisstadion', 'Aktiv Hemmaarena', 'Ενεργό Γήπεδο Έδρας', 'Uwanja wa Nyumbani', 'Aktibong Home Stadium'],
  'whole-squad recovery': ['Hồi Phục Toàn Đội', 'Recuperación Total', 'Recuperação do Elenco', 'Récupération Totale', 'Team-Regeneration', 'Recupero Totale Rosa', 'チーム全体回復', '선수단 전체 회복', '全队体能恢复', 'استشفاء الفريق بالكامل', 'पूरी टीम रिकवरी', 'Восстановление состава', 'Tüm Kadro Yenileme', 'Pemulihan Skuad Penuh', 'ฟื้นฟูความฟิตทั้งทีม', 'Regeneracja Kadry', 'Volledig Selectieherstel', 'Återhämta Hela Truppen', 'Αποκατάσταση Ομάδας', 'Urejeshaji wa Kikosi', 'Full Squad Recovery'],
  'power feast': ['Đại Tiệc Tăng Lực', 'Banquete de Energía', 'Banquete Energético', 'Festin d’Énergie', 'Kraft-Festmahl', 'Banchetto Energia', 'パワーごちそう', '파워 특식', '能量大餐', 'وليمة الطاقة', 'पावर दावत', 'Энерго-пир', 'Güç Ziyafeti', 'Pesta Energi', 'อาหารเพิ่มพลัง', 'Uczta Mocy', 'Krachtmaal', 'Kraftmåltid', 'Γεύμα Ενέργειας', 'Karamu ya Nguvu', 'Power Feast'],
  'trick drill': ['Tập Làm Xiếc Bóng', 'Truco con Balón', 'Treino de Truques', 'Atelier Freestyle', 'Trick-Training', 'Allenamento Trick', 'トリック練習', '묘기 훈련', '花式互动训练', 'تدريب المهارات', 'ट्रिक अभ्यास', 'Трюковая тренировка', 'Yetenek İdmanı', 'Latihan Trik', 'ฝึกทริคลูกหนัง', 'Trening Sztuczek', 'Tructraining', 'Trickträning', 'Άσκηση Τρικ', 'Zoezi la Mbinu', 'Trick Drill'],
  'spicy clap back': ['Đáp Trả Cực Gắt', 'Respuesta Picante', 'Resposta Afiada', 'Clash Piquant', 'Konter-Ansage', 'Risposta Piccante', '強気な切り返し', '사이다 맞대응', '霸气回怼', 'رد ناري جريء', 'तीखा जवाब', 'Дерзкий ответ', 'Ateşli Cevap', 'Balasan Pedas', 'ตอบกลับสุดจี๊ด', 'Ostra Riposta', 'Pittige Reactie', 'Kaxigt Svar', 'Καυστική Απάντηση', 'Jibu Kali', 'Maanghang na Sagot'],
  'classy pr salute': ['Phản Hồi Lịch Thiệp', 'Saludo Elegante PR', 'Saudação Elegante', 'Salut Élégant RP', 'Stilvoller PR-Gruß', 'Saluto di Classe', '紳士的なPR対応', '품격 있는 인사', '优雅公关致意', 'تحية إعلامية راقية', 'शालीन पीआर अभिवादन', 'Достойный жест PR', 'Şık PR Selamı', 'Salam PR Berkelas', 'ทักทายอย่างมีระดับ', 'Elegancki Gest PR', 'Stijlvolle PR-Groet', 'Stilfull PR-Hälsning', 'Κομψός Χαιρετισμός', 'Salamu za Heshima', 'Magalang na PR Salute'],
  'monetize viral clip': ['Bật Kiếm Tiền Clip Viral', 'Monetizar Clip Viral', 'Monetizar Clipe Viral', 'Monétiser Clip Viral', 'Viral-Clip Monetarisieren', 'Monetizza Clip Virale', 'バズ動画を収益化', '바이럴 영상 수익화', '变现热门视频', 'تحقيق الدخل من المقطع', 'वायरल क्लिप से कमाई', 'Монетизировать клип', 'Viral Klibi Paraya Çevir', 'Monetisasi Klip Viral', 'สร้างรายได้จากคลิปไวรัล', 'Monetyzuj Klip', 'Verdien aan Virale Clip', 'Tjäna på Viral Klipp', 'Εξαργύρωση Βίντεο', 'Ingiza Mapato ya Klipu', 'Pagkakitaan ang Clip'],
  'refresh trending feed': ['Làm Mới Bảng Tin Nóng', 'Actualizar Tendencias', 'Atualizar Feed em Alta', 'Actualiser Tendances', 'Trends Aktualisieren', 'Aggiorna Tendenze', 'トレンドを更新', '트렌드 새로고침', '刷新热门动态', 'تحديث المنشورات الرائجة', 'ट्रेंडिंग फ़ीड रीफ़्रेश', 'Обновить ленту', 'Gündemi Yenile', 'Segarkan Feed Tren', 'รีเฟรชฟีดมาแรง', 'Odśwież Trendy', 'Trends Vernieuwen', 'Uppdatera Flöde', 'Ανανέωση Ροής', 'Onyesha Mipasho', 'I-refresh ang Feed'],
  'stakeholder relations': ['Quan Hệ Cổ Đông & Báo Chí', 'Relaciones Directivas', 'Relações com Stakeholders', 'Relations Partenaires', 'Vorstand & Medien', 'Relazioni Stakeholder', '理事会＆メディア関係', '이사회 & 미디어 관계', '股东与媒体关系', 'علاقات الإدارة والإعلام', 'स्टेकहोल्डर संबंध', 'Отношения с советом', 'Paydaş İlişkileri', 'Hubungan Pemangku', 'ความสัมพันธ์บอร์ดและสื่อ', 'Relacje z Zarządem', 'Bestuur & Media', 'Styrelse & Media', 'Σχέσεις Διοίκησης', 'Uhusiano wa Wadau', 'Ugnayan sa Board'],
  'boardroom dilemmas': ['Quyết Sách Phòng Họp', 'Dilemas de Directiva', 'Dilemas da Diretoria', 'Dilemmes du Comité', 'Vorstands-Entscheidungen', 'Dilemmi Societari', '理事会の決断イベント', '이사회 딜레마', '董事会决策事件', 'قرارات مجلس الإدارة', 'बोर्डरूम दुविधाएं', 'Дилеммы совета', 'Yönetim Kurulu Kararları', 'Dilema Direksi', 'วาระตัดสินใจบอร์ด', 'Dylematy Zarządu', 'Bestuursdilemma’s', 'Styrelsedilemman', 'Διλήμματα ΔΣ', 'Maamuzi ya Bodi', 'Desisyon ng Board'],
  'sponsorship contracts': ['Hợp Đồng Nhà Tài Trợ', 'Contratos de Patrocinio', 'Contratos de Patrocínio', 'Contrats Sponsors', 'Sponsorenverträge', 'Contratti Sponsor', 'スポンサー契約一覧', '스폰서십 계약', '赞助商合同', 'عقود الرعاية', 'स्पॉन्सरशिप अनुबंध', 'Спонсорские контракты', 'Sponsorluk Sözleşmeleri', 'Kontrak Sponsor', 'สัญญาสปอนเซอร์', 'Kontrakty Sponsorskie', 'Sponsorcontracten', 'Sponsorkontrakt', 'Συμβόλαια Χορηγών', 'Mikataba ya Udhamini', 'Kontrata ng Sponsor'],
  '24-cup cabinet': ['Tủ Cúp 24 Giải Đấu', 'Vitrina de 24 Copas', 'Galeria de 24 Copas', 'Vitrine des 24 Coupes', '24-Pokale-Kabinett', 'Bacheca 24 Trofei', '24大会トロフィー棚', '24대 트로피 진열장', '24冠荣誉展柜', 'خزانة الـ24 كأساً', '24-कप कैबिनेट', 'Витрина 24 кубков', '24 Kupa Müzesi', 'Lemari 24 Piala', 'ตู้โชว์ 24 ถ้วยรางวัล', 'Gablota 24 Pucharów', '24-Bekerkast', '24-Troféskåp', 'Προθήκη 24 Κυπέλλων', 'Kabati la Makombe 24', '24-Cup Cabinet'],
  '100 milestones': ['100 Cột Mốc Sự Nghiệp', '100 Hitos de Carrera', '100 Marcos de Carreira', '100 Jalons Carrière', '100 Meilensteine', '100 Traguardi', '100キャリア実績', '100대 커리어 업적', '100项生涯里程碑', '100 إنجاز مسيرة', '100 करियर मील के पत्थर', '100 вех карьеры', '100 Kariyer Hedefi', '100 Pencapaian', '100 ความสำเร็จอาชีพ', '100 Kamieni Milowych', '100 Mijlpalen', '100 Milstolpar', '100 Ορόσημα', 'Hatua 100 za Kazi', '100 Milestones'],
  '12 legacy quests': ['12 Nhiệm Vụ Di Sản', '12 Misiones de Legado', '12 Missões de Legado', '12 Quêtes Légende', '12 Vermächtnis-Quests', '12 Imprese Leggenda', '12大王朝レガシー', '12대 레거시 퀘스트', '12大王朝传奇任务', '12 مهمة إرث تاريخي', '12 विरासत मिशन', '12 квестов наследия', '12 Hanedan Destanı', '12 Misi Warisan', '12 ภารกิจตำนานสโมสร', '12 Misji Dziedzictwa', '12 Legende-Missies', '12 Arvsuppdrag', '12 Αποστολές Θρύλου', 'Jumuia 12 za Urithi', '12 Legacy Quests'],
  'hall of fame': ['Ngôi Đền Huyền Thoại', 'Salón de la Fama', 'Hall da Fama', 'Panthéon des Légendes', 'Ruhmeshalle', 'Hall of Fame', '殿堂ホール・オブ・フェイム', '명예의 전당', '名人堂殿堂', 'قاعة المشاهير', 'हॉल ऑफ़ फ़ेम', 'Зал славы', 'Şöhretler Müzesi', 'Hall of Fame', 'หอเกียรติยศ', 'Galeria Sław', 'Eregalerij', 'Hall of Fame', 'Πάνθεον Θρύλων', 'Ukumbi wa Umaarufu', 'Hall of Fame'],
  '50 save profiles': ['50 Hồ Sơ Lưu Trữ', '50 Perfiles Guardados', '50 Perfis de Save', '50 Profils de Sauvegarde', '50 Speicherprofile', '50 Profili Salvataggio', '50セーブプロファイル', '50개 세이브 프로필', '50个独立存档槽', '50 ملف حفظ مستقل', '50 सेव प्रोफ़ाइल', '50 профилей сохранения', '50 Kayıt Profili', '50 Profil Simpanan', '50 โปรไฟล์เซฟเกม', '50 Profili Zapisu', '50 Opslagprofielen', '50 Sparprofiler', '50 Προφίλ Αποθήκευσης', 'Wasifu 50 wa Hifadhi', '50 Save Profiles'],
  'manager name & native pad': ['Tên HLV & Bàn Phím Đa Ngữ', 'Nombre DT y Teclado', 'Nome e Teclado Nativo', 'Nom Coach & Clavier', 'Trainername & Tastatur', 'Nome Mister e Tastiera', '監督名＆多言語パッド', '감독 이름 & 다국어 패드', '主帅姓名与多语键盘', 'اسم المدرب ولوحة المفاتيح', 'मैनेजर नाम और कीपैड', 'Имя тренера и клавиатура', 'Menajer Adı & Klavye', 'Nama Manajer & Papan Ketik', 'ชื่อผู้จัดการและแป้นพิมพ์', 'Imię Trenera i Klawiatura', 'Managernaam & Toetsenbord', 'Tränarnamn & Tangentbord', 'Όνομα Προπονητή & Πληκτρ.', 'Jina la Kocha na Kibodi', 'Pangalan at Keypad'],
  'duplicate': ['Nhân Bản', 'Duplicar', 'Duplicar', 'Dupliquer', 'Duplizieren', 'Duplica', '複製コピー', '복제', '复制存档', 'نسخ', 'डुप्लिकेट', 'Дублировать', 'Kopyala', 'Duplikat', 'ทำซ้ำ', 'Duplikuj', 'Dupliceren', 'Duplicera', 'Αντιγραφή', 'Rudufu', 'Kopyahin'],
  'clear': ['Xóa Trống', 'Borrar', 'Limpar', 'Effacer', 'Löschen', 'Cancella', '消去', '비우기', '清空', 'مسح', 'साफ़ करें', 'Очистить', 'Temizle', 'Hapus', 'ล้างช่อง', 'Wyczyść', 'Wissen', 'Rensa', 'Διαγραφή', 'Futa', 'Burahin'],
  'fresh career slot': ['Tạo Hồ Sơ Mới', 'Nueva Carrera', 'Nova Carreira', 'Nouvelle Carrière', 'Neue Karriere', 'Nuova Carriera', '新規キャリア作成', '새 커리어 슬롯', '新建生涯槽', 'مسيرة جديدة', 'नया करियर स्लॉट', 'Новая карьера', 'Yeni Kariyer Yuvası', 'Slot Karier Baru', 'สร้างอาชีพใหม่', 'Nowa Kariera', 'Nieuwe Carrière', 'Ny Karriärplats', 'Νέα Καριέρα', 'Nafasi Mpya', 'Bagong Career Slot'],
};

const LANG_INDEX_MAP: Record<Exclude<LanguageCode, 'en'>, number> = {
  vi: 0, es: 1, pt: 2, fr: 3, de: 4, it: 5, ja: 6, ko: 7, zh: 8, ar: 9,
  hi: 10, ru: 11, tr: 12, id: 13, th: 14, pl: 15, nl: 16, sv: 17, el: 18, sw: 19, tl: 20,
};

const TRANSLATE_CACHE = new Map<string, string>();

function lookupPhrase(cleanLower: string, langIdx: number): string | null {
  const row = PHRASE_TABLE_21[cleanLower];
  return row ? row[langIdx] : null;
}

function translateSingleSegment(seg: string, langIdx: number): string {
  if (!seg) return seg;
  const leadMatch = seg.match(/^(\s*(?:[^\p{L}\p{N}]+?\s*)*)/u);
  const trailMatch = seg.match(/((?:\s*[^\p{L}\p{N}]+?)*\s*)$/u);
  const prefix = leadMatch ? leadMatch[1] : '';
  const suffix = trailMatch ? trailMatch[1] : '';
  const coreEnd = seg.length - suffix.length;
  const core = coreEnd > prefix.length ? seg.slice(prefix.length, coreEnd) : '';

  const fullLower = seg.trim().toLowerCase();
  const exactFull = lookupPhrase(fullLower, langIdx);
  if (exactFull) {
    const wsLead = seg.match(/^\s*/)?.[0] || '';
    const wsTrail = seg.match(/\s*$/)?.[0] || '';
    return `${wsLead}${exactFull}${wsTrail}`;
  }

  if (!core) return seg;
  const coreLower = core.toLowerCase();
  const exactCore = lookupPhrase(coreLower, langIdx);
  if (exactCore) {
    const styled =
      core === core.toUpperCase() && /[A-Z]/.test(core)
        ? exactCore.toUpperCase()
        : exactCore;
    return `${prefix}${styled}${suffix}`;
  }

  // Dynamic Number + Unit / Pattern Translations (e.g. "16 Players", "Tier 1/8", "Slot #01/50", "All Playable Teams (398)")
  const parenCountMatch = core.match(/^(.+?)\s*\((\d[^)]*)\)$/);
  if (parenCountMatch) {
    const innerBase = lookupPhrase(parenCountMatch[1].trim().toLowerCase(), langIdx);
    if (innerBase) {
      return `${prefix}${innerBase} (${parenCountMatch[2]})${suffix}`;
    }
  }

  const numUnitMatch = core.match(/^(\d[\d,./#+-]*)\s+([A-Za-z][A-Za-z &/-]*)$/);
  if (numUnitMatch) {
    const unitTr = lookupPhrase(numUnitMatch[2].trim().toLowerCase(), langIdx);
    if (unitTr) {
      return `${prefix}${numUnitMatch[1]} ${unitTr}${suffix}`;
    }
  }

  const unitNumMatch = core.match(/^([A-Za-z][A-Za-z &/-]*?)\s+(#?\d[\d,./+-]*)$/);
  if (unitNumMatch) {
    const unitTr = lookupPhrase(unitNumMatch[1].trim().toLowerCase(), langIdx);
    if (unitTr) {
      return `${prefix}${unitTr} ${unitNumMatch[2]}${suffix}`;
    }
  }

  return seg;
}

/**
 * High-speed, cache-backed 22-language game UI & Canvas text translator.
 * Preserves numbers, icons, punctuation, club/player proper nouns, and visual separators (`•`, `|`, `—`, `➔`).
 */
export function translateGameText(
  text: string,
  lang: LanguageCode | string,
): string {
  if (!text) return text;
  const spec = getLanguageSpec(lang);
  if (spec.code === 'en') return text;

  const cacheKey = `${spec.code}\0${text}`;
  const cached = TRANSLATE_CACHE.get(cacheKey);
  if (cached !== undefined) return cached;

  const langIdx = LANG_INDEX_MAP[spec.code];
  if (langIdx === undefined) return text;

  // Split by compound separators while keeping exact delimiters intact
  const parts = text.split(/(\s+(?:•|\||—|➔)\s+)/);
  let changed = false;
  const outParts = parts.map((part, idx) => {
    if (idx % 2 === 1) return part; // delimiter
    const tr = translateSingleSegment(part, langIdx);
    if (tr !== part) changed = true;
    return tr;
  });

  const result = changed ? outParts.join('') : text;
  if (TRANSLATE_CACHE.size > 8000) {
    TRANSLATE_CACHE.clear();
  }
  TRANSLATE_CACHE.set(cacheKey, result);
  return result;
}

