// tslint:disable
/* eslint-disable */
import React from 'react';

/**
 * Universal, Zero-Dependency Vector Country Flag & International Crest System
 * Supports ALL 214+ World Football Nations (plus 22 Broadcast Languages)
 * in both React Inline SVG (<CountryFlag />, <ClubLogo />) and HTML5 2D Canvas
 * (drawCountryFlagOnCanvas).
 *
 * Works 100% offline across Windows, macOS, Android, iOS, and Smart TVs—
 * completely eliminating broken Windows Regional Indicator text ("VN", "JP", "GB").
 */

export type FlagBaseSpec =
  | {type: 'SOLID'; color: string}
  | {type: 'H_BANDS'; colors: string[]; weights?: number[]}
  | {type: 'V_BANDS'; colors: string[]; weights?: number[]}
  | {
      type: 'HOIST_AND_HBANDS';
      hoistColor: string;
      hoistWidth: number;
      colors: string[];
      weights?: number[];
    }
  | {type: 'QUARTERS'; c1: string; c2: string; c3: string; c4: string}
  | {
      type: 'NORDIC_CROSS';
      bg: string;
      outerCross?: string;
      cross: string;
    }
  | {
      type: 'CENTER_CROSS';
      bg: string;
      outerCross?: string;
      cross: string;
      thickness?: number;
      equilateral?: boolean;
    }
  | {
      type: 'SALTIRE';
      bg: string;
      topBottom?: string;
      leftRight?: string;
      outerSaltire?: string;
      saltire: string;
      thickness?: number;
    }
  | {
      type: 'DIAGONAL_BAND';
      topColor: string;
      bottomColor: string;
      bandColor: string;
      fimbriationColor?: string;
      dir: 'BL_TR' | 'TL_BR';
    }
  | {
      type: 'DIAGONAL_SPLIT';
      topColor: string;
      bottomColor: string;
      dir: 'BL_TR' | 'TL_BR';
    }
  | {type: 'RAYS_BL'; colors: string[]}
  | {type: 'SOUTH_AFRICA'}
  | {type: 'VANUATU'}
  | {type: 'NEPAL'};

export type FlagOverlaySpec =
  | {type: 'UNION_JACK'; x: number; y: number; w: number; h: number}
  | {type: 'RECT'; x: number; y: number; w: number; h: number; color: string}
  | {
      type: 'HOIST_TRIANGLE';
      tipX: number;
      color: string;
      fimbriationColor?: string;
    }
  | {type: 'HOIST_TRAPEZOID'; tipX: number; topY: number; botY: number; color: string}
  | {
      type: 'SERRATED_HOIST';
      whiteWidth: number;
      toothDepth: number;
      teeth: number;
      rightColor: string;
    }
  | {
      type: 'POLYGON';
      points: Array<[number, number]>;
      color: string;
      strokeColor?: string;
      strokeWidth?: number;
    }
  | {
      type: 'CIRCLE';
      cx: number;
      cy: number;
      r: number;
      color: string;
      strokeColor?: string;
      strokeWidth?: number;
    }
  | {
      type: 'STAR';
      cx: number;
      cy: number;
      r: number;
      innerRatio?: number;
      points?: number;
      rotationDeg?: number;
      color: string;
      strokeColor?: string;
      hollowPentagram?: boolean;
    }
  | {
      type: 'CRESCENT';
      cx: number;
      cy: number;
      outerR: number;
      innerOffsetX: number;
      innerOffsetY?: number;
      innerR: number;
      color: string;
      cutColor: string;
    }
  | {
      type: 'SUN';
      cx: number;
      cy: number;
      r: number;
      rayLen: number;
      rays: number;
      color: string;
    }
  | {type: 'CHAKRA'; cx: number; cy: number; r: number; color: string}
  | {type: 'TAEGUK_TRIGRAMS'}
  | {type: 'BRAZIL_GLOBE'}
  | {type: 'MAPLE_LEAF'; cx: number; cy: number; scale: number; color: string}
  | {type: 'WELSH_DRAGON'}
  | {type: 'USA_STARS'; w: number; h: number}
  | {
      type: 'HERALDIC_CREST';
      cx: number;
      cy: number;
      r: number;
      fill: string;
      accent: string;
      checkered?: boolean;
    }
  | {type: 'SAUDI_EMBLEM'}
  | {type: 'TRIDENT'; cx: number; cy: number; scale: number; color: string}
  | {type: 'CEDAR'; cx: number; cy: number; scale: number; color: string};

export interface CountryFlagDefinition {
  code: string;
  base: FlagBaseSpec;
  overlays?: FlagOverlaySpec[];
}

function buildStarArc(
  cx: number,
  cy: number,
  arcRadius: number,
  count: number,
  startDeg: number,
  endDeg: number,
  starR: number,
  color: string,
): FlagOverlaySpec[] {
  const list: FlagOverlaySpec[] = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const deg = startDeg + t * (endDeg - startDeg);
    const rad = (deg * Math.PI) / 180;
    list.push({
      type: 'STAR',
      cx: cx + Math.cos(rad) * arcRadius,
      cy: cy + Math.sin(rad) * arcRadius,
      r: starR,
      color,
    });
  }
  return list;
}

const SOUTHERN_CROSS_WHITE: FlagOverlaySpec[] = [
  {type: 'STAR', cx: 45, cy: 8.5, r: 2.3, points: 7, color: '#ffffff'},
  {type: 'STAR', cx: 38.5, cy: 17.5, r: 2.3, points: 7, color: '#ffffff'},
  {type: 'STAR', cx: 51.5, cy: 15.5, r: 2.1, points: 7, color: '#ffffff'},
  {type: 'STAR', cx: 47.5, cy: 21.5, r: 1.5, points: 5, color: '#ffffff'},
  {type: 'STAR', cx: 45, cy: 31.5, r: 2.5, points: 7, color: '#ffffff'},
];

/**
 * Complete 214+ World Football Nations Inline Vector Flag Specification Table
 * Normalized on a 60 x 40 coordinate grid (3:2 standard broadcast flag ratio).
 */
export const COUNTRY_FLAG_SPECS: Record<string, CountryFlagDefinition> = {
  // ==================== UK & GLOBAL / LANGUAGE ALIASES ====================
  GBR: {
    code: 'GBR',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [{type: 'UNION_JACK', x: 0, y: 0, w: 60, h: 40}],
  },

  // ==================== AFC • ASIA & MIDDLE EAST (47 Nations) ====================
  VIE: {
    code: 'VIE',
    base: {type: 'SOLID', color: '#DA251D'},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 11.8, color: '#FFCD00'}],
  },
  JPN: {
    code: 'JPN',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [{type: 'CIRCLE', cx: 30, cy: 20, r: 11.2, color: '#BC002D'}],
  },
  KOR: {
    code: 'KOR',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [{type: 'TAEGUK_TRIGRAMS'}],
  },
  AUS: {
    code: 'AUS',
    base: {type: 'SOLID', color: '#00008B'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'STAR', cx: 15, cy: 30, r: 4.5, points: 7, color: '#FFFFFF'},
      ...SOUTHERN_CROSS_WHITE,
    ],
  },
  KSA: {
    code: 'KSA',
    base: {type: 'SOLID', color: '#006C35'},
    overlays: [{type: 'SAUDI_EMBLEM'}],
  },
  IRN: {
    code: 'IRN',
    base: {type: 'H_BANDS', colors: ['#239F40', '#FFFFFF', '#DA0000']},
    overlays: [
      {
        type: 'HERALDIC_CREST',
        cx: 30,
        cy: 20,
        r: 4.6,
        fill: '#DA0000',
        accent: '#FFFFFF',
      },
    ],
  },
  QAT: {
    code: 'QAT',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [
      {
        type: 'SERRATED_HOIST',
        whiteWidth: 16,
        toothDepth: 5.5,
        teeth: 9,
        rightColor: '#8A1538',
      },
    ],
  },
  UAE: {
    code: 'UAE',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#FF0000',
      hoistWidth: 16,
      colors: ['#00732F', '#FFFFFF', '#000000'],
    },
  },
  UZB: {
    code: 'UZB',
    base: {
      type: 'H_BANDS',
      colors: ['#0099B5', '#CE1126', '#FFFFFF', '#CE1126', '#1EB53A'],
      weights: [8, 1, 8, 1, 8],
    },
    overlays: [
      {
        type: 'CRESCENT',
        cx: 10,
        cy: 6.2,
        outerR: 4.2,
        innerOffsetX: 1.6,
        innerR: 3.6,
        color: '#FFFFFF',
        cutColor: '#0099B5',
      },
      {type: 'STAR', cx: 17, cy: 4, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 20, cy: 4, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 23, cy: 4, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 17, cy: 8, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 20, cy: 8, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 23, cy: 8, r: 1.1, color: '#FFFFFF'},
    ],
  },
  IRQ: {
    code: 'IRQ',
    base: {type: 'H_BANDS', colors: ['#CE1126', '#FFFFFF', '#000000']},
    overlays: [
      {type: 'RECT', x: 20, y: 18.2, w: 20, h: 3.6, color: '#007A3D'},
    ],
  },
  JOR: {
    code: 'JOR',
    base: {type: 'H_BANDS', colors: ['#000000', '#FFFFFF', '#007A3D']},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#CE1126'},
      {type: 'STAR', cx: 8.8, cy: 20, r: 2.8, points: 7, color: '#FFFFFF'},
    ],
  },
  IND: {
    code: 'IND',
    base: {type: 'H_BANDS', colors: ['#FF9933', '#FFFFFF', '#138808']},
    overlays: [{type: 'CHAKRA', cx: 30, cy: 20, r: 5.3, color: '#000080'}],
  },
  IDN: {
    code: 'IDN',
    base: {type: 'H_BANDS', colors: ['#FF0000', '#FFFFFF']},
  },
  THA: {
    code: 'THA',
    base: {
      type: 'H_BANDS',
      colors: ['#A51931', '#F4F5F8', '#2D2A4A', '#F4F5F8', '#A51931'],
      weights: [1, 1, 2, 1, 1],
    },
  },
  CHN: {
    code: 'CHN',
    base: {type: 'SOLID', color: '#EE1C25'},
    overlays: [
      {type: 'STAR', cx: 10.5, cy: 10.5, r: 5.8, color: '#FFFF00'},
      {type: 'STAR', cx: 20, cy: 4.5, r: 2.0, rotationDeg: 22, color: '#FFFF00'},
      {type: 'STAR', cx: 23.5, cy: 8.5, r: 2.0, rotationDeg: 45, color: '#FFFF00'},
      {type: 'STAR', cx: 23.5, cy: 14, r: 2.0, rotationDeg: 0, color: '#FFFF00'},
      {type: 'STAR', cx: 20, cy: 18, r: 2.0, rotationDeg: 20, color: '#FFFF00'},
    ],
  },
  MAS: {
    code: 'MAS',
    base: {
      type: 'H_BANDS',
      colors: [
        '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001',
        '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF', '#CC0001', '#FFFFFF',
      ],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 30, h: 22.8, color: '#010066'},
      {
        type: 'CRESCENT',
        cx: 11.5,
        cy: 11.4,
        outerR: 6.5,
        innerOffsetX: 2.2,
        innerR: 5.5,
        color: '#FFCC00',
        cutColor: '#010066',
      },
      {type: 'STAR', cx: 19.5, cy: 11.4, r: 4.5, points: 14, color: '#FFCC00'},
    ],
  },
  SGP: {
    code: 'SGP',
    base: {type: 'H_BANDS', colors: ['#EF3340', '#FFFFFF']},
    overlays: [
      {
        type: 'CRESCENT',
        cx: 12.5,
        cy: 10,
        outerR: 6.4,
        innerOffsetX: 2.5,
        innerR: 5.8,
        color: '#FFFFFF',
        cutColor: '#EF3340',
      },
      ...buildStarArc(16.5, 10, 3.6, 5, 0, 288, 1.35, '#FFFFFF'),
    ],
  },
  PHI: {
    code: 'PHI',
    base: {type: 'H_BANDS', colors: ['#0038A8', '#CE1126']},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#FFFFFF'},
      {type: 'SUN', cx: 9.5, cy: 20, r: 3.4, rayLen: 2.4, rays: 8, color: '#FCD116'},
      {type: 'STAR', cx: 3.2, cy: 6.2, r: 1.8, color: '#FCD116'},
      {type: 'STAR', cx: 3.2, cy: 33.8, r: 1.8, color: '#FCD116'},
      {type: 'STAR', cx: 21.5, cy: 20, r: 1.8, color: '#FCD116'},
    ],
  },
  BHR: {
    code: 'BHR',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [
      {
        type: 'SERRATED_HOIST',
        whiteWidth: 15,
        toothDepth: 7.5,
        teeth: 5,
        rightColor: '#CE1126',
      },
    ],
  },
  OMA: {
    code: 'OMA',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#DB161B',
      hoistWidth: 16,
      colors: ['#FFFFFF', '#DB161B', '#008000'],
    },
    overlays: [
      {type: 'STAR', cx: 8, cy: 7.5, r: 3.2, points: 8, color: '#FFFFFF'},
    ],
  },
  SYR: {
    code: 'SYR',
    base: {type: 'H_BANDS', colors: ['#CE1126', '#FFFFFF', '#000000']},
    overlays: [
      {type: 'STAR', cx: 21, cy: 20, r: 3.5, color: '#007A3D'},
      {type: 'STAR', cx: 39, cy: 20, r: 3.5, color: '#007A3D'},
    ],
  },
  KWT: {
    code: 'KWT',
    base: {type: 'H_BANDS', colors: ['#007A3D', '#FFFFFF', '#CE1126']},
    overlays: [
      {
        type: 'HOIST_TRAPEZOID',
        tipX: 16,
        topY: 13.33,
        botY: 26.67,
        color: '#000000',
      },
    ],
  },
  KGZ: {
    code: 'KGZ',
    base: {type: 'SOLID', color: '#E8112D'},
    overlays: [
      {type: 'SUN', cx: 30, cy: 20, r: 6.8, rayLen: 3.2, rays: 16, color: '#FFEF00'},
      {type: 'CIRCLE', cx: 30, cy: 20, r: 4.5, color: '#E8112D'},
      {type: 'STAR', cx: 30, cy: 20, r: 3.8, points: 6, color: '#FFEF00'},
    ],
  },
  TJK: {
    code: 'TJK',
    base: {
      type: 'H_BANDS',
      colors: ['#CC0000', '#FFFFFF', '#006600'],
      weights: [2, 3, 2],
    },
    overlays: [
      {type: 'STAR', cx: 30, cy: 21, r: 3.2, color: '#F8C300'},
      ...buildStarArc(30, 21.5, 6.2, 7, -155, -25, 1.1, '#F8C300'),
    ],
  },
  TKM: {
    code: 'TKM',
    base: {type: 'SOLID', color: '#00843D'},
    overlays: [
      {type: 'RECT', x: 9, y: 0, w: 7, h: 40, color: '#D22630'},
      {
        type: 'CRESCENT',
        cx: 27,
        cy: 11,
        outerR: 5.2,
        innerOffsetX: -1.8,
        innerR: 4.4,
        color: '#FFFFFF',
        cutColor: '#00843D',
      },
      {type: 'STAR', cx: 21, cy: 7, r: 1.3, color: '#FFFFFF'},
      {type: 'STAR', cx: 23, cy: 11, r: 1.3, color: '#FFFFFF'},
      {type: 'STAR', cx: 21, cy: 15, r: 1.3, color: '#FFFFFF'},
    ],
  },
  PRK: {
    code: 'PRK',
    base: {
      type: 'H_BANDS',
      colors: ['#024FA2', '#FFFFFF', '#ED1C27', '#FFFFFF', '#024FA2'],
      weights: [3, 1, 10, 1, 3],
    },
    overlays: [
      {type: 'CIRCLE', cx: 20, cy: 20, r: 7.5, color: '#FFFFFF'},
      {type: 'STAR', cx: 20, cy: 20, r: 6.8, color: '#ED1C27'},
    ],
  },
  LBN: {
    code: 'LBN',
    base: {
      type: 'H_BANDS',
      colors: ['#ED1C24', '#FFFFFF', '#ED1C24'],
      weights: [1, 2, 1],
    },
    overlays: [{type: 'CEDAR', cx: 30, cy: 20, scale: 1, color: '#00A651'}],
  },
  PLE: {
    code: 'PLE',
    base: {type: 'H_BANDS', colors: ['#000000', '#FFFFFF', '#007A3D']},
    overlays: [{type: 'HOIST_TRIANGLE', tipX: 24, color: '#CE1126'}],
  },
  YEM: {
    code: 'YEM',
    base: {type: 'H_BANDS', colors: ['#CE1126', '#FFFFFF', '#000000']},
  },
  HKG: {
    code: 'HKG',
    base: {type: 'SOLID', color: '#DE2910'},
    overlays: [
      {type: 'STAR', cx: 30, cy: 20, r: 9.5, innerRatio: 0.45, color: '#FFFFFF'},
      {type: 'CIRCLE', cx: 30, cy: 20, r: 2.2, color: '#DE2910'},
    ],
  },
  TPE: {
    code: 'TPE',
    base: {type: 'SOLID', color: '#FE0000'},
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 30, h: 20, color: '#000095'},
      {type: 'SUN', cx: 15, cy: 10, r: 3.8, rayLen: 3.2, rays: 12, color: '#FFFFFF'},
      {type: 'CIRCLE', cx: 15, cy: 10, r: 4.2, color: '#FFFFFF', strokeColor: '#000095', strokeWidth: 1},
    ],
  },
  MYA: {
    code: 'MYA',
    base: {type: 'H_BANDS', colors: ['#FECB00', '#34B233', '#EA2839']},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 11.5, color: '#FFFFFF'}],
  },
  CAM: {
    code: 'CAM',
    base: {
      type: 'H_BANDS',
      colors: ['#032EA1', '#E00025', '#032EA1'],
      weights: [1, 2, 1],
    },
    overlays: [
      {type: 'RECT', x: 21, y: 21, w: 18, h: 4, color: '#FFFFFF'},
      {type: 'POLYGON', points: [[23, 21], [25, 14], [27, 21]], color: '#FFFFFF'},
      {type: 'POLYGON', points: [[27.5, 21], [30, 11.5], [32.5, 21]], color: '#FFFFFF'},
      {type: 'POLYGON', points: [[33, 21], [35, 14], [37, 21]], color: '#FFFFFF'},
    ],
  },
  LAO: {
    code: 'LAO',
    base: {
      type: 'H_BANDS',
      colors: ['#CE1126', '#002868', '#CE1126'],
      weights: [1, 2, 1],
    },
    overlays: [{type: 'CIRCLE', cx: 30, cy: 20, r: 8, color: '#FFFFFF'}],
  },
  BRU: {
    code: 'BRU',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#F7E017',
      bottomColor: '#F7E017',
      bandColor: '#000000',
      fimbriationColor: '#FFFFFF',
      dir: 'TL_BR',
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 6.5, fill: '#CF1126', accent: '#F7E017'},
    ],
  },
  TLS: {
    code: 'TLS',
    base: {type: 'SOLID', color: '#DC241F'},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 30, color: '#FFC726'},
      {type: 'HOIST_TRIANGLE', tipX: 20, color: '#000000'},
      {type: 'STAR', cx: 6.8, cy: 20, r: 4.2, rotationDeg: -26, color: '#FFFFFF'},
    ],
  },
  AFG: {
    code: 'AFG',
    base: {type: 'V_BANDS', colors: ['#000000', '#D32011', '#007A36']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 6.2, fill: '#FFFFFF', accent: '#D32011'},
    ],
  },
  PAK: {
    code: 'PAK',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#FFFFFF',
      hoistWidth: 15,
      colors: ['#01411C'],
    },
    overlays: [
      {
        type: 'CRESCENT',
        cx: 36,
        cy: 20,
        outerR: 9.5,
        innerOffsetX: 2.8,
        innerOffsetY: -2.2,
        innerR: 8.4,
        color: '#FFFFFF',
        cutColor: '#01411C',
      },
      {type: 'STAR', cx: 41.5, cy: 14.5, r: 3.8, rotationDeg: -25, color: '#FFFFFF'},
    ],
  },
  BAN: {
    code: 'BAN',
    base: {type: 'SOLID', color: '#006A4E'},
    overlays: [{type: 'CIRCLE', cx: 27, cy: 20, r: 10.5, color: '#F42A41'}],
  },
  NEP: {
    code: 'NEP',
    base: {type: 'NEPAL'},
  },
  BHU: {
    code: 'BHU',
    base: {
      type: 'DIAGONAL_SPLIT',
      topColor: '#FFCD00',
      bottomColor: '#FF671F',
      dir: 'BL_TR',
    },
    overlays: [
      {
        type: 'POLYGON',
        points: [[18, 28], [26, 17], [36, 21], [43, 12], [41, 22], [31, 25], [22, 31]],
        color: '#FFFFFF',
        strokeColor: '#000000',
        strokeWidth: 0.8,
      },
    ],
  },
  SRI: {
    code: 'SRI',
    base: {type: 'SOLID', color: '#FFBE29'},
    overlays: [
      {type: 'RECT', x: 3, y: 3, w: 9, h: 34, color: '#00534E'},
      {type: 'RECT', x: 12, y: 3, w: 9, h: 34, color: '#EB7400'},
      {type: 'RECT', x: 24, y: 3, w: 33, h: 34, color: '#8D153A'},
      {type: 'HERALDIC_CREST', cx: 40.5, cy: 20, r: 7.5, fill: '#FFBE29', accent: '#8D153A'},
    ],
  },
  MDV: {
    code: 'MDV',
    base: {type: 'SOLID', color: '#D21034'},
    overlays: [
      {type: 'RECT', x: 10, y: 8, w: 40, h: 24, color: '#007E3A'},
      {
        type: 'CRESCENT',
        cx: 31.5,
        cy: 20,
        outerR: 6.8,
        innerOffsetX: 2.5,
        innerR: 6.0,
        color: '#FFFFFF',
        cutColor: '#007E3A',
      },
    ],
  },
  MNG: {
    code: 'MNG',
    base: {type: 'V_BANDS', colors: ['#C4272F', '#015197', '#C4272F']},
    overlays: [
      {type: 'RECT', x: 7.5, y: 15, w: 5, h: 14, color: '#F9CF02'},
      {type: 'CIRCLE', cx: 10, cy: 11, r: 2.6, color: '#F9CF02'},
    ],
  },
  MAC: {
    code: 'MAC',
    base: {type: 'SOLID', color: '#00785E'},
    overlays: [
      {type: 'STAR', cx: 30, cy: 11, r: 2.4, color: '#FFDE00'},
      {type: 'STAR', cx: 23, cy: 14, r: 1.7, color: '#FFDE00'},
      {type: 'STAR', cx: 37, cy: 14, r: 1.7, color: '#FFDE00'},
      {type: 'POLYGON', points: [[22, 26], [30, 17], [38, 26], [30, 29]], color: '#FFFFFF'},
    ],
  },
  GUM: {
    code: 'GUM',
    base: {type: 'SOLID', color: '#CE1126'},
    overlays: [
      {type: 'RECT', x: 2.5, y: 2.5, w: 55, h: 35, color: '#002868'},
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 8, fill: '#38BDF8', accent: '#CE1126'},
    ],
  },
  NMI: {
    code: 'NMI',
    base: {type: 'SOLID', color: '#0072CE'},
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 11, color: '#0072CE', strokeColor: '#FFFFFF', strokeWidth: 2.2},
      {type: 'STAR', cx: 30, cy: 20, r: 7.8, color: '#FFFFFF'},
    ],
  },

  // ==================== EUR • EUROPE (55 Nations) ====================
  ENG: {
    code: 'ENG',
    base: {type: 'CENTER_CROSS', bg: '#FFFFFF', cross: '#CE1124', thickness: 8},
  },
  GER: {
    code: 'GER',
    base: {type: 'H_BANDS', colors: ['#000000', '#DD0000', '#FFCE00']},
  },
  ESP: {
    code: 'ESP',
    base: {
      type: 'H_BANDS',
      colors: ['#AA151B', '#F1BF00', '#AA151B'],
      weights: [1, 2, 1],
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 20, cy: 20, r: 5.8, fill: '#AA151B', accent: '#FFFFFF'},
    ],
  },
  FRA: {
    code: 'FRA',
    base: {type: 'V_BANDS', colors: ['#002654', '#FFFFFF', '#ED2939']},
  },
  ITA: {
    code: 'ITA',
    base: {type: 'V_BANDS', colors: ['#009246', '#FFFFFF', '#CE2B37']},
  },
  NED: {
    code: 'NED',
    base: {type: 'H_BANDS', colors: ['#AE1C28', '#FFFFFF', '#21468B']},
  },
  POR: {
    code: 'POR',
    base: {type: 'V_BANDS', colors: ['#006600', '#FF0000'], weights: [2, 3]},
    overlays: [
      {type: 'CIRCLE', cx: 24, cy: 20, r: 7.5, color: '#FFCC00', strokeColor: '#000000', strokeWidth: 0.7},
      {type: 'HERALDIC_CREST', cx: 24, cy: 20, r: 4.5, fill: '#FF0000', accent: '#FFFFFF'},
    ],
  },
  BEL: {
    code: 'BEL',
    base: {type: 'V_BANDS', colors: ['#000000', '#FDDA24', '#EF3340']},
  },
  CRO: {
    code: 'CRO',
    base: {type: 'H_BANDS', colors: ['#FF0000', '#FFFFFF', '#171796']},
    overlays: [
      {
        type: 'HERALDIC_CREST',
        cx: 30,
        cy: 20,
        r: 7.2,
        fill: '#FF0000',
        accent: '#FFFFFF',
        checkered: true,
      },
    ],
  },
  TUR: {
    code: 'TUR',
    base: {type: 'SOLID', color: '#E30A17'},
    overlays: [
      {
        type: 'CRESCENT',
        cx: 24,
        cy: 20,
        outerR: 9.5,
        innerOffsetX: 2.5,
        innerR: 7.6,
        color: '#FFFFFF',
        cutColor: '#E30A17',
      },
      {type: 'STAR', cx: 36, cy: 20, r: 4.6, rotationDeg: -18, color: '#FFFFFF'},
    ],
  },
  SUI: {
    code: 'SUI',
    base: {
      type: 'CENTER_CROSS',
      bg: '#FF0000',
      cross: '#FFFFFF',
      thickness: 8,
      equilateral: true,
    },
  },
  AUT: {
    code: 'AUT',
    base: {type: 'H_BANDS', colors: ['#ED2939', '#FFFFFF', '#ED2939']},
  },
  POL: {
    code: 'POL',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#DC143C']},
  },
  DEN: {
    code: 'DEN',
    base: {type: 'NORDIC_CROSS', bg: '#C8102E', cross: '#FFFFFF'},
  },
  SWE: {
    code: 'SWE',
    base: {type: 'NORDIC_CROSS', bg: '#006AA7', cross: '#FECC02'},
  },
  NOR: {
    code: 'NOR',
    base: {
      type: 'NORDIC_CROSS',
      bg: '#BA0C2F',
      outerCross: '#FFFFFF',
      cross: '#00205B',
    },
  },
  SCO: {
    code: 'SCO',
    base: {type: 'SALTIRE', bg: '#005EB8', saltire: '#FFFFFF', thickness: 7.5},
  },
  WAL: {
    code: 'WAL',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#00AB39']},
    overlays: [{type: 'WELSH_DRAGON'}],
  },
  IRL: {
    code: 'IRL',
    base: {type: 'V_BANDS', colors: ['#169B62', '#FFFFFF', '#FF883E']},
  },
  NIR: {
    code: 'NIR',
    base: {type: 'CENTER_CROSS', bg: '#FFFFFF', cross: '#CE1124', thickness: 7.5},
    overlays: [
      {type: 'STAR', cx: 30, cy: 20, r: 7.5, points: 6, color: '#FFFFFF', strokeColor: '#0F172A'},
      {type: 'CIRCLE', cx: 30, cy: 20, r: 2.5, color: '#CE1124'},
    ],
  },
  GRE: {
    code: 'GRE',
    base: {
      type: 'H_BANDS',
      colors: [
        '#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF',
        '#FFFFFF', '#0D5EAF', '#FFFFFF', '#0D5EAF',
      ],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 22.2, h: 22.2, color: '#0D5EAF'},
      {type: 'RECT', x: 8.9, y: 0, w: 4.4, h: 22.2, color: '#FFFFFF'},
      {type: 'RECT', x: 0, y: 8.9, w: 22.2, h: 4.4, color: '#FFFFFF'},
    ],
  },
  CZE: {
    code: 'CZE',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#D7141A']},
    overlays: [{type: 'HOIST_TRIANGLE', tipX: 30, color: '#11457E'}],
  },
  SRB: {
    code: 'SRB',
    base: {type: 'H_BANDS', colors: ['#C6363C', '#0C4076', '#FFFFFF']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 21, cy: 20, r: 6.8, fill: '#C6363C', accent: '#FFFFFF'},
    ],
  },
  UKR: {
    code: 'UKR',
    base: {type: 'H_BANDS', colors: ['#0057B7', '#FFD700']},
  },
  ROU: {
    code: 'ROU',
    base: {type: 'V_BANDS', colors: ['#002B7F', '#FCD116', '#CE1126']},
  },
  HUN: {
    code: 'HUN',
    base: {type: 'H_BANDS', colors: ['#CE2939', '#FFFFFF', '#477050']},
  },
  SVK: {
    code: 'SVK',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#0B4EA2', '#EE1C25']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 20, cy: 20, r: 6.5, fill: '#EE1C25', accent: '#FFFFFF'},
    ],
  },
  SVN: {
    code: 'SVN',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#005CE6', '#ED1C24']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 16, cy: 13.5, r: 4.8, fill: '#005CE6', accent: '#FFFFFF'},
    ],
  },
  FIN: {
    code: 'FIN',
    base: {type: 'NORDIC_CROSS', bg: '#FFFFFF', cross: '#003580'},
  },
  ISL: {
    code: 'ISL',
    base: {
      type: 'NORDIC_CROSS',
      bg: '#02529C',
      outerCross: '#FFFFFF',
      cross: '#DC1E35',
    },
  },
  ALB: {
    code: 'ALB',
    base: {type: 'SOLID', color: '#E41E20'},
    overlays: [
      {type: 'STAR', cx: 30, cy: 20, r: 9.2, points: 8, color: '#000000'},
    ],
  },
  GEO: {
    code: 'GEO',
    base: {type: 'CENTER_CROSS', bg: '#FFFFFF', cross: '#FF0000', thickness: 7.5},
    overlays: [
      {type: 'STAR', cx: 13, cy: 8.5, r: 3.2, points: 4, color: '#FF0000'},
      {type: 'STAR', cx: 47, cy: 8.5, r: 3.2, points: 4, color: '#FF0000'},
      {type: 'STAR', cx: 13, cy: 31.5, r: 3.2, points: 4, color: '#FF0000'},
      {type: 'STAR', cx: 47, cy: 31.5, r: 3.2, points: 4, color: '#FF0000'},
    ],
  },
  MKD: {
    code: 'MKD',
    base: {type: 'SOLID', color: '#D20000'},
    overlays: [
      {type: 'POLYGON', points: [[0, 0], [9, 0], [30, 20], [0, 6]], color: '#FFE600'},
      {type: 'POLYGON', points: [[60, 0], [51, 0], [30, 20], [60, 6]], color: '#FFE600'},
      {type: 'POLYGON', points: [[0, 40], [9, 40], [30, 20], [0, 34]], color: '#FFE600'},
      {type: 'POLYGON', points: [[60, 40], [51, 40], [30, 20], [60, 34]], color: '#FFE600'},
      {type: 'POLYGON', points: [[26, 0], [34, 0], [30, 20]], color: '#FFE600'},
      {type: 'POLYGON', points: [[26, 40], [34, 40], [30, 20]], color: '#FFE600'},
      {type: 'POLYGON', points: [[0, 16], [0, 24], [30, 20]], color: '#FFE600'},
      {type: 'POLYGON', points: [[60, 16], [60, 24], [30, 20]], color: '#FFE600'},
      {type: 'CIRCLE', cx: 30, cy: 20, r: 6.4, color: '#FFE600', strokeColor: '#D20000', strokeWidth: 1.5},
    ],
  },
  BIH: {
    code: 'BIH',
    base: {type: 'SOLID', color: '#002395'},
    overlays: [
      {type: 'POLYGON', points: [[16, 0], [48, 0], [48, 40]], color: '#FECB00'},
      {type: 'STAR', cx: 14, cy: 6, r: 2.2, color: '#FFFFFF'},
      {type: 'STAR', cx: 20, cy: 13, r: 2.2, color: '#FFFFFF'},
      {type: 'STAR', cx: 26, cy: 20, r: 2.2, color: '#FFFFFF'},
      {type: 'STAR', cx: 32, cy: 27, r: 2.2, color: '#FFFFFF'},
      {type: 'STAR', cx: 38, cy: 34, r: 2.2, color: '#FFFFFF'},
    ],
  },
  MNE: {
    code: 'MNE',
    base: {type: 'SOLID', color: '#D4AF37'},
    overlays: [
      {type: 'RECT', x: 2.5, y: 2.5, w: 55, h: 35, color: '#C40308'},
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 8, fill: '#D4AF37', accent: '#0C4076'},
    ],
  },
  KOS: {
    code: 'KOS',
    base: {type: 'SOLID', color: '#244AA5'},
    overlays: [
      {
        type: 'POLYGON',
        points: [[30, 14], [38, 22], [30, 31], [22, 22]],
        color: '#D0A650',
      },
      ...buildStarArc(30, 21, 13, 6, -135, -45, 1.7, '#FFFFFF'),
    ],
  },
  BUL: {
    code: 'BUL',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#00966E', '#D62612']},
  },
  ISR: {
    code: 'ISR',
    base: {
      type: 'H_BANDS',
      colors: ['#FFFFFF', '#0038B8', '#FFFFFF', '#0038B8', '#FFFFFF'],
      weights: [2, 3, 10, 3, 2],
    },
    overlays: [
      {type: 'STAR', cx: 30, cy: 20, r: 6.5, points: 6, color: '#0038B8', hollowPentagram: true},
    ],
  },
  CYP: {
    code: 'CYP',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [
      {
        type: 'POLYGON',
        points: [[30, 11], [41, 18.5], [30, 24.5], [19, 18.5]],
        color: '#D57800',
      },
      {
        type: 'POLYGON',
        points: [[21, 26.5], [30, 30.5], [39, 26.5], [38, 28.8], [30, 32.5], [22, 28.8]],
        color: '#4E5B31',
      },
    ],
  },
  LUX: {
    code: 'LUX',
    base: {type: 'H_BANDS', colors: ['#ED2939', '#FFFFFF', '#00A1DE']},
  },
  EST: {
    code: 'EST',
    base: {type: 'H_BANDS', colors: ['#0072CE', '#000000', '#FFFFFF']},
  },
  LVA: {
    code: 'LVA',
    base: {
      type: 'H_BANDS',
      colors: ['#9E3039', '#FFFFFF', '#9E3039'],
      weights: [2, 1, 2],
    },
  },
  LTU: {
    code: 'LTU',
    base: {type: 'H_BANDS', colors: ['#FDB913', '#006A44', '#C1272D']},
  },
  BLR: {
    code: 'BLR',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#FFFFFF',
      hoistWidth: 9,
      colors: ['#C8313E', '#4AA657'],
      weights: [2, 1],
    },
    overlays: [{type: 'RECT', x: 2.5, y: 0, w: 4, h: 40, color: '#C8313E'}],
  },
  MDA: {
    code: 'MDA',
    base: {type: 'V_BANDS', colors: ['#003DA5', '#FFD100', '#C8102E']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 5.8, fill: '#8B4513', accent: '#FFD100'},
    ],
  },
  ARM: {
    code: 'ARM',
    base: {type: 'H_BANDS', colors: ['#D90012', '#0033A0', '#F2A800']},
  },
  AZE: {
    code: 'AZE',
    base: {type: 'H_BANDS', colors: ['#00B5E2', '#EF3340', '#509E2F']},
    overlays: [
      {
        type: 'CRESCENT',
        cx: 28.5,
        cy: 20,
        outerR: 5.2,
        innerOffsetX: 1.6,
        innerR: 4.3,
        color: '#FFFFFF',
        cutColor: '#EF3340',
      },
      {type: 'STAR', cx: 34.5, cy: 20, r: 2.6, points: 8, color: '#FFFFFF'},
    ],
  },
  KAZ: {
    code: 'KAZ',
    base: {type: 'SOLID', color: '#00AFCA'},
    overlays: [
      {type: 'RECT', x: 3, y: 2, w: 4, h: 36, color: '#FEC50C'},
      {type: 'SUN', cx: 32, cy: 18.5, r: 5.5, rayLen: 2.8, rays: 16, color: '#FEC50C'},
      {type: 'POLYGON', points: [[21, 26], [32, 29], [43, 26], [32, 27]], color: '#FEC50C'},
    ],
  },
  FRO: {
    code: 'FRO',
    base: {
      type: 'NORDIC_CROSS',
      bg: '#FFFFFF',
      outerCross: '#0065BD',
      cross: '#ED2939',
    },
  },
  MLT: {
    code: 'MLT',
    base: {type: 'V_BANDS', colors: ['#FFFFFF', '#CF142B']},
    overlays: [
      {type: 'STAR', cx: 6.5, cy: 6.5, r: 3.6, points: 4, color: '#CBD5E1', strokeColor: '#CF142B'},
    ],
  },
  AND: {
    code: 'AND',
    base: {type: 'V_BANDS', colors: ['#10069F', '#FEDD00', '#D50032']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 5.5, fill: '#D50032', accent: '#FEDD00'},
    ],
  },
  LIE: {
    code: 'LIE',
    base: {type: 'H_BANDS', colors: ['#002B7F', '#CE1126']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 11, cy: 10, r: 4.5, fill: '#FFD800', accent: '#CE1126'},
    ],
  },
  SMR: {
    code: 'SMR',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#5EB6E4']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 6.2, fill: '#5EB6E4', accent: '#FACC15'},
    ],
  },
  GIB: {
    code: 'GIB',
    base: {
      type: 'H_BANDS',
      colors: ['#FFFFFF', '#DA291C'],
      weights: [2, 1],
    },
    overlays: [
      {type: 'RECT', x: 22, y: 11, w: 16, h: 13, color: '#DA291C'},
      {type: 'RECT', x: 29, y: 24, w: 2, h: 8, color: '#FACC15'},
    ],
  },
  RUS: {
    code: 'RUS',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#0039A6', '#D52B1E']},
  },

  // ==================== CONMEBOL • SOUTH AMERICA (10 Nations) ====================
  BRA: {
    code: 'BRA',
    base: {type: 'SOLID', color: '#009C3B'},
    overlays: [
      {
        type: 'POLYGON',
        points: [[6, 20], [30, 4.5], [54, 20], [30, 35.5]],
        color: '#FFDF00',
      },
      {type: 'BRAZIL_GLOBE'},
    ],
  },
  ARG: {
    code: 'ARG',
    base: {type: 'H_BANDS', colors: ['#74ACDF', '#FFFFFF', '#74ACDF']},
    overlays: [
      {type: 'SUN', cx: 30, cy: 20, r: 3.6, rayLen: 2.6, rays: 16, color: '#F6B40E'},
    ],
  },
  URU: {
    code: 'URU',
    base: {
      type: 'H_BANDS',
      colors: [
        '#FFFFFF', '#0038A8', '#FFFFFF', '#0038A8', '#FFFFFF',
        '#0038A8', '#FFFFFF', '#0038A8', '#FFFFFF',
      ],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 26, h: 22.2, color: '#FFFFFF'},
      {type: 'SUN', cx: 13, cy: 11.1, r: 4.2, rayLen: 2.8, rays: 16, color: '#FCD116'},
    ],
  },
  COL: {
    code: 'COL',
    base: {
      type: 'H_BANDS',
      colors: ['#FCD116', '#003893', '#CE1126'],
      weights: [2, 1, 1],
    },
  },
  ECU: {
    code: 'ECU',
    base: {
      type: 'H_BANDS',
      colors: ['#FFDD00', '#034EA2', '#ED1C24'],
      weights: [2, 1, 1],
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 5.8, fill: '#034EA2', accent: '#FFDD00'},
    ],
  },
  CHI: {
    code: 'CHI',
    base: {type: 'H_BANDS', colors: ['#FFFFFF', '#D52B1E']},
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 20, h: 20, color: '#0039A6'},
      {type: 'STAR', cx: 10, cy: 10, r: 5.2, color: '#FFFFFF'},
    ],
  },
  PER: {
    code: 'PER',
    base: {type: 'V_BANDS', colors: ['#D91023', '#FFFFFF', '#D91023']},
  },
  PAR: {
    code: 'PAR',
    base: {type: 'H_BANDS', colors: ['#D52B1E', '#FFFFFF', '#0038A8']},
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 4.5, color: '#FFFFFF', strokeColor: '#007A3D', strokeWidth: 1.2},
      {type: 'STAR', cx: 30, cy: 20, r: 2.6, color: '#FACC15'},
    ],
  },
  VEN: {
    code: 'VEN',
    base: {type: 'H_BANDS', colors: ['#FFCC00', '#00247D', '#CF142B']},
    overlays: buildStarArc(30, 26, 9.5, 8, -155, -25, 1.35, '#FFFFFF'),
  },
  BOL: {
    code: 'BOL',
    base: {type: 'H_BANDS', colors: ['#D52B1E', '#F9E300', '#007934']},
  },

  // ==================== CAF • AFRICA (54 Nations) ====================
  MAR: {
    code: 'MAR',
    base: {type: 'SOLID', color: '#C1272D'},
    overlays: [
      {
        type: 'STAR',
        cx: 30,
        cy: 20,
        r: 9.2,
        color: '#006233',
        hollowPentagram: true,
      },
    ],
  },
  SEN: {
    code: 'SEN',
    base: {type: 'V_BANDS', colors: ['#00853F', '#FDEF42', '#E31B23']},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 5.5, color: '#00853F'}],
  },
  NGA: {
    code: 'NGA',
    base: {type: 'V_BANDS', colors: ['#008751', '#FFFFFF', '#008751']},
  },
  EGY: {
    code: 'EGY',
    base: {type: 'H_BANDS', colors: ['#CE1126', '#FFFFFF', '#000000']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 4.8, fill: '#C09300', accent: '#FFFFFF'},
    ],
  },
  CIV: {
    code: 'CIV',
    base: {type: 'V_BANDS', colors: ['#F77F00', '#FFFFFF', '#009E60']},
  },
  ALG: {
    code: 'ALG',
    base: {type: 'V_BANDS', colors: ['#006233', '#FFFFFF']},
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 9.5, color: '#D21034'},
      {type: 'POLYGON', points: [[22, 10], [30, 10], [30, 30], [22, 30]], color: '#006233'},
      {
        type: 'CRESCENT',
        cx: 30,
        cy: 20,
        outerR: 9.5,
        innerOffsetX: 2.6,
        innerR: 7.6,
        color: '#D21034',
        cutColor: '#FFFFFF',
      },
      {type: 'STAR', cx: 34, cy: 20, r: 4.2, rotationDeg: 18, color: '#D21034'},
    ],
  },
  TUN: {
    code: 'TUN',
    base: {type: 'SOLID', color: '#E70013'},
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 10.2, color: '#FFFFFF'},
      {
        type: 'CRESCENT',
        cx: 29.5,
        cy: 20,
        outerR: 7.4,
        innerOffsetX: 2.2,
        innerR: 6.0,
        color: '#E70013',
        cutColor: '#FFFFFF',
      },
      {type: 'STAR', cx: 33, cy: 20, r: 3.6, rotationDeg: -18, color: '#E70013'},
    ],
  },
  CMR: {
    code: 'CMR',
    base: {type: 'V_BANDS', colors: ['#007A5E', '#CE1126', '#FCD116']},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 5.5, color: '#FCD116'}],
  },
  GHA: {
    code: 'GHA',
    base: {type: 'H_BANDS', colors: ['#CF0921', '#FCD116', '#006B3F']},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 6.2, color: '#000000'}],
  },
  MLI: {
    code: 'MLI',
    base: {type: 'V_BANDS', colors: ['#14B53A', '#FCD116', '#CE1126']},
  },
  RSA: {
    code: 'RSA',
    base: {type: 'SOUTH_AFRICA'},
  },
  COD: {
    code: 'COD',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#007FFF',
      bottomColor: '#007FFF',
      bandColor: '#CE1021',
      fimbriationColor: '#F7D618',
      dir: 'BL_TR',
    },
    overlays: [{type: 'STAR', cx: 11, cy: 9.5, r: 5.2, color: '#F7D618'}],
  },
  BFA: {
    code: 'BFA',
    base: {type: 'H_BANDS', colors: ['#EF2B2D', '#009E49']},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 6.2, color: '#FCD116'}],
  },
  GIN: {
    code: 'GIN',
    base: {type: 'V_BANDS', colors: ['#CE1126', '#FCD116', '#009460']},
  },
  GAB: {
    code: 'GAB',
    base: {type: 'H_BANDS', colors: ['#009E60', '#FCD116', '#3A75C4']},
  },
  ZAM: {
    code: 'ZAM',
    base: {type: 'SOLID', color: '#198A00'},
    overlays: [
      {type: 'RECT', x: 40, y: 18, w: 6.6, h: 22, color: '#DE2010'},
      {type: 'RECT', x: 46.6, y: 18, w: 6.7, h: 22, color: '#000000'},
      {type: 'RECT', x: 53.3, y: 18, w: 6.7, h: 22, color: '#EF7D00'},
      {type: 'POLYGON', points: [[42, 11], [50, 14], [58, 11], [50, 16]], color: '#EF7D00'},
    ],
  },
  ANG: {
    code: 'ANG',
    base: {type: 'H_BANDS', colors: ['#CC092F', '#000000']},
    overlays: [
      {
        type: 'CRESCENT',
        cx: 30,
        cy: 20,
        outerR: 7.5,
        innerOffsetX: -2.2,
        innerR: 6.2,
        color: '#FFCB00',
        cutColor: '#000000',
      },
      {type: 'STAR', cx: 28, cy: 18, r: 2.8, color: '#FFCB00'},
    ],
  },
  CPV: {
    code: 'CPV',
    base: {
      type: 'H_BANDS',
      colors: ['#003893', '#FFFFFF', '#CF2027', '#FFFFFF', '#003893'],
      weights: [6, 1, 1, 1, 3],
    },
    overlays: buildStarArc(22.5, 25, 8.2, 10, 0, 324, 1.3, '#F7D116'),
  },
  KEN: {
    code: 'KEN',
    base: {
      type: 'H_BANDS',
      colors: ['#000000', '#FFFFFF', '#BB0000', '#FFFFFF', '#006600'],
      weights: [6, 1, 6, 1, 6],
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 8, fill: '#BB0000', accent: '#FFFFFF'},
    ],
  },
  UGA: {
    code: 'UGA',
    base: {
      type: 'H_BANDS',
      colors: ['#000000', '#FCDC04', '#D90000', '#000000', '#FCDC04', '#D90000'],
    },
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 6.2, color: '#FFFFFF'},
      {type: 'STAR', cx: 30, cy: 20, r: 3.5, color: '#D90000'},
    ],
  },
  TAN: {
    code: 'TAN',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#1EB53A',
      bottomColor: '#00A3DD',
      bandColor: '#000000',
      fimbriationColor: '#FCD116',
      dir: 'BL_TR',
    },
  },
  ZIM: {
    code: 'ZIM',
    base: {
      type: 'H_BANDS',
      colors: [
        '#006400', '#FFD200', '#D40000', '#000000', '#D40000', '#FFD200', '#006400',
      ],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 25, color: '#FFFFFF', fimbriationColor: '#000000'},
      {type: 'STAR', cx: 8.5, cy: 20, r: 4.5, color: '#D40000'},
      {type: 'CIRCLE', cx: 8.5, cy: 20, r: 2.0, color: '#FFD200'},
    ],
  },
  NAM: {
    code: 'NAM',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#003580',
      bottomColor: '#009543',
      bandColor: '#D21034',
      fimbriationColor: '#FFFFFF',
      dir: 'BL_TR',
    },
    overlays: [
      {type: 'SUN', cx: 12, cy: 10, r: 3.6, rayLen: 2.2, rays: 12, color: '#FFCE00'},
    ],
  },
  MOZ: {
    code: 'MOZ',
    base: {
      type: 'H_BANDS',
      colors: ['#007168', '#FFFFFF', '#000000', '#FFFFFF', '#FCE100'],
      weights: [6, 1, 6, 1, 6],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#D21034'},
      {type: 'STAR', cx: 8.8, cy: 20, r: 4.8, color: '#FCE100'},
    ],
  },
  MDG: {
    code: 'MDG',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#FFFFFF',
      hoistWidth: 20,
      colors: ['#FC3D32', '#007E3A'],
    },
  },
  BEN: {
    code: 'BEN',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#008751',
      hoistWidth: 24,
      colors: ['#FCD116', '#E8112D'],
    },
  },
  TOG: {
    code: 'TOG',
    base: {
      type: 'H_BANDS',
      colors: ['#006A4E', '#FFCE00', '#006A4E', '#FFCE00', '#006A4E'],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 24, h: 24, color: '#D21034'},
      {type: 'STAR', cx: 12, cy: 12, r: 6.2, color: '#FFFFFF'},
    ],
  },
  EQG: {
    code: 'EQG',
    base: {type: 'H_BANDS', colors: ['#3E9A00', '#FFFFFF', '#E32118']},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 18, color: '#0073CE'},
      {type: 'HERALDIC_CREST', cx: 32, cy: 20, r: 4.2, fill: '#FFFFFF', accent: '#3E9A00'},
    ],
  },
  CGO: {
    code: 'CGO',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#009543',
      bottomColor: '#DC241F',
      bandColor: '#FBDE4A',
      dir: 'BL_TR',
    },
  },
  MTN: {
    code: 'MTN',
    base: {
      type: 'H_BANDS',
      colors: ['#D01C1F', '#00A95C', '#D01C1F'],
      weights: [1, 3, 1],
    },
    overlays: [
      {
        type: 'CRESCENT',
        cx: 30,
        cy: 19,
        outerR: 8.5,
        innerOffsetX: 0,
        innerOffsetY: -2.8,
        innerR: 7.4,
        color: '#FFD700',
        cutColor: '#00A95C',
      },
      {type: 'STAR', cx: 30, cy: 15.5, r: 3.5, color: '#FFD700'},
    ],
  },
  LBY: {
    code: 'LBY',
    base: {
      type: 'H_BANDS',
      colors: ['#E70013', '#000000', '#239E46'],
      weights: [1, 2, 1],
    },
    overlays: [
      {
        type: 'CRESCENT',
        cx: 29,
        cy: 20,
        outerR: 5.2,
        innerOffsetX: 1.8,
        innerR: 4.4,
        color: '#FFFFFF',
        cutColor: '#000000',
      },
      {type: 'STAR', cx: 35, cy: 20, r: 2.5, rotationDeg: -18, color: '#FFFFFF'},
    ],
  },
  SDN: {
    code: 'SDN',
    base: {type: 'H_BANDS', colors: ['#D21034', '#FFFFFF', '#000000']},
    overlays: [{type: 'HOIST_TRIANGLE', tipX: 22, color: '#007229'}],
  },
  ETH: {
    code: 'ETH',
    base: {type: 'H_BANDS', colors: ['#078930', '#FCDD09', '#DA121A']},
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 8, color: '#0F47AF'},
      {type: 'STAR', cx: 30, cy: 20, r: 6.2, color: '#FCDD09', hollowPentagram: true},
    ],
  },
  RWA: {
    code: 'RWA',
    base: {
      type: 'H_BANDS',
      colors: ['#00A1DE', '#FAD201', '#20603D'],
      weights: [2, 1, 1],
    },
    overlays: [
      {type: 'SUN', cx: 48, cy: 10, r: 3.6, rayLen: 2.4, rays: 16, color: '#E5BE01'},
    ],
  },
  BDI: {
    code: 'BDI',
    base: {
      type: 'SALTIRE',
      bg: '#CE1126',
      topBottom: '#CE1126',
      leftRight: '#1EB53A',
      saltire: '#FFFFFF',
      thickness: 6,
    },
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 8.5, color: '#FFFFFF'},
      {type: 'STAR', cx: 30, cy: 15.5, r: 2.2, points: 6, color: '#CE1126', strokeColor: '#1EB53A'},
      {type: 'STAR', cx: 26, cy: 22.5, r: 2.2, points: 6, color: '#CE1126', strokeColor: '#1EB53A'},
      {type: 'STAR', cx: 34, cy: 22.5, r: 2.2, points: 6, color: '#CE1126', strokeColor: '#1EB53A'},
    ],
  },
  MWI: {
    code: 'MWI',
    base: {type: 'H_BANDS', colors: ['#000000', '#CE1126', '#339E35']},
    overlays: [
      {type: 'SUN', cx: 30, cy: 12, r: 5.5, rayLen: 2.5, rays: 16, color: '#CE1126'},
      {type: 'RECT', x: 0, y: 13.33, w: 60, h: 13.34, color: '#CE1126'},
    ],
  },
  BOT: {
    code: 'BOT',
    base: {
      type: 'H_BANDS',
      colors: ['#6DA9D2', '#FFFFFF', '#000000', '#FFFFFF', '#6DA9D2'],
      weights: [9, 1, 4, 1, 9],
    },
  },
  GAM: {
    code: 'GAM',
    base: {
      type: 'H_BANDS',
      colors: ['#CE1126', '#FFFFFF', '#0C1C8C', '#FFFFFF', '#3A7728'],
      weights: [6, 1, 4, 1, 6],
    },
  },
  SLE: {
    code: 'SLE',
    base: {type: 'H_BANDS', colors: ['#1EB53A', '#FFFFFF', '#0072C6']},
  },
  LBR: {
    code: 'LBR',
    base: {
      type: 'H_BANDS',
      colors: [
        '#BF0A30', '#FFFFFF', '#BF0A30', '#FFFFFF', '#BF0A30', '#FFFFFF',
        '#BF0A30', '#FFFFFF', '#BF0A30', '#FFFFFF', '#BF0A30',
      ],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 19, h: 18.2, color: '#002868'},
      {type: 'STAR', cx: 9.5, cy: 9.1, r: 5.2, color: '#FFFFFF'},
    ],
  },
  NIG: {
    code: 'NIG',
    base: {type: 'H_BANDS', colors: ['#E05206', '#FFFFFF', '#0DB02B']},
    overlays: [{type: 'CIRCLE', cx: 30, cy: 20, r: 5.2, color: '#E05206'}],
  },
  CTA: {
    code: 'CTA',
    base: {
      type: 'H_BANDS',
      colors: ['#003082', '#FFFFFF', '#289728', '#FFCE00'],
    },
    overlays: [
      {type: 'RECT', x: 25, y: 0, w: 10, h: 40, color: '#D21034'},
      {type: 'STAR', cx: 10, cy: 5, r: 3.8, color: '#FFCE00'},
    ],
  },
  GNB: {
    code: 'GNB',
    base: {
      type: 'HOIST_AND_HBANDS',
      hoistColor: '#CE1126',
      hoistWidth: 20,
      colors: ['#FCD116', '#009E49'],
    },
    overlays: [{type: 'STAR', cx: 10, cy: 20, r: 5.2, color: '#000000'}],
  },
  COM: {
    code: 'COM',
    base: {
      type: 'H_BANDS',
      colors: ['#FFC61E', '#FFFFFF', '#CE1126', '#3A75C4'],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#3D8E33'},
      {
        type: 'CRESCENT',
        cx: 8.5,
        cy: 20,
        outerR: 6,
        innerOffsetX: 2.2,
        innerR: 5.2,
        color: '#FFFFFF',
        cutColor: '#3D8E33',
      },
      {type: 'STAR', cx: 11.5, cy: 16, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 11.5, cy: 18.7, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 11.5, cy: 21.4, r: 1.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 11.5, cy: 24.1, r: 1.1, color: '#FFFFFF'},
    ],
  },
  MRI: {
    code: 'MRI',
    base: {type: 'H_BANDS', colors: ['#EA2839', '#1A206D', '#FFD500', '#00A551']},
  },
  SWZ: {
    code: 'SWZ',
    base: {
      type: 'H_BANDS',
      colors: ['#3E5EB9', '#FFD900', '#B10C0C', '#FFD900', '#3E5EB9'],
      weights: [3, 1, 8, 1, 3],
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 6.8, fill: '#000000', accent: '#FFFFFF'},
    ],
  },
  LES: {
    code: 'LES',
    base: {
      type: 'H_BANDS',
      colors: ['#00209F', '#FFFFFF', '#009543'],
      weights: [3, 4, 3],
    },
    overlays: [
      {type: 'POLYGON', points: [[25, 25], [30, 14], [35, 25]], color: '#000000'},
    ],
  },
  SSD: {
    code: 'SSD',
    base: {
      type: 'H_BANDS',
      colors: ['#000000', '#FFFFFF', '#DA121A', '#FFFFFF', '#078930'],
      weights: [6, 1, 6, 1, 6],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#0F47AF'},
      {type: 'STAR', cx: 8.8, cy: 20, r: 4.5, rotationDeg: -18, color: '#FCDD09'},
    ],
  },
  CHA: {
    code: 'CHA',
    base: {type: 'V_BANDS', colors: ['#002664', '#FECB00', '#C60C30']},
  },
  STP: {
    code: 'STP',
    base: {
      type: 'H_BANDS',
      colors: ['#12AD2B', '#FFCE00', '#12AD2B'],
      weights: [2, 3, 2],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 20, color: '#D21034'},
      {type: 'STAR', cx: 30, cy: 20, r: 4.2, color: '#000000'},
      {type: 'STAR', cx: 44, cy: 20, r: 4.2, color: '#000000'},
    ],
  },
  DJI: {
    code: 'DJI',
    base: {type: 'H_BANDS', colors: ['#6AB2E7', '#12AD2B']},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#FFFFFF'},
      {type: 'STAR', cx: 9, cy: 20, r: 4.5, color: '#D7141A'},
    ],
  },
  SOM: {
    code: 'SOM',
    base: {type: 'SOLID', color: '#4189DD'},
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 10.2, color: '#FFFFFF'}],
  },
  SEY: {
    code: 'SEY',
    base: {
      type: 'RAYS_BL',
      colors: ['#003F87', '#FCD856', '#D62828', '#FFFFFF', '#007A3D'],
    },
  },
  ERI: {
    code: 'ERI',
    base: {type: 'H_BANDS', colors: ['#12AD2B', '#4189DD']},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 58, color: '#EA0437'},
      {type: 'CIRCLE', cx: 14, cy: 20, r: 6.2, color: '#EA0437', strokeColor: '#FFC726', strokeWidth: 1.8},
    ],
  },

  // ==================== CONCACAF • NORTH, CENTRAL AMERICA & CARIBBEAN (35 Nations) ====================
  USA: {
    code: 'USA',
    base: {
      type: 'H_BANDS',
      colors: [
        '#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234',
        '#FFFFFF', '#B22234', '#FFFFFF', '#B22234', '#FFFFFF', '#B22234',
      ],
    },
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 26, h: 21.6, color: '#3C3B6E'},
      {type: 'USA_STARS', w: 26, h: 21.6},
    ],
  },
  MEX: {
    code: 'MEX',
    base: {type: 'V_BANDS', colors: ['#006847', '#FFFFFF', '#CE1126']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 5.5, fill: '#8B5A2B', accent: '#006847'},
    ],
  },
  CAN: {
    code: 'CAN',
    base: {type: 'V_BANDS', colors: ['#FF0000', '#FFFFFF', '#FF0000'], weights: [1, 2, 1]},
    overlays: [{type: 'MAPLE_LEAF', cx: 30, cy: 20, scale: 1, color: '#FF0000'}],
  },
  CRC: {
    code: 'CRC',
    base: {
      type: 'H_BANDS',
      colors: ['#002B7F', '#FFFFFF', '#CE1126', '#FFFFFF', '#002B7F'],
      weights: [1, 1, 2, 1, 1],
    },
    overlays: [
      {type: 'HERALDIC_CREST', cx: 19, cy: 20, r: 4.5, fill: '#FFFFFF', accent: '#002B7F'},
    ],
  },
  PAN: {
    code: 'PAN',
    base: {
      type: 'QUARTERS',
      c1: '#FFFFFF',
      c2: '#DA121A',
      c3: '#072357',
      c4: '#FFFFFF',
    },
    overlays: [
      {type: 'STAR', cx: 15, cy: 10, r: 4.5, color: '#072357'},
      {type: 'STAR', cx: 45, cy: 30, r: 4.5, color: '#DA121A'},
    ],
  },
  JAM: {
    code: 'JAM',
    base: {
      type: 'SALTIRE',
      bg: '#009B3A',
      topBottom: '#009B3A',
      leftRight: '#000000',
      saltire: '#FED100',
      thickness: 6.5,
    },
  },
  HON: {
    code: 'HON',
    base: {type: 'H_BANDS', colors: ['#00BCE4', '#FFFFFF', '#00BCE4']},
    overlays: [
      {type: 'STAR', cx: 30, cy: 20, r: 1.9, color: '#00BCE4'},
      {type: 'STAR', cx: 22.5, cy: 16.5, r: 1.9, color: '#00BCE4'},
      {type: 'STAR', cx: 37.5, cy: 16.5, r: 1.9, color: '#00BCE4'},
      {type: 'STAR', cx: 22.5, cy: 23.5, r: 1.9, color: '#00BCE4'},
      {type: 'STAR', cx: 37.5, cy: 23.5, r: 1.9, color: '#00BCE4'},
    ],
  },
  SLV: {
    code: 'SLV',
    base: {type: 'H_BANDS', colors: ['#0F47AF', '#FFFFFF', '#0F47AF']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 4.2, fill: '#FACC15', accent: '#007A3D'},
    ],
  },
  GUA: {
    code: 'GUA',
    base: {type: 'V_BANDS', colors: ['#4997D0', '#FFFFFF', '#4997D0']},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 4.8, fill: '#16A34A', accent: '#FACC15'},
    ],
  },
  TRI: {
    code: 'TRI',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#CE1126',
      bottomColor: '#CE1126',
      bandColor: '#000000',
      fimbriationColor: '#FFFFFF',
      dir: 'TL_BR',
    },
  },
  HAI: {
    code: 'HAI',
    base: {type: 'H_BANDS', colors: ['#00209F', '#D21034']},
    overlays: [
      {type: 'RECT', x: 24, y: 15, w: 12, h: 10, color: '#FFFFFF'},
      {type: 'CEDAR', cx: 30, cy: 20, scale: 0.65, color: '#007A3D'},
    ],
  },
  CUW: {
    code: 'CUW',
    base: {
      type: 'H_BANDS',
      colors: ['#002B7F', '#F9E814', '#002B7F'],
      weights: [5, 1, 2],
    },
    overlays: [
      {type: 'STAR', cx: 8, cy: 7, r: 2.5, color: '#FFFFFF'},
      {type: 'STAR', cx: 16, cy: 12, r: 3.6, color: '#FFFFFF'},
    ],
  },
  SUR: {
    code: 'SUR',
    base: {
      type: 'H_BANDS',
      colors: ['#377E3F', '#FFFFFF', '#B40A2D', '#FFFFFF', '#377E3F'],
      weights: [2, 1, 4, 1, 2],
    },
    overlays: [{type: 'STAR', cx: 30, cy: 20, r: 6.2, color: '#ECC81D'}],
  },
  DOM: {
    code: 'DOM',
    base: {
      type: 'QUARTERS',
      c1: '#002D62',
      c2: '#CE1126',
      c3: '#CE1126',
      c4: '#002D62',
    },
    overlays: [
      {type: 'RECT', x: 26, y: 0, w: 8, h: 40, color: '#FFFFFF'},
      {type: 'RECT', x: 0, y: 16, w: 60, h: 8, color: '#FFFFFF'},
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 3.6, fill: '#002D62', accent: '#CE1126'},
    ],
  },
  CUB: {
    code: 'CUB',
    base: {
      type: 'H_BANDS',
      colors: ['#002A8F', '#FFFFFF', '#002A8F', '#FFFFFF', '#002A8F'],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#CB1515'},
      {type: 'STAR', cx: 8.8, cy: 20, r: 4.5, color: '#FFFFFF'},
    ],
  },
  NCA: {
    code: 'NCA',
    base: {type: 'H_BANDS', colors: ['#0067C6', '#FFFFFF', '#0067C6']},
    overlays: [
      {type: 'POLYGON', points: [[26, 23], [30, 16], [34, 23]], color: '#38BDF8', strokeColor: '#FACC15', strokeWidth: 1},
    ],
  },
  GUY: {
    code: 'GUY',
    base: {type: 'SOLID', color: '#009E49'},
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 58, color: '#FCD116', fimbriationColor: '#FFFFFF'},
      {type: 'HOIST_TRIANGLE', tipX: 28, color: '#CE1126', fimbriationColor: '#000000'},
    ],
  },
  ATG: {
    code: 'ATG',
    base: {type: 'SOLID', color: '#CE1126'},
    overlays: [
      {type: 'POLYGON', points: [[0, 0], [60, 0], [30, 40]], color: '#000000'},
      {type: 'POLYGON', points: [[11, 15], [49, 15], [30, 40]], color: '#0072C6'},
      {type: 'POLYGON', points: [[18, 24], [42, 24], [30, 40]], color: '#FFFFFF'},
      {type: 'SUN', cx: 30, cy: 15, r: 5.5, rayLen: 3.5, rays: 12, color: '#FCD116'},
      {type: 'RECT', x: 11, y: 15, w: 38, h: 9, color: '#0072C6'},
      {type: 'POLYGON', points: [[0, 0], [0, 40], [30, 40]], color: '#CE1126'},
      {type: 'POLYGON', points: [[60, 0], [60, 40], [30, 40]], color: '#CE1126'},
    ],
  },
  SKN: {
    code: 'SKN',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#009E49',
      bottomColor: '#CE1126',
      bandColor: '#000000',
      fimbriationColor: '#FCD116',
      dir: 'BL_TR',
    },
    overlays: [
      {type: 'STAR', cx: 21, cy: 25, r: 3.8, rotationDeg: -33, color: '#FFFFFF'},
      {type: 'STAR', cx: 39, cy: 15, r: 3.8, rotationDeg: -33, color: '#FFFFFF'},
    ],
  },
  LCA: {
    code: 'LCA',
    base: {type: 'SOLID', color: '#66CCFF'},
    overlays: [
      {
        type: 'POLYGON',
        points: [[18, 35], [30, 6], [42, 35]],
        color: '#000000',
        strokeColor: '#FFFFFF',
        strokeWidth: 2,
      },
      {type: 'POLYGON', points: [[18, 35], [30, 21], [42, 35]], color: '#FCD116'},
    ],
  },
  VIN: {
    code: 'VIN',
    base: {
      type: 'V_BANDS',
      colors: ['#0072C6', '#FCD116', '#009E60'],
      weights: [1, 2, 1],
    },
    overlays: [
      {type: 'POLYGON', points: [[26, 17], [28.5, 22], [26, 27], [23.5, 22]], color: '#009E60'},
      {type: 'POLYGON', points: [[34, 17], [36.5, 22], [34, 27], [31.5, 22]], color: '#009E60'},
      {type: 'POLYGON', points: [[30, 24], [32.5, 29], [30, 34], [27.5, 29]], color: '#009E60'},
    ],
  },
  GRN: {
    code: 'GRN',
    base: {type: 'SOLID', color: '#CE1126'},
    overlays: [
      {type: 'POLYGON', points: [[6, 6], [54, 6], [30, 20]], color: '#FCD116'},
      {type: 'POLYGON', points: [[6, 34], [54, 34], [30, 20]], color: '#FCD116'},
      {type: 'POLYGON', points: [[6, 6], [6, 34], [30, 20]], color: '#007A5E'},
      {type: 'POLYGON', points: [[54, 6], [54, 34], [30, 20]], color: '#007A5E'},
      {type: 'CIRCLE', cx: 30, cy: 20, r: 4.8, color: '#CE1126'},
      {type: 'STAR', cx: 30, cy: 20, r: 4.0, color: '#FCD116'},
    ],
  },
  BRB: {
    code: 'BRB',
    base: {type: 'V_BANDS', colors: ['#00267F', '#FFC726', '#00267F']},
    overlays: [{type: 'TRIDENT', cx: 30, cy: 20, scale: 1, color: '#000000'}],
  },
  BER: {
    code: 'BER',
    base: {type: 'SOLID', color: '#CF142B'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 6.5, fill: '#FFFFFF', accent: '#16A34A'},
    ],
  },
  BLZ: {
    code: 'BLZ',
    base: {
      type: 'H_BANDS',
      colors: ['#D90F19', '#171696', '#D90F19'],
      weights: [1, 8, 1],
    },
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 9.5, color: '#FFFFFF', strokeColor: '#007A3D', strokeWidth: 1.5},
      {type: 'CEDAR', cx: 30, cy: 20, scale: 0.7, color: '#007A3D'},
    ],
  },
  BAH: {
    code: 'BAH',
    base: {type: 'H_BANDS', colors: ['#00778B', '#FFC72C', '#00778B']},
    overlays: [{type: 'HOIST_TRIANGLE', tipX: 25, color: '#000000'}],
  },
  DMA: {
    code: 'DMA',
    base: {
      type: 'CENTER_CROSS',
      bg: '#006B3F',
      outerCross: '#FCD116',
      cross: '#000000',
      thickness: 4.5,
    },
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 8.5, color: '#D41C30'},
      {type: 'STAR', cx: 30, cy: 20, r: 4.2, color: '#7E22CE'},
    ],
  },
  MSR: {
    code: 'MSR',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 6.5, fill: '#38BDF8', accent: '#16A34A'},
    ],
  },
  PUR: {
    code: 'PUR',
    base: {
      type: 'H_BANDS',
      colors: ['#ED0000', '#FFFFFF', '#ED0000', '#FFFFFF', '#ED0000'],
    },
    overlays: [
      {type: 'HOIST_TRIANGLE', tipX: 26, color: '#0050F0'},
      {type: 'STAR', cx: 8.8, cy: 20, r: 4.5, color: '#FFFFFF'},
    ],
  },
  ARU: {
    code: 'ARU',
    base: {
      type: 'H_BANDS',
      colors: ['#418FDE', '#F7D417', '#418FDE', '#F7D417', '#418FDE'],
      weights: [12, 1, 1, 1, 3],
    },
    overlays: [
      {
        type: 'STAR',
        cx: 10,
        cy: 9.5,
        r: 4.5,
        points: 4,
        color: '#EF3340',
        strokeColor: '#FFFFFF',
      },
    ],
  },
  CAY: {
    code: 'CAY',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'CIRCLE', cx: 45, cy: 22, r: 7, color: '#FFFFFF'},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 5.5, fill: '#0284C7', accent: '#CE1126'},
    ],
  },
  VIR: {
    code: 'VIR',
    base: {type: 'SOLID', color: '#FFFFFF'},
    overlays: [
      {type: 'HERALDIC_CREST', cx: 30, cy: 20, r: 9, fill: '#FACC15', accent: '#0284C7'},
    ],
  },
  VGB: {
    code: 'VGB',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 6.5, fill: '#15803D', accent: '#FACC15'},
    ],
  },
  TCA: {
    code: 'TCA',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 6.5, fill: '#FACC15', accent: '#EC4899'},
    ],
  },
  AIA: {
    code: 'AIA',
    base: {type: 'SOLID', color: '#012169'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 22, r: 6.5, fill: '#FFFFFF', accent: '#F97316'},
    ],
  },

  // ==================== OFC • OCEANIA & PACIFIC ISLANDS (13 Nations) ====================
  NZL: {
    code: 'NZL',
    base: {type: 'SOLID', color: '#00247D'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'STAR', cx: 45, cy: 8.5, r: 2.5, color: '#CC142B', strokeColor: '#FFFFFF'},
      {type: 'STAR', cx: 39, cy: 17.5, r: 2.5, color: '#CC142B', strokeColor: '#FFFFFF'},
      {type: 'STAR', cx: 51, cy: 16.5, r: 2.3, color: '#CC142B', strokeColor: '#FFFFFF'},
      {type: 'STAR', cx: 45, cy: 31, r: 2.8, color: '#CC142B', strokeColor: '#FFFFFF'},
    ],
  },
  FIJ: {
    code: 'FIJ',
    base: {type: 'SOLID', color: '#68BFE5'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'HERALDIC_CREST', cx: 45, cy: 21, r: 7, fill: '#FFFFFF', accent: '#CE1126'},
    ],
  },
  PNG: {
    code: 'PNG',
    base: {
      type: 'DIAGONAL_SPLIT',
      topColor: '#CE1126',
      bottomColor: '#000000',
      dir: 'TL_BR',
    },
    overlays: [
      {type: 'STAR', cx: 14, cy: 20, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 9, cy: 25, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 19, cy: 25, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 14, cy: 33, r: 2.4, color: '#FFFFFF'},
      {type: 'POLYGON', points: [[38, 12], [47, 7], [44, 15], [51, 18], [41, 17]], color: '#FCD116'},
    ],
  },
  SOL: {
    code: 'SOL',
    base: {
      type: 'DIAGONAL_BAND',
      topColor: '#0051BA',
      bottomColor: '#215B33',
      bandColor: '#FCD116',
      dir: 'BL_TR',
    },
    overlays: [
      {type: 'STAR', cx: 6, cy: 5, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 16, cy: 5, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 11, cy: 10, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 6, cy: 15, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 16, cy: 15, r: 2.1, color: '#FFFFFF'},
    ],
  },
  NCL: {
    code: 'NCL',
    base: {type: 'H_BANDS', colors: ['#0035AD', '#ED4135', '#009543']},
    overlays: [
      {type: 'CIRCLE', cx: 20, cy: 20, r: 7.5, color: '#FAE600', strokeColor: '#000000', strokeWidth: 1},
      {type: 'RECT', x: 19, y: 13, w: 2, h: 14, color: '#000000'},
    ],
  },
  TAH: {
    code: 'TAH',
    base: {
      type: 'H_BANDS',
      colors: ['#CE1126', '#FFFFFF', '#CE1126'],
      weights: [1, 2, 1],
    },
    overlays: [
      {type: 'CIRCLE', cx: 30, cy: 20, r: 6.5, color: '#FACC15', strokeColor: '#CE1126', strokeWidth: 1},
      {type: 'RECT', x: 24, y: 22, w: 12, h: 3.5, color: '#0284C7'},
    ],
  },
  VAN: {
    code: 'VAN',
    base: {type: 'VANUATU'},
  },
  SAM: {
    code: 'SAM',
    base: {type: 'SOLID', color: '#CE1126'},
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 30, h: 20, color: '#002B7F'},
      {type: 'STAR', cx: 15, cy: 4.5, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 9.5, cy: 9.5, r: 2.1, color: '#FFFFFF'},
      {type: 'STAR', cx: 20.5, cy: 9, r: 2.0, color: '#FFFFFF'},
      {type: 'STAR', cx: 17.5, cy: 12.5, r: 1.3, color: '#FFFFFF'},
      {type: 'STAR', cx: 15, cy: 16.5, r: 2.4, color: '#FFFFFF'},
    ],
  },
  ASA: {
    code: 'ASA',
    base: {type: 'SOLID', color: '#002868'},
    overlays: [
      {
        type: 'POLYGON',
        points: [[60, 0], [0, 20], [60, 40]],
        color: '#FFFFFF',
        strokeColor: '#BF0A30',
        strokeWidth: 3.2,
      },
      {type: 'POLYGON', points: [[40, 18], [52, 14], [48, 22], [55, 24], [42, 23]], color: '#8B4513'},
    ],
  },
  TGA: {
    code: 'TGA',
    base: {type: 'SOLID', color: '#C10000'},
    overlays: [
      {type: 'RECT', x: 0, y: 0, w: 26, h: 20, color: '#FFFFFF'},
      {type: 'RECT', x: 10.5, y: 4, w: 5, h: 12, color: '#C10000'},
      {type: 'RECT', x: 7, y: 7.5, w: 12, h: 5, color: '#C10000'},
    ],
  },
  COK: {
    code: 'COK',
    base: {type: 'SOLID', color: '#00247D'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      ...buildStarArc(45, 20, 9.2, 15, 0, 336, 1.25, '#FFFFFF'),
    ],
  },
  TUV: {
    code: 'TUV',
    base: {type: 'SOLID', color: '#5B97B1'},
    overlays: [
      {type: 'UNION_JACK', x: 0, y: 0, w: 30, h: 20},
      {type: 'STAR', cx: 36, cy: 31, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 42, cy: 25, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 43, cy: 17, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 48, cy: 30, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 49, cy: 13, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 53, cy: 22, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 55, cy: 9, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 56, cy: 33, r: 1.8, color: '#FFCE00'},
      {type: 'STAR', cx: 57, cy: 17, r: 1.8, color: '#FFCE00'},
    ],
  },
  KIR: {
    code: 'KIR',
    base: {
      type: 'H_BANDS',
      colors: ['#CE1126', '#FFFFFF', '#003F87', '#FFFFFF', '#003F87', '#FFFFFF', '#003F87'],
      weights: [10, 1, 2, 1, 2, 1, 2],
    },
    overlays: [
      {type: 'SUN', cx: 30, cy: 20, r: 6.5, rayLen: 3.5, rays: 16, color: '#FCD116'},
      {type: 'POLYGON', points: [[22, 7], [30, 5], [38, 7], [30, 8.5]], color: '#FCD116'},
      {type: 'RECT', x: 0, y: 21, w: 60, h: 19, color: '#003F87'},
      {type: 'RECT', x: 0, y: 23.5, w: 60, h: 2.5, color: '#FFFFFF'},
      {type: 'RECT', x: 0, y: 29, w: 60, h: 2.5, color: '#FFFFFF'},
      {type: 'RECT', x: 0, y: 34.5, w: 60, h: 2.5, color: '#FFFFFF'},
    ],
  },
};

// Map ISO-2, Language Codes, Country Names & Club Codes to canonical 3-letter World codes
const ALIAS_TO_CANONICAL_CODE: Record<string, string> = {
  // 22 Language codes
  EN: 'GBR',
  GB: 'GBR',
  UK: 'GBR',
  VI: 'VIE',
  VN: 'VIE',
  ES: 'ESP',
  PT: 'BRA',
  FR: 'FRA',
  DE: 'GER',
  IT: 'ITA',
  JA: 'JPN',
  JP: 'JPN',
  KO: 'KOR',
  KR: 'KOR',
  ZH: 'CHN',
  CN: 'CHN',
  AR: 'KSA',
  SA: 'KSA',
  HI: 'IND',
  IN: 'IND',
  RU: 'RUS',
  TR: 'TUR',
  ID: 'IDN',
  TH: 'THA',
  PL: 'POL',
  NL: 'NED',
  SV: 'SWE',
  SE: 'SWE',
  EL: 'GRE',
  GR: 'GRE',
  SW: 'KEN',
  KE: 'KEN',
  TL: 'PHI',
  PH: 'PHI',
  // UK Home Nation ISO subdivisions & common aliases
  'GB-ENG': 'ENG',
  'GB-SCT': 'SCO',
  'GB-WLS': 'WAL',
  'GB-NIR': 'NIR',
  BR: 'BRA',
  US: 'USA',
  MX: 'MEX',
  CA: 'CAN',
  UY: 'URU',
  CO: 'COL',
  HR: 'CRO',
  MA: 'MAR',
  NG: 'NGA',
  SN: 'SEN',
  EG: 'EGY',
  CM: 'CMR',
  GH: 'GHA',
  ZA: 'RSA',
  AU: 'AUS',
  NZ: 'NZL',
  MY: 'MAS',
  SG: 'SGP',
  CH: 'SUI',
  AT: 'AUT',
  DK: 'DEN',
  NO: 'NOR',
  IE: 'IRL',
  PT_POR: 'POR',
  // Common Country Names
  VIETNAM: 'VIE',
  ENGLAND: 'ENG',
  SCOTLAND: 'SCO',
  WALES: 'WAL',
  'NORTHERN IRELAND': 'NIR',
  'UNITED KINGDOM': 'GBR',
  JAPAN: 'JPN',
  'SOUTH KOREA': 'KOR',
  BRAZIL: 'BRA',
  ARGENTINA: 'ARG',
  FRANCE: 'FRA',
  GERMANY: 'GER',
  SPAIN: 'ESP',
  ITALY: 'ITA',
  PORTUGAL: 'POR',
  NETHERLANDS: 'NED',
  BELGIUM: 'BEL',
  CROATIA: 'CRO',
  MOROCCO: 'MAR',
  'SAUDI ARABIA': 'KSA',
  INDIA: 'IND',
  INDONESIA: 'IDN',
  THAILAND: 'THA',
  CHINA: 'CHN',
  MALAYSIA: 'MAS',
  SINGAPORE: 'SGP',
  PHILIPPINES: 'PHI',
  AUSTRALIA: 'AUS',
  'NEW ZEALAND': 'NZL',
  'UNITED STATES': 'USA',
  MEXICO: 'MEX',
  CANADA: 'CAN',
  URUGUAY: 'URU',
  COLOMBIA: 'COL',
  NIGERIA: 'NGA',
  SENEGAL: 'SEN',
  EGYPT: 'EGY',
  CAMEROON: 'CMR',
  GHANA: 'GHA',
  'SOUTH AFRICA': 'RSA',
};

/**
 * Decodes Unicode Regional Indicator flag emojis (e.g. "🇻🇳" -> "VN") if passed as fallback.
 */
function decodeFlagEmojiToIso2(emoji?: string): string | null {
  if (!emoji) return null;
  const cps = Array.from(emoji).map((ch) => ch.codePointAt(0) || 0);
  // Check subdivision tags for England, Scotland, Wales
  if (emoji.includes('\u{E0065}\u{E006E}\u{E0067}')) return 'ENG';
  if (emoji.includes('\u{E0073}\u{E0063}\u{E0074}')) return 'SCO';
  if (emoji.includes('\u{E0077}\u{E006C}\u{E0073}')) return 'WAL';
  if (
    cps.length >= 2 &&
    cps[0] >= 0x1f1e6 &&
    cps[0] <= 0x1f1ff &&
    cps[1] >= 0x1f1e6 &&
    cps[1] <= 0x1f1ff
  ) {
    const c1 = String.fromCharCode(65 + (cps[0] - 0x1f1e6));
    const c2 = String.fromCharCode(65 + (cps[1] - 0x1f1e6));
    return `${c1}${c2}`;
  }
  return null;
}

export function resolveCountryFlagSpec(
  countryCodeOrName?: string,
  flagEmoji?: string,
): CountryFlagDefinition {
  const cleaned = (countryCodeOrName || '').trim().toUpperCase();
  if (cleaned && COUNTRY_FLAG_SPECS[cleaned]) {
    return COUNTRY_FLAG_SPECS[cleaned];
  }
  if (cleaned && ALIAS_TO_CANONICAL_CODE[cleaned]) {
    const mapped = ALIAS_TO_CANONICAL_CODE[cleaned];
    if (COUNTRY_FLAG_SPECS[mapped]) {
      return COUNTRY_FLAG_SPECS[mapped];
    }
  }
  const fromEmoji = decodeFlagEmojiToIso2(flagEmoji || countryCodeOrName);
  if (fromEmoji) {
    if (COUNTRY_FLAG_SPECS[fromEmoji]) return COUNTRY_FLAG_SPECS[fromEmoji];
    const mappedEmoji = ALIAS_TO_CANONICAL_CODE[fromEmoji];
    if (mappedEmoji && COUNTRY_FLAG_SPECS[mappedEmoji]) {
      return COUNTRY_FLAG_SPECS[mappedEmoji];
    }
  }
  return COUNTRY_FLAG_SPECS.VIE;
}

function buildStarPolygonPoints(
  cx: number,
  cy: number,
  outerR: number,
  points = 5,
  innerRatio = 0.382,
  rotationDeg = 0,
): Array<[number, number]> {
  const coords: Array<[number, number]> = [];
  const innerR = outerR * innerRatio;
  const baseRot = ((rotationDeg - 90) * Math.PI) / 180;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const ang = baseRot + (i * Math.PI) / points;
    coords.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]);
  }
  return coords;
}

function pointsToSvgAttr(pts: Array<[number, number]>): string {
  return pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

/**
 * Renders the pure vector contents of any CountryFlagDefinition inside a 0..60 x 0..40 SVG group.
 */
export function renderCountryFlagSvgContent(spec: CountryFlagDefinition) {
  const b = spec.base;
  const baseNodes: React.ReactNode[] = [];

  if (b.type === 'SOLID') {
    baseNodes.push(<rect key="bg" x="0" y="0" width="60" height="40" fill={b.color} />);
  } else if (b.type === 'H_BANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curY = 0;
    b.colors.forEach((col, i) => {
      const h = (weights[i] / total) * 40;
      baseNodes.push(
        <rect
          key={`hb-${i}`}
          x="0"
          y={curY - 0.15}
          width="60"
          height={h + 0.3}
          fill={col}
        />,
      );
      curY += h;
    });
  } else if (b.type === 'V_BANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curX = 0;
    b.colors.forEach((col, i) => {
      const w = (weights[i] / total) * 60;
      baseNodes.push(
        <rect
          key={`vb-${i}`}
          x={curX - 0.15}
          y="0"
          width={w + 0.3}
          height="40"
          fill={col}
        />,
      );
      curX += w;
    });
  } else if (b.type === 'HOIST_AND_HBANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curY = 0;
    b.colors.forEach((col, i) => {
      const h = (weights[i] / total) * 40;
      baseNodes.push(
        <rect
          key={`hhb-${i}`}
          x={b.hoistWidth - 0.2}
          y={curY - 0.15}
          width={60 - b.hoistWidth + 0.2}
          height={h + 0.3}
          fill={col}
        />,
      );
      curY += h;
    });
    baseNodes.push(
      <rect key="hoist" x="0" y="0" width={b.hoistWidth} height="40" fill={b.hoistColor} />,
    );
  } else if (b.type === 'QUARTERS') {
    baseNodes.push(
      <g key="q">
        <rect x="0" y="0" width="30.2" height="20.2" fill={b.c1} />
        <rect x="29.8" y="0" width="30.2" height="20.2" fill={b.c2} />
        <rect x="0" y="19.8" width="30.2" height="20.2" fill={b.c3} />
        <rect x="29.8" y="19.8" width="30.2" height="20.2" fill={b.c4} />
      </g>,
    );
  } else if (b.type === 'NORDIC_CROSS') {
    baseNodes.push(
      <g key="nc">
        <rect x="0" y="0" width="60" height="40" fill={b.bg} />
        {b.outerCross && (
          <>
            <rect x="16" y="0" width="10" height="40" fill={b.outerCross} />
            <rect x="0" y="15" width="60" height="10" fill={b.outerCross} />
          </>
        )}
        <rect x="18" y="0" width="6" height="40" fill={b.cross} />
        <rect x="0" y="17" width="60" height="6" fill={b.cross} />
      </g>,
    );
  } else if (b.type === 'CENTER_CROSS') {
    const th = b.thickness || 8;
    if (b.equilateral) {
      baseNodes.push(
        <g key="cc-eq">
          <rect x="0" y="0" width="60" height="40" fill={b.bg} />
          <rect x="26" y="8" width="8" height="24" fill={b.cross} />
          <rect x="18" y="16" width="24" height="8" fill={b.cross} />
        </g>,
      );
    } else {
      baseNodes.push(
        <g key="cc">
          <rect x="0" y="0" width="60" height="40" fill={b.bg} />
          {b.outerCross && (
            <>
              <rect x={30 - (th + 4) / 2} y="0" width={th + 4} height="40" fill={b.outerCross} />
              <rect x="0" y={20 - (th + 4) / 2} width="60" height={th + 4} fill={b.outerCross} />
            </>
          )}
          <rect x={30 - th / 2} y="0" width={th} height="40" fill={b.cross} />
          <rect x="0" y={20 - th / 2} width="60" height={th} fill={b.cross} />
        </g>,
      );
    }
  } else if (b.type === 'SALTIRE') {
    const th = b.thickness || 7;
    baseNodes.push(
      <g key="salt">
        <rect x="0" y="0" width="60" height="40" fill={b.bg} />
        {b.topBottom && (
          <>
            <polygon points="0,0 60,0 30,20" fill={b.topBottom} />
            <polygon points="0,40 60,40 30,20" fill={b.topBottom} />
          </>
        )}
        {b.leftRight && (
          <>
            <polygon points="0,0 0,40 30,20" fill={b.leftRight} />
            <polygon points="60,0 60,40 30,20" fill={b.leftRight} />
          </>
        )}
        {b.outerSaltire && (
          <path
            d="M0,0 L60,40 M60,0 L0,40"
            stroke={b.outerSaltire}
            strokeWidth={th + 4}
          />
        )}
        <path d="M0,0 L60,40 M60,0 L0,40" stroke={b.saltire} strokeWidth={th} />
      </g>,
    );
  } else if (b.type === 'DIAGONAL_SPLIT') {
    if (b.dir === 'BL_TR') {
      baseNodes.push(
        <g key="ds1">
          <polygon points="0,0 60,0 0,40" fill={b.topColor} />
          <polygon points="60,0 60,40 0,40" fill={b.bottomColor} />
        </g>,
      );
    } else {
      baseNodes.push(
        <g key="ds2">
          <polygon points="0,0 60,0 60,40" fill={b.topColor} />
          <polygon points="0,0 60,40 0,40" fill={b.bottomColor} />
        </g>,
      );
    }
  } else if (b.type === 'DIAGONAL_BAND') {
    const linePath = b.dir === 'BL_TR' ? 'M-4,42.6 L64,-2.6' : 'M-4,-2.6 L64,42.6';
    baseNodes.push(
      <g key="db">
        {b.dir === 'BL_TR' ? (
          <>
            <polygon points="0,0 60,0 0,40" fill={b.topColor} />
            <polygon points="60,0 60,40 0,40" fill={b.bottomColor} />
          </>
        ) : (
          <>
            <polygon points="0,0 60,0 60,40" fill={b.topColor} />
            <polygon points="0,0 60,40 0,40" fill={b.bottomColor} />
          </>
        )}
        {b.fimbriationColor && (
          <path d={linePath} stroke={b.fimbriationColor} strokeWidth="13.5" />
        )}
        <path d={linePath} stroke={b.bandColor} strokeWidth="9" />
      </g>,
    );
  } else if (b.type === 'RAYS_BL') {
    baseNodes.push(
      <g key="sey">
        <polygon points="0,40 0,0 20,0" fill={b.colors[0]} />
        <polygon points="0,40 20,0 40,0" fill={b.colors[1]} />
        <polygon points="0,40 40,0 60,0 60,13.3" fill={b.colors[2]} />
        <polygon points="0,40 60,13.3 60,26.7" fill={b.colors[3]} />
        <polygon points="0,40 60,26.7 60,40" fill={b.colors[4]} />
      </g>,
    );
  } else if (b.type === 'SOUTH_AFRICA') {
    baseNodes.push(
      <g key="rsa">
        <rect x="0" y="0" width="60" height="20" fill="#E03C31" />
        <rect x="0" y="20" width="60" height="20" fill="#001489" />
        <path d="M0,0 L24,20 L0,40 M24,20 L60,20" fill="none" stroke="#FFFFFF" strokeWidth="13.5" />
        <polygon points="0,4 19,20 0,36" fill="#FFB81C" />
        <polygon points="0,8 14.5,20 0,32" fill="#000000" />
        <path d="M0,0 L24,20 L0,40 M24,20 L60,20" fill="none" stroke="#007749" strokeWidth="8.2" />
      </g>,
    );
  } else if (b.type === 'VANUATU') {
    baseNodes.push(
      <g key="van">
        <rect x="0" y="0" width="60" height="20" fill="#D21034" />
        <rect x="0" y="20" width="60" height="20" fill="#009543" />
        <polygon points="0,0 24,20 0,40" fill="#000000" />
        <path d="M0,0 L24,20 L0,40 M24,20 L60,20" fill="none" stroke="#000000" strokeWidth="8.5" />
        <path d="M0,0 L24,20 L0,40 M24,20 L60,20" fill="none" stroke="#FDCE12" strokeWidth="3.2" />
        <circle cx="8.5" cy="20" r="4.2" fill="none" stroke="#FDCE12" strokeWidth="1.6" />
      </g>,
    );
  } else if (b.type === 'NEPAL') {
    baseNodes.push(
      <g key="nep">
        <rect x="0" y="0" width="60" height="40" fill="#0F172A" />
        <polygon
          points="14,3 44,19 24,19 46,37 14,37"
          fill="#DC143C"
          stroke="#003893"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="14" r="3.2" fill="#FFFFFF" />
        <circle cx="23" cy="29.5" r="3.8" fill="#FFFFFF" />
      </g>,
    );
  }

  const overlayNodes = (spec.overlays || []).map((ov, idx) => {
    const k = `ov-${idx}`;
    if (ov.type === 'UNION_JACK') {
      return (
        <g
          key={k}
          transform={`translate(${ov.x},${ov.y}) scale(${ov.w / 60},${ov.h / 40})`}>
          <rect x="0" y="0" width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7.5" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3.8" />
          <rect x="24" y="0" width="12" height="40" fill="#FFFFFF" />
          <rect x="0" y="14" width="60" height="12" fill="#FFFFFF" />
          <rect x="26.4" y="0" width="7.2" height="40" fill="#C8102E" />
          <rect x="0" y="16.4" width="60" height="7.2" fill="#C8102E" />
        </g>
      );
    }
    if (ov.type === 'RECT') {
      return <rect key={k} x={ov.x} y={ov.y} width={ov.w} height={ov.h} fill={ov.color} />;
    }
    if (ov.type === 'HOIST_TRIANGLE') {
      return (
        <g key={k}>
          {ov.fimbriationColor && (
            <polygon
              points={`0,-1.5 ${ov.tipX + 2.5},20 0,41.5`}
              fill={ov.fimbriationColor}
            />
          )}
          <polygon points={`0,0 ${ov.tipX},20 0,40`} fill={ov.color} />
        </g>
      );
    }
    if (ov.type === 'HOIST_TRAPEZOID') {
      return (
        <polygon
          key={k}
          points={`0,0 ${ov.tipX},${ov.topY} ${ov.tipX},${ov.botY} 0,40`}
          fill={ov.color}
        />
      );
    }
    if (ov.type === 'SERRATED_HOIST') {
      const pts: Array<[number, number]> = [[60, 0], [ov.whiteWidth, 0]];
      const stepH = 40 / ov.teeth;
      for (let t = 0; t < ov.teeth; t++) {
        pts.push([ov.whiteWidth + ov.toothDepth, (t + 0.5) * stepH]);
        pts.push([ov.whiteWidth, (t + 1) * stepH]);
      }
      pts.push([60, 40]);
      return <polygon key={k} points={pointsToSvgAttr(pts)} fill={ov.rightColor} />;
    }
    if (ov.type === 'POLYGON') {
      return (
        <polygon
          key={k}
          points={pointsToSvgAttr(ov.points)}
          fill={ov.color}
          stroke={ov.strokeColor || 'none'}
          strokeWidth={ov.strokeWidth || 0}
        />
      );
    }
    if (ov.type === 'CIRCLE') {
      return (
        <circle
          key={k}
          cx={ov.cx}
          cy={ov.cy}
          r={Math.max(0.5, ov.r)}
          fill={ov.color}
          stroke={ov.strokeColor || 'none'}
          strokeWidth={ov.strokeWidth || 0}
        />
      );
    }
    if (ov.type === 'STAR') {
      if (ov.hollowPentagram && (ov.points || 5) === 6) {
        // Star of David (two interlaced equilateral triangles)
        const r = ov.r;
        const t1: Array<[number, number]> = [
          [ov.cx, ov.cy - r],
          [ov.cx + r * 0.866, ov.cy + r * 0.5],
          [ov.cx - r * 0.866, ov.cy + r * 0.5],
        ];
        const t2: Array<[number, number]> = [
          [ov.cx, ov.cy + r],
          [ov.cx + r * 0.866, ov.cy - r * 0.5],
          [ov.cx - r * 0.866, ov.cy - r * 0.5],
        ];
        return (
          <g key={k} fill="none" stroke={ov.color} strokeWidth="1.6">
            <polygon points={pointsToSvgAttr(t1)} />
            <polygon points={pointsToSvgAttr(t2)} />
          </g>
        );
      }
      if (ov.hollowPentagram) {
        // Interlaced 5-pointed pentagram (Morocco / Ethiopia)
        const r = ov.r;
        const v: Array<[number, number]> = [];
        for (let i = 0; i < 5; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
          v.push([ov.cx + Math.cos(ang) * r, ov.cy + Math.sin(ang) * r]);
        }
        const order = [v[0], v[2], v[4], v[1], v[3]];
        return (
          <polygon
            key={k}
            points={pointsToSvgAttr(order)}
            fill="none"
            stroke={ov.color}
            strokeWidth="1.75"
            strokeLinejoin="miter"
          />
        );
      }
      const pts = buildStarPolygonPoints(
        ov.cx,
        ov.cy,
        ov.r,
        ov.points || 5,
        ov.innerRatio ?? ((ov.points || 5) > 6 ? 0.48 : 0.382),
        ov.rotationDeg || 0,
      );
      return (
        <polygon
          key={k}
          points={pointsToSvgAttr(pts)}
          fill={ov.color}
          stroke={ov.strokeColor || 'none'}
          strokeWidth={ov.strokeColor ? 0.85 : 0}
        />
      );
    }
    if (ov.type === 'CRESCENT') {
      return (
        <g key={k}>
          <circle cx={ov.cx} cy={ov.cy} r={Math.max(0.5, ov.outerR)} fill={ov.color} />
          <circle
            cx={ov.cx + ov.innerOffsetX}
            cy={ov.cy + (ov.innerOffsetY || 0)}
            r={Math.max(0.5, ov.innerR)}
            fill={ov.cutColor}
          />
        </g>
      );
    }
    if (ov.type === 'SUN') {
      const rays = ov.rays || 16;
      const pts = buildStarPolygonPoints(
        ov.cx,
        ov.cy,
        ov.r + ov.rayLen,
        rays,
        ov.r / (ov.r + ov.rayLen),
        0,
      );
      return (
        <g key={k}>
          <polygon points={pointsToSvgAttr(pts)} fill={ov.color} />
          <circle cx={ov.cx} cy={ov.cy} r={Math.max(0.5, ov.r * 0.82)} fill={ov.color} />
        </g>
      );
    }
    if (ov.type === 'CHAKRA') {
      const spokes: React.ReactNode[] = [];
      for (let s = 0; s < 12; s++) {
        const ang = (s * Math.PI) / 12;
        const dx = Math.cos(ang) * ov.r;
        const dy = Math.sin(ang) * ov.r;
        spokes.push(
          <line
            key={s}
            x1={ov.cx - dx}
            y1={ov.cy - dy}
            x2={ov.cx + dx}
            y2={ov.cy + dy}
            stroke={ov.color}
            strokeWidth="0.65"
          />,
        );
      }
      return (
        <g key={k}>
          <circle
            cx={ov.cx}
            cy={ov.cy}
            r={Math.max(1, ov.r)}
            fill="none"
            stroke={ov.color}
            strokeWidth="1.15"
          />
          {spokes}
          <circle cx={ov.cx} cy={ov.cy} r="1.2" fill={ov.color} />
        </g>
      );
    }
    if (ov.type === 'TAEGUK_TRIGRAMS') {
      return (
        <g key={k}>
          <g transform="translate(30,20) rotate(33)">
            <path d="M-9.5,0 A9.5,9.5 0 0,1 9.5,0 Z" fill="#CD2E3A" />
            <path d="M-9.5,0 A9.5,9.5 0 0,0 9.5,0 Z" fill="#0047A0" />
            <circle cx="-4.75" cy="0" r="4.75" fill="#CD2E3A" />
            <circle cx="4.75" cy="0" r="4.75" fill="#0047A0" />
          </g>
          {/* 4 Black Trigrams at diagonal corners */}
          <g transform="translate(15,10) rotate(-56)" fill="#000000">
            <rect x="-4" y="-2.8" width="8" height="1.2" />
            <rect x="-4" y="-0.6" width="8" height="1.2" />
            <rect x="-4" y="1.6" width="8" height="1.2" />
          </g>
          <g transform="translate(45,10) rotate(56)" fill="#000000">
            <rect x="-4" y="-2.8" width="3.5" height="1.2" />
            <rect x="0.5" y="-2.8" width="3.5" height="1.2" />
            <rect x="-4" y="-0.6" width="8" height="1.2" />
            <rect x="-4" y="1.6" width="3.5" height="1.2" />
            <rect x="0.5" y="1.6" width="3.5" height="1.2" />
          </g>
          <g transform="translate(15,30) rotate(56)" fill="#000000">
            <rect x="-4" y="-2.8" width="8" height="1.2" />
            <rect x="-4" y="-0.6" width="3.5" height="1.2" />
            <rect x="0.5" y="-0.6" width="3.5" height="1.2" />
            <rect x="-4" y="1.6" width="8" height="1.2" />
          </g>
          <g transform="translate(45,30) rotate(-56)" fill="#000000">
            <rect x="-4" y="-2.8" width="3.5" height="1.2" />
            <rect x="0.5" y="-2.8" width="3.5" height="1.2" />
            <rect x="-4" y="-0.6" width="3.5" height="1.2" />
            <rect x="0.5" y="-0.6" width="3.5" height="1.2" />
            <rect x="-4" y="1.6" width="3.5" height="1.2" />
            <rect x="0.5" y="1.6" width="3.5" height="1.2" />
          </g>
        </g>
      );
    }
    if (ov.type === 'BRAZIL_GLOBE') {
      return (
        <g key={k}>
          <circle cx="30" cy="20" r="8.4" fill="#002776" />
          <path
            d="M21.8,18.2 Q30,15.2 38.2,21.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
          />
          <circle cx="28" cy="22.5" r="0.7" fill="#FFFFFF" />
          <circle cx="31" cy="23.8" r="0.7" fill="#FFFFFF" />
          <circle cx="33.5" cy="22" r="0.65" fill="#FFFFFF" />
          <circle cx="29.5" cy="25.2" r="0.65" fill="#FFFFFF" />
          <circle cx="32.5" cy="17.2" r="0.65" fill="#FFFFFF" />
        </g>
      );
    }
    if (ov.type === 'MAPLE_LEAF') {
      return (
        <g key={k} transform={`translate(${ov.cx},${ov.cy}) scale(${ov.scale})`}>
          <polygon
            points="0,-11 2.2,-6.5 5.2,-7.5 4,-2.5 8.5,-4.5 7.5,-1.5 10.5,0 6.5,3.2 7.5,5.5 1.2,5 1.2,10.5 -1.2,10.5 -1.2,5 -7.5,5.5 -6.5,3.2 -10.5,0 -7.5,-1.5 -8.5,-4.5 -4,-2.5 -5.2,-7.5 -2.2,-6.5"
            fill={ov.color}
          />
        </g>
      );
    }
    if (ov.type === 'WELSH_DRAGON') {
      return (
        <g key={k} fill="#D30731" stroke="#0F172A" strokeWidth="0.55">
          <path d="M14,24 L18,17 L15,13 L21,13 L25,9 L33,12 L38,8 L45,12 L40,17 L46,19 L42,23 L48,27 L41,27 L38,31 L34,26 L26,26 L23,31 L19,31 L21,25 L14,28 Z" />
          <polygon points="24,14 31,9 35,16" fill="#D30731" />
        </g>
      );
    }
    if (ov.type === 'USA_STARS') {
      const dots: React.ReactNode[] = [];
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
          dots.push(
            <circle
              key={`s-${r}-${c}`}
              cx={2.6 + c * 4.15}
              cy={2.4 + r * 4.15}
              r="0.85"
              fill="#FFFFFF"
            />,
          );
        }
      }
      return <g key={k}>{dots}</g>;
    }
    if (ov.type === 'SAUDI_EMBLEM') {
      return (
        <g key={k}>
          <rect x="17" y="12" width="26" height="4.5" rx="1.5" fill="#FFFFFF" opacity="0.92" />
          <rect x="19" y="24" width="22" height="2.2" rx="1" fill="#FFFFFF" />
          <rect x="17" y="22.8" width="3" height="4.6" rx="0.8" fill="#FFFFFF" />
        </g>
      );
    }
    if (ov.type === 'TRIDENT') {
      return (
        <g key={k} transform={`translate(${ov.cx},${ov.cy}) scale(${ov.scale})`} fill={ov.color}>
          <rect x="-1.1" y="-8.5" width="2.2" height="17" />
          <path d="M-6.5,-8.5 L-4.5,-8.5 L-3.5,-1 L3.5,-1 L4.5,-8.5 L6.5,-8.5 L5.2,1.5 L-5.2,1.5 Z" />
          <polygon points="0,-10.5 -2.4,-7.5 2.4,-7.5" />
        </g>
      );
    }
    if (ov.type === 'CEDAR') {
      return (
        <g key={k} transform={`translate(${ov.cx},${ov.cy}) scale(${ov.scale})`} fill={ov.color}>
          <polygon points="0,-8.5 -6.5,2 6.5,2" />
          <polygon points="0,-4.5 -8,5.5 8,5.5" />
          <rect x="-1.6" y="5" width="3.2" height="3.8" />
        </g>
      );
    }
    if (ov.type === 'HERALDIC_CREST') {
      const r = ov.r;
      if (ov.checkered) {
        const sq = (r * 1.5) / 4;
        const startX = ov.cx - sq * 2;
        const startY = ov.cy - sq * 1.8;
        const cells: React.ReactNode[] = [];
        for (let rr = 0; rr < 4; rr++) {
          for (let cc = 0; cc < 4; cc++) {
            cells.push(
              <rect
                key={`${rr}-${cc}`}
                x={startX + cc * sq}
                y={startY + rr * sq}
                width={sq}
                height={sq}
                fill={(rr + cc) % 2 === 0 ? '#FF0000' : '#FFFFFF'}
              />,
            );
          }
        }
        return (
          <g key={k}>
            <polygon
              points={`${ov.cx - r * 0.85},${ov.cy - r * 0.85} ${ov.cx},${ov.cy - r * 1.18} ${ov.cx + r * 0.85},${ov.cy - r * 0.85}`}
              fill="#0284C7"
            />
            <rect
              x={startX - 0.5}
              y={startY - 0.5}
              width={sq * 4 + 1}
              height={sq * 4 + 1}
              rx="1.5"
              fill="#FFFFFF"
              stroke="#FF0000"
              strokeWidth="0.7"
            />
            {cells}
          </g>
        );
      }
      return (
        <g key={k}>
          <path
            d={`M${ov.cx - r * 0.78},${ov.cy - r * 0.82} L${ov.cx + r * 0.78},${ov.cy - r * 0.82} L${ov.cx + r * 0.78},${ov.cy + r * 0.1} Q${ov.cx + r * 0.75},${ov.cy + r * 0.82} ${ov.cx},${ov.cy + r} Q${ov.cx - r * 0.75},${ov.cy + r * 0.82} ${ov.cx - r * 0.78},${ov.cy + r * 0.1} Z`}
            fill={ov.fill}
            stroke={ov.accent}
            strokeWidth="1.2"
          />
          <circle cx={ov.cx} cy={ov.cy - r * 0.08} r={Math.max(0.8, r * 0.34)} fill={ov.accent} />
        </g>
      );
    }
    return null;
  });

  return (
    <>
      {baseNodes}
      {overlayNodes}
    </>
  );
}

/**
 * Draws any of the 214+ Real Country Flags directly onto an HTML5 2D Canvas!
 */
export function drawCountryFlagOnCanvas(
  ctx: CanvasRenderingContext2D,
  countryCodeOrName: string | undefined,
  x: number,
  y: number,
  w: number,
  h: number,
  options?: {
    flagEmoji?: string;
    borderRadius?: number;
    borderColor?: string;
    borderWidth?: number;
  },
) {
  if (w <= 0 || h <= 0) return;
  const spec = resolveCountryFlagSpec(countryCodeOrName, options?.flagEmoji);

  ctx.save();
  if (options?.borderRadius && options.borderRadius > 0) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, options.borderRadius);
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / 60, h / 40);

  const b = spec.base;
  if (b.type === 'SOLID') {
    ctx.fillStyle = b.color;
    ctx.fillRect(0, 0, 60, 40);
  } else if (b.type === 'H_BANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curY = 0;
    b.colors.forEach((col, i) => {
      const bh = (weights[i] / total) * 40;
      ctx.fillStyle = col;
      ctx.fillRect(0, curY - 0.2, 60, bh + 0.4);
      curY += bh;
    });
  } else if (b.type === 'V_BANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curX = 0;
    b.colors.forEach((col, i) => {
      const bw = (weights[i] / total) * 60;
      ctx.fillStyle = col;
      ctx.fillRect(curX - 0.2, 0, bw + 0.4, 40);
      curX += bw;
    });
  } else if (b.type === 'HOIST_AND_HBANDS') {
    const weights = b.weights || b.colors.map(() => 1);
    const total = weights.reduce((a, v) => a + v, 0);
    let curY = 0;
    b.colors.forEach((col, i) => {
      const bh = (weights[i] / total) * 40;
      ctx.fillStyle = col;
      ctx.fillRect(b.hoistWidth - 0.2, curY - 0.2, 60 - b.hoistWidth + 0.2, bh + 0.4);
      curY += bh;
    });
    ctx.fillStyle = b.hoistColor;
    ctx.fillRect(0, 0, b.hoistWidth, 40);
  } else if (b.type === 'QUARTERS') {
    ctx.fillStyle = b.c1;
    ctx.fillRect(0, 0, 30.2, 20.2);
    ctx.fillStyle = b.c2;
    ctx.fillRect(29.8, 0, 30.2, 20.2);
    ctx.fillStyle = b.c3;
    ctx.fillRect(0, 19.8, 30.2, 20.2);
    ctx.fillStyle = b.c4;
    ctx.fillRect(29.8, 19.8, 30.2, 20.2);
  } else if (b.type === 'NORDIC_CROSS') {
    ctx.fillStyle = b.bg;
    ctx.fillRect(0, 0, 60, 40);
    if (b.outerCross) {
      ctx.fillStyle = b.outerCross;
      ctx.fillRect(16, 0, 10, 40);
      ctx.fillRect(0, 15, 60, 10);
    }
    ctx.fillStyle = b.cross;
    ctx.fillRect(18, 0, 6, 40);
    ctx.fillRect(0, 17, 60, 6);
  } else if (b.type === 'CENTER_CROSS') {
    const th = b.thickness || 8;
    ctx.fillStyle = b.bg;
    ctx.fillRect(0, 0, 60, 40);
    if (b.equilateral) {
      ctx.fillStyle = b.cross;
      ctx.fillRect(26, 8, 8, 24);
      ctx.fillRect(18, 16, 24, 8);
    } else {
      if (b.outerCross) {
        ctx.fillStyle = b.outerCross;
        ctx.fillRect(30 - (th + 4) / 2, 0, th + 4, 40);
        ctx.fillRect(0, 20 - (th + 4) / 2, 60, th + 4);
      }
      ctx.fillStyle = b.cross;
      ctx.fillRect(30 - th / 2, 0, th, 40);
      ctx.fillRect(0, 20 - th / 2, 60, th);
    }
  } else if (b.type === 'SALTIRE') {
    const th = b.thickness || 7;
    ctx.fillStyle = b.bg;
    ctx.fillRect(0, 0, 60, 40);
    if (b.topBottom) {
      ctx.fillStyle = b.topBottom;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 0);
      ctx.lineTo(30, 20);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 40);
      ctx.lineTo(60, 40);
      ctx.lineTo(30, 20);
      ctx.closePath();
      ctx.fill();
    }
    if (b.leftRight) {
      ctx.fillStyle = b.leftRight;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 40);
      ctx.lineTo(30, 20);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(60, 0);
      ctx.lineTo(60, 40);
      ctx.lineTo(30, 20);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = b.saltire;
    ctx.lineWidth = th;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(60, 40);
    ctx.moveTo(60, 0);
    ctx.lineTo(0, 40);
    ctx.stroke();
  } else if (b.type === 'DIAGONAL_SPLIT' || b.type === 'DIAGONAL_BAND') {
    ctx.fillStyle = b.topColor;
    ctx.beginPath();
    if (b.dir === 'BL_TR') {
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 0);
      ctx.lineTo(0, 40);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 0);
      ctx.lineTo(60, 40);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = b.bottomColor;
    ctx.beginPath();
    if (b.dir === 'BL_TR') {
      ctx.moveTo(60, 0);
      ctx.lineTo(60, 40);
      ctx.lineTo(0, 40);
    } else {
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 40);
      ctx.lineTo(0, 40);
    }
    ctx.closePath();
    ctx.fill();

    if (b.type === 'DIAGONAL_BAND') {
      if (b.fimbriationColor) {
        ctx.strokeStyle = b.fimbriationColor;
        ctx.lineWidth = 13.5;
        ctx.beginPath();
        if (b.dir === 'BL_TR') {
          ctx.moveTo(-4, 42.6);
          ctx.lineTo(64, -2.6);
        } else {
          ctx.moveTo(-4, -2.6);
          ctx.lineTo(64, 42.6);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = b.bandColor;
      ctx.lineWidth = 9;
      ctx.beginPath();
      if (b.dir === 'BL_TR') {
        ctx.moveTo(-4, 42.6);
        ctx.lineTo(64, -2.6);
      } else {
        ctx.moveTo(-4, -2.6);
        ctx.lineTo(64, 42.6);
      }
      ctx.stroke();
    }
  } else if (b.type === 'RAYS_BL') {
    const rays: Array<[Array<[number, number]>, string]> = [
      [[[0, 40], [0, 0], [20, 0]], b.colors[0]],
      [[[0, 40], [20, 0], [40, 0]], b.colors[1]],
      [[[0, 40], [40, 0], [60, 0], [60, 13.3]], b.colors[2]],
      [[[0, 40], [60, 13.3], [60, 26.7]], b.colors[3]],
      [[[0, 40], [60, 26.7], [60, 40]], b.colors[4]],
    ];
    rays.forEach(([pts, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.fill();
    });
  } else if (b.type === 'SOUTH_AFRICA') {
    ctx.fillStyle = '#E03C31';
    ctx.fillRect(0, 0, 60, 20);
    ctx.fillStyle = '#001489';
    ctx.fillRect(0, 20, 60, 20);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 13.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(24, 20);
    ctx.lineTo(0, 40);
    ctx.moveTo(24, 20);
    ctx.lineTo(60, 20);
    ctx.stroke();
    ctx.fillStyle = '#FFB81C';
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(19, 20);
    ctx.lineTo(0, 36);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(14.5, 20);
    ctx.lineTo(0, 32);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#007749';
    ctx.lineWidth = 8.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(24, 20);
    ctx.lineTo(0, 40);
    ctx.moveTo(24, 20);
    ctx.lineTo(60, 20);
    ctx.stroke();
  } else if (b.type === 'VANUATU') {
    ctx.fillStyle = '#D21034';
    ctx.fillRect(0, 0, 60, 20);
    ctx.fillStyle = '#009543';
    ctx.fillRect(0, 20, 60, 20);
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(24, 20);
    ctx.lineTo(0, 40);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(24, 20);
    ctx.lineTo(0, 40);
    ctx.moveTo(24, 20);
    ctx.lineTo(60, 20);
    ctx.stroke();
    ctx.strokeStyle = '#FDCE12';
    ctx.lineWidth = 3.2;
    ctx.stroke();
  } else if (b.type === 'NEPAL') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 60, 40);
    ctx.fillStyle = '#DC143C';
    ctx.strokeStyle = '#003893';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(14, 3);
    ctx.lineTo(44, 19);
    ctx.lineTo(24, 19);
    ctx.lineTo(46, 37);
    ctx.lineTo(14, 37);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(22, 14, 3.2, 0, Math.PI * 2);
    ctx.arc(23, 29.5, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const ov of spec.overlays || []) {
    if (ov.type === 'UNION_JACK') {
      ctx.save();
      ctx.translate(ov.x, ov.y);
      ctx.scale(ov.w / 60, ov.h / 40);
      ctx.fillStyle = '#012169';
      ctx.fillRect(0, 0, 60, 40);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 7.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 40);
      ctx.moveTo(60, 0);
      ctx.lineTo(0, 40);
      ctx.stroke();
      ctx.strokeStyle = '#C8102E';
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(24, 0, 12, 40);
      ctx.fillRect(0, 14, 60, 12);
      ctx.fillStyle = '#C8102E';
      ctx.fillRect(26.4, 0, 7.2, 40);
      ctx.fillRect(0, 16.4, 60, 7.2);
      ctx.restore();
    } else if (ov.type === 'RECT') {
      ctx.fillStyle = ov.color;
      ctx.fillRect(ov.x, ov.y, ov.w, ov.h);
    } else if (ov.type === 'HOIST_TRIANGLE') {
      if (ov.fimbriationColor) {
        ctx.fillStyle = ov.fimbriationColor;
        ctx.beginPath();
        ctx.moveTo(0, -1.5);
        ctx.lineTo(ov.tipX + 2.5, 20);
        ctx.lineTo(0, 41.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ov.tipX, 20);
      ctx.lineTo(0, 40);
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'HOIST_TRAPEZOID') {
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ov.tipX, ov.topY);
      ctx.lineTo(ov.tipX, ov.botY);
      ctx.lineTo(0, 40);
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'SERRATED_HOIST') {
      ctx.fillStyle = ov.rightColor;
      ctx.beginPath();
      ctx.moveTo(60, 0);
      ctx.lineTo(ov.whiteWidth, 0);
      const stepH = 40 / ov.teeth;
      for (let t = 0; t < ov.teeth; t++) {
        ctx.lineTo(ov.whiteWidth + ov.toothDepth, (t + 0.5) * stepH);
        ctx.lineTo(ov.whiteWidth, (t + 1) * stepH);
      }
      ctx.lineTo(60, 40);
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'POLYGON') {
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ov.points.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.fill();
      if (ov.strokeColor && ov.strokeWidth) {
        ctx.strokeStyle = ov.strokeColor;
        ctx.lineWidth = ov.strokeWidth;
        ctx.stroke();
      }
    } else if (ov.type === 'CIRCLE') {
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.arc(ov.cx, ov.cy, Math.max(0.5, ov.r), 0, Math.PI * 2);
      ctx.fill();
      if (ov.strokeColor && ov.strokeWidth) {
        ctx.strokeStyle = ov.strokeColor;
        ctx.lineWidth = ov.strokeWidth;
        ctx.stroke();
      }
    } else if (ov.type === 'STAR') {
      if (ov.hollowPentagram && (ov.points || 5) === 6) {
        const r = ov.r;
        ctx.strokeStyle = ov.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ov.cx, ov.cy - r);
        ctx.lineTo(ov.cx + r * 0.866, ov.cy + r * 0.5);
        ctx.lineTo(ov.cx - r * 0.866, ov.cy + r * 0.5);
        ctx.closePath();
        ctx.moveTo(ov.cx, ov.cy + r);
        ctx.lineTo(ov.cx + r * 0.866, ov.cy - r * 0.5);
        ctx.lineTo(ov.cx - r * 0.866, ov.cy - r * 0.5);
        ctx.closePath();
        ctx.stroke();
      } else if (ov.hollowPentagram) {
        ctx.strokeStyle = ov.color;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        for (let i = 0; i <= 5; i++) {
          const idx = (i * 2) % 5;
          const ang = -Math.PI / 2 + (idx * Math.PI * 2) / 5;
          const px = ov.cx + Math.cos(ang) * ov.r;
          const py = ov.cy + Math.sin(ang) * ov.r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else {
        const pts = buildStarPolygonPoints(
          ov.cx,
          ov.cy,
          ov.r,
          ov.points || 5,
          ov.innerRatio ?? ((ov.points || 5) > 6 ? 0.48 : 0.382),
          ov.rotationDeg || 0,
        );
        ctx.fillStyle = ov.color;
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.closePath();
        ctx.fill();
        if (ov.strokeColor) {
          ctx.strokeStyle = ov.strokeColor;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    } else if (ov.type === 'CRESCENT') {
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.arc(ov.cx, ov.cy, Math.max(0.5, ov.outerR), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ov.cutColor;
      ctx.beginPath();
      ctx.arc(
        ov.cx + ov.innerOffsetX,
        ov.cy + (ov.innerOffsetY || 0),
        Math.max(0.5, ov.innerR),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    } else if (ov.type === 'SUN') {
      const pts = buildStarPolygonPoints(
        ov.cx,
        ov.cy,
        ov.r + ov.rayLen,
        ov.rays || 16,
        ov.r / (ov.r + ov.rayLen),
        0,
      );
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'CHAKRA') {
      ctx.strokeStyle = ov.color;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(ov.cx, ov.cy, Math.max(1, ov.r), 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 0.6;
      for (let s = 0; s < 12; s++) {
        const ang = (s * Math.PI) / 12;
        ctx.beginPath();
        ctx.moveTo(ov.cx - Math.cos(ang) * ov.r, ov.cy - Math.sin(ang) * ov.r);
        ctx.lineTo(ov.cx + Math.cos(ang) * ov.r, ov.cy + Math.sin(ang) * ov.r);
        ctx.stroke();
      }
    } else if (ov.type === 'TAEGUK_TRIGRAMS') {
      ctx.save();
      ctx.translate(30, 20);
      ctx.rotate((33 * Math.PI) / 180);
      ctx.fillStyle = '#CD2E3A';
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#0047A0';
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#CD2E3A';
      ctx.beginPath();
      ctx.arc(-4.75, 0, 4.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0047A0';
      ctx.beginPath();
      ctx.arc(4.75, 0, 4.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#000000';
      [
        [15, 10],
        [45, 10],
        [15, 30],
        [45, 30],
      ].forEach(([tx, ty]) => {
        ctx.fillRect(tx - 3.5, ty - 2.2, 7, 1.3);
        ctx.fillRect(tx - 3.5, ty + 0.8, 7, 1.3);
      });
    } else if (ov.type === 'BRAZIL_GLOBE') {
      ctx.fillStyle = '#002776';
      ctx.beginPath();
      ctx.arc(30, 20, 8.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(22, 18.2);
      ctx.quadraticCurveTo(30, 15.2, 38, 21.2);
      ctx.stroke();
    } else if (ov.type === 'MAPLE_LEAF') {
      ctx.save();
      ctx.translate(ov.cx, ov.cy);
      ctx.scale(ov.scale, ov.scale);
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(3, -5);
      ctx.lineTo(9, -4);
      ctx.lineTo(6, 2);
      ctx.lineTo(7, 5);
      ctx.lineTo(1.2, 5);
      ctx.lineTo(1.2, 10.5);
      ctx.lineTo(-1.2, 10.5);
      ctx.lineTo(-1.2, 5);
      ctx.lineTo(-7, 5);
      ctx.lineTo(-6, 2);
      ctx.lineTo(-9, -4);
      ctx.lineTo(-3, -5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (ov.type === 'WELSH_DRAGON') {
      ctx.fillStyle = '#D30731';
      ctx.beginPath();
      ctx.moveTo(15, 25);
      ctx.lineTo(22, 11);
      ctx.lineTo(34, 11);
      ctx.lineTo(46, 15);
      ctx.lineTo(43, 27);
      ctx.lineTo(20, 29);
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'USA_STARS') {
      ctx.fillStyle = '#FFFFFF';
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.beginPath();
          ctx.arc(2.6 + c * 4.15, 2.4 + r * 4.15, 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (ov.type === 'SAUDI_EMBLEM') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(17, 12, 26, 4.2);
      ctx.fillRect(19, 24, 22, 2.2);
    } else if (ov.type === 'TRIDENT') {
      ctx.fillStyle = ov.color;
      ctx.fillRect(ov.cx - 1.2, ov.cy - 8, 2.4, 16);
      ctx.fillRect(ov.cx - 5.5, ov.cy - 8, 1.8, 9);
      ctx.fillRect(ov.cx + 3.7, ov.cy - 8, 1.8, 9);
      ctx.fillRect(ov.cx - 5.5, ov.cy - 0.5, 11, 2);
    } else if (ov.type === 'CEDAR') {
      ctx.fillStyle = ov.color;
      ctx.beginPath();
      ctx.moveTo(ov.cx, ov.cy - 8);
      ctx.lineTo(ov.cx - 7, ov.cy + 5);
      ctx.lineTo(ov.cx + 7, ov.cy + 5);
      ctx.closePath();
      ctx.fill();
    } else if (ov.type === 'HERALDIC_CREST') {
      ctx.fillStyle = ov.fill;
      ctx.strokeStyle = ov.accent;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ov.cx, ov.cy, Math.max(1, ov.r * 0.82), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();
  ctx.restore();

  if (options?.borderColor) {
    ctx.save();
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth || 1.2;
    if (options.borderRadius && options.borderRadius > 0) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, options.borderRadius);
      ctx.stroke();
    } else {
      ctx.strokeRect(x, y, w, h);
    }
    ctx.restore();
  }
}

/**
 * Universal, Crisp Inline Vector <CountryFlag /> Component (3:2 Broadcast Aspect Ratio)
 * Renders authentic, full-color national flags on ALL platforms (Windows, macOS, Android, iOS).
 */
export function CountryFlag({
  country,
  flagEmoji,
  size = 20,
  className = '',
  title,
}: {
  country?: string;
  flagEmoji?: string;
  size?: number;
  className?: string;
  title?: string;
}) {
  const uid = React.useId();
  const clipId = `flag-clip-${uid}`;
  const spec = resolveCountryFlagSpec(country, flagEmoji);
  const w = Math.max(12, Math.round(size * 1.38));
  const h = Math.max(8, Math.round((w * 2) / 3));

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 60 40"
      role="img"
      aria-label={title || `${spec.code} Flag`}
      className={`inline-block shrink-0 align-middle rounded-[3px] shadow-sm ${className}`}>
      {title && <title>{title}</title>}
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="60" height="40" rx="5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {renderCountryFlagSvgContent(spec)}
        {/* Subtle Broadcast Top Sheen */}
        <polygon
          points="0,0 60,0 60,12 0,20"
          fill="#FFFFFF"
          fillOpacity="0.11"
        />
      </g>
      <rect
        x="0.75"
        y="0.75"
        width="58.5"
        height="38.5"
        rx="4.5"
        fill="none"
        stroke="#0F172A"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <rect
        x="1.5"
        y="1.5"
        width="57"
        height="37"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export interface CrestClubLike {
  id: string;
  code: string;
  name?: string;
  countryCode: string;
  countryName?: string;
  countryFlag?: string;
  primaryColor: string;
  secondaryColor: string;
  logoAccentColor?: string;
}

/**
 * AAA International Football Crest & Nation Flag Logo (<ClubLogo />)
 * Renders each of the 214+ World Nations' & Clubs' Real Country Flag inside a
 * gleaming 3D bevel-framed broadcast shield crest so every single club and nation
 * in the game proudly displays its real country flag as its emblem!
 */
export function ClubLogo({
  club,
  size = 32,
  className = '',
}: {
  club: CrestClubLike;
  size?: number;
  className?: string;
}) {
  const uid = React.useId();
  const clipId = `nation-crest-${club.id}-${uid}`;
  const spec = resolveCountryFlagSpec(club.countryCode, club.countryFlag);

  const shieldPath =
    'M7,7 L57,7 L57,33 C57,48 45,56 32,60 C19,56 7,48 7,33 Z';

  const rawTrim = club.logoAccentColor || club.secondaryColor || '#FBBF24';
  const trimColor =
    rawTrim.toLowerCase() === '#0f172a' || rawTrim.toLowerCase() === '#020617'
      ? '#FBBF24'
      : rawTrim;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${club.name || club.countryName || club.code} Flag Crest`}
      className={`inline-block shrink-0 drop-shadow-md ${className}`}>
      <defs>
        <clipPath id={clipId}>
          <path d={shieldPath} />
        </clipPath>
      </defs>

      {/* Clipped Real Country Flag Filling the Heraldic Shield Face */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="64" height="64" fill={club.primaryColor} />
        {/* Scale 60x40 Flag cleanly across the Shield Face (x: 4..60, y: 6..55) so central stars/crosses/emblems are 100% centered & visible */}
        <g transform="translate(2, 5.5) scale(1.0, 1.22)">
          {renderCountryFlagSvgContent(spec)}
        </g>

        {/* Subtle 3D Broadcast Diagonal Gloss & Lower Depth Bevel */}
        <polygon
          points="0,0 38,0 18,64 0,64"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        <polygon
          points="42,0 64,0 64,64 28,64"
          fill="#020617"
          fillOpacity="0.12"
        />
      </g>

      {/* Bold Outer Dark Bevel + Inner Gleaming Metallic Trim */}
      <path
        d={shieldPath}
        fill="none"
        stroke="#020617"
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <path
        d={shieldPath}
        fill="none"
        stroke={trimColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M11,10 L53,10"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Tucked Bottom Nation Code Scroll Pill (Shown cleanly on medium/large crests without covering central flag art) */}
      {size >= 30 && (
        <g>
          <rect
            x="16"
            y="50.5"
            width="32"
            height="9.5"
            rx="3"
            fill="#020617"
            stroke={trimColor}
            strokeWidth="1.5"
          />
          <text
            x="32"
            y="57.4"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.8"
            fontWeight="900"
            fontFamily="Chakra Petch, sans-serif">
            {club.countryCode || club.code}
          </text>
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// AUTHENTIC 2026 INTERNATIONAL & CONTINENTAL NATIONAL TEAM HOME & AWAY KIT ENGINE
// (Bespoke National Uniform Artistry for 214+ Nations — Zero Commercial Logos!)
// ============================================================================

export type FlagKitMotif =
  | 'STAR_EMBLEM'
  | 'SUN_DISC'
  | 'CROSS'
  | 'SALTIRE'
  | 'CHECKERS'
  | 'VERTICAL_STRIPES'
  | 'HORIZONTAL_HOOPS'
  | 'SASH'
  | 'HALVED'
  | 'CHEVRON'
  // New Bespoke 2026 National Team Uniform Patterns (Zero Brand Logos!)
  | 'chevron_v'
  | 'aztec_geo'
  | 'naija_zigzag'
  | 'azulejo_tile'
  | 'shoulder_sash'
  | 'pinstripe'
  | 'center_vertical_stripe'
  | 'yoke_shoulders'
  | 'sunburst'
  | 'horizon_wave'
  | 'zellij_band'
  | 'fern_leaf'
  | 'tiger_claw'
  | 'dong_son_star';

export interface FlagAuthenticSingleKitSpec {
  primary: string;
  secondary: string;
  accent: string;
  shorts: string;
  sleeveColor?: string;
  motif: FlagKitMotif;
  legacyStyle:
    | 'SOLID'
    | 'STRIPES'
    | 'HOOPS'
    | 'SASH'
    | 'HALVED'
    | 'CHEVRON'
    | 'QUARTERS';
}

export interface NationFlagKitPair {
  countryCode: string;
  home: FlagAuthenticSingleKitSpec;
  away: FlagAuthenticSingleKitSpec;
}

const FLAG_MOTIF_TO_LEGACY_STYLE: Record<
  FlagKitMotif,
  FlagAuthenticSingleKitSpec['legacyStyle']
> = {
  STAR_EMBLEM: 'SOLID',
  SUN_DISC: 'SOLID',
  CROSS: 'QUARTERS',
  SALTIRE: 'SASH',
  CHECKERS: 'QUARTERS',
  VERTICAL_STRIPES: 'STRIPES',
  HORIZONTAL_HOOPS: 'HOOPS',
  SASH: 'SASH',
  HALVED: 'HALVED',
  CHEVRON: 'CHEVRON',
  chevron_v: 'CHEVRON',
  aztec_geo: 'HOOPS',
  naija_zigzag: 'CHEVRON',
  azulejo_tile: 'QUARTERS',
  shoulder_sash: 'SASH',
  pinstripe: 'STRIPES',
  center_vertical_stripe: 'STRIPES',
  yoke_shoulders: 'SOLID',
  sunburst: 'SOLID',
  horizon_wave: 'HOOPS',
  zellij_band: 'HOOPS',
  fern_leaf: 'SASH',
  tiger_claw: 'SASH',
  dong_son_star: 'SOLID',
};

const ICONIC_FLAG_KIT_OVERRIDES: Record<
  string,
  {
    home: Omit<FlagAuthenticSingleKitSpec, 'legacyStyle'>;
    away: Omit<FlagAuthenticSingleKitSpec, 'legacyStyle'>;
  }
> = {
  // 1. ITALY: Azzurri Savoy Royal Blue (#0055A4) with tricolor collar/shoulder trim & Marble White/Gold Away
  ITA: {
    home: {
      primary: '#0055A4',
      secondary: '#009246',
      accent: '#CE2B37',
      shorts: '#FFFFFF',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#D4AF37',
      accent: '#0055A4',
      shorts: '#0055A4',
      motif: 'pinstripe',
    },
  },
  // 2. JAPAN: Samurai Blue Deep Indigo (#0A1F5C) with cyan/crimson horizon wave & Origami Off-White Prism Away
  JPN: {
    home: {
      primary: '#0A1F5C',
      secondary: '#22D3EE',
      accent: '#E11D48',
      shorts: '#0A1F5C',
      motif: 'horizon_wave',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#06B6D4',
      accent: '#E11D48',
      sleeveColor: '#E0F2FE',
      shorts: '#0A1F5C',
      motif: 'chevron_v',
    },
  },
  // 3. NETHERLANDS: Vibrant Oranje (#F36C21) with navy lion-crest trim & Deep Royal Midnight-Blue geometric Away
  NED: {
    home: {
      primary: '#F36C21',
      secondary: '#0F172A',
      accent: '#FFFFFF',
      shorts: '#F36C21',
      motif: 'pinstripe',
    },
    away: {
      primary: '#172554',
      secondary: '#F36C21',
      accent: '#38BDF8',
      shorts: '#172554',
      motif: 'azulejo_tile',
    },
  },
  // 4. GERMANY: Classic White (#F8FAFC) with Black-Red-Gold diagonal feather sash & Berry-Purple/Magenta-Navy Away
  GER: {
    home: {
      primary: '#F8FAFC',
      secondary: '#0F172A',
      accent: '#FFCE00',
      shorts: '#0F172A',
      motif: 'shoulder_sash',
    },
    away: {
      primary: '#6B21A8',
      secondary: '#EC4899',
      accent: '#1E1B4B',
      shorts: '#2E1065',
      motif: 'naija_zigzag',
    },
  },
  // 5. AUSTRALIA: Socceroos Golden Wattle Yellow (#FFCD00) with Emerald collar/shorts & Deep Teal/Obsidian Wave Away
  AUS: {
    home: {
      primary: '#FFCD00',
      secondary: '#006847',
      accent: '#FFFFFF',
      sleeveColor: '#006847',
      shorts: '#006847',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#0F766E',
      secondary: '#090D16',
      accent: '#5EEAD4',
      shorts: '#090D16',
      motif: 'horizon_wave',
    },
  },
  // 6. NEW ZEALAND: All Whites Pure White (#FFFFFF) silver-fern Home & Pitch Obsidian (#111827) silver-fern Away
  NZL: {
    home: {
      primary: '#FFFFFF',
      secondary: '#CBD5E1',
      accent: '#0F172A',
      shorts: '#FFFFFF',
      motif: 'fern_leaf',
    },
    away: {
      primary: '#111827',
      secondary: '#E2E8F0',
      accent: '#38BDF8',
      shorts: '#111827',
      motif: 'fern_leaf',
    },
  },
  // 7. ARGENTINA: Iconic Albiceleste 3-stripe Sky-Blue (#74ACDF) & White with gold badge & Midnight Navy/Violet Sun-Ray Away
  ARG: {
    home: {
      primary: '#FFFFFF',
      secondary: '#74ACDF',
      accent: '#F59E0B',
      shorts: '#0F172A',
      motif: 'VERTICAL_STRIPES',
    },
    away: {
      primary: '#1E1B4B',
      secondary: '#7C3AED',
      accent: '#74ACDF',
      shorts: '#1E1B4B',
      motif: 'sunburst',
    },
  },
  // 8. BRAZIL: Canary Yellow (#FFDF00) with emerald v-neck/cuffs & Royal Blue (#0038A8) diamond-wave Away
  BRA: {
    home: {
      primary: '#FFDF00',
      secondary: '#009C3B',
      accent: '#0038A8',
      shorts: '#0038A8',
      motif: 'azulejo_tile',
    },
    away: {
      primary: '#0038A8',
      secondary: '#FFDF00',
      accent: '#009C3B',
      shorts: '#FFFFFF',
      motif: 'horizon_wave',
    },
  },
  // 9. FRANCE: Deep Cobalt Blue (#132968) with tricolor cuffs & golden crest, and Crisp White pinstripe Away
  FRA: {
    home: {
      primary: '#132968',
      secondary: '#E11D48',
      accent: '#FBBF24',
      shorts: '#FFFFFF',
      motif: 'center_vertical_stripe',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#132968',
      accent: '#EF4444',
      shorts: '#132968',
      motif: 'pinstripe',
    },
  },
  // 10. ENGLAND: Pure White (#FFFFFF) with midnight-navy/crimson side panels & Deep Regal Plum-Charcoal Away
  ENG: {
    home: {
      primary: '#FFFFFF',
      secondary: '#1E3A8A',
      accent: '#CE1124',
      shorts: '#1E3A8A',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#3B0764',
      secondary: '#BE123C',
      accent: '#FBBF24',
      shorts: '#1E1B4B',
      motif: 'pinstripe',
    },
  },
  // 11. SPAIN: La Roja Carnation Crimson (#C60B1E) with sunlit yellow shoulder wave & Pale Sand/Coral wave Away
  ESP: {
    home: {
      primary: '#C60B1E',
      secondary: '#FACC15',
      accent: '#1E3A8A',
      shorts: '#172554',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#FEF3C7',
      secondary: '#F43F5E',
      accent: '#0284C7',
      shorts: '#991B1B',
      motif: 'horizon_wave',
    },
  },
  // 12. PORTUGAL: Ruby Crimson (#A6192E) with emerald diagonal trim & White/Blue Azulejo porcelain-tile Away
  POR: {
    home: {
      primary: '#A6192E',
      secondary: '#006600',
      accent: '#FACC15',
      shorts: '#006600',
      motif: 'shoulder_sash',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#1D4ED8',
      accent: '#A6192E',
      shorts: '#1E3A8A',
      motif: 'azulejo_tile',
    },
  },
  // 13. MEXICO: Emerald Green (#006847) Aztec Sun-Stone geometric chest pattern & Ivory/Burgundy Mesoamerican Away
  MEX: {
    home: {
      primary: '#006847',
      secondary: '#064E3B',
      accent: '#CE1126',
      shorts: '#FFFFFF',
      motif: 'aztec_geo',
    },
    away: {
      primary: '#FAF5EF',
      secondary: '#881337',
      accent: '#006847',
      shorts: '#881337',
      motif: 'aztec_geo',
    },
  },
  // 14. USA: Crisp White with Navy/Red retro wave sleeves/Liberty Sash & Deep Navy/Crimson Americana Away
  USA: {
    home: {
      primary: '#FFFFFF',
      secondary: '#1E3A8A',
      accent: '#DC2626',
      sleeveColor: '#1E3A8A',
      shorts: '#1E3A8A',
      motif: 'shoulder_sash',
    },
    away: {
      primary: '#172554',
      secondary: '#DC2626',
      accent: '#FFFFFF',
      shorts: '#172554',
      motif: 'chevron_v',
    },
  },
  // 15. CANADA: Maple Crimson Red with centered geometric maple-chevron graphic & Crisp Alpine White/Black Away
  CAN: {
    home: {
      primary: '#DC2626',
      secondary: '#991B1B',
      accent: '#FFFFFF',
      shorts: '#DC2626',
      motif: 'chevron_v',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#111827',
      accent: '#DC2626',
      shorts: '#111827',
      motif: 'center_vertical_stripe',
    },
  },
  // 16. SOUTH KOREA: Tiger-Claw Coral Crimson (#E11D48) with black tiger-stripe accents & Obsidian mother-of-pearl Away
  KOR: {
    home: {
      primary: '#E11D48',
      secondary: '#090D16',
      accent: '#FFFFFF',
      shorts: '#090D16',
      motif: 'tiger_claw',
    },
    away: {
      primary: '#090D16',
      secondary: '#2DD4BF',
      accent: '#F472B6',
      shorts: '#090D16',
      motif: 'tiger_claw',
    },
  },
  // 17. NIGERIA: Iconic Super Eagles Neon-Lime & Pine-Green Feathered Zig-Zag Chevron Home & Deep Forest/White Away
  NGA: {
    home: {
      primary: '#84CC16',
      secondary: '#065F46',
      accent: '#FFFFFF',
      sleeveColor: '#FFFFFF',
      shorts: '#FFFFFF',
      motif: 'naija_zigzag',
    },
    away: {
      primary: '#064E3B',
      secondary: '#84CC16',
      accent: '#FFFFFF',
      shorts: '#064E3B',
      motif: 'chevron_v',
    },
  },
  // 18. MOROCCO: Atlas Crimson with Emerald geometric Zellij star-band across chest & Ivory/Gold Zellij Away
  MAR: {
    home: {
      primary: '#B91C1C',
      secondary: '#047857',
      accent: '#FBBF24',
      shorts: '#047857',
      motif: 'zellij_band',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#D97706',
      accent: '#047857',
      shorts: '#FFFFFF',
      motif: 'zellij_band',
    },
  },
  // 19. CROATIA: Iconic Red & White Šahovnica Checkerboard Home & Diagonal Blue/Navy Checkerboard Away
  CRO: {
    home: {
      primary: '#FFFFFF',
      secondary: '#EF4444',
      accent: '#1D4ED8',
      shorts: '#FFFFFF',
      motif: 'CHECKERS',
    },
    away: {
      primary: '#0F172A',
      secondary: '#2563EB',
      accent: '#EF4444',
      shorts: '#0F172A',
      motif: 'CHECKERS',
    },
  },
  // 20. BELGIUM: Deep Red Devils Burgundy-Crimson (#8B1528) with black/gold trim & Sky-Blue retro collar Away
  BEL: {
    home: {
      primary: '#8B1528',
      secondary: '#090D16',
      accent: '#FBBF24',
      shorts: '#090D16',
      motif: 'azulejo_tile',
    },
    away: {
      primary: '#38BDF8',
      secondary: '#FFFFFF',
      accent: '#8B1528',
      shorts: '#78350F',
      motif: 'yoke_shoulders',
    },
  },
  // 21. COLOMBIA: Bright Golden Yellow with fiery orange-red side phoenix wings & Smokey Obsidian/Orange Away
  COL: {
    home: {
      primary: '#FACC15',
      secondary: '#EA580C',
      accent: '#1E3A8A',
      shorts: '#1E3A8A',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#18181B',
      secondary: '#F97316',
      accent: '#FACC15',
      shorts: '#18181B',
      motif: 'horizon_wave',
    },
  },
  // 22. URUGUAY: La Celeste Sky Blue with white cuffs/black shorts & Pure White with Celeste sash Away
  URU: {
    home: {
      primary: '#38BDF8',
      secondary: '#FFFFFF',
      accent: '#FACC15',
      shorts: '#090D16',
      motif: 'pinstripe',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#38BDF8',
      accent: '#090D16',
      shorts: '#FFFFFF',
      motif: 'shoulder_sash',
    },
  },
  // 23. VENEZUELA: La Vinotinto Rich Burgundy Wine (#6B1028) with gold trim & White Vinotinto chest-band Away
  VEN: {
    home: {
      primary: '#6B1028',
      secondary: '#FACC15',
      accent: '#FFFFFF',
      shorts: '#6B1028',
      motif: 'chevron_v',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#6B1028',
      accent: '#FACC15',
      shorts: '#6B1028',
      motif: 'zellij_band',
    },
  },
  // 24. VIETNAM: Golden Star Warriors Crimson Red (#DA251D) with Đông Sơn bronze-drum sunburst & Golden Star Home, White/Crimson V-chevron Away
  VIE: {
    home: {
      primary: '#DA251D',
      secondary: '#FFCD00',
      accent: '#F59E0B',
      shorts: '#DA251D',
      motif: 'dong_son_star',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#DA251D',
      accent: '#FFCD00',
      shorts: '#FFFFFF',
      motif: 'chevron_v',
    },
  },
  // Additional Popular Football Nations for Extra Distinctness
  SCO: {
    home: {
      primary: '#0F2557',
      secondary: '#38BDF8',
      accent: '#FBBF24',
      shorts: '#FFFFFF',
      motif: 'SALTIRE',
    },
    away: {
      primary: '#F8FAFC',
      secondary: '#7E22CE',
      accent: '#0F2557',
      shorts: '#0F2557',
      motif: 'shoulder_sash',
    },
  },
  SEN: {
    home: {
      primary: '#FFFFFF',
      secondary: '#00853F',
      accent: '#FDEF42',
      shorts: '#FFFFFF',
      motif: 'chevron_v',
    },
    away: {
      primary: '#00853F',
      secondary: '#FDEF42',
      accent: '#E31B23',
      shorts: '#00853F',
      motif: 'naija_zigzag',
    },
  },
  EGY: {
    home: {
      primary: '#CE1126',
      secondary: '#090D16',
      accent: '#D4AF37',
      shorts: '#FFFFFF',
      motif: 'VERTICAL_STRIPES',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#D4AF37',
      accent: '#090D16',
      shorts: '#090D16',
      motif: 'zellij_band',
    },
  },
  IND: {
    home: {
      primary: '#0284C7',
      secondary: '#F97316',
      accent: '#16A34A',
      shorts: '#0369A1',
      motif: 'tiger_claw',
    },
    away: {
      primary: '#F97316',
      secondary: '#1E3A8A',
      accent: '#FFFFFF',
      shorts: '#FFFFFF',
      motif: 'chevron_v',
    },
  },
  THA: {
    home: {
      primary: '#1E3A8A',
      secondary: '#D4AF37',
      accent: '#DC2626',
      shorts: '#1E3A8A',
      motif: 'azulejo_tile',
    },
    away: {
      primary: '#DC2626',
      secondary: '#F8FAFC',
      accent: '#D4AF37',
      shorts: '#DC2626',
      motif: 'pinstripe',
    },
  },
  IDN: {
    home: {
      primary: '#DC2626',
      secondary: '#FFFFFF',
      accent: '#D4AF37',
      shorts: '#FFFFFF',
      motif: 'yoke_shoulders',
    },
    away: {
      primary: '#FFFFFF',
      secondary: '#15803D',
      accent: '#DC2626',
      shorts: '#15803D',
      motif: 'chevron_v',
    },
  },
  PER: {
    home: {
      primary: '#FFFFFF',
      secondary: '#D91023',
      accent: '#D4AF37',
      shorts: '#FFFFFF',
      motif: 'SASH',
    },
    away: {
      primary: '#D91023',
      secondary: '#FFFFFF',
      accent: '#090D16',
      shorts: '#D91023',
      motif: 'center_vertical_stripe',
    },
  },
};

function isLightHex(hex: string): boolean {
  const clean = (hex || '#ffffff').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (!Number.isFinite(num)) return false;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return r * 0.299 + g * 0.587 + b * 0.114 > 175;
}

function hashCountryCode(code: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < code.length; i++) {
    h ^= code.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

const MULTI_PATTERN_POOL: readonly FlagKitMotif[] = [
  'chevron_v',
  'aztec_geo',
  'naija_zigzag',
  'azulejo_tile',
  'shoulder_sash',
  'pinstripe',
  'center_vertical_stripe',
  'CROSS',
  'SALTIRE',
  'CHECKERS',
  'HORIZONTAL_HOOPS',
  'VERTICAL_STRIPES',
  'HALVED',
  'yoke_shoulders',
  'sunburst',
  'horizon_wave',
  'zellij_band',
];

/**
 * Generates Authentic 2026 International Home & Away Kits for ALL 214+ World Nations!
 * Nations with bespoke overrides wear their iconic real-world national colors & patterns,
 * while remaining nations receive deterministic multi-pattern differentiation so nations
 * sharing flag colors still wear distinct kit cuts and patterns!
 */
export function getFlagAuthenticKitColorsAndPattern(
  countryCodeOrName?: string,
  flagEmoji?: string,
): NationFlagKitPair {
  const spec = resolveCountryFlagSpec(countryCodeOrName, flagEmoji);
  const code = spec.code.toUpperCase();

  const override = ICONIC_FLAG_KIT_OVERRIDES[code];
  if (override) {
    return {
      countryCode: code,
      home: {
        ...override.home,
        legacyStyle: FLAG_MOTIF_TO_LEGACY_STYLE[override.home.motif],
      },
      away: {
        ...override.away,
        legacyStyle: FLAG_MOTIF_TO_LEGACY_STYLE[override.away.motif],
      },
    };
  }

  const codeHash = hashCountryCode(code);
  const b = spec.base;
  let primary = '#DA251D';
  let secondary = '#FFFFFF';
  let accent = '#FBBF24';
  let motif: FlagKitMotif =
    MULTI_PATTERN_POOL[codeHash % MULTI_PATTERN_POOL.length];

  if (b.type === 'NORDIC_CROSS' || b.type === 'CENTER_CROSS') {
    primary = b.bg;
    secondary = b.cross;
    accent = b.outerCross || (isLightHex(b.bg) ? '#0F172A' : '#FFFFFF');
    motif = codeHash % 2 === 0 ? 'CROSS' : 'yoke_shoulders';
  } else if (b.type === 'SALTIRE') {
    primary = b.bg;
    secondary = b.saltire;
    accent = b.leftRight || b.outerSaltire || '#FFFFFF';
    motif = 'SALTIRE';
  } else if (b.type === 'DIAGONAL_BAND' || b.type === 'DIAGONAL_SPLIT') {
    primary = b.topColor;
    secondary = b.type === 'DIAGONAL_BAND' ? b.bandColor : b.bottomColor;
    accent =
      b.type === 'DIAGONAL_BAND'
        ? b.fimbriationColor || b.bottomColor
        : '#FFFFFF';
    motif = codeHash % 2 === 0 ? 'shoulder_sash' : 'SASH';
  } else if (b.type === 'QUARTERS') {
    primary = b.c2;
    secondary = b.c1;
    accent = b.c3;
    motif = codeHash % 2 === 0 ? 'CHECKERS' : 'HALVED';
  } else if (b.type === 'SOUTH_AFRICA') {
    primary = '#FFB81C';
    secondary = '#007749';
    accent = '#001489';
    motif = 'chevron_v';
  } else if (b.type === 'VANUATU') {
    primary = '#FDCE12';
    secondary = '#009543';
    accent = '#090D16';
    motif = 'naija_zigzag';
  } else if (b.type === 'NEPAL') {
    primary = '#DC143C';
    secondary = '#003893';
    accent = '#FFFFFF';
    motif = 'aztec_geo';
  } else if (b.type === 'RAYS_BL') {
    primary = b.colors[2] || '#D62828';
    secondary = b.colors[1] || '#FCD856';
    accent = b.colors[0] || '#003F87';
    motif = 'sunburst';
  } else if (b.type === 'V_BANDS') {
    const distinct = Array.from(new Set(b.colors));
    primary = b.colors[0];
    secondary = b.colors[1] || '#FFFFFF';
    accent = distinct[2] || b.colors[2] || '#FBBF24';
    const vPool: FlagKitMotif[] = [
      'VERTICAL_STRIPES',
      'center_vertical_stripe',
      'pinstripe',
      'yoke_shoulders',
      'HALVED',
      'chevron_v',
    ];
    motif = vPool[codeHash % vPool.length];
  } else if (b.type === 'HOIST_AND_HBANDS') {
    primary = b.hoistColor;
    secondary = b.colors[0] || '#FFFFFF';
    accent = b.colors[1] || b.colors[b.colors.length - 1] || '#0F172A';
    motif = codeHash % 2 === 0 ? 'chevron_v' : 'yoke_shoulders';
  } else if (b.type === 'H_BANDS') {
    const distinct = Array.from(new Set(b.colors));
    primary = b.colors[0];
    secondary = b.colors[1] || '#FFFFFF';
    accent = distinct[2] || b.colors[b.colors.length - 1] || '#FBBF24';
    const hPool: FlagKitMotif[] = [
      'HORIZONTAL_HOOPS',
      'chevron_v',
      'shoulder_sash',
      'yoke_shoulders',
      'zellij_band',
      'pinstripe',
      'center_vertical_stripe',
      'horizon_wave',
    ];
    motif = hPool[codeHash % hPool.length];
  } else if (b.type === 'SOLID') {
    primary = b.color;
    const starOv = (spec.overlays || []).find((o) => o.type === 'STAR');
    const sunOv = (spec.overlays || []).find(
      (o) => o.type === 'SUN' || o.type === 'CIRCLE',
    );
    const serrated = (spec.overlays || []).find(
      (o) => o.type === 'SERRATED_HOIST',
    );
    if (serrated && serrated.type === 'SERRATED_HOIST') {
      primary = serrated.rightColor;
      secondary = '#FFFFFF';
      accent = '#FBBF24';
      motif = 'naija_zigzag';
    } else if (starOv && starOv.type === 'STAR') {
      secondary = starOv.color;
      accent = '#FFFFFF';
      motif = codeHash % 2 === 0 ? 'STAR_EMBLEM' : 'sunburst';
    } else if (sunOv && (sunOv.type === 'SUN' || sunOv.type === 'CIRCLE')) {
      secondary = sunOv.color;
      accent = '#FFFFFF';
      motif = codeHash % 2 === 0 ? 'SUN_DISC' : 'horizon_wave';
    } else {
      secondary = isLightHex(primary) ? '#0F172A' : '#FFFFFF';
      accent = '#FBBF24';
      motif = MULTI_PATTERN_POOL[codeHash % MULTI_PATTERN_POOL.length];
    }
  }

  const homeLight = isLightHex(primary);
  let awayPrimary = secondary;
  if (
    awayPrimary.toLowerCase() === primary.toLowerCase() ||
    isLightHex(awayPrimary) === homeLight
  ) {
    awayPrimary = homeLight
      ? isLightHex(accent)
        ? '#0F172A'
        : accent
      : '#F8FAFC';
  }
  const awaySecondary = primary;
  const awayAccent = accent === awayPrimary ? secondary : accent;
  const awayMotif =
    MULTI_PATTERN_POOL[(codeHash + 5) % MULTI_PATTERN_POOL.length];

  return {
    countryCode: code,
    home: {
      primary,
      secondary,
      accent,
      shorts: isLightHex(primary) ? secondary : primary,
      motif,
      legacyStyle: FLAG_MOTIF_TO_LEGACY_STYLE[motif],
    },
    away: {
      primary: awayPrimary,
      secondary: awaySecondary,
      accent: awayAccent,
      shorts: isLightHex(awayPrimary) ? awaySecondary : awayPrimary,
      motif: awayMotif,
      legacyStyle: FLAG_MOTIF_TO_LEGACY_STYLE[awayMotif],
    },
  };
}

/**
 * Draws an Authentic 2026 National Team Stickman Jersey Torso on an HTML5 2D Canvas,
 * supporting all 24 bespoke & geometric motifs plus miniature national flag chest badge!
 */
export function drawFlagAuthenticJerseyTorsoOnCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  kit: FlagAuthenticSingleKitSpec,
  countryCode: string,
  options?: {
    hasGoldTrim?: boolean;
    isGK?: boolean;
    collarCut?: string;
    shirtDesignStyle?: string;
    shirtAccentHex?: string;
  },
) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.max(2, w * 0.22));
  ctx.clip();

  if (options?.isGK) {
    ctx.fillStyle = '#EAB308';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(x, y + h * 0.22, w, h * 0.22);
    ctx.fillStyle = kit.primary;
    ctx.fillRect(x, y + h * 0.44, w, h * 0.12);
  } else {
    ctx.fillStyle = kit.primary;
    ctx.fillRect(x, y, w, h);

    const m = kit.motif;
    ctx.fillStyle = kit.secondary;
    ctx.strokeStyle = kit.secondary;

    if (m === 'VERTICAL_STRIPES') {
      const sw = w / 5;
      ctx.fillRect(x + sw, y, sw, h);
      ctx.fillRect(x + sw * 3, y, sw, h);
    } else if (m === 'center_vertical_stripe') {
      ctx.fillRect(x + w * 0.36, y, w * 0.28, h);
      ctx.fillStyle = kit.accent;
      ctx.fillRect(x + w * 0.46, y, w * 0.08, h);
    } else if (m === 'pinstripe') {
      ctx.lineWidth = Math.max(0.8, w * 0.06);
      for (let i = 1; i <= 4; i++) {
        const px = x + (w * i) / 5;
        ctx.beginPath();
        ctx.moveTo(px, y);
        ctx.lineTo(px, y + h);
        ctx.stroke();
      }
    } else if (m === 'HORIZONTAL_HOOPS') {
      const hh = h / 5;
      ctx.fillRect(x, y + hh, w, hh);
      ctx.fillRect(x, y + hh * 3, w, hh);
    } else if (m === 'HALVED') {
      ctx.fillRect(x + w / 2, y, w / 2, h);
    } else if (m === 'yoke_shoulders') {
      ctx.fillRect(x, y, w, h * 0.28);
      ctx.fillStyle = kit.accent;
      ctx.fillRect(x, y + h * 0.28, w, h * 0.08);
      // Side panel flashes
      ctx.fillStyle = kit.secondary;
      ctx.fillRect(x, y + h * 0.36, w * 0.14, h * 0.64);
      ctx.fillRect(x + w * 0.86, y + h * 0.36, w * 0.14, h * 0.64);
    } else if (m === 'CROSS') {
      const cw = Math.max(2.2, w * 0.24);
      ctx.fillRect(x + w / 2 - cw / 2, y, cw, h);
      ctx.fillRect(x, y + h * 0.36 - cw / 2, w, cw);
    } else if (m === 'SALTIRE') {
      ctx.lineWidth = Math.max(2.2, w * 0.22);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.moveTo(x + w, y);
      ctx.lineTo(x, y + h);
      ctx.stroke();
    } else if (m === 'CHECKERS') {
      const cols = 4;
      const rows = 4;
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((r + c) % 2 === 1) {
            ctx.fillRect(x + c * cw, y + r * ch, cw + 0.3, ch + 0.3);
          }
        }
      }
    } else if (m === 'azulejo_tile') {
      // Geometric diamond porcelain tile weave
      ctx.lineWidth = Math.max(0.9, w * 0.06);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const dcx = x + (c + 0.5) * (w / 3);
          const dcy = y + (r + 0.5) * (h / 3);
          const dr = Math.min(w, h) * 0.15;
          ctx.beginPath();
          ctx.moveTo(dcx, dcy - dr);
          ctx.lineTo(dcx + dr, dcy);
          ctx.lineTo(dcx, dcy + dr);
          ctx.lineTo(dcx - dr, dcy);
          ctx.closePath();
          ctx.stroke();
        }
      }
    } else if (m === 'SASH' || m === 'shoulder_sash') {
      ctx.lineWidth = Math.max(2.8, w * 0.24);
      ctx.beginPath();
      ctx.moveTo(x - 2, y + h + 2);
      ctx.lineTo(x + w + 2, y - 2);
      ctx.stroke();
      if (m === 'shoulder_sash') {
        ctx.strokeStyle = kit.accent;
        ctx.lineWidth = Math.max(1.2, w * 0.1);
        ctx.beginPath();
        ctx.moveTo(x - 2, y + h - 2);
        ctx.lineTo(x + w - 2, y - 2);
        ctx.stroke();
      }
    } else if (m === 'CHEVRON' || m === 'chevron_v') {
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.16);
      ctx.lineTo(x + w / 2, y + h * 0.48);
      ctx.lineTo(x + w, y + h * 0.16);
      ctx.lineTo(x + w, y + h * 0.34);
      ctx.lineTo(x + w / 2, y + h * 0.66);
      ctx.lineTo(x, y + h * 0.34);
      ctx.closePath();
      ctx.fill();
      if (m === 'chevron_v') {
        ctx.strokeStyle = kit.accent;
        ctx.lineWidth = Math.max(1, w * 0.08);
        ctx.beginPath();
        ctx.moveTo(x, y + h * 0.4);
        ctx.lineTo(x + w / 2, y + h * 0.72);
        ctx.lineTo(x + w, y + h * 0.4);
        ctx.stroke();
      }
    } else if (m === 'naija_zigzag') {
      ctx.lineWidth = Math.max(1.6, w * 0.12);
      for (let z = 0; z < 3; z++) {
        const zy = y + h * (0.2 + z * 0.25);
        ctx.strokeStyle = z % 2 === 0 ? kit.secondary : kit.accent;
        ctx.beginPath();
        ctx.moveTo(x, zy);
        ctx.lineTo(x + w * 0.25, zy + h * 0.14);
        ctx.lineTo(x + w * 0.5, zy);
        ctx.lineTo(x + w * 0.75, zy + h * 0.14);
        ctx.lineTo(x + w, zy);
        ctx.stroke();
      }
    } else if (m === 'aztec_geo') {
      // Aztec Sun-Stone Concentric Ring + Geometric Bands
      ctx.strokeStyle = kit.secondary;
      ctx.lineWidth = Math.max(1.2, w * 0.09);
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.5, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = kit.accent;
      ctx.fillRect(x, y + h * 0.24, w, h * 0.08);
      ctx.fillRect(x, y + h * 0.72, w, h * 0.08);
    } else if (m === 'horizon_wave') {
      ctx.lineWidth = Math.max(1.6, w * 0.12);
      ctx.strokeStyle = kit.secondary;
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.42);
      ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.24, x + w, y + h * 0.46);
      ctx.stroke();
      ctx.strokeStyle = kit.accent;
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.58);
      ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.76, x + w, y + h * 0.54);
      ctx.stroke();
    } else if (m === 'zellij_band') {
      ctx.fillStyle = kit.secondary;
      ctx.fillRect(x, y + h * 0.34, w, h * 0.24);
      ctx.strokeStyle = kit.accent;
      ctx.lineWidth = Math.max(1, w * 0.07);
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.34);
      ctx.lineTo(x + w, y + h * 0.34);
      ctx.moveTo(x, y + h * 0.58);
      ctx.lineTo(x + w, y + h * 0.58);
      ctx.stroke();
    } else if (m === 'fern_leaf') {
      ctx.strokeStyle = kit.secondary;
      ctx.lineWidth = Math.max(1.4, w * 0.1);
      ctx.beginPath();
      ctx.moveTo(x + w * 0.18, y + h * 0.85);
      ctx.quadraticCurveTo(x + w * 0.45, y + h * 0.4, x + w * 0.82, y + h * 0.14);
      ctx.stroke();
    } else if (m === 'tiger_claw') {
      ctx.strokeStyle = kit.secondary;
      ctx.lineWidth = Math.max(1.4, w * 0.1);
      for (let tc = 0; tc < 3; tc++) {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.1, y + h * (0.22 + tc * 0.2));
        ctx.lineTo(x + w * 0.48, y + h * (0.34 + tc * 0.2));
        ctx.moveTo(x + w * 0.9, y + h * (0.28 + tc * 0.2));
        ctx.lineTo(x + w * 0.55, y + h * (0.4 + tc * 0.2));
        ctx.stroke();
      }
    } else if (m === 'sunburst' || m === 'dong_son_star') {
      ctx.strokeStyle = kit.secondary;
      ctx.lineWidth = Math.max(0.9, w * 0.06);
      const scx = x + w / 2;
      const scy = y + h * 0.48;
      for (let r = 0; r < 8; r++) {
        const ang = (r * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(scx, scy);
        ctx.lineTo(scx + Math.cos(ang) * w * 0.55, scy + Math.sin(ang) * h * 0.55);
        ctx.stroke();
      }
      if (m === 'dong_son_star') {
        ctx.beginPath();
        ctx.arc(scx, scy, Math.min(w, h) * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        const pts = buildStarPolygonPoints(
          scx,
          scy,
          Math.min(w, h) * 0.26,
          5,
          0.382,
          0,
        );
        ctx.fillStyle = kit.secondary;
        ctx.beginPath();
        pts.forEach(([px, py], idx) =>
          idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py),
        );
        ctx.closePath();
        ctx.fill();
      }
    } else if (m === 'STAR_EMBLEM') {
      const pts = buildStarPolygonPoints(
        x + w / 2,
        y + h * 0.44,
        Math.min(w, h) * 0.34,
        5,
        0.382,
        0,
      );
      ctx.beginPath();
      pts.forEach(([px, py], idx) =>
        idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py),
      );
      ctx.closePath();
      ctx.fill();
    } else if (m === 'SUN_DISC') {
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.44, Math.min(w, h) * 0.24, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bespoke Armory Shirt Design Overlays (#9–#25)
    const dStyle = options?.shirtDesignStyle;
    const accHex = options?.shirtAccentHex || (options?.hasGoldTrim ? '#FBBF24' : kit.accent);
    if (dStyle === 'DIAGONAL_SASH') {
      ctx.strokeStyle = accHex;
      ctx.lineWidth = Math.max(2.4, w * 0.22);
      ctx.beginPath();
      ctx.moveTo(x - 1, y + h + 1);
      ctx.lineTo(x + w + 1, y - 1);
      ctx.stroke();
    } else if (dStyle === 'DOUBLE_CHEVRON') {
      ctx.strokeStyle = accHex;
      ctx.lineWidth = Math.max(1.5, w * 0.12);
      [0.24, 0.44].forEach((cyRatio) => {
        ctx.beginPath();
        ctx.moveTo(x, y + h * cyRatio);
        ctx.lineTo(x + w / 2, y + h * (cyRatio + 0.22));
        ctx.lineTo(x + w, y + h * cyRatio);
        ctx.stroke();
      });
    } else if (dStyle === 'PINSTRIPE_LUX') {
      ctx.strokeStyle = accHex;
      ctx.lineWidth = Math.max(0.8, w * 0.055);
      [0.2, 0.4, 0.6, 0.8].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(x + w * rx, y);
        ctx.lineTo(x + w * rx, y + h);
        ctx.stroke();
      });
    } else if (dStyle === 'HONEYCOMB_HEX' || dStyle === 'DRAGON_SCALES') {
      ctx.strokeStyle = accHex;
      ctx.lineWidth = Math.max(0.8, w * 0.055);
      for (let ry = 0.25; ry <= 0.8; ry += 0.26) {
        ctx.beginPath();
        ctx.arc(x + w * 0.32, y + h * ry, w * 0.14, 0, Math.PI);
        ctx.arc(x + w * 0.68, y + h * ry, w * 0.14, 0, Math.PI);
        ctx.stroke();
      }
    } else if (dStyle === 'GOLD_EPAULETTES') {
      ctx.fillStyle = '#FBBF24';
      ctx.fillRect(x, y, w * 0.28, h * 0.14);
      ctx.fillRect(x + w * 0.72, y, w * 0.28, h * 0.14);
    } else if (dStyle === 'NEON_PIPING' || dStyle === 'VORTEX_VENTS' || dStyle === 'MESH_PANELS') {
      ctx.fillStyle = accHex;
      ctx.fillRect(x, y + h * 0.16, w * 0.14, h * 0.76);
      ctx.fillRect(x + w * 0.86, y + h * 0.16, w * 0.14, h * 0.76);
    } else if (dStyle === 'HERALDIC_QUARTERS') {
      ctx.fillStyle = kit.secondary;
      ctx.fillRect(x + w / 2, y, w / 2, h / 2);
      ctx.fillRect(x, y + h / 2, w / 2, h / 2);
    } else if (dStyle === 'TROPICAL_WAVE') {
      ctx.strokeStyle = accHex;
      ctx.lineWidth = Math.max(1.4, w * 0.1);
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.72);
      ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.5, x + w, y + h * 0.76);
      ctx.stroke();
    } else if (dStyle === 'PLATINUM_GALA' || dStyle === 'COSMIC_STARBALL') {
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = Math.max(1.2, w * 0.08);
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.52, Math.min(w, h) * 0.34, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Collar Cut Variants (POLO_FOLD, LACE_UP, MANDARIN, TURTLENECK, CREW, VNECK)
    const cCut = options?.collarCut || 'VNECK';
    ctx.fillStyle = options?.hasGoldTrim ? '#FBBF24' : accHex;
    if (cCut === 'POLO_FOLD') {
      ctx.fillRect(x + w * 0.2, y, w * 0.24, h * 0.16);
      ctx.fillRect(x + w * 0.56, y, w * 0.24, h * 0.16);
    } else if (cCut === 'LACE_UP') {
      ctx.fillRect(x + w * 0.44, y, w * 0.12, h * 0.28);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.36, y + h * 0.12);
      ctx.lineTo(x + w * 0.64, y + h * 0.2);
      ctx.moveTo(x + w * 0.64, y + h * 0.12);
      ctx.lineTo(x + w * 0.36, y + h * 0.2);
      ctx.stroke();
    } else if (cCut === 'MANDARIN' || cCut === 'TURTLENECK') {
      ctx.fillRect(x + w * 0.24, y, w * 0.52, h * 0.13);
    } else if (cCut === 'CREW') {
      ctx.beginPath();
      ctx.arc(x + w / 2, y, w * 0.22, 0, Math.PI);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(x + w * 0.28, y);
      ctx.lineTo(x + w * 0.72, y);
      ctx.lineTo(x + w / 2, y + h * 0.2);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Mini Nation Flag Badge on Upper Chest (if torso is large enough)
  if (w >= 14) {
    const fw = Math.max(4.5, w * 0.28);
    const fh = fw * 0.68;
    drawCountryFlagOnCanvas(
      ctx,
      countryCode,
      x + w * 0.6,
      y + h * 0.14,
      fw,
      fh,
      {borderColor: '#020617', borderWidth: 0.6},
    );
  }

  // Subtle cel-shaded highlight
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(x, y, w * 0.38, h);

  ctx.restore();

  // Outer Cel-Shaded Outline
  ctx.save();
  ctx.strokeStyle = options?.hasGoldTrim ? '#FBBF24' : '#000000';
  ctx.lineWidth = options?.hasGoldTrim ? 2.2 : 1.9;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.max(2, w * 0.22));
  ctx.stroke();
  ctx.restore();
}

/**
 * SVG Locker & Preview Authentic 2026 National Team Jersey (<KitJersey />)
 * Supports all 214 Nations' bespoke Home/Away patterns, Short/Long Sleeves, and mini Flag Chest Crest!
 */
export function KitJersey({
  countryCode,
  variant = 'HOME',
  isLongSleeve = false,
  hasGoldTrim = false,
  size = 34,
}: {
  countryCode: string;
  variant?: 'HOME' | 'AWAY';
  isLongSleeve?: boolean;
  hasGoldTrim?: boolean;
  size?: number;
}) {
  const uid = React.useId();
  const clipId = `flag-jersey-${uid}`;
  const flagSpec = resolveCountryFlagSpec(countryCode);
  const kitPair = getFlagAuthenticKitColorsAndPattern(countryCode);
  const kit = variant === 'AWAY' ? kitPair.away : kitPair.home;

  const shortJerseyPath =
    'M10 5 L14 3 L22 3 L26 5 L33 11 L29 17 L25 14 L25 33 L11 33 L11 14 L7 17 L3 11 Z';
  const longJerseyPath =
    'M10 5 L14 3 L22 3 L26 5 L34 14 L34 26 L30 27 L28 16 L25 14 L25 33 L11 33 L11 14 L8 16 L6 27 L2 26 L2 14 Z';
  const jerseyPath = isLongSleeve ? longJerseyPath : shortJerseyPath;

  const starPts = pointsToSvgAttr(
    buildStarPolygonPoints(18, 19.5, 5.8, 5, 0.382, 0),
  );
  const m = kit.motif;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className="shrink-0 drop-shadow">
      <defs>
        <clipPath id={clipId}>
          <path d={jerseyPath} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="36" height="36" fill={kit.primary} />
        {kit.sleeveColor && (
          <>
            <rect x="0" y="0" width="11" height="28" fill={kit.sleeveColor} />
            <rect x="25" y="0" width="11" height="28" fill={kit.sleeveColor} />
          </>
        )}

        {m === 'VERTICAL_STRIPES' && (
          <>
            <rect x="11.5" y="0" width="3.5" height="36" fill={kit.secondary} />
            <rect x="17" y="0" width="3.5" height="36" fill={kit.secondary} />
            <rect x="22.5" y="0" width="3.5" height="36" fill={kit.secondary} />
          </>
        )}
        {m === 'center_vertical_stripe' && (
          <>
            <rect x="14.5" y="0" width="7" height="36" fill={kit.secondary} />
            <rect x="17" y="0" width="2" height="36" fill={kit.accent} />
          </>
        )}
        {m === 'pinstripe' && (
          <>
            {[12, 15, 18, 21, 24].map((px) => (
              <line
                key={px}
                x1={px}
                y1="0"
                x2={px}
                y2="36"
                stroke={kit.secondary}
                strokeWidth="0.95"
              />
            ))}
          </>
        )}
        {m === 'HORIZONTAL_HOOPS' && (
          <>
            <rect x="0" y="10" width="36" height="4.2" fill={kit.secondary} />
            <rect x="0" y="18.5" width="36" height="4.2" fill={kit.secondary} />
            <rect x="0" y="27" width="36" height="4.2" fill={kit.secondary} />
          </>
        )}
        {m === 'HALVED' && (
          <rect x="18" y="0" width="18" height="36" fill={kit.secondary} />
        )}
        {m === 'yoke_shoulders' && (
          <>
            <rect x="0" y="0" width="36" height="11.5" fill={kit.secondary} />
            <rect x="0" y="11.5" width="36" height="2" fill={kit.accent} />
            <rect x="11" y="13.5" width="2.2" height="20" fill={kit.secondary} />
            <rect x="22.8" y="13.5" width="2.2" height="20" fill={kit.secondary} />
          </>
        )}
        {m === 'CROSS' && (
          <>
            <rect x="15.8" y="0" width="4.4" height="36" fill={kit.secondary} />
            <rect x="0" y="14.5" width="36" height="4.4" fill={kit.secondary} />
          </>
        )}
        {m === 'SALTIRE' && (
          <path
            d="M4,4 L32,34 M32,4 L4,34"
            stroke={kit.secondary}
            strokeWidth="4.4"
          />
        )}
        {m === 'CHECKERS' && (
          <>
            {[0, 1, 2, 3, 4].map((r) =>
              [0, 1, 2, 3].map((c) =>
                (r + c) % 2 === 1 ? (
                  <rect
                    key={`${r}-${c}`}
                    x={11 + c * 3.5}
                    y={6 + r * 5.4}
                    width="3.6"
                    height="5.5"
                    fill={kit.secondary}
                  />
                ) : null,
              ),
            )}
          </>
        )}
        {m === 'azulejo_tile' && (
          <g fill="none" stroke={kit.secondary} strokeWidth="1.2">
            {[11, 19, 27].map((ry) =>
              [14, 22].map((cx) => (
                <polygon
                  key={`${cx}-${ry}`}
                  points={`${cx},${ry - 3.5} ${cx + 3.5},${ry} ${cx},${ry + 3.5} ${cx - 3.5},${ry}`}
                />
              )),
            )}
          </g>
        )}
        {(m === 'SASH' || m === 'shoulder_sash') && (
          <>
            <polygon points="5,33 10,35 31,5 26,3" fill={kit.secondary} />
            {m === 'shoulder_sash' && (
              <polygon points="8,33 11,34 32,7 29,5" fill={kit.accent} />
            )}
          </>
        )}
        {(m === 'CHEVRON' || m === 'chevron_v') && (
          <>
            <polygon
              points="7,11 18,21 29,11 29,16 18,26 7,16"
              fill={kit.secondary}
            />
            {m === 'chevron_v' && (
              <polyline
                points="9,18 18,27 27,18"
                fill="none"
                stroke={kit.accent}
                strokeWidth="2"
              />
            )}
          </>
        )}
        {m === 'naija_zigzag' && (
          <>
            <polyline
              points="8,12 13,18 18,12 23,18 28,12"
              fill="none"
              stroke={kit.secondary}
              strokeWidth="2.6"
            />
            <polyline
              points="8,19 13,25 18,19 23,25 28,19"
              fill="none"
              stroke={kit.accent}
              strokeWidth="2.4"
            />
            <polyline
              points="8,26 13,32 18,26 23,32 28,26"
              fill="none"
              stroke={kit.secondary}
              strokeWidth="2.6"
            />
          </>
        )}
        {m === 'aztec_geo' && (
          <>
            <circle
              cx="18"
              cy="19.5"
              r="7.2"
              fill="none"
              stroke={kit.secondary}
              strokeWidth="2"
            />
            <circle
              cx="18"
              cy="19.5"
              r="3.6"
              fill="none"
              stroke={kit.accent}
              strokeWidth="1.5"
            />
            <rect x="11" y="10" width="14" height="1.8" fill={kit.accent} />
            <rect x="11" y="28" width="14" height="1.8" fill={kit.accent} />
          </>
        )}
        {m === 'horizon_wave' && (
          <>
            <path
              d="M6,16 Q18,10 30,17"
              fill="none"
              stroke={kit.secondary}
              strokeWidth="2.8"
            />
            <path
              d="M6,22 Q18,28 30,21"
              fill="none"
              stroke={kit.accent}
              strokeWidth="2.4"
            />
          </>
        )}
        {m === 'zellij_band' && (
          <>
            <rect x="0" y="14" width="36" height="7" fill={kit.secondary} />
            <line
              x1="0"
              y1="14"
              x2="36"
              y2="14"
              stroke={kit.accent}
              strokeWidth="1.4"
            />
            <line
              x1="0"
              y1="21"
              x2="36"
              y2="21"
              stroke={kit.accent}
              strokeWidth="1.4"
            />
          </>
        )}
        {m === 'fern_leaf' && (
          <path
            d="M12,30 Q17,19 25,10 M15,24 L12,21 M17,20 L21,21 M19,16 L16,13 M22,13 L25,14"
            fill="none"
            stroke={kit.secondary}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
        {m === 'tiger_claw' && (
          <g stroke={kit.secondary} strokeWidth="2.1" strokeLinecap="round">
            <line x1="10" y1="12" x2="17" y2="16" />
            <line x1="26" y1="15" x2="19" y2="19" />
            <line x1="10" y1="20" x2="17" y2="24" />
            <line x1="26" y1="23" x2="19" y2="27" />
          </g>
        )}
        {(m === 'sunburst' || m === 'dong_son_star') && (
          <>
            <g stroke={kit.secondary} strokeWidth="1.1" opacity="0.85">
              <line x1="18" y1="8" x2="18" y2="31" />
              <line x1="8" y1="19.5" x2="28" y2="19.5" />
              <line x1="11" y1="12.5" x2="25" y2="26.5" />
              <line x1="25" y1="12.5" x2="11" y2="26.5" />
            </g>
            {m === 'dong_son_star' && (
              <>
                <circle
                  cx="18"
                  cy="19.5"
                  r="7.4"
                  fill="none"
                  stroke={kit.accent}
                  strokeWidth="1.2"
                />
                <polygon
                  points={starPts}
                  fill={kit.secondary}
                  stroke="#020617"
                  strokeWidth="0.6"
                />
              </>
            )}
          </>
        )}
        {m === 'STAR_EMBLEM' && (
          <polygon
            points={starPts}
            fill={kit.secondary}
            stroke="#020617"
            strokeWidth="0.6"
          />
        )}
        {m === 'SUN_DISC' && (
          <circle
            cx="18"
            cy="19"
            r="5.2"
            fill={kit.secondary}
            stroke={kit.accent}
            strokeWidth="0.9"
          />
        )}

        {/* Mini National Flag Badge on Chest */}
        <g transform="translate(19.5, 9.2) scale(0.085)">
          {renderCountryFlagSvgContent(flagSpec)}
          <rect
            x="0"
            y="0"
            width="60"
            height="40"
            fill="none"
            stroke="#020617"
            strokeWidth="5"
          />
        </g>

        {/* Cel-Shaded Specular Sheen & Collar */}
        <polygon
          points="0,0 18,0 14,36 0,36"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />
        <polygon
          points="14,3 18,8.5 22,3"
          fill="#0F172A"
          stroke={hasGoldTrim ? '#FBBF24' : kit.accent}
          strokeWidth="1.2"
        />
      </g>
      <path
        d={jerseyPath}
        fill="none"
        stroke="#020617"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d={jerseyPath}
        fill="none"
        stroke={hasGoldTrim ? '#FBBF24' : '#FFFFFF'}
        strokeWidth="0.9"
        strokeOpacity="0.78"
      />
    </svg>
  );
}

