import {ALL_WORLD_NATIONS_RAW} from './worldNationsData';

export type WorldRankTierId =
  | 'WORLD_SUPERPOWER'
  | 'ELITE_CONTENDER'
  | 'CONTINENTAL_COMPETITOR'
  | 'UNDERDOG_CHALLENGER'
  | 'TRUE_UNDERDOG_MINNOW';

export interface WorldNationCalibrationSpec {
  rank: number;
  points: number;
  delta: number; // positive = moved up (e.g. +1), negative = moved down (e.g. -1), 0 = unchanged
  movementBadge: string; // e.g. '▲ +1', '▼ -1', '━'
  syncDate: string; // YYYY-MM-DD
  baseOvr: number;
  att: number;
  mid: number;
  def: number;
  tierId: WorldRankTierId;
  tierLabel: string;
  tierBadgeColor: string;
}

export interface LiveWorldRankingSnapshot {
  syncDate: string;
  standings: Record<
    string,
    {
      rank: number;
      points: number;
      delta: number;
      movementBadge: string;
    }
  >;
}

const STORAGE_DATE_KEY = 'lastWorldRankingSyncDate';
const STORAGE_POINTS_KEY = 'dailyWorldRankingPoints';
const STORAGE_PREV_RANKS_KEY = 'dailyWorldRankingPrevRanks';
const STORAGE_CAREER_DELTA_KEY = 'careerWorldRankingPointsDelta';

/**
 * Recalibrated 2025/2026 Men's World Ranking Table (#1 to #214) with Authentic Points (`pts`)
 * & Current Real-World Strength (`ovr`, `att`, `mid`, `def` from 56 OVR San Marino up to 92 OVR Spain & Argentina).
 */
export const BASELINE_MENS_WORLD_RANKINGS: ReadonlyArray<{
  code: string;
  rank: number;
  pts: number;
  ovr: number;
  att?: number;
  mid?: number;
  def?: number;
}> = [
  // ================= TIER S (#1–#12): WORLD ELITE CONTENDERS (87–92 OVR) =================
  {code: 'ESP', rank: 1, pts: 1882.5, ovr: 92, att: 92, mid: 93, def: 90},
  {code: 'ARG', rank: 2, pts: 1876.8, ovr: 92, att: 93, mid: 91, def: 91},
  {code: 'FRA', rank: 3, pts: 1861.2, ovr: 91, att: 92, mid: 91, def: 90},
  {code: 'ENG', rank: 4, pts: 1828.4, ovr: 90, att: 91, mid: 90, def: 89},
  {code: 'BRA', rank: 5, pts: 1796.5, ovr: 89, att: 91, mid: 88, def: 88},
  {code: 'POR', rank: 6, pts: 1789.2, ovr: 89, att: 90, mid: 90, def: 87},
  {code: 'NED', rank: 7, pts: 1774.6, ovr: 88, att: 88, mid: 88, def: 89},
  {code: 'GER', rank: 8, pts: 1768.1, ovr: 88, att: 88, mid: 89, def: 87},
  {code: 'COL', rank: 9, pts: 1752.4, ovr: 87, att: 88, mid: 87, def: 86},
  {code: 'ITA', rank: 10, pts: 1747.0, ovr: 87, att: 86, mid: 88, def: 88},
  {code: 'BEL', rank: 11, pts: 1741.6, ovr: 87, att: 88, mid: 88, def: 85},
  {code: 'URU', rank: 12, pts: 1736.2, ovr: 87, att: 88, mid: 87, def: 86},

  // ================= TIER A (#13–#31): TOURNAMENT DARK HORSES & CONTINENTAL POWERS (80–86 OVR) =================
  {code: 'MAR', rank: 13, pts: 1724.8, ovr: 86, att: 86, mid: 86, def: 86},
  {code: 'CRO', rank: 14, pts: 1716.4, ovr: 85, att: 84, mid: 87, def: 84},
  {code: 'JPN', rank: 15, pts: 1711.9, ovr: 85, att: 85, mid: 86, def: 84},
  {code: 'SEN', rank: 16, pts: 1695.2, ovr: 84, att: 85, mid: 83, def: 84},
  {code: 'USA', rank: 17, pts: 1686.5, ovr: 83, att: 83, mid: 84, def: 82},
  {code: 'SUI', rank: 18, pts: 1680.3, ovr: 83, att: 82, mid: 84, def: 83},
  {code: 'AUT', rank: 19, pts: 1674.8, ovr: 83, att: 83, mid: 84, def: 82},
  {code: 'TUR', rank: 20, pts: 1669.4, ovr: 83, att: 84, mid: 84, def: 81},
  {code: 'KOR', rank: 21, pts: 1663.9, ovr: 83, att: 85, mid: 83, def: 81},
  {code: 'MEX', rank: 22, pts: 1656.2, ovr: 82, att: 83, mid: 82, def: 81},
  {code: 'DEN', rank: 23, pts: 1650.7, ovr: 82, att: 81, mid: 83, def: 82},
  {code: 'ECU', rank: 24, pts: 1645.1, ovr: 82, att: 82, mid: 82, def: 83},
  {code: 'NGA', rank: 25, pts: 1639.6, ovr: 82, att: 85, mid: 81, def: 80},
  {code: 'CIV', rank: 26, pts: 1634.2, ovr: 82, att: 83, mid: 82, def: 81},
  {code: 'IRN', rank: 27, pts: 1628.0, ovr: 81, att: 82, mid: 80, def: 81},
  {code: 'EGY', rank: 28, pts: 1621.6, ovr: 81, att: 83, mid: 80, def: 80},
  {code: 'CAN', rank: 29, pts: 1616.1, ovr: 81, att: 82, mid: 81, def: 80},
  {code: 'NOR', rank: 30, pts: 1610.5, ovr: 81, att: 86, mid: 81, def: 76},
  {code: 'AUS', rank: 31, pts: 1604.0, ovr: 80, att: 80, mid: 80, def: 80},

  // ================= TIER B (#32–#88): COMPETITIVE CHALLENGERS & REGIONAL LEADERS (72–79 OVR) =================
  {code: 'UKR', rank: 32, pts: 1597.4, ovr: 79, att: 80, mid: 80, def: 78},
  {code: 'SRB', rank: 33, pts: 1591.2, ovr: 79, att: 81, mid: 79, def: 77},
  {code: 'POL', rank: 34, pts: 1585.6, ovr: 79, att: 81, mid: 78, def: 78},
  {code: 'SWE', rank: 35, pts: 1580.1, ovr: 79, att: 82, mid: 79, def: 77},
  {code: 'ALG', rank: 36, pts: 1574.5, ovr: 79, att: 80, mid: 79, def: 78},
  {code: 'SCO', rank: 37, pts: 1568.8, ovr: 78, att: 77, mid: 79, def: 78},
  {code: 'GRE', rank: 38, pts: 1563.2, ovr: 78, att: 78, mid: 78, def: 79},
  {code: 'CMR', rank: 39, pts: 1557.6, ovr: 78, att: 79, mid: 78, def: 77},
  {code: 'VEN', rank: 40, pts: 1552.0, ovr: 78, att: 79, mid: 78, def: 77},
  {code: 'GEO', rank: 41, pts: 1546.5, ovr: 78, att: 80, mid: 78, def: 76},
  {code: 'CZE', rank: 42, pts: 1541.0, ovr: 78, att: 78, mid: 79, def: 78},
  {code: 'HUN', rank: 43, pts: 1535.4, ovr: 78, att: 78, mid: 79, def: 77},
  {code: 'RUS', rank: 44, pts: 1530.0, ovr: 78, att: 78, mid: 78, def: 78},
  {code: 'UZB', rank: 45, pts: 1524.6, ovr: 77, att: 78, mid: 77, def: 76},
  {code: 'WAL', rank: 46, pts: 1519.2, ovr: 77, att: 77, mid: 77, def: 77},
  {code: 'MLI', rank: 47, pts: 1513.8, ovr: 77, att: 77, mid: 78, def: 76},
  {code: 'PAR', rank: 48, pts: 1508.4, ovr: 77, att: 77, mid: 77, def: 78},
  {code: 'CHI', rank: 49, pts: 1503.0, ovr: 76, att: 77, mid: 76, def: 75},
  {code: 'TUN', rank: 50, pts: 1497.6, ovr: 76, att: 75, mid: 76, def: 77},
  {code: 'QAT', rank: 51, pts: 1492.2, ovr: 76, att: 77, mid: 76, def: 75},
  {code: 'KSA', rank: 52, pts: 1486.8, ovr: 76, att: 77, mid: 76, def: 75},
  {code: 'RSA', rank: 53, pts: 1481.4, ovr: 76, att: 76, mid: 76, def: 76},
  {code: 'PAN', rank: 54, pts: 1476.0, ovr: 76, att: 76, mid: 76, def: 76},
  {code: 'ROU', rank: 55, pts: 1470.6, ovr: 76, att: 76, mid: 76, def: 76},
  {code: 'SVK', rank: 56, pts: 1465.2, ovr: 76, att: 75, mid: 77, def: 76},
  {code: 'SVN', rank: 57, pts: 1459.8, ovr: 76, att: 77, mid: 75, def: 77},
  {code: 'GHA', rank: 58, pts: 1454.4, ovr: 76, att: 77, mid: 76, def: 75},
  {code: 'PER', rank: 59, pts: 1449.0, ovr: 75, att: 75, mid: 75, def: 75},
  {code: 'IRQ', rank: 60, pts: 1443.6, ovr: 75, att: 76, mid: 75, def: 74},
  {code: 'JOR', rank: 61, pts: 1438.2, ovr: 75, att: 76, mid: 75, def: 74},
  {code: 'CRC', rank: 62, pts: 1432.8, ovr: 75, att: 74, mid: 75, def: 76},
  {code: 'IRL', rank: 63, pts: 1427.4, ovr: 75, att: 75, mid: 75, def: 76},
  {code: 'COD', rank: 64, pts: 1422.0, ovr: 75, att: 76, mid: 75, def: 74},
  {code: 'JAM', rank: 65, pts: 1416.6, ovr: 75, att: 76, mid: 74, def: 75},
  {code: 'ALB', rank: 66, pts: 1411.2, ovr: 75, att: 75, mid: 75, def: 75},
  {code: 'THA', rank: 67, pts: 1405.8, ovr: 74, att: 74, mid: 75, def: 73},
  {code: 'UAE', rank: 68, pts: 1400.4, ovr: 74, att: 75, mid: 74, def: 73},
  {code: 'FIN', rank: 69, pts: 1395.0, ovr: 74, att: 74, mid: 74, def: 74},
  {code: 'BFA', rank: 70, pts: 1389.6, ovr: 74, att: 74, mid: 74, def: 74},
  {code: 'BIH', rank: 71, pts: 1384.2, ovr: 74, att: 75, mid: 74, def: 73},
  {code: 'ISR', rank: 72, pts: 1378.8, ovr: 74, att: 75, mid: 74, def: 73},
  {code: 'NZL', rank: 73, pts: 1373.4, ovr: 74, att: 75, mid: 73, def: 74},
  {code: 'IDN', rank: 74, pts: 1368.0, ovr: 73, att: 73, mid: 74, def: 72},
  {code: 'VIE', rank: 75, pts: 1362.6, ovr: 73, att: 74, mid: 73, def: 72},
  {code: 'CPV', rank: 76, pts: 1357.2, ovr: 73, att: 74, mid: 73, def: 72},
  {code: 'ANG', rank: 77, pts: 1351.8, ovr: 73, att: 74, mid: 73, def: 72},
  {code: 'GIN', rank: 78, pts: 1346.4, ovr: 73, att: 74, mid: 73, def: 72},
  {code: 'BOL', rank: 79, pts: 1341.0, ovr: 73, att: 74, mid: 73, def: 72},
  {code: 'ISL', rank: 80, pts: 1335.6, ovr: 73, att: 73, mid: 73, def: 73},
  {code: 'MKD', rank: 81, pts: 1330.2, ovr: 73, att: 73, mid: 74, def: 72},
  {code: 'OMA', rank: 82, pts: 1324.8, ovr: 72, att: 72, mid: 72, def: 72},
  {code: 'BHR', rank: 83, pts: 1319.4, ovr: 72, att: 72, mid: 72, def: 72},
  {code: 'GAB', rank: 84, pts: 1314.0, ovr: 72, att: 74, mid: 71, def: 71},
  {code: 'ZAM', rank: 85, pts: 1308.6, ovr: 72, att: 73, mid: 72, def: 71},
  {code: 'HON', rank: 86, pts: 1303.2, ovr: 72, att: 73, mid: 72, def: 71},
  {code: 'MNE', rank: 87, pts: 1297.8, ovr: 72, att: 73, mid: 72, def: 71},
  {code: 'NIR', rank: 88, pts: 1292.4, ovr: 72, att: 71, mid: 72, def: 73},

  // ================= TIER C (#89–#145): RISING NATIONS & REGIONAL CHALLENGERS (65–71 OVR) =================
  {code: 'BUL', rank: 89, pts: 1286.5, ovr: 71, att: 71, mid: 71, def: 71},
  {code: 'HAI', rank: 90, pts: 1280.8, ovr: 71, att: 72, mid: 71, def: 70},
  {code: 'CUW', rank: 91, pts: 1275.1, ovr: 71, att: 72, mid: 71, def: 70},
  {code: 'CHN', rank: 92, pts: 1269.4, ovr: 71, att: 71, mid: 71, def: 71},
  {code: 'EQG', rank: 93, pts: 1263.7, ovr: 71, att: 71, mid: 71, def: 71},
  {code: 'SYR', rank: 94, pts: 1258.0, ovr: 71, att: 71, mid: 71, def: 71},
  {code: 'ARM', rank: 95, pts: 1252.3, ovr: 71, att: 72, mid: 71, def: 70},
  {code: 'KOS', rank: 96, pts: 1246.6, ovr: 71, att: 72, mid: 71, def: 70},
  {code: 'KAZ', rank: 97, pts: 1240.9, ovr: 71, att: 71, mid: 71, def: 71},
  {code: 'UGA', rank: 98, pts: 1235.2, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'LUX', rank: 99, pts: 1229.5, ovr: 70, att: 70, mid: 71, def: 69},
  {code: 'BEN', rank: 100, pts: 1223.8, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'PLE', rank: 101, pts: 1218.1, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'KGZ', rank: 102, pts: 1212.4, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'TJK', rank: 103, pts: 1206.7, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'GUA', rank: 104, pts: 1201.0, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'AZE', rank: 105, pts: 1195.3, ovr: 70, att: 70, mid: 70, def: 70},
  {code: 'MAS', rank: 106, pts: 1189.6, ovr: 70, att: 71, mid: 70, def: 69},
  {code: 'TRI', rank: 107, pts: 1183.9, ovr: 69, att: 70, mid: 69, def: 68},
  {code: 'MOZ', rank: 108, pts: 1178.2, ovr: 69, att: 70, mid: 69, def: 68},
  {code: 'BLR', rank: 109, pts: 1172.5, ovr: 69, att: 68, mid: 69, def: 70},
  {code: 'LBN', rank: 110, pts: 1166.8, ovr: 69, att: 69, mid: 69, def: 69},
  {code: 'IND', rank: 111, pts: 1161.1, ovr: 69, att: 69, mid: 69, def: 69},
  {code: 'PRK', rank: 112, pts: 1155.4, ovr: 69, att: 69, mid: 69, def: 70},
  {code: 'SLV', rank: 113, pts: 1149.7, ovr: 69, att: 69, mid: 69, def: 69},
  {code: 'KEN', rank: 114, pts: 1144.0, ovr: 68, att: 69, mid: 68, def: 67},
  {code: 'MDG', rank: 115, pts: 1138.3, ovr: 68, att: 68, mid: 68, def: 68},
  {code: 'MTN', rank: 116, pts: 1132.6, ovr: 68, att: 68, mid: 68, def: 68},
  {code: 'NAM', rank: 117, pts: 1126.9, ovr: 68, att: 69, mid: 68, def: 67},
  {code: 'GNB', rank: 118, pts: 1121.2, ovr: 68, att: 69, mid: 68, def: 67},
  {code: 'ZIM', rank: 119, pts: 1115.5, ovr: 68, att: 69, mid: 68, def: 67},
  {code: 'COM', rank: 120, pts: 1109.8, ovr: 68, att: 68, mid: 68, def: 68},
  {code: 'TOG', rank: 121, pts: 1104.1, ovr: 68, att: 69, mid: 68, def: 67},
  {code: 'LBY', rank: 122, pts: 1098.4, ovr: 68, att: 68, mid: 68, def: 68},
  {code: 'PHI', rank: 123, pts: 1092.7, ovr: 68, att: 68, mid: 68, def: 68},
  {code: 'TAN', rank: 124, pts: 1087.0, ovr: 67, att: 67, mid: 67, def: 67},
  {code: 'CGO', rank: 125, pts: 1081.3, ovr: 67, att: 68, mid: 67, def: 66},
  {code: 'SUR', rank: 126, pts: 1076.2, ovr: 67, att: 68, mid: 67, def: 66},
  {code: 'EST', rank: 127, pts: 1071.4, ovr: 66, att: 66, mid: 66, def: 66},
  {code: 'SDN', rank: 128, pts: 1066.6, ovr: 66, att: 66, mid: 66, def: 66},
  {code: 'SLE', rank: 129, pts: 1061.8, ovr: 66, att: 67, mid: 66, def: 65},
  {code: 'CYP', rank: 130, pts: 1057.0, ovr: 66, att: 66, mid: 66, def: 66},
  {code: 'GAM', rank: 131, pts: 1052.2, ovr: 66, att: 67, mid: 66, def: 65},
  {code: 'SGP', rank: 132, pts: 1047.4, ovr: 66, att: 66, mid: 66, def: 66},
  {code: 'RWA', rank: 133, pts: 1042.6, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'MWI', rank: 134, pts: 1037.8, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'NCA', rank: 135, pts: 1033.0, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'KWT', rank: 136, pts: 1028.2, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'BOT', rank: 137, pts: 1023.4, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'LVA', rank: 138, pts: 1018.6, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'BDI', rank: 139, pts: 1013.8, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'LTU', rank: 140, pts: 1009.0, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'TKM', rank: 141, pts: 1004.2, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'MDA', rank: 142, pts: 999.4, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'HKG', rank: 143, pts: 994.6, ovr: 65, att: 65, mid: 65, def: 65},
  {code: 'FRO', rank: 144, pts: 989.8, ovr: 64, att: 64, mid: 64, def: 65},
  {code: 'DOM', rank: 145, pts: 985.0, ovr: 64, att: 65, mid: 64, def: 63},

  // ================= TIER D (#146–#214): TRUE UNDERDOG MINNOWS (56–64 OVR) =================
  {code: 'LBR', rank: 146, pts: 980.6, ovr: 64, att: 64, mid: 64, def: 64},
  {code: 'ETH', rank: 147, pts: 976.2, ovr: 64, att: 64, mid: 64, def: 64},
  {code: 'NCL', rank: 148, pts: 971.8, ovr: 64, att: 64, mid: 64, def: 64},
  {code: 'TAH', rank: 149, pts: 967.4, ovr: 64, att: 64, mid: 64, def: 64},
  {code: 'SOL', rank: 150, pts: 963.0, ovr: 63, att: 64, mid: 63, def: 62},
  {code: 'GUY', rank: 151, pts: 958.6, ovr: 63, att: 63, mid: 63, def: 63},
  {code: 'MYA', rank: 152, pts: 954.2, ovr: 63, att: 63, mid: 63, def: 63},
  {code: 'CTA', rank: 153, pts: 949.8, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'FIJ', rank: 154, pts: 945.4, ovr: 62, att: 63, mid: 62, def: 61},
  {code: 'PUR', rank: 155, pts: 941.0, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'YEM', rank: 156, pts: 936.6, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'SKN', rank: 157, pts: 932.2, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'CUB', rank: 158, pts: 927.8, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'CAM', rank: 159, pts: 923.4, ovr: 62, att: 62, mid: 62, def: 62},
  {code: 'AFG', rank: 160, pts: 919.0, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'SWZ', rank: 161, pts: 914.6, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'LES', rank: 162, pts: 910.2, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'TPE', rank: 163, pts: 905.8, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'MLT', rank: 164, pts: 901.4, ovr: 61, att: 60, mid: 61, def: 62},
  {code: 'SSD', rank: 165, pts: 897.0, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'PNG', rank: 166, pts: 892.6, ovr: 61, att: 61, mid: 61, def: 61},
  {code: 'VAN', rank: 167, pts: 888.2, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'LCA', rank: 168, pts: 883.8, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'BER', rank: 169, pts: 879.4, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'MDV', rank: 170, pts: 875.0, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'VIN', rank: 171, pts: 870.6, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'GRN', rank: 172, pts: 866.2, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'NIG', rank: 173, pts: 861.8, ovr: 60, att: 60, mid: 60, def: 60},
  {code: 'ATG', rank: 174, pts: 857.4, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'NEP', rank: 175, pts: 853.0, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'BRB', rank: 176, pts: 848.6, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'CHA', rank: 177, pts: 844.2, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'MRI', rank: 178, pts: 839.8, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'MSR', rank: 179, pts: 835.4, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'BLZ', rank: 180, pts: 831.0, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'DMA', rank: 181, pts: 826.6, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'LAO', rank: 182, pts: 822.2, ovr: 59, att: 59, mid: 59, def: 59},
  {code: 'AND', rank: 183, pts: 817.8, ovr: 58, att: 57, mid: 58, def: 59},
  {code: 'BAN', rank: 184, pts: 813.4, ovr: 58, att: 58, mid: 58, def: 58},
  {code: 'MNG', rank: 185, pts: 809.0, ovr: 58, att: 58, mid: 58, def: 58},
  {code: 'GIB', rank: 186, pts: 804.6, ovr: 58, att: 57, mid: 58, def: 59},
  {code: 'PAK', rank: 187, pts: 800.2, ovr: 58, att: 58, mid: 58, def: 58},
  {code: 'BHU', rank: 188, pts: 795.8, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'BRU', rank: 189, pts: 791.4, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'SAM', rank: 190, pts: 787.0, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'STP', rank: 191, pts: 782.6, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'DJI', rank: 192, pts: 778.2, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'ARU', rank: 193, pts: 773.8, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'TLS', rank: 194, pts: 769.4, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'SRI', rank: 195, pts: 765.0, ovr: 57, att: 57, mid: 57, def: 57},
  {code: 'LIE', rank: 196, pts: 760.6, ovr: 57, att: 56, mid: 57, def: 58},
  {code: 'ASA', rank: 197, pts: 756.2, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'COK', rank: 198, pts: 751.8, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'MAC', rank: 199, pts: 747.4, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'CAY', rank: 200, pts: 743.0, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'TGA', rank: 201, pts: 738.6, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'SOM', rank: 202, pts: 734.2, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'SEY', rank: 203, pts: 729.8, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'BAH', rank: 204, pts: 725.4, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'GUM', rank: 205, pts: 721.0, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'TCA', rank: 206, pts: 716.6, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'VGB', rank: 207, pts: 712.2, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'VIR', rank: 208, pts: 707.8, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'AIA', rank: 209, pts: 703.4, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'ERI', rank: 210, pts: 699.0, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'TUV', rank: 211, pts: 694.6, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'KIR', rank: 212, pts: 690.2, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'NMI', rank: 213, pts: 685.8, ovr: 56, att: 56, mid: 56, def: 56},
  {code: 'SMR', rank: 214, pts: 681.5, ovr: 56, att: 55, mid: 56, def: 57},
];

export const AUTHENTIC_WORLD_RANK_OVR_TABLE: Record<
  string,
  {
    rank: number;
    pts: number;
    ovr: number;
    att: number;
    mid: number;
    def: number;
  }
> = {};

BASELINE_MENS_WORLD_RANKINGS.forEach((entry) => {
  AUTHENTIC_WORLD_RANK_OVR_TABLE[entry.code] = {
    rank: entry.rank,
    pts: entry.pts,
    ovr: entry.ovr,
    att: entry.att ?? entry.ovr,
    mid: entry.mid ?? entry.ovr,
    def: entry.def ?? entry.ovr,
  };
});

// Ensure every single nation in ALL_WORLD_NATIONS_RAW is calibrated cleanly (56–92 OVR)
ALL_WORLD_NATIONS_RAW.forEach((n, idx) => {
  const code = n.code.toUpperCase();
  if (!AUTHENTIC_WORLD_RANK_OVR_TABLE[code]) {
    const r = Math.min(214, 145 + (idx % 68));
    const ovr = r <= 125 ? 68 : r <= 165 ? 61 : 57;
    AUTHENTIC_WORLD_RANK_OVR_TABLE[code] = {
      rank: r,
      pts: Number((995 - (r - 140) * 4.1).toFixed(1)),
      ovr,
      att: ovr,
      mid: ovr,
      def: ovr,
    };
  }
});

function fnv1aHash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function getTodayIsoDate(): string {
  try {
    return new Date().toISOString().slice(0, 10);
  } catch {
    return '2026-11-22';
  }
}

export function formatMovementBadge(delta: number): string {
  if (delta > 0) return `▲ +${delta}`;
  if (delta < 0) return `▼ ${delta}`;
  return '━';
}

function readCareerPointsDeltaMap(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_CAREER_DELTA_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, number>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

let cachedSnapshot: LiveWorldRankingSnapshot | null = null;
let liveEndpointCheckedForDate = '';

/**
 * Deterministic Date-Seeded International Match-Window Elo Points Calculator
 * Simulates daily international fixtures across all 214 nations for `dateIso` (`YYYY-MM-DD`)
 * + merges any optional live endpoint overrides + player career Elo deltas!
 */
function computeStandingsForDate(
  dateIso: string,
  prevRanksMap?: Record<string, number>,
  externalPointsOverride?: Record<string, number>,
): LiveWorldRankingSnapshot {
  const allCodes = Object.keys(AUTHENTIC_WORLD_RANK_OVR_TABLE);
  const careerDeltas = readCareerPointsDeltaMap();

  let baselinePrevRanks: Record<string, number> = {};
  if (prevRanksMap && Object.keys(prevRanksMap).length >= 50) {
    baselinePrevRanks = prevRanksMap;
  } else {
    allCodes.forEach((c) => {
      baselinePrevRanks[c] = AUTHENTIC_WORLD_RANK_OVR_TABLE[c]?.rank || 150;
    });
  }

  const pointsMap: Record<string, number> = {};
  for (const code of allCodes) {
    const base = AUTHENTIC_WORLD_RANK_OVR_TABLE[code];
    const basePts = externalPointsOverride?.[code] ?? base.pts;
    const daySeed = fnv1aHash(`mens_wr_${dateIso}_${code}`);
    const matchWindowSwing = (((daySeed % 171) - 85) / 10) * 0.88;
    const careerSwing = careerDeltas[code] || 0;
    pointsMap[code] = Number(
      Math.max(665, basePts + matchWindowSwing + careerSwing).toFixed(1),
    );
  }

  const sorted = [...allCodes].sort((a, b) => {
    const diff = (pointsMap[b] || 0) - (pointsMap[a] || 0);
    if (Math.abs(diff) > 0.01) return diff;
    return (
      (AUTHENTIC_WORLD_RANK_OVR_TABLE[a]?.rank || 214) -
      (AUTHENTIC_WORLD_RANK_OVR_TABLE[b]?.rank || 214)
    );
  });

  const standings: LiveWorldRankingSnapshot['standings'] = {};
  sorted.forEach((code, idx) => {
    const newRank = idx + 1;
    const prevRank =
      baselinePrevRanks[code] ??
      AUTHENTIC_WORLD_RANK_OVR_TABLE[code]?.rank ??
      newRank;
    const delta = prevRank - newRank;
    standings[code] = {
      rank: newRank,
      points: pointsMap[code],
      delta,
      movementBadge: formatMovementBadge(delta),
    };
  });

  return {
    syncDate: dateIso,
    standings,
  };
}

/**
 * Synchronizes the Daily Self-Updating Men's World Ranking Table (`#1`–`#214`).
 */
export function syncDailyWorldRankings(
  onRemoteUpdate?: (snap: LiveWorldRankingSnapshot) => void,
): LiveWorldRankingSnapshot {
  const today = getTodayIsoDate();

  if (typeof window === 'undefined') {
    if (!cachedSnapshot || cachedSnapshot.syncDate !== today) {
      cachedSnapshot = computeStandingsForDate(today);
    }
    return cachedSnapshot;
  }

  try {
    const storedDate = window.localStorage.getItem(STORAGE_DATE_KEY);
    const storedPtsRaw = window.localStorage.getItem(STORAGE_POINTS_KEY);
    const storedPrevRanksRaw = window.localStorage.getItem(
      STORAGE_PREV_RANKS_KEY,
    );

    let prevRanks: Record<string, number> | undefined;
    if (storedPrevRanksRaw) {
      prevRanks = JSON.parse(storedPrevRanksRaw) as Record<string, number>;
    }

    if (storedDate && storedDate !== today && storedPtsRaw) {
      const oldPts = JSON.parse(storedPtsRaw) as Record<string, number>;
      const oldSorted = Object.keys(AUTHENTIC_WORLD_RANK_OVR_TABLE).sort(
        (a, b) =>
          (oldPts[b] ?? AUTHENTIC_WORLD_RANK_OVR_TABLE[b].pts) -
          (oldPts[a] ?? AUTHENTIC_WORLD_RANK_OVR_TABLE[a].pts),
      );
      const rolledRanks: Record<string, number> = {};
      oldSorted.forEach((c, idx) => {
        rolledRanks[c] = idx + 1;
      });
      prevRanks = rolledRanks;
      window.localStorage.setItem(
        STORAGE_PREV_RANKS_KEY,
        JSON.stringify(rolledRanks),
      );
    }

    const computed = computeStandingsForDate(today, prevRanks);
    cachedSnapshot = computed;

    const ptsToStore: Record<string, number> = {};
    Object.entries(computed.standings).forEach(([code, st]) => {
      ptsToStore[code] = st.points;
    });

    window.localStorage.setItem(STORAGE_DATE_KEY, today);
    window.localStorage.setItem(STORAGE_POINTS_KEY, JSON.stringify(ptsToStore));
    if (!storedPrevRanksRaw && prevRanks) {
      window.localStorage.setItem(
        STORAGE_PREV_RANKS_KEY,
        JSON.stringify(prevRanks),
      );
    }

    if (liveEndpointCheckedForDate !== today && typeof fetch === 'function') {
      liveEndpointCheckedForDate = today;
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 1200);
      fetch('assets/data/mens_world_rankings.json', {
        signal: controller.signal,
      })
        .then((res) => {
          window.clearTimeout(timer);
          if (!res.ok) return null;
          return res.json();
        })
        .then((json: unknown) => {
          if (
            json &&
            typeof json === 'object' &&
            'points' in (json as Record<string, unknown>)
          ) {
            const extPts = (json as {points: Record<string, number>}).points;
            const refreshed = computeStandingsForDate(today, prevRanks, extPts);
            cachedSnapshot = refreshed;
            onRemoteUpdate?.(refreshed);
          }
        })
        .catch(() => {
          window.clearTimeout(timer);
        });
    }

    return computed;
  } catch {
    const fallback = computeStandingsForDate(today);
    cachedSnapshot = fallback;
    return fallback;
  }
}

/**
 * Applies an Elo-calibrated Men's World Ranking point adjustment after a player's career match!
 */
export function recordCareerWorldRankingMatchResult(
  homeCountryCode: string,
  awayCountryCode: string,
  homeGoals: number,
  awayGoals: number,
): LiveWorldRankingSnapshot {
  const hCode = (homeCountryCode || 'VIE').toUpperCase();
  const aCode = (awayCountryCode || 'ENG').toUpperCase();
  const snap = cachedSnapshot || syncDailyWorldRankings();

  const hPts = snap.standings[hCode]?.points || 1360;
  const aPts = snap.standings[aCode]?.points || 1550;
  const expectedHome = 1 / (1 + Math.pow(10, (aPts - hPts) / 600));
  const actualHome =
    homeGoals > awayGoals ? 1 : homeGoals === awayGoals ? 0.5 : 0;
  const kFactor = 18;
  const homeEloDelta = Number(
    (kFactor * (actualHome - expectedHome)).toFixed(1),
  );
  const awayEloDelta = Number((-homeEloDelta).toFixed(1));

  if (typeof window !== 'undefined') {
    try {
      const prevRanks: Record<string, number> = {};
      Object.entries(snap.standings).forEach(([c, s]) => {
        prevRanks[c] = s.rank;
      });
      window.localStorage.setItem(
        STORAGE_PREV_RANKS_KEY,
        JSON.stringify(prevRanks),
      );

      const curCareer = readCareerPointsDeltaMap();
      curCareer[hCode] = Number(
        ((curCareer[hCode] || 0) + homeEloDelta).toFixed(1),
      );
      curCareer[aCode] = Number(
        ((curCareer[aCode] || 0) + awayEloDelta).toFixed(1),
      );
      window.localStorage.setItem(
        STORAGE_CAREER_DELTA_KEY,
        JSON.stringify(curCareer),
      );
    } catch {
      // Ignore storage quota issues
    }
  }

  return syncDailyWorldRankings();
}

export function getLiveWorldRankingSnapshot(): LiveWorldRankingSnapshot {
  const today = getTodayIsoDate();
  if (!cachedSnapshot || cachedSnapshot.syncDate !== today) {
    return syncDailyWorldRankings();
  }
  return cachedSnapshot;
}

export function getWorldNationCalibration(
  countryCode: string,
  fallbackIdx = 120,
): WorldNationCalibrationSpec {
  const code = (countryCode || 'VIE').toUpperCase();
  const snap = getLiveWorldRankingSnapshot();
  const live = snap.standings[code];
  const entry = AUTHENTIC_WORLD_RANK_OVR_TABLE[code];

  const rank =
    live?.rank ??
    entry?.rank ??
    Math.min(214, Math.max(105, 100 + fallbackIdx));
  const points =
    live?.points ??
    entry?.pts ??
    Number(Math.max(680, 1885 - rank * 5.5).toFixed(1));
  const delta = live?.delta ?? 0;
  const movementBadge = live?.movementBadge ?? formatMovementBadge(delta);

  const baseOvr = entry
    ? entry.ovr
    : rank <= 12
      ? 89
      : rank <= 31
        ? 83
        : rank <= 88
          ? 75
          : rank <= 145
            ? 68
            : 58;
  const att = entry?.att ?? baseOvr;
  const mid = entry?.mid ?? baseOvr;
  const def = entry?.def ?? baseOvr;

  let tierId: WorldRankTierId = 'UNDERDOG_CHALLENGER';
  let tierLabel = 'Underdog Challenger';
  let tierBadgeColor = '#f59e0b';

  if (baseOvr >= 87 || rank <= 12) {
    tierId = 'WORLD_SUPERPOWER';
    tierLabel = 'Tier S • World Elite';
    tierBadgeColor = '#fbbf24';
  } else if (baseOvr >= 80 || rank <= 31) {
    tierId = 'ELITE_CONTENDER';
    tierLabel = 'Tier A • Continental Power';
    tierBadgeColor = '#10b981';
  } else if (baseOvr >= 72 || rank <= 88) {
    tierId = 'CONTINENTAL_COMPETITOR';
    tierLabel = 'Tier B • Regional Leader';
    tierBadgeColor = '#38bdf8';
  } else if (baseOvr >= 65 || rank <= 145) {
    tierId = 'UNDERDOG_CHALLENGER';
    tierLabel = 'Tier C • Rising Challenger';
    tierBadgeColor = '#f59e0b';
  } else {
    tierId = 'TRUE_UNDERDOG_MINNOW';
    tierLabel = 'Tier D • Underdog Minnow';
    tierBadgeColor = '#f43f5e';
  }

  return {
    rank,
    points,
    delta,
    movementBadge,
    syncDate: snap.syncDate,
    baseOvr,
    att,
    mid,
    def,
    tierId,
    tierLabel,
    tierBadgeColor,
  };
}
