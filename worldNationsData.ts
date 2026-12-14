// tslint:disable
/* eslint-disable */

export type ConfederationId =
  | 'AFC'
  | 'EUR'
  | 'CAF'
  | 'CONMEBOL'
  | 'CONCACAF'
  | 'OFC';

export const CONFEDERATION_LABELS: Record<
  ConfederationId,
  {name: string; shortName: string; icon: string}
> = {
  AFC: {
    name: 'AFC • Asia & Middle East',
    shortName: 'AFC Asia',
    icon: '🌏',
  },
  EUR: {
    name: 'EUR • Europe',
    shortName: 'EUR Europe',
    icon: '🌍',
  },
  CAF: {
    name: 'CAF • Africa',
    shortName: 'CAF Africa',
    icon: '🦁',
  },
  CONMEBOL: {
    name: 'SAM • South America',
    shortName: 'South America',
    icon: '🌎',
  },
  CONCACAF: {
    name: 'NAM • North, Central America & Caribbean',
    shortName: 'N. & C. America',
    icon: '🦅',
  },
  OFC: {
    name: 'OFC • Oceania & Pacific Islands',
    shortName: 'OFC Oceania',
    icon: '🌊',
  },
};

export interface CountryBespokeLoreProfile {
  countryCode: string;
  countryName: string;
  flag: string;
  confederation: ConfederationId;
  capitalCity: string;
  clubName: string;
  stadiumName: string;
  primaryColor: string;
  secondaryColor: string;
  awayColor: string;
  landmark: string;
  culturalSymbol: string;
  heritageSymbolism: string;
  supportersNickname: string;
  derbyName: string;
  poetName: string;
  poemTitle: string;
  poemLines: [string, string, string, string];
  backgroundStory: string;
  defaultCelebrationNum: number; // 1..100
  ambienceProfile:
    | 'ULTRAS_CURVA_DRUMS'
    | 'VIKING_THUNDER_CLAP'
    | 'SAMBA_BATUCADA'
    | 'IMPERIAL_GONG_BRASS'
    | 'BRITISH_TERRACE_ROAR'
    | 'CYBER_SYNTH_PULSE';
  sampleFirstNames: string[];
  sampleLastNames: string[];
  coachName: string;
}

/**
 * Rich bespoke country-specific lore, geography, cultural symbolism, native poet names,
 * 4-line stadium poems, and authentic player naming pools for major football nations,
 * plus a complete 212-Nation World database generator so EVERY country on Earth
 * has 100% country-authentic lore tied directly to its nation!
 */
export const BESPOKE_COUNTRY_PROFILES: Record<
  string,
  CountryBespokeLoreProfile
> = {
  VIE: {
    countryCode: 'VIE',
    countryName: 'Vietnam',
    flag: '🇻🇳',
    confederation: 'AFC',
    capitalCity: 'Hà Nội',
    clubName: 'Royal Thăng Long',
    stadiumName: 'Thăng Long Imperial Arena',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#fef08a',
    landmark: 'Red River Delta & Thousand-Year Thăng Long Imperial Citadel',
    culturalSymbol: 'Ascending Golden Dragon (Rồng Vàng) & Five-Pointed Golden Star',
    heritageSymbolism:
      'Millennial Red River Dragon Spirit, Bronze Drum Resilience & Golden Star Pride',
    supportersNickname: 'Red River Golden Dragon Ultras (Chiến Binh Sao Vàng)',
    derbyName: 'Red River Delta Classic (Thăng Long vs Hải Phòng Port)',
    poetName: 'Nguyễn Quang Hải-Đăng',
    poemTitle: 'Drums of the Ascending Golden Dragon',
    poemLines: [
      'From the Red River Delta where bronze Đông Sơn drums resound,',
      'The Golden Dragon of Thăng Long rises above the sacred ground!',
      'Crimson shirts and blazing stars ignite the Hà Nội night,',
      'A thousand years of dynasty march forward into light!',
    ],
    backgroundStory:
      'Rooted in the thousand-year heritage of the Thăng Long Imperial Citadel along the Red River Delta, this club embodies Vietnam’s indomitable Golden Star passion, lightning technical combination play, and roaring bronze-drum stadium atmosphere.',
    defaultCelebrationNum: 44, // Vietnamese "Chiến Thắng" Circle Huddle & Star Salute
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Quang', 'Văn', 'Minh', 'Hoàng', 'Đức', 'Tuấn', 'Tiến', 'Hùng', 'Thành', 'Đình', 'Công', 'Bùi',
    ],
    sampleLastNames: [
      'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Đỗ', 'Vũ', 'Đặng', 'Bùi', 'Phan', 'Lương', 'Đoàn',
    ],
    coachName: 'Trần Minh-Đức',
  },
  BRA: {
    countryCode: 'BRA',
    countryName: 'Brazil',
    flag: '🇧🇷',
    confederation: 'CONMEBOL',
    capitalCity: 'Rio de Janeiro',
    clubName: 'Rio Samba Stars',
    stadiumName: 'Estádio Guanabara Maracanã',
    primaryColor: '#facc15',
    secondaryColor: '#15803d',
    awayColor: '#1d4ed8',
    landmark: 'Guanabara Bay, Sugarloaf Peak & Copacabana Beach Courts',
    culturalSymbol: 'Canarinho Golden Sun & Southern Cross Constellation',
    heritageSymbolism:
      'Joga Bonito Artistry, Samba Batucada Rhythm & Beach Futvolei Flair',
    supportersNickname: 'Torcida Batucada Auriverde',
    derbyName: 'Clássico Guanabara-Paulista',
    poetName: 'Carlos Drummond de Oliveira-Cruz',
    poemTitle: 'Samba Under the Southern Cross',
    poemLines: [
      'Where Guanabara waves kiss Copacabana’s golden sand,',
      'The surdo drum awakens every street across the land!',
      'With ginga in our footsteps and the Southern Cross above,',
      'We paint the pitch in emerald gold for Joga Bonito love!',
    ],
    backgroundStory:
      'Born on the sun-drenched beach pitches of Guanabara Bay and raised in the concrete cauldron of Rio, Brazil’s flagship dynasty blends syncopated samba batucada percussion with fearless elastico dribbling and joyous attacking expression.',
    defaultCelebrationNum: 41, // Brazilian Samba Trio Corner Dance
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Henrique', 'Gabriel', 'Lucas', 'Matheus', 'Rafael', 'Thiago', 'Bruno', 'Caio', 'João', 'Pedro', 'Luan', 'Kauã',
    ],
    sampleLastNames: [
      'Silva', 'Santos', 'Oliveira', 'Souza', 'Alencar', 'Meireles', 'Bastos', 'Cavalcanti', 'Barbosa', 'Teixeira',
    ],
    coachName: 'Teodoro Magalhães',
  },
  ENG: {
    countryCode: 'ENG',
    countryName: 'England',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    confederation: 'EUR',
    capitalCity: 'London',
    clubName: 'Crown Albion FC',
    stadiumName: 'Vanguard Wembley Arena',
    primaryColor: '#ef4444',
    secondaryColor: '#ffffff',
    awayColor: '#1e3a8a',
    landmark: 'Thames Archway, Historic Red-Brick Terraces & Industrial Docks',
    culturalSymbol: 'Three Royal Lions & Tudor Rose Crest',
    heritageSymbolism:
      'Floodlit Rainy-Night Grit, Roaring Kop Terraces & Box-to-Box Tradition',
    supportersNickname: 'The Albion Kop Choir',
    derbyName: 'The Crown & Thames Derby',
    poetName: 'Arthur Blakeley-Hughes',
    poemTitle: 'Floodlights Through the Albion Rain',
    poemLines: [
      'Through swirling mist and driving rain above the brick-built stand,',
      'Sixty thousand scarves are raised across this football land!',
      'From cobbled docks to roaring Kop, the Three Lions hear the call,',
      'Under the blazing floodlight towers we give our heart and all!',
    ],
    backgroundStory:
      'Forged in the historic brick terraces and misty river docks of England, this club carries over a century of floodlit cup drama, roaring four-sided terrace anthems, and relentless end-to-end intensity.',
    defaultCelebrationNum: 17, // Salute the Captain & Crowd
    ambienceProfile: 'BRITISH_TERRACE_ROAR',
    sampleFirstNames: [
      'Jude', 'Cole', 'Bukayo', 'Declan', 'Phil', 'Harry', 'Trent', 'Kobbie', 'Ollie', 'Morgan', 'Jack', 'Anthony',
    ],
    sampleLastNames: [
      'Hawthorne', 'Aldridge', 'Ashford', 'Whitaker', 'Bramwell', 'Kensley', 'Barrow', 'Thornton', 'Redmayne', 'Mercer',
    ],
    coachName: 'Gareth Bellamy',
  },
  JPN: {
    countryCode: 'JPN',
    countryName: 'Japan',
    flag: '🇯🇵',
    confederation: 'AFC',
    capitalCity: 'Tokyo',
    clubName: 'Tokyo Samurai Blue',
    stadiumName: 'Shibuya National Dome',
    primaryColor: '#1d4ed8',
    secondaryColor: '#ffffff',
    awayColor: '#f43f5e',
    landmark: 'Edo Bay Horizon, Mount Fuji Silhouette & Cherry-Blossom Avenues',
    culturalSymbol: 'Samurai Kabuto Crescent & Yatagarasu Three-Legged Crow',
    heritageSymbolism:
      'Bushido Tactical Discipline, Sakura-Wind Precision & One-Touch Harmony',
    supportersNickname: 'Ultras Nippon Aoi (Blue Bushido)',
    derbyName: 'Kanto Edo Bay Derby',
    poetName: 'Kaito Takahashi-Bashō',
    poemTitle: 'Sakura Wind Across the Blue Pitch',
    poemLines: [
      'Cherry petals drift across the floodlit Tokyo dome,',
      'Like sharpened katana steel our passes find their home;',
      'Beneath Mount Fuji’s watchful snow we press as one united crew,',
      'Bushido courage in our chest — forever Samurai Blue!',
    ],
    backgroundStory:
      'Inspired by Bushido code and the cherry-blossom winds of Edo Bay, Tokyo Samurai Blue marries geometric one-touch passing triangles with tireless synchronized pressing from the first whistle to the 90th minute.',
    defaultCelebrationNum: 46, // Japanese Respectful Synchronized Bow
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Takefusa', 'Kaoru', 'Wataru', 'Daichi', 'Ritsu', 'Takumi', 'Reo', 'Kyogo', 'Ao', 'Ko', 'Zion', 'Hidemasa',
    ],
    sampleLastNames: [
      'Kurosawa', 'Morimoto', 'Hasegawa', 'Fujimoto', 'Shimizu', 'Kobayashi', 'Watanabe', 'Yamamoto', 'Tanaka', 'Itakura', 'Tomiyasu',
    ],
    coachName: 'Hajime Moriyasu-Ken',
  },
  ARG: {
    countryCode: 'ARG',
    countryName: 'Argentina',
    flag: '🇦🇷',
    confederation: 'CONMEBOL',
    capitalCity: 'Buenos Aires',
    clubName: 'Buenos Aires Albiceleste',
    stadiumName: 'Monumental del Río de la Plata',
    primaryColor: '#38bdf8',
    secondaryColor: '#ffffff',
    awayColor: '#1e1b4b',
    landmark: 'Río de la Plata Estuary, Caminito La Boca & Andean Cordillera',
    culturalSymbol: 'Sun of May (Sol de Mayo) & Albiceleste Stripes',
    heritageSymbolism:
      'Potrero Street Genius, Tango Gambeta & Unyielding Garra Passion',
    supportersNickname: 'La Hinchada del Sol de Mayo',
    derbyName: 'Superclásico del Río de la Plata',
    poetName: 'Jorge Mateo Borges-Sábato',
    poemTitle: 'Tango of the Potrero Number Ten',
    poemLines: [
      'Tickertape falls like snow above the Río de la Plata shore,',
      'As bandoneóns and bombos make the concrete terraces roar!',
      'Born on the dusty potrero pitch with tango in our stride,',
      'The Sun of May shines bright upon our Albiceleste pride!',
    ],
    backgroundStory:
      'Forged in the neighborhood potreros of Buenos Aires where tango rhythm meets fearless street gambeta, this dynasty lives for the sacred #10 playmaker role under a blizzard of sky-blue-and-white tickertape.',
    defaultCelebrationNum: 47, // Argentine Tango Two-Step Stride
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Agustín', 'Enzo', 'Alexis', 'Ramiro', 'Rodrigo', 'Lisandro', 'Emiliano', 'Thiago', 'Alejandro', 'Nicolás',
    ],
    sampleLastNames: [
      'Álvarez', 'Fernández', 'MacAllister', 'Martínez', 'DePaul', 'Romero', 'Almada', 'Garnacho', 'Otamendi', 'Palacios',
    ],
    coachName: 'Leandro Soria-Varela',
  },
  GER: {
    countryCode: 'GER',
    countryName: 'Germany',
    flag: '🇩🇪',
    confederation: 'EUR',
    capitalCity: 'Dortmund',
    clubName: 'Titan Boruss',
    stadiumName: 'Signal Weststadion',
    primaryColor: '#eab308',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    landmark: 'Ruhr Steel Valley, Rhine River Castles & Bavarian Alps',
    culturalSymbol: 'Black-Gold Federal Eagle & Cantilever Stadium Pylons',
    heritageSymbolism:
      'Heavy-Metal Gegenpressing, Ruhr Steelwork Brotherhood & 90-Minute Precision',
    supportersNickname: 'Die Gelbe Wand (The Yellow Wall Ultras)',
    derbyName: 'Der Klassiker des Westens',
    poetName: 'Bastian von Schiller-Richter',
    poemTitle: 'Thunder of the Yellow Wall',
    poemLines: [
      'Steel girders tremble when the Ruhr Valley floodlights glow,',
      'Eighty thousand standing voices shake the turf below!',
      'Six seconds on the counter-press, like lightning through the rain,',
      'Engineered in black and gold to rule the pitch again!',
    ],
    backgroundStory:
      'Born among the steel foundries of Westphalia and the alpine peaks of Bavaria, German football tradition merges thunderous standing-terrace walls with relentless high-octane Gegenpressing.',
    defaultCelebrationNum: 58, // Alpine Schuhplattler Boot-Tap
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Jamal', 'Florian', 'Kai', 'Joshua', 'Toni', 'Ilkay', 'Nico', 'Aleksandar', 'Maximilian', 'Jonathan',
    ],
    sampleLastNames: [
      'Lindner', 'Vogt', 'Richter', 'Baumann', 'Schaefer', 'Schlotterbeck', 'Pavlović', 'Beier', 'Tah', 'Bauer',
    ],
    coachName: 'Julian Brandt-Keller',
  },
  ESP: {
    countryCode: 'ESP',
    countryName: 'Spain',
    flag: '🇪🇸',
    confederation: 'EUR',
    capitalCity: 'Madrid',
    clubName: 'Sol Madrid CF',
    stadiumName: 'Estadio Sol Real Castellana',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    landmark: 'Paseo de la Castellana, Mediterranean Coast & Iberian Plazas',
    culturalSymbol: 'Royal Sovereign Crown & Flamenco Sunburst',
    heritageSymbolism:
      'Juego de Posición Geometry, Tiki-Taka Rondo Mastery & Royal Nobility',
    supportersNickname: 'Peña Furias del Sol',
    derbyName: 'El Gran Clásico Ibérico',
    poetName: 'Federico García-Castellanos',
    poemTitle: 'Rondo of the Midnight Sun',
    poemLines: [
      'Beneath the warm Iberian moon the passing triangles spin,',
      'One touch, two touch, triangles carved to draw the rivals in!',
      'With flamenco fire in our heels and velvet on the ball,',
      'The royal crown of Spain commands the grandest stage of all!',
    ],
    backgroundStory:
      'Celebrated across the plazas of Madrid, Barcelona, and Seville, Spanish football elevates possession into fine art—weaving hypnotic third-man rondos and sudden wing brilliance.',
    defaultCelebrationNum: 55, // Flamenco Palmas Hand-Clap & Heel Stomp
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Iker', 'Aitor', 'Unai', 'Nico', 'Dani', 'Borja', 'Fabián', 'Mikel', 'Pau', 'Álex', 'Álvaro', 'Ferran',
    ],
    sampleLastNames: [
      'Cordero', 'González', 'Hernández', 'Williams', 'Olmo', 'Ruiz', 'Oyarzabal', 'Salgado', 'Baena', 'Grimaldo',
    ],
    coachName: 'Xavier Mendizabal',
  },
  FRA: {
    countryCode: 'FRA',
    countryName: 'France',
    flag: '🇫🇷',
    confederation: 'EUR',
    capitalCity: 'Paris',
    clubName: 'Paris Lumière',
    stadiumName: 'Parc de la Lumière Seine',
    primaryColor: '#1d4ed8',
    secondaryColor: '#ef4444',
    awayColor: '#ffffff',
    landmark: 'River Seine Boulevards, Eiffel Iron Lattice & Côte d’Azur',
    culturalSymbol: 'Gallic Rooster (Le Coq Gaulois) & Fleur-de-Lys',
    heritageSymbolism:
      'City of Light Panache, Clairefontaine Academy Excellence & Supersonic Transitions',
    supportersNickname: 'Collectif Ultras Lumière',
    derbyName: 'Le Classique de la Seine & Azur',
    poetName: 'Victor Baudelaire-Fontaine',
    poemTitle: 'Starlight Over the River Seine',
    poemLines: [
      'Along the gleaming River Seine the iron towers shine,',
      'We weave our football tapestry with elegance divine!',
      'When the Gallic Rooster crows beneath the Paris sky,',
      'Our wingers streak like shooting stars and leave the markers dry!',
    ],
    backgroundStory:
      'Blending Parisian haute-couture elegance with electric suburban street football flair, France’s flagship dynasty produces generation after generation of world-beating technical athletes.',
    defaultCelebrationNum: 72, // Imaginary Violin & Maestro Conductor
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Kylian', 'Antoine', 'Ousmane', 'Warren', 'Bradley', 'William', 'Aurélien', 'Eduardo', 'Michael', 'Théo',
    ],
    sampleLastNames: [
      'Delacroix', 'Beaumont', 'Marchand', 'Fontaine', 'Barcola', 'Chevalier', 'Morel', 'Garnier', 'Olise', 'Hernandez',
    ],
    coachName: 'Didier Zidane-Deschamps',
  },
  ITA: {
    countryCode: 'ITA',
    countryName: 'Italy',
    flag: '🇮🇹',
    confederation: 'EUR',
    capitalCity: 'Milan',
    clubName: 'Milano Azzurri',
    stadiumName: 'San Siro Duomo Arena',
    primaryColor: '#0284c7',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    landmark: 'Marble Duomo Spires, Roman Colosseum Arches & Renaissance Piazzas',
    culturalSymbol: 'Tricolore Scudetto Shield & Capitoline Wolf',
    heritageSymbolism:
      'Renaissance Regista Playmaking, Tactical Catenaccio Chess & Curva Tifo Opera',
    supportersNickname: 'Curva Sud Azzurra',
    derbyName: 'Derby della Madonnina & Colosseo',
    poetName: 'Dante Rossetti-Grimaldi',
    poemTitle: 'Aria of the Azzurri Curva',
    poemLines: [
      'From marble Duomo spires to the Colosseum stone,',
      'We guard our penalty area like a Renaissance throne!',
      'A regista’s forty-yard pass slices through the smoke and flare,',
      'Azzurri operatic glory echoes through the midnight air!',
    ],
    backgroundStory:
      'Where tactical defending is celebrated as bravely as a stoppage-time volley, Italy’s football heritage combines Renaissance architecture, booming Curva choreography, and peerless tactical intelligence.',
    defaultCelebrationNum: 95, // Double Fist-Pump & Roar at the Corner Flag
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Nicolò', 'Federico', 'Alessandro', 'Gianluigi', 'Riccardo', 'Sandro', 'Davide', 'Mateo', 'Lorenzo', 'Giacomo',
    ],
    sampleLastNames: [
      'Bellini', 'Ferraro', 'Marchetti', 'Santoro', 'Calafiori', 'Rinaldi', 'Frattesi', 'Retegui', 'Pellegrini', 'Dimarco',
    ],
    coachName: 'Simone Lombardi',
  },
  KOR: {
    countryCode: 'KOR',
    countryName: 'South Korea',
    flag: '🇰🇷',
    confederation: 'AFC',
    capitalCity: 'Seoul',
    clubName: 'Seoul Taegeuk FC',
    stadiumName: 'Han River World Arena',
    primaryColor: '#e11d48',
    secondaryColor: '#1e3a8a',
    awayColor: '#ffffff',
    landmark: 'Han River Bridges, Gyeongbokgung Palace & Neon Seoul Skyline',
    culturalSymbol: 'Taegeuk Harmony Crest & White Baekho Tiger',
    heritageSymbolism:
      'Taegeuk Warrior Spirit, Three-Lung Stamina & Synchronized Red Devils Roar',
    supportersNickname: 'Red Devils of the Han River (붉은악마)',
    derbyName: 'Han River Super Match',
    poetName: 'Park Ji-Hoon',
    poemTitle: 'Roar of the White Tiger on the Han',
    poemLines: [
      'Across the glowing Han River the crimson banners wave,',
      'Taegeuk Warriors sprint as one — relentless, fast, and brave!',
      'With White Tiger ferocity we press through ninety-five,',
      'Daehan Minguk thunderclaps keep every dream alive!',
    ],
    backgroundStory:
      'Backed by the sea of crimson Red Devils along the Han River in Seoul, South Korea’s football culture is famous for inexhaustible stamina, lethal two-footed wingers, and electrifying stadium choreography.',
    defaultCelebrationNum: 54, // K-Pop Synchronized Finger-Heart Trio
    ambienceProfile: 'CYBER_SYNTH_PULSE',
    sampleFirstNames: [
      'Heung-Min', 'Kang-In', 'Min-Jae', 'Hwang', 'Jae-Sung', 'In-Beom', 'Gue-Sung', 'Young-Woo', 'Hyun-Gyu', 'Jun-Ho',
    ],
    sampleLastNames: [
      'Son', 'Lee', 'Kim', 'Hwang', 'Cho', 'Seol', 'Paik', 'Bae', 'Oh', 'Jeong',
    ],
    coachName: 'Hong Myung-Bo',
  },
  NED: {
    countryCode: 'NED',
    countryName: 'Netherlands',
    flag: '🇳🇱',
    confederation: 'EUR',
    capitalCity: 'Amsterdam',
    clubName: 'Amsterdam Oranje Total',
    stadiumName: 'Johan Total Canal Arena',
    primaryColor: '#f97316',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    landmark: 'Concentric Canal Rings, Tulip Polders & North Sea Windmills',
    culturalSymbol: 'Crowned Oranje Lion & Windmill Sails',
    heritageSymbolism:
      'Total Football (Totaalvoetbal) Spatial Geometry & Fearless Youth Academy Drag-Back Turns',
    supportersNickname: 'Het Oranje Legioen',
    derbyName: 'De Klassieker der Lage Landen',
    poetName: 'Joost van den Vondel',
    poemTitle: 'Geometry of the Oranje Canal',
    poemLines: [
      'Where windmills turn above the canals in blazing Oranje hue,',
      'Every defender becomes a striker when the space opens through!',
      'Simple football is the hardest, yet our triangles never break,',
      'Total Football flows like water for the Dutch dynasty’s sake!',
    ],
    backgroundStory:
      'The birthplace of Total Football, where space on the pitch is stretched and compressed with architectural precision and every youth academy graduate masters the Cruyff Turn.',
    defaultCelebrationNum: 33, // Moonwalk Glide Along the 18-Yard Line
    ambienceProfile: 'CYBER_SYNTH_PULSE',
    sampleFirstNames: [
      'Virgil', 'Xavi', 'Cody', 'Frenkie', 'Tijjani', 'Jeremie', 'Denzel', 'Micky', 'Ryan', 'Jurriën',
    ],
    sampleLastNames: [
      'VanDijk', 'Simons', 'Gakpo', 'DeJong', 'Reijnders', 'Frimpong', 'Dumfries', 'VanDeVen', 'Gravenberch', 'Timber',
    ],
    coachName: 'Arne Koeman-Slot',
  },
  POR: {
    countryCode: 'POR',
    countryName: 'Portugal',
    flag: '🇵🇹',
    confederation: 'EUR',
    capitalCity: 'Lisbon',
    clubName: 'Lisbon Navigadores',
    stadiumName: 'Estádio da Luz Atlântico',
    primaryColor: '#b91c1c',
    secondaryColor: '#15803d',
    awayColor: '#f8fafc',
    landmark: 'Tagus River Estuary, Belém Navigator Tower & Atlantic Cliffs',
    culturalSymbol: 'Armillary Sphere Compass & Five Quinas Shields',
    heritageSymbolism:
      'Atlantic Navigator Discovery, Trivelas & World-Class Wing Academies',
    supportersNickname: 'Navegadores da Luz',
    derbyName: 'O Clássico do Atlântico',
    poetName: 'Fernando Pessoa-Camões',
    poemTitle: 'Compass of the Atlantic Striker',
    poemLines: [
      'Where the Tagus meets the ocean by the tower of Belém,',
      'Our navigators chart the pitch and claim a golden diadem!',
      'With stepovers like ocean swells and leaps that touch the sky,',
      'The Quinas crest of Portugal lifts every banner high!',
    ],
    backgroundStory:
      'Looking out over the Atlantic from the seven hills of Lisbon and the bridges of Porto, Portugal’s footballing navigators combine dazzling stepover artistry with relentless winning mentality.',
    defaultCelebrationNum: 2, // Power Jump 180 Spin Landing
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Bruno', 'Bernardo', 'Rafael', 'Rúben', 'Vitinha', 'João', 'Diogo', 'Gonçalo', 'Nuno', 'Pedro',
    ],
    sampleLastNames: [
      'Fernandes', 'Silva', 'Leão', 'Dias', 'Neves', 'Cancelo', 'Jota', 'Ramos', 'Mendes', 'Neto',
    ],
    coachName: 'Rúben Mendonça',
  },
  MAR: {
    countryCode: 'MAR',
    countryName: 'Morocco',
    flag: '🇲🇦',
    confederation: 'CAF',
    capitalCity: 'Casablanca',
    clubName: 'Casablanca Atlas Lions',
    stadiumName: 'Stade Mohammed Atlas',
    primaryColor: '#dc2626',
    secondaryColor: '#15803d',
    awayColor: '#ffffff',
    landmark: 'High Atlas Mountains, Atlantic Corniche & Zellige Courtyards',
    culturalSymbol: 'Roaring Atlas Lion & Emerald Pentagram Star',
    heritageSymbolism:
      'Atlas Lion Courage, Zellige Geometric Passing & Deafening North African Tifo',
    supportersNickname: 'Ultras Lions de l’Atlas',
    derbyName: 'Derby de Casablanca',
    poetName: 'Tariq El-Mansouri',
    poemTitle: 'Roar From the High Atlas Peaks',
    poemLines: [
      'From the snows of the High Atlas to the Atlantic ocean breeze,',
      'The crimson-emerald roar brings giant rivals to their knees!',
      'Intricate as zellige mosaic, our passes weave and shine,',
      'The Atlas Lions stand unbroken across the touchline!',
    ],
    backgroundStory:
      'Fuelled by some of the most passionate stadium tifo and percussion anywhere on Earth, Morocco’s Atlas Lions unite ironclad defensive solidarity with dazzling technical nutmegs and counter-attacks.',
    defaultCelebrationNum: 35, // Arabian Sword Ardha Victory Step
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Achraf', 'Brahim', 'Hakim', 'Yassine', 'Sofyan', 'Nayef', 'Youssef', 'Azzedine', 'Bilal', 'Soufiane',
    ],
    sampleLastNames: [
      'Benali', 'Díaz', 'El-Amrani', 'Chraibi', 'Amrabat', 'Aguerd', 'En-Nesyri', 'Ounahi', 'El-Khannouss', 'Rahimi',
    ],
    coachName: 'Walid Regragui',
  },
  NGA: {
    countryCode: 'NGA',
    countryName: 'Nigeria',
    flag: '🇳🇬',
    confederation: 'CAF',
    capitalCity: 'Lagos',
    clubName: 'Lagos Super Eagles FC',
    stadiumName: 'Victoria Island Lagoon Bowl',
    primaryColor: '#16a34a',
    secondaryColor: '#ffffff',
    awayColor: '#064e3b',
    landmark: 'Lagos Lagoon Bridges, Niger Delta & Zuma Monolith Rock',
    culturalSymbol: 'Soaring Emerald Super Eagle',
    heritageSymbolism:
      'Afrobeats Stadium Groove, Explosive Wing Power & Fearless Jay-Jay Flair',
    supportersNickname: 'Green Eagles Brass Band',
    derbyName: 'West African Super Classic',
    poetName: 'Chinua Okafor-Soyinka',
    poemTitle: 'Flight of the Emerald Super Eagle',
    poemLines: [
      'Talking drums and brass horns echo over Lagos Bay,',
      'So good they named our footwork twice upon the matchday fray!',
      'In emerald wings we rise above the penalty box height,',
      'The Super Eagles soar in glory through the floodlit night!',
    ],
    backgroundStory:
      'Driven by non-stop talking drums, brass horns, and Afrobeats rhythm in the stands, Nigeria’s Super Eagles blend acrobatic striker power with mesmerizing stepovers that leave defenders dizzy.',
    defaultCelebrationNum: 62, // Nigerian "Zanku / Shaku Shaku" Footwork
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Victor', 'Ademola', 'Alex', 'Wilfred', 'Samuel', 'Calvin', 'Taiwo', 'Ola', 'Kelechi', 'Stanley',
    ],
    sampleLastNames: [
      'Okonkwo', 'Adebayo', 'Eze', 'Uche', 'Chukwueze', 'Bassey', 'Awoniyi', 'Aina', 'Iheanacho', 'Nwabali',
    ],
    coachName: 'Finidi Okocha-George',
  },
  EGY: {
    countryCode: 'EGY',
    countryName: 'Egypt',
    flag: '🇪🇬',
    confederation: 'CAF',
    capitalCity: 'Cairo',
    clubName: 'Cairo Nile Pharaohs',
    stadiumName: 'Nile Pyramid International',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    landmark: 'Eternal River Nile, Giza Pyramids & Alexandria Lighthouse Coast',
    culturalSymbol: 'Golden Winged Sun of Horus & Pharaoh Crown',
    heritageSymbolism:
      'Seven-Time Continental Dynasty, Nile River Flow & Golden Falcon Speed',
    supportersNickname: 'Ultras Pharaohs of the Nile',
    derbyName: 'The Cairo Eternal Derby',
    poetName: 'Naguib Al-Masri',
    poemTitle: 'Crown of the Eternal Nile',
    poemLines: [
      'As timeless as the River Nile beside the pyramid stone,',
      'The crimson Pharaohs claim the pitch as their ancestral throne!',
      'Swift as the golden falcon slicing down the right-wing lane,',
      'Cairo’s roar resounds across the continent again!',
    ],
    backgroundStory:
      'With a trophy cabinet unmatched across African football history, the Cairo Nile Pharaohs command a 75,000-seat cauldron beside the Nile with clinical counter-attacking royalty.',
    defaultCelebrationNum: 99, // Kneeling Prayer / Gratitude Touch to the Grass
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Mohamed', 'Omar', 'Mostafa', 'Trezeguet', 'Emam', 'Marwan', 'Ahmed', 'Ramy', 'Mohamed-El', 'Zizo',
    ],
    sampleLastNames: [
      'El-Masry', 'Mansour', 'Mohamed', 'Hassan', 'Ashour', 'Attia', 'Hegazi', 'Rabia', 'Shenawy', 'Sayed',
    ],
    coachName: 'Hossam Hassan-Shehata',
  },
  USA: {
    countryCode: 'USA',
    countryName: 'United States',
    flag: '🇺🇸',
    confederation: 'CONCACAF',
    capitalCity: 'New York',
    clubName: 'Metro Stars NY',
    stadiumName: 'Hudson Liberty Coliseum',
    primaryColor: '#1e3a8a',
    secondaryColor: '#ef4444',
    awayColor: '#ffffff',
    landmark: 'Hudson Harbor Skyline, Golden Gate Span & Rocky Mountain Peaks',
    culturalSymbol: 'Soaring Bald Eagle & Fifty-Star Liberty Shield',
    heritageSymbolism:
      'High-Tempo Coast-to-Coast Athletics, Set-Piece Power & 2026 Host Ambition',
    supportersNickname: 'The Liberty Outlaws Brigade',
    derbyName: 'Hudson-Atlantic Megalopolis Derby',
    poetName: 'Walt Whitman-Vance',
    poemTitle: 'Floodlights on the Hudson Harbour',
    poemLines: [
      'From Golden Gate to Hudson Bay the stadium beacons gleam,',
      'Eleven fearless runners chasing down a dynasty dream!',
      'With Stars and Stripes upon our chest we press from coast to coast,',
      'No mountain high, no rival strong can stop this roaring host!',
    ],
    backgroundStory:
      'Spanning from the neon canyons of New York to the Pacific surf, the United States flagship club combines elite athletic transition speed with thunderous set-piece delivery.',
    defaultCelebrationNum: 36, // The "Griddy" Touchline Rhythm Walk
    ambienceProfile: 'CYBER_SYNTH_PULSE',
    sampleFirstNames: [
      'Christian', 'Weston', 'Folarin', 'Antonee', 'Tyler', 'Yunus', 'Giovanni', 'Timothy', 'Ricardo', 'Matt',
    ],
    sampleLastNames: [
      'Callahan', 'Donovan', 'Balogun', 'Robinson', 'Adams', 'Musah', 'Vance', 'Weah', 'Pepi', 'Turner',
    ],
    coachName: 'Gregory Mercer',
  },
  MEX: {
    countryCode: 'MEX',
    countryName: 'Mexico',
    flag: '🇲🇽',
    confederation: 'CONCACAF',
    capitalCity: 'Mexico City',
    clubName: 'Azteca Ciudad FC',
    stadiumName: 'Coloso de Santa Úrsula',
    primaryColor: '#15803d',
    secondaryColor: '#dc2626',
    awayColor: '#ffffff',
    landmark: 'Valley of Mexico High Altitude, Popocatépetl Volcano & Sun Pyramid',
    culturalSymbol: 'Golden Aztec Eagle & Sun Stone Calendar',
    heritageSymbolism:
      'High-Altitude Azteca Cauldron, La Ola Stadium Wave & Mariachi Fiesta',
    supportersNickname: 'La Porra del Águila Azteca',
    derbyName: 'El Clásico del Valle Azteca',
    poetName: 'Octavio Paz-Mendoza',
    poemTitle: 'The Eagle Above the Azteca Sun',
    poemLines: [
      'Two thousand meters in the sky where volcanic breezes blow,',
      'One hundred thousand voices roll La Ola down below!',
      'In emerald, white, and crimson fire the Aztec Eagle flies,',
      'To carve another golden goal beneath the Mexican skies!',
    ],
    backgroundStory:
      'Perched high in the Valley of Mexico where the famous stadium wave (La Ola) was born, Azteca Ciudad suffocates visiting teams with breathless altitude pressing and joyous technical combinations.',
    defaultCelebrationNum: 51, // Mexican "Zapateado" Heel-Tap Dance
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Santiago', 'Edson', 'Hirving', 'Johan', 'César', 'Luis', 'Orbelín', 'Agustín', 'Raúl', 'Guillermo',
    ],
    sampleLastNames: [
      'Giménez', 'Álvarez', 'Salazar', 'Vásquez', 'Montes', 'Chávez', 'Pineda', 'Quiñones', 'Jiménez', 'Ochoa',
    ],
    coachName: 'Javier Aguirre-Márquez',
  },
  IND: {
    countryCode: 'IND',
    countryName: 'India',
    flag: '🇮🇳',
    confederation: 'AFC',
    capitalCity: 'Mumbai',
    clubName: 'Mumbai Deccan Tigers',
    stadiumName: 'Arabian Sea Maidan Arena',
    primaryColor: '#2563eb',
    secondaryColor: '#f97316',
    awayColor: '#ffffff',
    landmark: 'Arabian Sea Coastline, Himalayan Foothills & Historic Kolkata Maidans',
    culturalSymbol: 'Royal Bengal Tiger & Ashoka Chakra Spoke',
    heritageSymbolism:
      'Monsoon Football Passion, Dhol Drum Rhythm & Billion-Heartbeat Energy',
    supportersNickname: 'Blue Pilgrims & Dhol Brigade',
    derbyName: 'The Grand Maidan & Arabian Sea Derby',
    poetName: 'Rabindranath Sen-Chatterjee',
    poemTitle: 'Roar of the Blue Tigers in the Monsoon',
    poemLines: [
      'When monsoon rains refresh the turf beside the Arabian Sea,',
      'The dhol drums thunder in the stands in joyful harmony!',
      'With Bengal Tiger courage burning bright in royal blue,',
      'A billion dreams leap to their feet as every pass breaks through!',
    ],
    backgroundStory:
      'Drawing from the century-old football maidans of Kolkata, the coastal breeze of Goa and Kerala, and the skyline of Mumbai, the Blue Tigers play with relentless pace and thunderous dhol percussion.',
    defaultCelebrationNum: 52, // Indian Bhangra Two-Finger Sky Bounce
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Sunil', 'Lallianzuala', 'Sandesh', 'Gurpreet', 'Anirudh', 'Sahal', 'Manvir', 'Apuia', 'Liston', 'Brandon',
    ],
    sampleLastNames: [
      'Chhetri', 'Chhangte', 'Jhingan', 'Sandhu', 'Thapa', 'Samad', 'Singh', 'Ralte', 'Colaco', 'Fernandes',
    ],
    coachName: 'Bhaichung Stimac-Sen',
  },
  IDN: {
    countryCode: 'IDN',
    countryName: 'Indonesia',
    flag: '🇮🇩',
    confederation: 'AFC',
    capitalCity: 'Jakarta',
    clubName: 'Jakarta Garuda United',
    stadiumName: 'Gelora Bung Karno Cauldron',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    landmark: 'Emerald Archipelago, Mount Bromo Volcano & Gelora Senayan Ring',
    culturalSymbol: 'Golden Mythical Garuda Eagle (Garuda Pancasila)',
    heritageSymbolism:
      'Archipelago Unity, Volcano-Loud Senayan Chants & Fearless Wing Counter-Attacks',
    supportersNickname: 'La Grande Garuda Merah Putih',
    derbyName: 'Archipelago Nusantara Classic',
    poetName: 'Chairil Anwar-Pratama',
    poemTitle: 'Wings of the Crimson Garuda',
    poemLines: [
      'Across seventeen thousand islands where equatorial waters gleam,',
      'Eighty thousand Merah Putih hearts unite behind one team!',
      'When the golden Garuda spreads its wings inside Senayan’s ring,',
      'The earth itself begins to shake as all the ultras sing!',
    ],
    backgroundStory:
      'Uniting 17,000 islands inside the roaring Gelora Bung Karno cauldron in Jakarta, Garuda United thrills Asia with deafening stadium choreography and fearless vertical wing play.',
    defaultCelebrationNum: 3, // Cartwheel into Backflip Sommersault
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Marselino', 'Jay', 'Rizky', 'Pratama', 'Asnawi', 'Rafael', 'Thom', 'Calvin', 'Witan', 'Ernando',
    ],
    sampleLastNames: [
      'Ferdinan', 'Idzes', 'Ridho', 'Arhan', 'Mangkualam', 'Struick', 'Haye', 'Verdonk', 'Sulaeman', 'Ari',
    ],
    coachName: 'Shin Tae-Garuda',
  },
  THA: {
    countryCode: 'THA',
    countryName: 'Thailand',
    flag: '🇹🇭',
    confederation: 'AFC',
    capitalCity: 'Bangkok',
    clubName: 'Bangkok Siam Elephants',
    stadiumName: 'Rajamangala Chao Phraya',
    primaryColor: '#1d4ed8',
    secondaryColor: '#dc2626',
    awayColor: '#fbbf24',
    landmark: 'Chao Phraya River Temples, Golden Spires & Andaman Coast',
    culturalSymbol: 'Royal War Elephant (Changศึก)',
    heritageSymbolism:
      'Siam Tiki-Taka Combinations, Graceful Wai Respect & Unstoppable Chang Power',
    supportersNickname: 'CheerThai Changศึก Brigade',
    derbyName: 'Chao Phraya Royal Classic',
    poetName: 'Sunthorn Phu-Songkrasin',
    poemTitle: 'March of the Chao Phraya War Elephants',
    poemLines: [
      'Beside the golden river spires where Chao Phraya waters flow,',
      'The War Elephants of Siam put on a dazzling passing show!',
      'Quick as a flash through midfield lanes, with grace in every stride,',
      'Bangkok roars in royal blue with Southeast Asian pride!',
    ],
    backgroundStory:
      'Renowned across Asia for silky short-passing "Thai-Taka" combinations along the banks of the Chao Phraya River, the Siam War Elephants dismantle defenses with agility and vision.',
    defaultCelebrationNum: 4, // Corner Flag Kick-Boxer Combo
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Chanathip', 'Supachok', 'Suphanat', 'Theerathon', 'Supachai', 'Ekanit', 'Nicholas', 'Elias', 'Sarach', 'Patiwat',
    ],
    sampleLastNames: [
      'Songkrasin', 'Sarachat', 'Mueanta', 'Bunmathan', 'Chaided', 'Panya', 'Mickelson', 'Dolah', 'Yooyen', 'Khammai',
    ],
    coachName: 'Masatada Kiatisuk',
  },
  KSA: {
    countryCode: 'KSA',
    countryName: 'Saudi Arabia',
    flag: '🇸🇦',
    confederation: 'AFC',
    capitalCity: 'Riyadh',
    clubName: 'Riyadh Oasis Falcons',
    stadiumName: 'Kingdom Jewel Desert Arena',
    primaryColor: '#15803d',
    secondaryColor: '#ffffff',
    awayColor: '#fbbf24',
    landmark: 'Najd Desert Oasis Palms, Tuwaiq Escarpment & Red Sea Coast',
    culturalSymbol: 'Soaring Green Falcon & Date Palm Crest',
    heritageSymbolism:
      'Green Falcon Aerial Artistry, Ardha Sword Rhythm & Desert Oasis Hospitality',
    supportersNickname: 'Al-Suqour Al-Khodr (The Green Falcons)',
    derbyName: 'Riyadh Capital Super Derby',
    poetName: 'Zayd Al-Qahtani',
    poemTitle: 'Falcons Over the Tuwaiq Cliffs',
    poemLines: [
      'Like Tuwaiq cliffs that stand unbroken against the desert wind,',
      'The Green Falcons spread their wings with victory destined!',
      'Ardha drums and emerald scarves light up the Riyadh dome,',
      'With dazzling skill and fearless hearts we bring the trophy home!',
    ],
    backgroundStory:
      'Rising from the Tuwaiq escarpment and modern jewel stadiums of Riyadh and Jeddah, the Green Falcons combine mesmerizing solo wing dribbles with thunderous desert percussion.',
    defaultCelebrationNum: 35, // Arabian Sword Ardha Victory Step
    ambienceProfile: 'IMPERIAL_GONG_BRASS',
    sampleFirstNames: [
      'Salem', 'Firas', 'Saud', 'Hassan', 'Mohamed', 'Ali', 'Sultan', 'Abdullah', 'Musab', 'Nasser',
    ],
    sampleLastNames: [
      'Al-Dawsari', 'Al-Buraikan', 'Abdulhamid', 'Al-Tambakti', 'Kanno', 'Al-Bulaihi', 'Al-Ghannam', 'Al-Khaibari', 'Al-Juwayr',
    ],
    coachName: 'Sami Al-Jaber',
  },
  TUR: {
    countryCode: 'TUR',
    countryName: 'Turkey',
    flag: '🇹🇷',
    confederation: 'EUR',
    capitalCity: 'Istanbul',
    clubName: 'Istanbul Crescent Galata',
    stadiumName: 'Bosphorus Inferno Park',
    primaryColor: '#dc2626',
    secondaryColor: '#f59e0b',
    awayColor: '#ffffff',
    landmark: 'Bosphorus Strait Bridge Connecting Two Continents & Anatolian Hills',
    culturalSymbol: 'Crescent Moon, Morning Star & Anatolian Eagle',
    heritageSymbolism:
      'Bridge of Two Continents, Decibel-Record Cauldron & Fearless Long-Range Thunderbolts',
    supportersNickname: 'Bosphorus Aslanlar Ultras',
    derbyName: 'The Intercontinental Bosphorus Derby',
    poetName: 'Nazım Hikmet-Yılmaz',
    poemTitle: 'Fire Across the Bosphorus Strait',
    poemLines: [
      'Where Europe meets the Asian shore across the Bosphorus tide,',
      'The loudest stadium on the earth erupts in crimson pride!',
      'With Zeybek courage in our stance and thunder in our boot,',
      'Two continents hold their breath whenever our playmakers shoot!',
    ],
    backgroundStory:
      'Straddling two continents across the Bosphorus Strait, Istanbul’s football cauldrons hold decibel world records and inspire unforgettable stoppage-time comebacks.',
    defaultCelebrationNum: 56, // Turkish Eagle-Wing Arm Spread
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Arda', 'Hakan', 'Kenan', 'Ferdi', 'Barış', 'Orkun', 'Kerem', 'Merih', 'Abdülkerim', 'Mert',
    ],
    sampleLastNames: [
      'Güler', 'Çalhanoğlu', 'Yıldız', 'Kadıoğlu', 'Alper-Yılmaz', 'Kökçü', 'Aktürkoğlu', 'Demiral', 'Bardakcı', 'Günok',
    ],
    coachName: 'Fatih Terim-Montella',
  },
  COL: {
    countryCode: 'COL',
    countryName: 'Colombia',
    flag: '🇨🇴',
    confederation: 'CONMEBOL',
    capitalCity: 'Bogotá',
    clubName: 'Bogotá Cafeteros',
    stadiumName: 'El Campín Andino',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#dc2626',
    landmark: 'Andean Coffee Highlands, Magdalena River & Caribbean Coast',
    culturalSymbol: 'Andean Condor & Golden Coffee Blossom',
    heritageSymbolism:
      'Cumbia Rhythm Choreographies, Left-Footed #10 Rockets & Highland Stamina',
    supportersNickname: 'La Fiebre Amarilla Cafetera',
    derbyName: 'Clásico de los Andes',
    poetName: 'Gabriel Márquez-Quintero',
    poemTitle: 'Yellow Butterflies Over El Campín',
    poemLines: [
      'High among the Andean clouds where golden coffee grows,',
      'Cumbia rhythms guide our feet everywhere the ball goes!',
      'A thirty-yard volley dips beneath the crossbar’s height,',
      'And yellow butterflies of joy fill up the Bogotá night!',
    ],
    backgroundStory:
      'From the Caribbean breeze of Barranquilla to the Andean heights of Bogotá and Medellín, Los Cafeteros turn every goal into a synchronized cumbia dance festival.',
    defaultCelebrationNum: 43, // Colombian Cumbia Step & Arm Wave
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Luis', 'James', 'Jhon', 'Richard', 'Daniel', 'Jefferson', 'Davinson', 'Camilo', 'Jhon-Arias', 'Yaser',
    ],
    sampleLastNames: [
      'Díaz', 'Rodríguez', 'Durán', 'Ríos', 'Muñoz', 'Lerma', 'Sánchez', 'Vargas', 'Arias', 'Asprilla',
    ],
    coachName: 'Néstor Pekerman-Lorenzo',
  },
  URU: {
    countryCode: 'URU',
    countryName: 'Uruguay',
    flag: '🇺🇾',
    confederation: 'CONMEBOL',
    capitalCity: 'Montevideo',
    clubName: 'Montevideo Celeste',
    stadiumName: 'Estadio Centenario Charrúa',
    primaryColor: '#38bdf8',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    landmark: 'Rambla of Montevideo, Río de la Plata & Historic 1930 Centenario Tower',
    culturalSymbol: 'Sun of May & Four Golden World Stars',
    heritageSymbolism:
      'Garra Charrúa Warrior Grit, Candombe Drums & Four-Star Centenary Royalty',
    supportersNickname: 'La Banda de la Garra Charrúa',
    derbyName: 'Clásico del Centenario',
    poetName: 'Eduardo Galeano-Cavani',
    poemTitle: 'Sun and Shadow of the Centenario',
    poemLines: [
      'Three million souls, yet giants tremble when they see our sky-blue shirt,',
      'For Garra Charrúa means we fight for every inch of dirt!',
      'Beneath the Tower of Homage where world football first was crowned,',
      'Candombe drums and Celeste pride make Centenario shake the ground!',
    ],
    backgroundStory:
      'Home to the historic Estadio Centenario of 1930, Uruguay punches ten times above its population weight through legendary Garra Charrúa grit and world-class centre-halves and strikers.',
    defaultCelebrationNum: 6, // Bow & Arrow Archer Release (Cavani style)
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Federico', 'Darwin', 'Ronald', 'Manuel', 'Rodrigo', 'José', 'Mathías', 'Facundo', 'Nicolás', 'Sergio',
    ],
    sampleLastNames: [
      'Valverde', 'Núñez', 'Araújo', 'Ugarte', 'Bentancur', 'Giménez', 'Olivera', 'Pellistri', 'DeLaCruz', 'Rochet',
    ],
    coachName: 'Marcelo Tabárez',
  },
  CRO: {
    countryCode: 'CRO',
    countryName: 'Croatia',
    flag: '🇭🇷',
    confederation: 'EUR',
    capitalCity: 'Zagreb',
    clubName: 'Zagreb Vatreni',
    stadiumName: 'Maksimir Chessboard Park',
    primaryColor: '#ef4444',
    secondaryColor: '#ffffff',
    awayColor: '#1e3a8a',
    landmark: 'Adriatic Dalmatian Coast, Dubrovnik Walls & Zagreb Cathedral Spires',
    culturalSymbol: 'Red-and-White Šahovnica Checkerboard Shield',
    heritageSymbolism:
      'Vatreni (The Blazers) Midfield Mastery, Extra-Time Mentality & Adriatic Elegance',
    supportersNickname: 'Vatreni Checkerboard Ultras',
    derbyName: 'Adriatic-Continental Eternal Derby',
    poetName: 'Miroslav Krleža-Kovač',
    poemTitle: 'The Grandmasters of the Red-White Board',
    poemLines: [
      'Upon our chest the red-and-white chessboard of pride is worn,',
      'From Adriatic limestone cliffs a midfield king is born!',
      'Outside-of-the-boot perfection through the tightest pressing line,',
      'The Vatreni burn like fire when the floodlight towers shine!',
    ],
    backgroundStory:
      'Wearing the iconic red-and-white šahovnica checkerboard, Croatia’s Vatreni are renowned worldwide for producing silk-touch midfield maestros who dominate extra time and penalty shootouts.',
    defaultCelebrationNum: 63, // Balkan Hora Circle Shoulder Dance
    ambienceProfile: 'ULTRAS_CURVA_DRUMS',
    sampleFirstNames: [
      'Luka', 'Joško', 'Mateo', 'Andrej', 'Lovro', 'Martin', 'Luka-Sučić', 'Dominik', 'Josip', 'Ivan',
    ],
    sampleLastNames: [
      'Kovačević', 'Babić', 'Horvat', 'Kramarić', 'Majer', 'Baturina', 'Sučić', 'Livaković', 'Šutalo', 'Perišić',
    ],
    coachName: 'Zlatko Dalić-Bilić',
  },
  SEN: {
    countryCode: 'SEN',
    countryName: 'Senegal',
    flag: '🇸🇳',
    confederation: 'CAF',
    capitalCity: 'Dakar',
    clubName: 'Dakar Teranga Lions',
    stadiumName: 'Stade Abdoulaye Teranga',
    primaryColor: '#16a34a',
    secondaryColor: '#facc15',
    awayColor: '#ffffff',
    landmark: 'Cap-Vert Atlantic Peninsula, Baobab Groves & Dakar Renaissance Monument',
    culturalSymbol: 'Roaring Lion of Teranga & Emerald Star',
    heritageSymbolism:
      'Teranga Hospitality, Sabar Drum Poly-Rhythms & Explosive Wing Transitions',
    supportersNickname: 'Allez Casa & Sabar Drum Crew',
    derbyName: 'Atlantic Teranga Classic',
    poetName: 'Léopold Sédar-Ndiaye',
    poemTitle: 'Sabar Drums of the Teranga Lion',
    poemLines: [
      'Beneath the mighty baobab where Atlantic breezes blow,',
      'The sabar drums of Dakar set the stadium aglow!',
      'With Teranga warmth in friendship and a Lion’s fearless heart,',
      'Our green-and-golden wingers tear the backline clean apart!',
    ],
    backgroundStory:
      'Powered by non-stop sabar drumming and choreographed supporter dances in the stands, the Lions of Teranga combine towering physical presence with blistering wing pace.',
    defaultCelebrationNum: 42, // African Makossa / Amapiano Trio Groove
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Moussa', 'Kalidou', 'Ismaïla', 'Nicolas', 'Pape', 'Iker', 'Idrissa', 'Édouard', 'Habib', 'Iliman',
    ],
    sampleLastNames: [
      'Mané', 'Koulibaly', 'Sarr', 'Jackson', 'Matar-Sarr', 'Camara', 'Gueye', 'Mendy', 'Diarra', 'Ndiaye',
    ],
    coachName: 'Aliou Cissé',
  },
  GHA: {
    countryCode: 'GHA',
    countryName: 'Ghana',
    flag: '🇬🇭',
    confederation: 'CAF',
    capitalCity: 'Accra',
    clubName: 'Accra Black Stars',
    stadiumName: 'Independence Gold Coast Arena',
    primaryColor: '#facc15',
    secondaryColor: '#dc2626',
    awayColor: '#ffffff',
    landmark: 'Gulf of Guinea Gold Coast, Independence Arch & Ashanti Kente Looms',
    culturalSymbol: 'The Lodestar Black Star & Kente Gold Weave',
    heritageSymbolism:
      'Black Stars Pan-African Beacon, Azonto Dance Joy & Long-Range Thunder',
    supportersNickname: 'Gold Coast Black Star Brass',
    derbyName: 'Jollof West African Super Derby',
    poetName: 'Kwame Nkrumah-Mensah',
    poemTitle: 'Shining Black Star of the Gold Coast',
    poemLines: [
      'Woven bright like royal Kente in red, emerald, and gold,',
      'The Black Star guides our footsteps with a story proud and bold!',
      'When the brass band plays Azonto by the Gulf of Guinea shore,',
      'Accra’s thunderous left-foot volley makes the stadium roar!',
    ],
    backgroundStory:
      'Adorned with the iconic Black Star of African footballing pride, Accra’s flagship club blends hypnotic mid-pitch passing with unforgettable Azonto goal celebrations.',
    defaultCelebrationNum: 42, // African Makossa / Amapiano Trio Groove
    ambienceProfile: 'SAMBA_BATUCADA',
    sampleFirstNames: [
      'Mohammed', 'Thomas', 'Antoine', 'Inaki', 'Abdul', 'Jordan', 'Ernest', 'Tariq', 'Alexander', 'Lawrence',
    ],
    sampleLastNames: [
      'Kudus', 'Partey', 'Semenyo', 'Williams', 'Fatawu', 'Ayew', 'Nuamah', 'Lamptey', 'Djiku', 'Ati-Zigi',
    ],
    coachName: 'Otto Addo-Essien',
  },
  AUS: {
    countryCode: 'AUS',
    countryName: 'Australia',
    flag: '🇦🇺',
    confederation: 'AFC',
    capitalCity: 'Sydney',
    clubName: 'Sydney Southern Cross',
    stadiumName: 'Harbour Sails Stadium',
    primaryColor: '#facc15',
    secondaryColor: '#15803d',
    awayColor: '#0f172a',
    landmark: 'Sydney Harbour Sails, Uluru Red Monolith & Great Barrier Reef',
    culturalSymbol: 'Golden Wattle, Boxing Kangaroo & Southern Cross Stars',
    heritageSymbolism:
      'Never-Say-Die Outback Grit, Aerial Back-Post Headers & Corner-Flag Boxing',
    supportersNickname: 'Green & Gold Terrace Roos',
    derbyName: 'Southern Cross Tasman Classic',
    poetName: 'Banjo Paterson-Cahill',
    poemTitle: 'Under the Southern Cross in Green and Gold',
    poemLines: [
      'From red Outback horizons to the Sydney Harbour spray,',
      'In green and gold we battle till the final seconds play!',
      'A towering leap at the back post — the corner flag takes a blow,',
      'Beneath the Southern Cross tonight our Aussie spirits glow!',
    ],
    backgroundStory:
      'Wearing the unmistakable green and gold of the golden wattle, Sydney Southern Cross combines tireless box-to-box athleticism with legendary aerial prowess and corner-flag shadow-boxing.',
    defaultCelebrationNum: 4, // Corner Flag Kick-Boxer Combo (Tim Cahill tribute!)
    ambienceProfile: 'BRITISH_TERRACE_ROAR',
    sampleFirstNames: [
      'Mathew', 'Jackson', 'Harry', 'Craig', 'Nestory', 'Riley', 'Connor', 'Aziz', 'Kusini', 'Cameron',
    ],
    sampleLastNames: [
      'Ryan', 'Irvine', 'Souttar', 'Goodwin', 'Irankunda', 'McGree', 'Metcalfe', 'Behich', 'Yengi', 'Burgess',
    ],
    coachName: 'Ange Postecoglou-Cahill',
  },
};

export interface CompactWorldNationTuple {
  code: string;
  name: string;
  flag: string;
  conf: ConfederationId;
  city: string;
  club: string;
  stadium: string;
  primary: string;
  secondary: string;
  landmark: string;
  symbol: string;
  poet: string;
  cel: number;
}

/**
 * Complete 208-Nation World Football Database covering ALL 6 Confederations
 * (AFC, EUR, CAF, CONMEBOL, CONCACAF, OFC).
 */
export const ALL_WORLD_NATIONS_RAW: readonly CompactWorldNationTuple[] = [
  // ==================== AFC • ASIA & MIDDLE EAST (47 Nations) ====================
  {code: 'VIE', name: 'Vietnam', flag: '🇻🇳', conf: 'AFC', city: 'Hà Nội', club: 'Royal Thăng Long', stadium: 'Thăng Long Imperial Arena', primary: '#dc2626', secondary: '#fbbf24', landmark: 'Red River Delta & Thăng Long Citadel', symbol: 'Ascending Golden Dragon', poet: 'Nguyễn Quang Hải-Đăng', cel: 17},
  {code: 'JPN', name: 'Japan', flag: '🇯🇵', conf: 'AFC', city: 'Tokyo', club: 'Tokyo Samurai Blue', stadium: 'Shibuya National Dome', primary: '#1d4ed8', secondary: '#ffffff', landmark: 'Mount Fuji & Edo Bay Sakura', symbol: 'Samurai Kabuto & Yatagarasu', poet: 'Kaito Takahashi-Bashō', cel: 20},
  {code: 'KOR', name: 'South Korea', flag: '🇰🇷', conf: 'AFC', city: 'Seoul', club: 'Seoul Taegeuk FC', stadium: 'Han River World Arena', primary: '#e11d48', secondary: '#1e3a8a', landmark: 'Han River & Gyeongbokgung Palace', symbol: 'White Baekho Tiger & Taegeuk', poet: 'Park Ji-Hoon', cel: 30},
  {code: 'AUS', name: 'Australia', flag: '🇦🇺', conf: 'AFC', city: 'Sydney', club: 'Sydney Southern Cross', stadium: 'Harbour Sails Stadium', primary: '#facc15', secondary: '#15803d', landmark: 'Sydney Harbour & Outback Red Rock', symbol: 'Golden Wattle & Southern Cross', poet: 'Banjo Paterson-Cahill', cel: 4},
  {code: 'KSA', name: 'Saudi Arabia', flag: '🇸🇦', conf: 'AFC', city: 'Riyadh', club: 'Riyadh Oasis Falcons', stadium: 'Kingdom Desert Arena', primary: '#15803d', secondary: '#ffffff', landmark: 'Tuwaiq Cliffs & Najd Oasis', symbol: 'Soaring Green Falcon', poet: 'Zayd Al-Qahtani', cel: 35},
  {code: 'IRN', name: 'Iran', flag: '🇮🇷', conf: 'AFC', city: 'Tehran', club: 'Tehran Alborz Cheetahs', stadium: 'Azadi Mountain Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Snow-Capped Alborz Mountains', symbol: 'Asiatic Cheetah & Simurgh', poet: 'Ferdowsi Rostam-Taremi', cel: 6},
  {code: 'QAT', name: 'Qatar', flag: '🇶🇦', conf: 'AFC', city: 'Doha', club: 'Doha Maroon Stars', stadium: 'Lusail Pearl Iconic', primary: '#881337', secondary: '#ffffff', landmark: 'Lusail Marina & Khor Al Adaid Dunes', symbol: 'Arabian Oryx & Pearl Dhow', poet: 'Jassim Al-Thani-Afif', cel: 89},
  {code: 'UAE', name: 'United Arab Emirates', flag: '🇦🇪', conf: 'AFC', city: 'Dubai', club: 'Dubai Gulf Pearl', stadium: 'Burj Oasis Dome', primary: '#ef4444', secondary: '#ffffff', landmark: 'Burj Skyline & Arabian Gulf Creek', symbol: 'Golden Desert Falcon', poet: 'Rashid Al-Maktoum-Mabkhout', cel: 35},
  {code: 'UZB', name: 'Uzbekistan', flag: '🇺🇿', conf: 'AFC', city: 'Tashkent', club: 'Tashkent Silk Road Wolves', stadium: 'Pakhtakor Registan Arena', primary: '#0284c7', secondary: '#16a34a', landmark: 'Samarkand Turquoise Domes & Silk Road', symbol: 'White Turan Wolf & Huma Bird', poet: 'Alisher Navoi-Shomurodov', cel: 25},
  {code: 'IRQ', name: 'Iraq', flag: '🇮🇶', conf: 'AFC', city: 'Baghdad', club: 'Baghdad Mesopotamia Lions', stadium: 'Tigris Basra Palm Arena', primary: '#15803d', secondary: '#ffffff', landmark: 'Tigris & Euphrates Twin Rivers', symbol: 'Lion of Babylon', poet: 'Badr Shakir Al-Sayyab', cel: 2},
  {code: 'JOR', name: 'Jordan', flag: '🇯🇴', conf: 'AFC', city: 'Amman', club: 'Amman Petra Nashama', stadium: 'Petra Rose-Rock International', primary: '#dc2626', secondary: '#0f172a', landmark: 'Rose-Red City of Petra & Wadi Rum', symbol: 'Chivalrous Nashama Falcon', poet: 'Mustafa Wahbi Al-Tal', cel: 58},
  {code: 'IND', name: 'India', flag: '🇮🇳', conf: 'AFC', city: 'Mumbai', club: 'Mumbai Deccan Tigers', stadium: 'Arabian Sea Maidan Arena', primary: '#2563eb', secondary: '#f97316', landmark: 'Arabian Sea & Historic Maidans', symbol: 'Royal Bengal Blue Tiger', poet: 'Rabindranath Sen-Chatterjee', cel: 28},
  {code: 'IDN', name: 'Indonesia', flag: '🇮🇩', conf: 'AFC', city: 'Jakarta', club: 'Jakarta Garuda United', stadium: 'Gelora Bung Karno Dome', primary: '#dc2626', secondary: '#ffffff', landmark: 'Emerald Archipelago & Mount Bromo', symbol: 'Golden Garuda Pancasila', poet: 'Chairil Anwar-Pratama', cel: 3},
  {code: 'THA', name: 'Thailand', flag: '🇹🇭', conf: 'AFC', city: 'Bangkok', club: 'Bangkok Siam Elephants', stadium: 'Rajamangala Chao Phraya', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Chao Phraya River Golden Temples', symbol: 'Royal Changศึก War Elephant', poet: 'Sunthorn Phu-Songkrasin', cel: 4},
  {code: 'CHN', name: 'China', flag: '🇨🇳', conf: 'AFC', city: 'Shanghai', club: 'Shanghai Jade Dragons', stadium: 'Pudong Skyline Stadium', primary: '#dc2626', secondary: '#facc15', landmark: 'Yangtze River Bund & Great Wall Ridges', symbol: 'Celestial Jade Dragon', poet: 'Li Bai-Wu', cel: 78},
  {code: 'MAS', name: 'Malaysia', flag: '🇲🇾', conf: 'AFC', city: 'Kuala Lumpur', club: 'Kuala Lumpur Tigris', stadium: 'Bukit Jalil Twin Towers', primary: '#facc15', secondary: '#0f172a', landmark: 'Petronas Twin Towers & Rainforest Straits', symbol: 'Harimau Malaya Striped Tiger', poet: 'Usman Awang-Rasid', cel: 73},
  {code: 'SGP', name: 'Singapore', flag: '🇸🇬', conf: 'AFC', city: 'Singapore', club: 'Lion City Mariners', stadium: 'Marina Bay Floating Pitch', primary: '#ef4444', secondary: '#ffffff', landmark: 'Marina Bay Supertrees & Merlion Strait', symbol: 'Crimson Merlion', poet: 'Edwin Thumboo-Fandi', cel: 60},
  {code: 'PHI', name: 'Philippines', flag: '🇵🇭', conf: 'AFC', city: 'Manila', club: 'Manila Sampaguita FC', stadium: 'Rizal Manila Bay Memorial', primary: '#2563eb', secondary: '#facc15', landmark: 'Manila Bay Sunset & Cordillera Terraces', symbol: 'Eight-Ray Golden Sun & Philippine Eagle', poet: 'Francisco Balagtas-Etheridge', cel: 76},
  {code: 'BHR', name: 'Bahrain', flag: '🇧🇭', conf: 'AFC', city: 'Manama', club: 'Manama Dilmun Pearls', stadium: 'Riffa Two-Seas National', primary: '#dc2626', secondary: '#ffffff', landmark: 'Kingdom of the Two Seas Pearl Reefs', symbol: 'Dilmun Pearl Diver Crest', poet: 'Qassim Haddad-Marhoon', cel: 35},
  {code: 'OMA', name: 'Oman', flag: '🇴🇲', conf: 'AFC', city: 'Muscat', club: 'Muscat Sindbad Mariners', stadium: 'Sultan Qaboos Hajar Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Al Hajar Mountains & Muttrah Corniche', symbol: 'Silver Khanjar & Ocean Dhow', poet: 'Saif Al-Rahbi', cel: 86},
  {code: 'SYR', name: 'Syria', flag: '🇸🇾', conf: 'AFC', city: 'Damascus', club: 'Damascus Qasioun Eagles', stadium: 'Mount Qasioun Jasmine Arena', primary: '#dc2626', secondary: '#ffffff', landmark: 'Mount Qasioun & Barada River Orchards', symbol: 'Golden Qasioun Eagle', poet: 'Nizar Qabbani-Kharbin', cel: 2},
  {code: 'KWT', name: 'Kuwait', flag: '🇰🇼', conf: 'AFC', city: 'Kuwait City', club: 'Kuwait Blue Wave FC', stadium: 'Jaber Al-Ahmad Bay Towers', primary: '#0284c7', secondary: '#ffffff', landmark: 'Kuwait Towers & Arabian Gulf Bay', symbol: 'Al-Azraq Boom Dhow', poet: 'Fahad Al-Askar', cel: 79},
  {code: 'KGZ', name: 'Kyrgyzstan', flag: '🇰🇬', conf: 'AFC', city: 'Bishkek', club: 'Bishkek Tien-Shan Falcons', stadium: 'Ala-Too Issyk-Kul Park', primary: '#dc2626', secondary: '#facc15', landmark: 'Tien-Shan Peaks & Lake Issyk-Kul', symbol: 'White Ak-Shumkar Gyrfalcon', poet: 'Chinghiz Aitmatov', cel: 6},
  {code: 'TJK', name: 'Tajikistan', flag: '🇹🇯', conf: 'AFC', city: 'Dushanbe', club: 'Dushanbe Pamir Crowns', stadium: 'Pamir Roof-of-the-World', primary: '#dc2626', secondary: '#16a34a', landmark: 'Pamir Mountains & Varzob Valley', symbol: 'Seven-Star Golden Crown', poet: 'Rudaki Somoni', cel: 18},
  {code: 'TKM', name: 'Turkmenistan', flag: '🇹🇲', conf: 'AFC', city: 'Ashgabat', club: 'Ashgabat Akhal-Teke', stadium: 'Kopet Dag Marble Arena', primary: '#16a34a', secondary: '#dc2626', landmark: 'Kopet Dag Foothills & Karakum Oasis', symbol: 'Golden Akhal-Teke Stallion', poet: 'Magtymguly Pyragy', cel: 47},
  {code: 'PRK', name: 'North Korea', flag: '🇰🇵', conf: 'AFC', city: 'Pyongyang', club: 'Pyongyang Chollima FC', stadium: 'Rungrado May Day Bowl', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Taedong River & Mount Paektu', symbol: 'Winged Chollima Pegasus', poet: 'Kim Sowol-Chol', cel: 44},
  {code: 'LBN', name: 'Lebanon', flag: '🇱🇧', conf: 'AFC', city: 'Beirut', club: 'Beirut Cedar Vanguard', stadium: 'Mediterranean Cedar Coast', primary: '#dc2626', secondary: '#16a34a', landmark: 'Mount Lebanon Eternal Cedars & Corniche', symbol: 'Immortal Green Cedar Tree', poet: 'Khalil Gibran-Maatouk', cel: 15},
  {code: 'PLE', name: 'Palestine', flag: '🇵🇸', conf: 'AFC', city: 'Ramallah', club: 'Olive Grove Knights', stadium: 'Al-Bireh Olive Hill Park', primary: '#dc2626', secondary: '#16a34a', landmark: 'Ancient Olive Terraces & Hills', symbol: 'Canaan Falcon & Olive Branch', poet: 'Mahmoud Darwish-Dabbagh', cel: 36},
  {code: 'YEM', name: 'Yemen', flag: '🇾🇪', conf: 'AFC', city: 'Sanaa', club: 'Socotra Dragon-Blood FC', stadium: 'Arabian Felix Highland Park', primary: '#dc2626', secondary: '#0f172a', landmark: 'Socotra Dragon-Blood Trees & Highlands', symbol: 'Golden Eagle of Sheba', poet: 'Abdullah Al-Baradouni', cel: 6},
  {code: 'HKG', name: 'Hong Kong', flag: '🇭🇰', conf: 'AFC', city: 'Hong Kong', club: 'Victoria Harbour Dragons', stadium: 'So Kon Po Peak Bowl', primary: '#dc2626', secondary: '#ffffff', landmark: 'Victoria Harbour & Peak Tram Skyline', symbol: 'Bauhinia Flower & Pearl Dragon', poet: 'Leung Ping-Kwan', cel: 78},
  {code: 'TPE', name: 'Chinese Taipei', flag: '🇹🇼', conf: 'AFC', city: 'Taipei', club: 'Formosa Blue Magpies', stadium: 'Taipei Bamboo 101 Dome', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Yushan Jade Peak & Taipei Bamboo Tower', symbol: 'Formosan Blue Magpie', poet: 'Yu Kwang-Chung', cel: 81},
  {code: 'MYA', name: 'Myanmar', flag: '🇲🇲', conf: 'AFC', city: 'Yangon', club: 'Yangon Golden Chinthe', stadium: 'Thuwunna Irrawaddy Park', primary: '#dc2626', secondary: '#facc15', landmark: 'Irrawaddy River & Golden Pagodas', symbol: 'Mythical Chinthe Guardian Lion', poet: 'Thakin Kodaw Hmaing', cel: 17},
  {code: 'CAM', name: 'Cambodia', flag: '🇰🇭', conf: 'AFC', city: 'Phnom Penh', club: 'Mekong Kouprey Warriors', stadium: 'Morodok Techo Lotus Bowl', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Mekong Confluence & Angkor Lotus Towers', symbol: 'Royal Kouprey Forest Ox', poet: 'Krom Ngoy-Chanthea', cel: 15},
  {code: 'LAO', name: 'Laos', flag: '🇱🇦', conf: 'AFC', city: 'Vientiane', club: 'Vientiane Lan Xang FC', stadium: 'Mekong Champa National', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Mekong Sunset & Dok Champa Blossoms', symbol: 'Million Elephants Crest', poet: 'Somsanouk Mixay', cel: 60},
  {code: 'BRU', name: 'Brunei', flag: '🇧🇳', conf: 'AFC', city: 'Bandar Seri Begawan', club: 'Borneo Golden Hornets', stadium: 'Hassanal Bolkiah Lagoon', primary: '#facc15', secondary: '#0f172a', landmark: 'Kampong Ayer Water Village & Rainforest', symbol: 'Tebuan Golden Hornet', poet: 'Adi Rumi-Bolkiah', cel: 83},
  {code: 'TLS', name: 'Timor-Leste', flag: '🇹🇱', conf: 'AFC', city: 'Dili', club: 'Dili Rising Sun Crocodiles', stadium: 'Ramelau Coast Arena', primary: '#dc2626', secondary: '#facc15', landmark: 'Mount Ramelau & Savu Sea Coral', symbol: 'Lafaek Sacred Crocodile', poet: 'Fernando Sylvan', cel: 79},
  {code: 'AFG', name: 'Afghanistan', flag: '🇦🇫', conf: 'AFC', city: 'Kabul', club: 'Hindu Kush Khorasan Lions', stadium: 'Pamir Highland Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Hindu Kush Snowy Passes & Band-e-Amir Lakes', symbol: 'Snow Leopard & Mountain Lion', poet: 'Jalaluddin Balkhi-Amiri', cel: 69},
  {code: 'PAK', name: 'Pakistan', flag: '🇵🇰', conf: 'AFC', city: 'Lahore', club: 'Indus Green Falcons', stadium: 'Karakoram K2 National', primary: '#15803d', secondary: '#ffffff', landmark: 'Karakoram K2 Peaks & Indus River Plains', symbol: 'Shaheen Mountain Falcon & Markhor', poet: 'Allama Iqbal-Essa', cel: 35},
  {code: 'BAN', name: 'Bangladesh', flag: '🇧🇩', conf: 'AFC', city: 'Dhaka', club: 'Bengal Sundarbans Tigers', stadium: 'Padma River National Bowl', primary: '#15803d', secondary: '#dc2626', landmark: 'Sundarbans Mangroves & Padma Delta', symbol: 'Royal Bengal Tiger & Water Lily', poet: 'Kazi Nazrul Islam-Bhuyan', cel: 28},
  {code: 'NEP', name: 'Nepal', flag: '🇳🇵', conf: 'AFC', city: 'Kathmandu', club: 'Himalaya Everest Gorkhas', stadium: 'Dasharath Sagarmatha Park', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Mount Everest (Sagarmatha) & Rhododendron Valleys', symbol: 'Crimson Rhododendron & Himalayan Yeti', poet: 'Laxmi Prasad Devkota', cel: 36},
  {code: 'BHU', name: 'Bhutan', flag: '🇧🇹', conf: 'AFC', city: 'Thimphu', club: 'Thimphu Thunder Dragons', stadium: 'Changlimithang Himalayan Arch', primary: '#f97316', secondary: '#facc15', landmark: 'High Himalayan Dzongs & Cypress Valleys', symbol: 'Druk Thunder Dragon & Bow', poet: 'Kunzang Choden-Gyeltshen', cel: 6},
  {code: 'SRI', name: 'Sri Lanka', flag: '🇱🇰', conf: 'AFC', city: 'Colombo', club: 'Ceylon Golden Lions', stadium: 'Sugathadasa Spice Coast', primary: '#b45309', secondary: '#facc15', landmark: 'Adam’s Peak & Indian Ocean Cinnamon Coast', symbol: 'Golden Ceylon Lion', poet: 'Mahagama Sekera', cel: 28},
  {code: 'MDV', name: 'Maldives', flag: '🇲🇻', conf: 'AFC', city: 'Malé', club: 'Malé Coral Atoll Snappers', stadium: 'Turquoise Lagoon National', primary: '#dc2626', secondary: '#16a34a', landmark: 'Thousand Coral Atolls & Bioluminescent Surf', symbol: 'Red Snapper & Coconut Palm', poet: 'Bodufenvalhuge Sidi', cel: 79},
  {code: 'MNG', name: 'Mongolia', flag: '🇲🇳', conf: 'AFC', city: 'Ulaanbaatar', club: 'Steppe Blue Wolves FC', stadium: 'Orkhon Steppe Arena', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Endless Grass Steppes & Altai Eagle Peaks', symbol: 'KhukhChono Blue Steppe Wolf', poet: 'Dashdorjiin Natsagdorj', cel: 47},
  {code: 'MAC', name: 'Macau', flag: '🇲🇴', conf: 'AFC', city: 'Macau', club: 'Lotus Peninsula Mariners', stadium: 'Taipa Pearl Estuary Bowl', primary: '#16a34a', secondary: '#ffffff', landmark: 'Pearl River Estuary & Golden Lotus Square', symbol: 'Three-Petal White Lotus', poet: 'Camilo Pessanha', cel: 17},
  {code: 'GUM', name: 'Guam', flag: '🇬🇺', conf: 'AFC', city: 'Dededo', club: 'Mariana Matao Voyagers', stadium: 'Tumon Reef Outrigger Park', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Latte Stone Pillars & Mariana Trench Reef', symbol: 'Proa Outrigger Canoe', poet: 'Cecilia Taitano', cel: 41},
  {code: 'NMI', name: 'Northern Mariana Islands', flag: '🇲🇵', conf: 'AFC', city: 'Saipan', club: 'Saipan Blue Ayuyu', stadium: 'Lagoon Latte Stone Field', primary: '#0284c7', secondary: '#ffffff', landmark: 'Managaha Turquoise Lagoon & Latte Stones', symbol: 'Carolinas Star & Latte Monolith', poet: 'Josefa Sablan', cel: 79},

  // ==================== EUR • EUROPE (55 Nations) ====================
  {code: 'ENG', name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', conf: 'EUR', city: 'London', club: 'Crown Albion FC', stadium: 'Vanguard Wembley Arena', primary: '#ef4444', secondary: '#ffffff', landmark: 'Thames Arch & Historic Red-Brick Terraces', symbol: 'Three Royal Lions', poet: 'Arthur Blakeley-Hughes', cel: 19},
  {code: 'GER', name: 'Germany', flag: '🇩🇪', conf: 'EUR', city: 'Dortmund', club: 'Titan Boruss', stadium: 'Signal Weststadion', primary: '#eab308', secondary: '#0f172a', landmark: 'Ruhr Steel Valley & Rhine Castles', symbol: 'Black-Gold Eagle & Yellow Wall', poet: 'Bastian von Schiller-Richter', cel: 34},
  {code: 'ESP', name: 'Spain', flag: '🇪🇸', conf: 'EUR', city: 'Madrid', club: 'Sol Madrid CF', stadium: 'Estadio Sol Real', primary: '#dc2626', secondary: '#fbbf24', landmark: 'Castellana Plazas & Mediterranean Sun', symbol: 'Royal Crown & Matador Cape', poet: 'Federico García-Castellanos', cel: 23},
  {code: 'FRA', name: 'France', flag: '🇫🇷', conf: 'EUR', city: 'Paris', club: 'Paris Lumière', stadium: 'Parc de la Lumière', primary: '#1d4ed8', secondary: '#ef4444', landmark: 'River Seine & City of Light Towers', symbol: 'Gallic Rooster & Fleur-de-Lys', poet: 'Victor Baudelaire-Fontaine', cel: 43},
  {code: 'ITA', name: 'Italy', flag: '🇮🇹', conf: 'EUR', city: 'Milan', club: 'Milano Azzurri', stadium: 'San Siro Duomo Arena', primary: '#0284c7', secondary: '#ffffff', landmark: 'Marble Duomo & Roman Colosseum', symbol: 'Scudetto Shield & Capitoline Wolf', poet: 'Dante Rossetti-Grimaldi', cel: 85},
  {code: 'NED', name: 'Netherlands', flag: '🇳🇱', conf: 'EUR', city: 'Amsterdam', club: 'Amsterdam Oranje Total', stadium: 'Johan Total Arena', primary: '#f97316', secondary: '#0f172a', landmark: 'Canal Rings & Polder Windmills', symbol: 'Crowned Oranje Lion', poet: 'Joost van den Vondel-Cruyff', cel: 63},
  {code: 'POR', name: 'Portugal', flag: '🇵🇹', conf: 'EUR', city: 'Lisbon', club: 'Lisbon Navigadores', stadium: 'Estádio da Luz Atlântico', primary: '#b91c1c', secondary: '#15803d', landmark: 'Tagus River & Belém Navigator Tower', symbol: 'Armillary Sphere Compass', poet: 'Fernando Pessoa-Camões', cel: 2},
  {code: 'BEL', name: 'Belgium', flag: '🇧🇪', conf: 'EUR', city: 'Brussels', club: 'Brussels Red Devils', stadium: 'King Baudouin Atomium Park', primary: '#dc2626', secondary: '#facc15', landmark: 'Grand-Place Guildhalls & Atomium Spheres', symbol: 'Golden Trident Red Devil', poet: 'Émile Verhaeren-DeBruyne', cel: 53},
  {code: 'CRO', name: 'Croatia', flag: '🇭🇷', conf: 'EUR', city: 'Zagreb', club: 'Zagreb Vatreni', stadium: 'Maksimir Chessboard Park', primary: '#ef4444', secondary: '#ffffff', landmark: 'Adriatic Dalmatian Coast & Dubrovnik Walls', symbol: 'Red-White Šahovnica Chessboard', poet: 'Miroslav Krleža-Kovač', cel: 53},
  {code: 'TUR', name: 'Turkey', flag: '🇹🇷', conf: 'EUR', city: 'Istanbul', club: 'Istanbul Crescent Galata', stadium: 'Bosphorus Inferno Park', primary: '#dc2626', secondary: '#f59e0b', landmark: 'Bosphorus Strait Bridge of Two Continents', symbol: 'Crescent Star & Anatolian Eagle', poet: 'Nazım Hikmet-Yılmaz', cel: 32},
  {code: 'SUI', name: 'Switzerland', flag: '🇨🇭', conf: 'EUR', city: 'Zurich', club: 'Zurich Alpine FC', stadium: 'Letzigrund Matterhorn', primary: '#dc2626', secondary: '#ffffff', landmark: 'Matterhorn Glacier & Lake Geneva Precision', symbol: 'White Cross & Chronometer Gear', poet: 'Gottfried Keller-Xhaka', cel: 13},
  {code: 'AUT', name: 'Austria', flag: '🇦🇹', conf: 'EUR', city: 'Vienna', club: 'Vienna Danube Symphony', stadium: 'Prater Imperial Stadium', primary: '#dc2626', secondary: '#ffffff', landmark: 'Blue Danube River & Vienna Opera Ring', symbol: 'Imperial Black Eagle & Violin', poet: 'Rainer Maria Rilke-Alaba', cel: 43},
  {code: 'POL', name: 'Poland', flag: '🇵🇱', conf: 'EUR', city: 'Warsaw', club: 'Warsaw Husaria', stadium: 'Vistula Winged Arena', primary: '#dc2626', secondary: '#ffffff', landmark: 'Vistula River & Tatra Mountain Peaks', symbol: 'Crowned White Eagle & Winged Hussar', poet: 'Adam Mickiewicz-Lewandowski', cel: 52},
  {code: 'DEN', name: 'Denmark', flag: '🇩🇰', conf: 'EUR', city: 'Copenhagen', club: 'Copenhagen Nord', stadium: 'Parken Øresund Ground', primary: '#dc2626', secondary: '#ffffff', landmark: 'Nyhavn Harbor & Øresund Strait Bridge', symbol: 'Dannebrog Viking Swan', poet: 'Hans Christian Eriksen', cel: 18},
  {code: 'SWE', name: 'Sweden', flag: '🇸🇪', conf: 'EUR', city: 'Stockholm', club: 'Stockholm Tre Kronor', stadium: 'Nordic Archipelago Bowl', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Stockholm Archipelago & Midnight Sun', symbol: 'Three Royal Golden Crowns', poet: 'Tomas Tranströmer-Lindqvist', cel: 18},
  {code: 'NOR', name: 'Norway', flag: '🇳🇴', conf: 'EUR', city: 'Oslo', club: 'Oslo Fjord Vikings', stadium: 'Ullevaal Fjord Arena', primary: '#dc2626', secondary: '#1e3a8a', landmark: 'Geirangerfjord Cliffs & Northern Lights', symbol: 'Dragon-Prow Viking Longship', poet: 'Henrik Ibsen-Haaland', cel: 15},
  {code: 'SCO', name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', conf: 'EUR', city: 'Glasgow', club: 'Glasgow Highlanders', stadium: 'Clyde Tartan Roar Park', primary: '#1e3a8a', secondary: '#ffffff', landmark: 'Loch Lomond Highlands & River Clyde', symbol: 'Lion Rampant & Purple Thistle', poet: 'Robert Burns-McTominay', cel: 24},
  {code: 'WAL', name: 'Wales', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', conf: 'EUR', city: 'Cardiff', club: 'Cardiff Red Dragons', stadium: 'Snowdonia Dragon Cauldron', primary: '#dc2626', secondary: '#16a34a', landmark: 'Snowdonia Slate Peaks & Valleys Choirs', symbol: 'Y Ddraig Goch Red Dragon', poet: 'Dylan Thomas-Bale', cel: 39},
  {code: 'IRL', name: 'Ireland', flag: '🇮🇪', conf: 'EUR', city: 'Dublin', club: 'Dublin Shamrock Rovers', stadium: 'Aviva Liffey Ground', primary: '#16a34a', secondary: '#ffffff', landmark: 'River Liffey & Cliffs of Moher', symbol: 'Emerald Shamrock & Celtic Harp', poet: 'W.B. Yeats-Ferguson', cel: 3},
  {code: 'NIR', name: 'Northern Ireland', flag: '🇬🇧', conf: 'EUR', city: 'Belfast', club: 'Belfast Causeway Giants', stadium: 'Windsor Giant’s Causeway', primary: '#15803d', secondary: '#ffffff', landmark: 'Giant’s Causeway Hexagonal Basalt Columns', symbol: 'Hexagonal Basalt Shield', poet: 'Seamus Heaney-Evans', cel: 70},
  {code: 'GRE', name: 'Greece', flag: '🇬🇷', conf: 'EUR', city: 'Athens', club: 'Athens Pantheon', stadium: 'Acropolis Olympic Ground', primary: '#0284c7', secondary: '#ffffff', landmark: 'Marble Parthenon & Aegean Islands', symbol: 'Laurel Wreath & Winged Pegasus', poet: 'Odysseas Elytis-Papadopoulos', cel: 29},
  {code: 'CZE', name: 'Czechia', flag: '🇨🇿', conf: 'EUR', city: 'Prague', club: 'Prague Bohemia', stadium: 'Vltava Charles Bridge Park', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Charles Bridge & Astronomical Clock Spires', symbol: 'Double-Tailed Bohemian Lion', poet: 'Jaroslav Seifert-Souček', cel: 14},
  {code: 'SRB', name: 'Serbia', flag: '🇷🇸', conf: 'EUR', city: 'Belgrade', club: 'Belgrade Danube Eagles', stadium: 'Kalemegdan Fortress Bowl', primary: '#dc2626', secondary: '#1e3a8a', landmark: 'Confluence of Sava and Danube at Kalemegdan', symbol: 'White Double-Headed Eagle', poet: 'Miloš Crnjanski-Mitrović', cel: 7},
  {code: 'UKR', name: 'Ukraine', flag: '🇺🇦', conf: 'EUR', city: 'Kyiv', club: 'Kyiv Dnipro Tryzub', stadium: 'Dnipro Golden Hills Arena', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Dnipro River Hills & Golden Sunflower Steppes', symbol: 'Golden Tryzub Falcon Trident', poet: 'Taras Shevchenko-Mudryk', cel: 25},
  {code: 'ROU', name: 'Romania', flag: '🇷🇴', conf: 'EUR', city: 'Bucharest', club: 'Carpathian Tricolorii', stadium: 'Carpathian Arch National', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Carpathian Mountain Castles & Danube Delta', symbol: 'Golden Carpathian Eagle', poet: 'Mihai Eminescu-Hagi', cel: 6},
  {code: 'HUN', name: 'Hungary', flag: '🇭🇺', conf: 'EUR', city: 'Budapest', club: 'Budapest Magical Magyars', stadium: 'Puskás Danube Chain Arena', primary: '#dc2626', secondary: '#16a34a', landmark: 'Danube Chain Bridge & Parliament Dome', symbol: 'Mythical Turul Falcon', poet: 'Sándor Petőfi-Szoboszlai', cel: 43},
  {code: 'SVK', name: 'Slovakia', flag: '🇸🇰', conf: 'EUR', city: 'Bratislava', club: 'Tatra Falcons Bratislava', stadium: 'High Tatras Castle Ground', primary: '#1d4ed8', secondary: '#ffffff', landmark: 'High Tatra Alpine Peaks & Devin Castle', symbol: 'Three-Peak Tatra Shield & Falcon', poet: 'Pavol Országh-Lobotka', cel: 34},
  {code: 'SVN', name: 'Slovenia', flag: '🇸🇮', conf: 'EUR', city: 'Ljubljana', club: 'Triglav Alpine Dragons', stadium: 'Lake Bled Stožice Park', primary: '#16a34a', secondary: '#1d4ed8', landmark: 'Mount Triglav Three Peaks & Lake Bled', symbol: 'Emerald Ljubljana Dragon', poet: 'France Prešeren-Šeško', cel: 80},
  {code: 'FIN', name: 'Finland', flag: '🇫🇮', conf: 'EUR', city: 'Helsinki', club: 'Helsinki Aurora Borealis', stadium: 'Olympic Thousand-Lakes Bowl', primary: '#1d4ed8', secondary: '#ffffff', landmark: 'Thousand Lapland Lakes & Northern Aurora', symbol: 'Huuhkajat Great Eagle-Owl', poet: 'Eino Leino-Pukki', cel: 98},
  {code: 'ISL', name: 'Iceland', flag: '🇮🇸', conf: 'EUR', city: 'Reykjavík', club: 'Reykjavík Geyser Vikings', stadium: 'Laugardalsvöllur Lava Bowl', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Glacier Volcanoes, Geysers & Basalt Waterfalls', symbol: 'Landvættir Ice-Fire Guardians', poet: 'Snorri Sturluson-Gudmundsson', cel: 18},
  {code: 'ALB', name: 'Albania', flag: '🇦🇱', conf: 'EUR', city: 'Tirana', club: 'Tirana Skanderbeg Eagles', stadium: 'Dajti Red-Black Arena', primary: '#dc2626', secondary: '#0f172a', landmark: 'Accursed Mountains & Ionian Riviera', symbol: 'Soaring Double-Headed Black Eagle', poet: 'Ismail Kadare-Asllani', cel: 32},
  {code: 'GEO', name: 'Georgia', flag: '🇬🇪', conf: 'EUR', city: 'Tbilisi', club: 'Tbilisi Caucasus Crusaders', stadium: 'Dinamo Kazbegi Fortress', primary: '#dc2626', secondary: '#ffffff', landmark: 'Mount Kazbegi & Kura River Cliffs', symbol: 'Five-Cross Crusader Shield', poet: 'Shota Rustaveli-Kvaratskhelia', cel: 25},
  {code: 'MKD', name: 'North Macedonia', flag: '🇲🇰', conf: 'EUR', city: 'Skopje', club: 'Ohrid Golden Sun Lynx', stadium: 'Vardar Sunburst Arena', primary: '#dc2626', secondary: '#facc15', landmark: 'Ancient Lake Ohrid & Vardar Canyon', symbol: 'Eight-Ray Golden Sun & Balkan Lynx', poet: 'Kočo Racin-Elmas', cel: 29},
  {code: 'BIH', name: 'Bosnia and Herzegovina', flag: '🇧🇦', conf: 'EUR', city: 'Sarajevo', club: 'Sarajevo Golden Lilies', stadium: 'Neretva Bridge Emerald Bowl', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Mostar Stone Arch Bridge & Dinaric Alps', symbol: 'Zmajevi Dragon & Golden Lily', poet: 'Mak Dizdar-Džeko', cel: 17},
  {code: 'MNE', name: 'Montenegro', flag: '🇲🇪', conf: 'EUR', city: 'Podgorica', club: 'Kotor Brave Falcons', stadium: 'Lovćen Fjord Bay Arena', primary: '#dc2626', secondary: '#facc15', landmark: 'Bay of Kotor & Mount Lovćen', symbol: 'Golden Lovćen Falcon', poet: 'Petar Petrović-Jovetić', cel: 6},
  {code: 'KOS', name: 'Kosovo', flag: '🇽🇰', conf: 'EUR', city: 'Pristina', club: 'Dardanian Golden Stars', stadium: 'Sharr Mountain Six-Star Park', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Sharr Mountains & Mirusha Waterfalls', symbol: 'Six Golden Stars & Dardanian Crest', poet: 'Ali Podrimja-Zhegrova', cel: 2},
  {code: 'BUL', name: 'Bulgaria', flag: '🇧🇬', conf: 'EUR', city: 'Sofia', club: 'Sofia Balkan Lions', stadium: 'Vitosha Rose Valley Bowl', primary: '#16a34a', secondary: '#dc2626', landmark: 'Vitosha Peak & Valley of Damask Roses', symbol: 'Three Golden Balkan Lions', poet: 'Ivan Vazov-Stoichkov', cel: 8},
  {code: 'ISR', name: 'Israel', flag: '🇮🇱', conf: 'EUR', city: 'Tel Aviv', club: 'Mediterranean Blue-White FC', stadium: 'Coastal Breeze Arena', primary: '#0284c7', secondary: '#ffffff', landmark: 'Mediterranean Sandy Coastline', symbol: 'Blue Star Compass', poet: 'Yehuda Amichai-Gloukh', cel: 11},
  {code: 'CYP', name: 'Cyprus', flag: '🇨🇾', conf: 'EUR', city: 'Nicosia', club: 'Aphrodite Copper Mouflons', stadium: 'Troodos Olive Coast Park', primary: '#f97316', secondary: '#ffffff', landmark: 'Troodos Pines & Petra tou Romiou Sea Rock', symbol: 'Copper Island & Olive Wreath', poet: 'Kostas Montis', cel: 29},
  {code: 'LUX', name: 'Luxembourg', flag: '🇱🇺', conf: 'EUR', city: 'Luxembourg City', club: 'Ardennes Red Lions', stadium: 'Casemates Fortress Ground', primary: '#dc2626', secondary: '#38bdf8', landmark: 'Bock Casemates Cliff Fortress & Alzette Gorge', symbol: 'Crowned Red Lion (Roude Léiw)', poet: 'Michel Rodange', cel: 52},
  {code: 'EST', name: 'Estonia', flag: '🇪🇪', conf: 'EUR', city: 'Tallinn', club: 'Tallinn Baltic Swallows', stadium: 'Old Town Spire Arena', primary: '#0284c7', secondary: '#0f172a', landmark: 'Medieval Tallinn Spires & Baltic Birch Forests', symbol: 'Barn Swallow & Three Blue Lions', poet: 'Juhan Liiv-Hein', cel: 18},
  {code: 'LVA', name: 'Latvia', flag: '🇱🇻', conf: 'EUR', city: 'Riga', club: 'Riga Amber Wolves', stadium: 'Daugava Art Nouveau Park', primary: '#881337', secondary: '#ffffff', landmark: 'Daugava River & Baltic Amber Coast', symbol: 'eleven-Wolves Crimson Shield', poet: 'Rainis Kristaps', cel: 18},
  {code: 'LTU', name: 'Lithuania', flag: '🇱🇹', conf: 'EUR', city: 'Vilnius', club: 'Vilnius Iron Knights', stadium: 'Gediminas Tower Park', primary: '#facc15', secondary: '#15803d', landmark: 'Trakai Island Castle & Nemunas Forests', symbol: 'Vytis Armored Knight on Horseback', poet: 'Maironis Gineitis', cel: 52},
  {code: 'BLR', name: 'Belarus', flag: '🇧🇾', conf: 'EUR', city: 'Minsk', club: 'Belovezhskaya Bison FC', stadium: 'Svislach Forest Arena', primary: '#dc2626', secondary: '#16a34a', landmark: 'Primeval Belovezhskaya Forest & Blue Lakes', symbol: 'Mighty European Zubr Bison', poet: 'Yanka Kupala', cel: 25},
  {code: 'MDA', name: 'Moldova', flag: '🇲🇩', conf: 'EUR', city: 'Chișinău', club: 'Dniester Golden Aurochs', stadium: 'Orheiul Vechi Vineyard Bowl', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Dniester Limestone Cliffs & Golden Vineyards', symbol: 'Aurochs Shield & Eagle', poet: 'Grigore Vieru', cel: 29},
  {code: 'ARM', name: 'Armenia', flag: '🇦🇲', conf: 'EUR', city: 'Yerevan', club: 'Yerevan Pink Tuff Eagles', stadium: 'Highland Pomegranate Arena', primary: '#dc2626', secondary: '#f97316', landmark: 'Lake Sevan & Pink Volcanic Tuff Colonnades', symbol: 'Highland Eagle & Pomegranate', poet: 'Yeghishe Charents-Spertsyan', cel: 25},
  {code: 'AZE', name: 'Azerbaijan', flag: '🇦🇿', conf: 'EUR', city: 'Baku', club: 'Baku Flame Karabakh', stadium: 'Caspian Flame Towers Bowl', primary: '#0284c7', secondary: '#dc2626', landmark: 'Caspian Sea Promenade & Flame Towers', symbol: 'Karabakh Golden Stallion & Eight-Point Star', poet: 'Nizami Ganjavi', cel: 47},
  {code: 'KAZ', name: 'Kazakhstan', flag: '🇰🇿', conf: 'EUR', city: 'Astana', club: 'Astana Golden Steppe Hawks', stadium: 'Baiterek Dome Arena', primary: '#38bdf8', secondary: '#facc15', landmark: 'Charyn Canyon & Golden Baiterek Sphere', symbol: 'Berkut Steppe Golden Eagle Under Sun', poet: 'Abai Qunanbaiuly', cel: 6},
  {code: 'FRO', name: 'Faroe Islands', flag: '🇫🇴', conf: 'EUR', city: 'Tórshavn', club: 'Tórshavn Puffin Cliffs', stadium: 'Tórsvøllur Turf-Roof Park', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'North Atlantic Sea Stacks & Turf-Roof Houses', symbol: 'Tjaldur Oystercatcher & Viking Oar', poet: 'William Heinesen', cel: 18},
  {code: 'MLT', name: 'Malta', flag: '🇲🇹', conf: 'EUR', city: 'Valletta', club: 'Valletta Grand Harbour Falcons', stadium: 'Ta’ Qali Limestone Bastion', primary: '#dc2626', secondary: '#ffffff', landmark: 'Valletta Honey-Limestone Bastions & Blue Grotto', symbol: 'Maltese Falcon & Eight-Point Star', poet: 'Dun Karm Psaila', cel: 52},
  {code: 'AND', name: 'Andorra', flag: '🇦🇩', conf: 'EUR', city: 'Andorra la Vella', club: 'Pyrenees Coma Pedrosa FC', stadium: 'Estadi Nacional Valira', primary: '#1d4ed8', secondary: '#facc15', landmark: 'High Pyrenees Snow Valleys & Romanesque Bridges', symbol: 'Bearded Vulture & Pyrenees Peak', poet: 'Albert Salvadó', cel: 34},
  {code: 'LIE', name: 'Liechtenstein', flag: '🇱🇮', conf: 'EUR', city: 'Vaduz', club: 'Vaduz Rhine Castle FC', stadium: 'Rheinpark Alpine Crown', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Vaduz Cliffside Castle & Upper Rhine Valley', symbol: 'Princely Golden Crown', poet: 'Peter Kaiser', cel: 99},
  {code: 'SMR', name: 'San Marino', flag: '🇸🇲', conf: 'EUR', city: 'San Marino', club: 'Monte Titano Serenissima', stadium: 'Three Towers Cloud Arena', primary: '#38bdf8', secondary: '#ffffff', landmark: 'Three Medieval Towers of Monte Titano', symbol: 'Three Plumed Fortress Towers', poet: 'Giosuè Carducci-Nanni', cel: 36},
  {code: 'GIB', name: 'Gibraltar', flag: '🇬🇮', conf: 'EUR', city: 'Gibraltar', club: 'Rock Pillars of Hercules FC', stadium: 'Victoria Strait Point', primary: '#dc2626', secondary: '#ffffff', landmark: 'Monolithic Limestone Rock & Strait of Gibraltar', symbol: 'Three-Tower Castle & Golden Key', poet: 'Trino Cruz', cel: 88},
  {code: 'RUS', name: 'Russia', flag: '🇷🇺', conf: 'EUR', city: 'Moscow', club: 'Northern Frost Bears', stadium: 'Luzhniki River Bend Bowl', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Moskva River Embankment & Birch Taiga', symbol: 'Golden Taiga Bear', poet: 'Alexander Pushkin-Golovin', cel: 25},

  // ==================== CONMEBOL • SOUTH AMERICA (10 Nations) ====================
  {code: 'BRA', name: 'Brazil', flag: '🇧🇷', conf: 'CONMEBOL', city: 'Rio de Janeiro', club: 'Rio Samba Stars', stadium: 'Estádio Guanabara Maracanã', primary: '#facc15', secondary: '#15803d', landmark: 'Guanabara Bay & Copacabana Beach', symbol: 'Canarinho Sun & Southern Cross', poet: 'Carlos Drummond de Oliveira-Cruz', cel: 16},
  {code: 'ARG', name: 'Argentina', flag: '🇦🇷', conf: 'CONMEBOL', city: 'Buenos Aires', club: 'Buenos Aires Albiceleste', stadium: 'Monumental del Plata', primary: '#38bdf8', secondary: '#ffffff', landmark: 'Río de la Plata & La Boca Caminito', symbol: 'Sun of May (Sol de Mayo)', poet: 'Jorge Mateo Borges-Sábato', cel: 21},
  {code: 'URU', name: 'Uruguay', flag: '🇺🇾', conf: 'CONMEBOL', city: 'Montevideo', club: 'Montevideo Celeste', stadium: 'Estadio Centenario Charrúa', primary: '#38bdf8', secondary: '#0f172a', landmark: 'Montevideo Rambla & 1930 Centenario Tower', symbol: 'Four-Star Sun of May', poet: 'Eduardo Galeano-Cavani', cel: 6},
  {code: 'COL', name: 'Colombia', flag: '🇨🇴', conf: 'CONMEBOL', city: 'Bogotá', club: 'Bogotá Cafeteros', stadium: 'El Campín Andino', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Andean Coffee Highlands & Caribbean Coast', symbol: 'Andean Condor & Golden Coffee', poet: 'Gabriel Márquez-Quintero', cel: 16},
  {code: 'ECU', name: 'Ecuador', flag: '🇪🇨', conf: 'CONMEBOL', city: 'Quito', club: 'Quito Equator Altitude', stadium: 'Atahualpa Volcano Park', primary: '#facc15', secondary: '#1d4ed8', landmark: 'Middle of the World Equator & Chimborazo Peak', symbol: 'Andean Condor Over Chimborazo', poet: 'Jorge Icaza-Caicedo', cel: 69},
  {code: 'CHI', name: 'Chile', flag: '🇨🇱', conf: 'CONMEBOL', city: 'Santiago', club: 'Santiago Andes Roja', stadium: 'Nacional Cordillera Bowl', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Snowy Andes Cordillera & Atacama Star Skies', symbol: 'Lone White Star & Condor-Huemul', poet: 'Pablo Neruda-Sánchez', cel: 9},
  {code: 'PER', name: 'Peru', flag: '🇵🇪', conf: 'CONMEBOL', city: 'Lima', club: 'Lima Inca Sun', stadium: 'Estadio Sol del Pacífico', primary: '#ffffff', secondary: '#dc2626', landmark: 'Machu Picchu Cloud Citadel & Pacific Cliffs', symbol: 'Crimson Sash & Golden Inti Sun', poet: 'César Vallejo-Guerrero', cel: 39},
  {code: 'PAR', name: 'Paraguay', flag: '🇵🇾', conf: 'CONMEBOL', city: 'Asunción', club: 'Asunción Guaraní Albirroja', stadium: 'Defensores del Chaco Bowl', primary: '#dc2626', secondary: '#ffffff', landmark: 'Paraguay River Bay & Chaco Forests', symbol: 'Guaraní Red-White Lion & Star', poet: 'Augusto Roa Bastos-Enciso', cel: 46},
  {code: 'VEN', name: 'Venezuela', flag: '🇻🇪', conf: 'CONMEBOL', city: 'Caracas', club: 'Caracas Vinotinto Orinoco', stadium: 'Ávila Angel Falls Arena', primary: '#881337', secondary: '#facc15', landmark: 'Angel Falls Tepui Table Mountains & Mount Ávila', symbol: 'Eight-Star Vinotinto Crest', poet: 'Andrés Eloy Blanco-Rondón', cel: 48},
  {code: 'BOL', name: 'Bolivia', flag: '🇧🇴', conf: 'CONMEBOL', city: 'La Paz', club: 'La Paz Illimani Verde', stadium: 'Hernando Siles Cloud Bowl', primary: '#15803d', secondary: '#facc15', landmark: 'Mount Illimani & Salar de Uyuni Mirror Flats', symbol: 'High-Altitude Condor & Kantuta Flower', poet: 'Franz Tamayo-Moreno', cel: 88},

  // ==================== CAF • AFRICA (54 Nations) ====================
  {code: 'MAR', name: 'Morocco', flag: '🇲🇦', conf: 'CAF', city: 'Casablanca', club: 'Casablanca Atlas Lions', stadium: 'Stade Mohammed Atlas', primary: '#dc2626', secondary: '#15803d', landmark: 'High Atlas Mountains & Atlantic Corniche', symbol: 'Roaring Atlas Lion', poet: 'Tariq El-Mansouri', cel: 35},
  {code: 'SEN', name: 'Senegal', flag: '🇸🇳', conf: 'CAF', city: 'Dakar', club: 'Dakar Teranga Lions', stadium: 'Stade Abdoulaye Teranga', primary: '#16a34a', secondary: '#facc15', landmark: 'Cap-Vert Peninsula & Baobab Groves', symbol: 'Lion of Teranga', poet: 'Léopold Sédar-Ndiaye', cel: 22},
  {code: 'NGA', name: 'Nigeria', flag: '🇳🇬', conf: 'CAF', city: 'Lagos', club: 'Lagos Super Eagles FC', stadium: 'Victoria Island Bowl', primary: '#16a34a', secondary: '#ffffff', landmark: 'Lagos Lagoon & Niger Delta', symbol: 'Emerald Super Eagle', poet: 'Chinua Okafor-Soyinka', cel: 22},
  {code: 'EGY', name: 'Egypt', flag: '🇪🇬', conf: 'CAF', city: 'Cairo', club: 'Cairo Nile Pharaohs', stadium: 'Nile Pyramid International', primary: '#dc2626', secondary: '#fbbf24', landmark: 'Eternal River Nile & Giza Pyramids', symbol: 'Golden Winged Sun of Horus', poet: 'Naguib Al-Masri', cel: 31},
  {code: 'CIV', name: 'Ivory Coast', flag: '🇨🇮', conf: 'CAF', city: 'Abidjan', club: 'Abidjan Lagoon Elephants', stadium: 'Ebimpé Lagoon Stadium', primary: '#f97316', secondary: '#16a34a', landmark: 'Ébrié Lagoon & Banco Rainforest', symbol: 'Charging Ivory Tusk Elephant', poet: 'Bernard Dadié-Drogba', cel: 22},
  {code: 'ALG', name: 'Algeria', flag: '🇩🇿', conf: 'CAF', city: 'Algiers', club: 'Algiers Desert Foxes', stadium: 'Stade Casbah Méditerranée', primary: '#16a34a', secondary: '#ffffff', landmark: 'White Casbah Bay & Tassili Sahara Dunes', symbol: 'Fennec Desert Fox', poet: 'Kateb Yacine-Mahrez', cel: 14},
  {code: 'TUN', name: 'Tunisia', flag: '🇹🇳', conf: 'CAF', city: 'Tunis', club: 'Carthage Hannibal Eagles', stadium: 'Radès Mediterranean Bowl', primary: '#dc2626', secondary: '#ffffff', landmark: 'Ancient Carthage Harbour & Sidi Bou Said Cliffs', symbol: 'Eagle of Carthage', poet: 'Aboul-Qacem Echebbi', cel: 35},
  {code: 'CMR', name: 'Cameroon', flag: '🇨🇲', conf: 'CAF', city: 'Yaoundé', club: 'Yaoundé Indomitable Lions', stadium: 'Olembe Mount Cameroon Bowl', primary: '#16a34a', secondary: '#dc2626', landmark: 'Mount Cameroon Volcano & Kribi Waterfalls', symbol: 'Indomitable Roaring Lion', poet: 'Mongo Beti-Milla', cel: 16},
  {code: 'GHA', name: 'Ghana', flag: '🇬🇭', conf: 'CAF', city: 'Accra', club: 'Accra Black Stars', stadium: 'Independence Gold Coast', primary: '#facc15', secondary: '#dc2626', landmark: 'Gold Coast & Ashanti Kente Looms', symbol: 'The Lodestar Black Star', poet: 'Kwame Nkrumah-Mensah', cel: 76},
  {code: 'MLI', name: 'Mali', flag: '🇲🇱', conf: 'CAF', city: 'Bamako', club: 'Bamako Niger Eagles', stadium: 'Stade du 26 Mars Niger', primary: '#16a34a', secondary: '#facc15', landmark: 'Majestic Niger River Bend & Timbuktu Scrolls', symbol: 'Les Aigles Golden Eagle', poet: 'Amadou Hampâté Bâ', cel: 22},
  {code: 'RSA', name: 'South Africa', flag: '🇿🇦', conf: 'CAF', city: 'Johannesburg', club: 'Johannesburg Bafana Gold', stadium: 'Calabash Soweto Bowl', primary: '#facc15', secondary: '#15803d', landmark: 'Table Mountain & Soweto Calabash', symbol: 'King Protea & Springbok Gold', poet: 'Oswald Mtshali-Mokoena', cel: 22},
  {code: 'COD', name: 'DR Congo', flag: '🇨🇩', conf: 'CAF', city: 'Kinshasa', club: 'Kinshasa Congo Leopards', stadium: 'Stade des Martyrs River Bowl', primary: '#0284c7', secondary: '#facc15', landmark: 'Mighty Congo River Rapids & Virunga Peaks', symbol: 'Spotted Congo Leopard', poet: 'Sony Labou Tansi-Mbemba', cel: 22},
  {code: 'BFA', name: 'Burkina Faso', flag: '🇧🇫', conf: 'CAF', city: 'Ouagadougou', club: 'Ouagadougou Stallions FC', stadium: 'Sindou Peaks Stallion Park', primary: '#16a34a', secondary: '#dc2626', landmark: 'Sindou Sandstone Peaks & Cascades de Karfiguéla', symbol: 'White Yennenga Stallion', poet: 'Frédéric Pacéré-Tapsoba', cel: 3},
  {code: 'GIN', name: 'Guinea', flag: '🇬🇳', conf: 'CAF', city: 'Conakry', club: 'Conakry Syli Elephants', stadium: 'Fouta Djallon Waterfall Bowl', primary: '#dc2626', secondary: '#facc15', landmark: 'Fouta Djallon Highlands & Atlantic Islands', symbol: 'Syli National Elephant', poet: 'Camara Laye-Guirassy', cel: 22},
  {code: 'GAB', name: 'Gabon', flag: '🇬🇦', conf: 'CAF', city: 'Libreville', club: 'Libreville Black Panthers', stadium: 'Estuaire Equator Arena', primary: '#facc15', secondary: '#16a34a', landmark: 'Lopé Rainforest & Atlantic Estuary', symbol: 'Sleek Black Panther', poet: 'Angèle Rawiri-Aubameyang', cel: 3},
  {code: 'ZAM', name: 'Zambia', flag: '🇿🇲', conf: 'CAF', city: 'Lusaka', club: 'Lusaka Copper Bullets', stadium: 'Victoria Falls Heroes Bowl', primary: '#16a34a', secondary: '#ea580c', landmark: 'Mosi-oa-Tunya Victoria Falls & Copperbelt', symbol: 'Chipolopolo Fish Eagle', poet: 'upendo Kalusha-Daka', cel: 3},
  {code: 'ANG', name: 'Angola', flag: '🇦🇴', conf: 'CAF', city: 'Luanda', club: 'Luanda Palancas Negras', stadium: 'Kalandula Sable Antelope Park', primary: '#dc2626', secondary: '#0f172a', landmark: 'Kalandula Waterfalls & Baía de Luanda', symbol: 'Giant Sable Antelope (Palanca Negra)', poet: 'Agostinho Neto-Dala', cel: 22},
  {code: 'CPV', name: 'Cape Verde', flag: '🇨🇻', conf: 'CAF', city: 'Praia', club: 'Praia Blue Sharks', stadium: 'Pico do Fogo Atlantic Bowl', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Mount Fogo Volcano & Ten Atlantic Islands', symbol: 'Tubarões Azuis Blue Shark', poet: 'Eugénio Tavares-Bebé', cel: 79},
  {code: 'KEN', name: 'Kenya', flag: '🇰🇪', conf: 'CAF', city: 'Nairobi', club: 'Nairobi Harambee Stars', stadium: 'Kasarani Rift Valley Arena', primary: '#dc2626', secondary: '#16a34a', landmark: 'Mount Kenya & Great Rift Valley Savannah', symbol: 'Harambee Shield & Roaring Lion', poet: 'Ngũgĩ wa Thiong’o-Olunga', cel: 44},
  {code: 'UGA', name: 'Uganda', flag: '🇺🇬', conf: 'CAF', city: 'Kampala', club: 'Kampala Crested Cranes', stadium: 'Lake Victoria Namboole Bowl', primary: '#facc15', secondary: '#dc2626', landmark: 'Source of the Nile & Rwenzori Mountains', symbol: 'Golden Crested Crane', poet: 'Okot p’Bitek', cel: 15},
  {code: 'TAN', name: 'Tanzania', flag: '🇹🇿', conf: 'CAF', city: 'Dar es Salaam', club: 'Kilimanjaro Taifa Stars', stadium: 'Serengeti Indian Ocean Bowl', primary: '#16a34a', secondary: '#0284c7', landmark: 'Snows of Mount Kilimanjaro & Zanzibar Spice Coast', symbol: 'Kilimanjaro Torch & Giraffe', poet: 'Shaaban Robert-Samatta', cel: 22},
  {code: 'ZIM', name: 'Zimbabwe', flag: '🇿🇼', conf: 'CAF', city: 'Harare', club: 'Great Zimbabwe Warriors', stadium: 'Zambezi Stone Bird Arena', primary: '#facc15', secondary: '#16a34a', landmark: 'Great Zimbabwe Stone Towers & Zambezi Gorge', symbol: 'Golden Soapstone Zimbabwe Bird', poet: 'Dambudzo Marechera', cel: 22},
  {code: 'NAM', name: 'Namibia', flag: '🇳🇦', conf: 'CAF', city: 'Windhoek', club: 'Namib Brave Warriors', stadium: 'Sossusvlei Red Dune Arena', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Sossusvlei Red Dunes & Skeleton Coast', symbol: 'Oryx Gemsbok & Fish Eagle', poet: 'Mvula Ya Nangolo', cel: 44},
  {code: 'MOZ', name: 'Mozambique', flag: '🇲🇿', conf: 'CAF', city: 'Maputo', club: 'Maputo Mambas FC', stadium: 'Zimpeto Indian Ocean Reef', primary: '#dc2626', secondary: '#16a34a', landmark: 'Bazaruto Coral Archipelago & Maputo Bay', symbol: 'Striking Black Mamba', poet: 'José Craveirinha', cel: 22},
  {code: 'MDG', name: 'Madagascar', flag: '🇲🇬', conf: 'CAF', city: 'Antananarivo', club: 'Baobab Avenue Barea', stadium: 'Mahamasina Highland Bowl', primary: '#16a34a', secondary: '#dc2626', landmark: 'Avenue of the Baobabs & Tsingy Limestone Forest', symbol: 'Barea Zebu & Ring-Tailed Lemur', poet: 'Jean-Joseph Rabearivelo', cel: 22},
  {code: 'BEN', name: 'Benin', flag: '🇧🇯', conf: 'CAF', city: 'Cotonou', club: 'Cotonou Cheetahs FC', stadium: 'Ganvié Lagoon Stilt Arena', primary: '#facc15', secondary: '#16a34a', landmark: 'Ganvié Lake Village & Pendjari Savannah', symbol: 'Pendjari Sprint Cheetah', poet: 'Paulin Joachim', cel: 44},
  {code: 'TOG', name: 'Togo', flag: '🇹🇬', conf: 'CAF', city: 'Lomé', club: 'Lomé Sparrowhawks', stadium: 'Kpalimé Cascade Bowl', primary: '#facc15', secondary: '#15803d', landmark: 'Mount Agou & Lomé Palm Coast', symbol: 'Éperviers Sparrowhawk', poet: 'Tété-Michel Kpomassie', cel: 14},
  {code: 'EQG', name: 'Equatorial Guinea', flag: '🇬🇶', conf: 'CAF', city: 'Malabo', club: 'Malabo Nzalang Thunder', stadium: 'Pico Basilé Lightning Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Pico Basilé Volcano & Bioko Coast', symbol: 'Nzalang Red Lightning Bolt', poet: 'Juan Balboa Boneke', cel: 22},
  {code: 'CGO', name: 'Congo', flag: '🇨🇬', conf: 'CAF', city: 'Brazzaville', club: 'Brazzaville Red Devils', stadium: 'Kintele River Rapids Park', primary: '#dc2626', secondary: '#16a34a', landmark: 'Congo River Cataracts & Emerald Canopy', symbol: 'Golden Lion with Torch', poet: 'Tchicaya U Tam’si', cel: 22},
  {code: 'MTN', name: 'Mauritania', flag: '🇲🇷', conf: 'CAF', city: 'Nouakchott', club: 'Chinguetti Al-Mourabitoune', stadium: 'Banc d’Arguin Oasis Bowl', primary: '#15803d', secondary: '#facc15', landmark: 'Richat Eye of the Sahara & Banc d’Arguin', symbol: 'Golden Crescent & Desert Star', poet: 'Cheikh Moussa Kamara', cel: 35},
  {code: 'LBY', name: 'Libya', flag: '🇱🇾', conf: 'CAF', city: 'Tripoli', club: 'Leptis Magna Knights', stadium: 'Mediterranean Arch Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Leptis Magna Roman Arches & Ubari Oasis Lakes', symbol: 'Mediterranean Knight & Gazelle', poet: 'Ahmed Rafiq Almhdoui', cel: 47},
  {code: 'SDN', name: 'Sudan', flag: '🇸🇩', conf: 'CAF', city: 'Khartoum', club: 'Two Niles Falcons of Jediane', stadium: 'Blue & White Nile Confluence', primary: '#dc2626', secondary: '#ffffff', landmark: 'Confluence of Blue and White Niles & Meroë Pyramids', symbol: 'Secretary Bird Falcon of Jediane', poet: 'Al-Tijani Yusuf Bashir', cel: 31},
  {code: 'ETH', name: 'Ethiopia', flag: '🇪🇹', conf: 'CAF', city: 'Addis Ababa', club: 'Simien Walia Ibex FC', stadium: 'Entoto Highland Cloud Bowl', primary: '#16a34a', secondary: '#facc15', landmark: 'Simien Mountain Cliffs & Blue Nile Falls', symbol: 'Walia Highland Ibex', poet: 'Tsegaye Gabre-Medhin', cel: 44},
  {code: 'RWA', name: 'Rwanda', flag: '🇷🇼', conf: 'CAF', city: 'Kigali', club: 'Kigali Thousand-Hills Amavubi', stadium: 'Amahoro Virunga Dome', primary: '#0284c7', secondary: '#facc15', landmark: 'Land of a Thousand Hills & Virunga Mist', symbol: 'Golden Sun & Amavubi Wasp', poet: 'Alexis Kagame', cel: 22},
  {code: 'BDI', name: 'Burundi', flag: '🇧🇮', conf: 'CAF', city: 'Bujumbura', club: 'Tanganyika Swallows FC', stadium: 'Intamba Karyenda Drum Park', primary: '#dc2626', secondary: '#16a34a', landmark: 'Lake Tanganyika Deep Waters & Royal Drum Hills', symbol: 'Intamba Swallow & Karyenda Drum', poet: 'Michel Kayoya', cel: 82},
  {code: 'MWI', name: 'Malawi', flag: '🇲🇼', conf: 'CAF', city: 'Lilongwe', club: 'Lake Malawi Flames', stadium: 'Bingu Rising Sun Bowl', primary: '#dc2626', secondary: '#0f172a', landmark: 'Lake Malawi Calendar Waters & Mount Mulanje', symbol: 'Rising Red Sun Over Lake Waves', poet: 'Jack Mapanje', cel: 22},
  {code: 'BOT', name: 'Botswana', flag: '🇧🇼', conf: 'CAF', city: 'Gaborone', club: 'Okavango Delta Zebras', stadium: 'Kalahari Pula National', primary: '#38bdf8', secondary: '#0f172a', landmark: 'Okavango Emerald Delta & Kalahari Sands', symbol: 'Charging Striped Zebra', poet: 'Barolong Seboni', cel: 44},
  {code: 'GAM', name: 'Gambia', flag: '🇬🇲', conf: 'CAF', city: 'Banjul', club: 'Gambia River Scorpions', stadium: 'Smiling Coast Independence', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Gambia River Estuary & Wassu Stone Circles', symbol: 'Crimson Desert Scorpion', poet: 'Lenrie Peters-Minteh', cel: 22},
  {code: 'SLE', name: 'Sierra Leone', flag: '🇸🇱', conf: 'CAF', city: 'Freetown', club: 'Freetown Leone Stars', stadium: 'Lion Mountains Cotton-Tree', primary: '#16a34a', secondary: '#0284c7', landmark: 'Lion Mountains Peninsula & Golden Beaches', symbol: 'Roaring Leone Star', poet: 'Syl Cheney-Coker', cel: 22},
  {code: 'LBR', name: 'Liberia', flag: '🇱🇷', conf: 'CAF', city: 'Monrovia', club: 'Monrovia Lone Stars', stadium: 'Samuel Kanyon Doe Coast', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Mount Nimba & Pepper Coast Surf', symbol: 'Radiant White Lone Star', poet: 'Bai T. Moore-Weah', cel: 2},
  {code: 'NIG', name: 'Niger', flag: '🇳🇪', conf: 'CAF', city: 'Niamey', club: 'Tenéré Mena Gazelles', stadium: 'Aïr Mountains Sun Bowl', primary: '#f97316', secondary: '#16a34a', landmark: 'Aïr Mountains & Niger River W-Bend', symbol: 'Dama Mena Gazelle & Sun', poet: 'Boubou Hama', cel: 44},
  {code: 'CTA', name: 'Central African Republic', flag: '🇨🇫', conf: 'CAF', city: 'Bangui', club: 'Ubangi Wild Beasts FC', stadium: 'Boali Waterfall Arena', primary: '#1d4ed8', secondary: '#16a34a', landmark: 'Ubangi River & Dzanga-Sangha Forest', symbol: 'Forest Elephant & Golden Star', poet: 'Pierre Sammy-Kondogbia', cel: 22},
  {code: 'GNB', name: 'Guinea-Bissau', flag: '🇬🇼', conf: 'CAF', city: 'Bissau', club: 'Bijagós Djurtus Wild Dogs', stadium: 'Geba Estuary Park', primary: '#dc2626', secondary: '#facc15', landmark: 'Bijagós Biosphere Islands & Geba Estuary', symbol: 'African Painted Wolf (Djurto)', poet: 'Amílcar Cabral-Baldé', cel: 22},
  {code: 'COM', name: 'Comoros', flag: '🇰🇲', conf: 'CAF', city: 'Moroni', club: 'Moroni Coelacanths FC', stadium: 'Karthala Perfume Island', primary: '#16a34a', secondary: '#facc15', landmark: 'Mount Karthala & Ylang-Ylang Perfume Isles', symbol: 'Ancient Deep-Sea Coelacanth', poet: 'Soeuf Elbadawi', cel: 38},
  {code: 'MRI', name: 'Mauritius', flag: '🇲🇺', conf: 'CAF', city: 'Port Louis', club: 'Chamarel Seven-Color Dodos', stadium: 'Le Morne Lagoon Arena', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Le Morne Brabant & Seven-Colored Earth', symbol: 'Legendary Island Dodo', poet: 'Édouard Maunick', cel: 79},
  {code: 'SWZ', name: 'Eswatini', flag: '🇸🇿', conf: 'CAF', city: 'Mbabane', club: 'Sibebe Rock Sihlangu', stadium: 'Ezulwini Royal Shield Bowl', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Sibebe Granite Dome & Ezulwini Valley', symbol: 'Sihlangu Somnikati Nguni Shield', poet: 'Sarah Mkhonza', cel: 13},
  {code: 'LES', name: 'Lesotho', flag: '🇱🇸', conf: 'CAF', city: 'Maseru', club: 'Maloti Sky Kingdom Likuena', stadium: 'Setsoto Mountain Crown', primary: '#1d4ed8', secondary: '#16a34a', landmark: 'Maloti Mountain Kingdom in the Sky', symbol: 'Mokorotlo Straw Hat & Crocodile', poet: 'Thomas Mofolo', cel: 36},
  {code: 'SSD', name: 'South Sudan', flag: '🇸🇸', conf: 'CAF', city: 'Juba', club: 'Juba Bright Stars', stadium: 'Sudd White Nile Bowl', primary: '#0284c7', secondary: '#dc2626', landmark: 'White Nile Sudd Wetlands & Imatong Peaks', symbol: 'African Fish Eagle & Golden Star', poet: 'Taban lo Liyong', cel: 22},
  {code: 'CHA', name: 'Chad', flag: '🇹🇩', conf: 'CAF', city: 'N’Djamena', club: 'Ennedi Sao Warriors', stadium: 'Chari River Arch Bowl', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Ennedi Sandstone Arches & Lake Chad', symbol: 'Ancient Sao Gazelle Crest', poet: 'Joseph Brahim Seid', cel: 44},
  {code: 'STP', name: 'São Tomé and Príncipe', flag: '🇸🇹', conf: 'CAF', city: 'São Tomé', club: 'Cão Grande Falcons', stadium: 'Equator Cocoa Peak Park', primary: '#16a34a', secondary: '#facc15', landmark: 'Pico Cão Grande Volcanic Needle', symbol: 'Emerald Island Falcon', poet: 'Alda Espírito Santo', cel: 3},
  {code: 'DJI', name: 'Djibouti', flag: '🇩🇯', conf: 'CAF', city: 'Djibouti', club: 'Tadjoura Red Sea Sharks', stadium: 'Lake Assal Salt-Pearl Bowl', primary: '#38bdf8', secondary: '#16a34a', landmark: 'Gulf of Tadjoura & Lake Assal', symbol: 'Whale Shark of the Red Sea', poet: 'Abdourahman Waberi', cel: 79},
  {code: 'SOM', name: 'Somalia', flag: '🇸🇴', conf: 'CAF', city: 'Mogadishu', club: 'Mogadishu Ocean Stars', stadium: 'Indian Ocean White-Star Bowl', primary: '#38bdf8', secondary: '#ffffff', landmark: 'Longest Horn of Africa Coastline', symbol: 'Five-Pointed White Ocean Star', poet: 'Hadraawi Warsame', cel: 88},
  {code: 'SEY', name: 'Seychelles', flag: '🇸🇨', conf: 'CAF', city: 'Victoria', club: 'Mahé Coco-de-Mer Pirates', stadium: 'Granite Boulder Lagoon Park', primary: '#0284c7', secondary: '#dc2626', landmark: 'Anse Source d’Argent Granite Boulders', symbol: 'Coco-de-Mer Palm & Giant Tortoise', poet: 'Antoine Abel', cel: 79},
  {code: 'ERI', name: 'Eritrea', flag: '🇪🇷', conf: 'CAF', city: 'Asmara', club: 'Asmara Red Sea Camels', stadium: 'Dahlak Archipelago Bowl', primary: '#dc2626', secondary: '#0284c7', landmark: 'Art Deco Asmara Highlands & Dahlak Reefs', symbol: 'Golden Olive Wreath', poet: 'Reesom Haile', cel: 44},

  // ==================== CONCACAF • NORTH, CENTRAL AMERICA & CARIBBEAN (35 Nations) ====================
  {code: 'USA', name: 'United States', flag: '🇺🇸', conf: 'CONCACAF', city: 'New York', club: 'Metro Stars NY', stadium: 'Hudson Liberty Coliseum', primary: '#1e3a8a', secondary: '#ef4444', landmark: 'Hudson Harbor & Golden Gate Span', symbol: 'Bald Eagle & Liberty Stars', poet: 'Walt Whitman-Vance', cel: 49},
  {code: 'MEX', name: 'Mexico', flag: '🇲🇽', conf: 'CONCACAF', city: 'Mexico City', club: 'Azteca Ciudad FC', stadium: 'Coloso de Santa Úrsula', primary: '#15803d', secondary: '#dc2626', landmark: 'Valley of Mexico & Sun Pyramid', symbol: 'Golden Aztec Eagle', poet: 'Octavio Paz-Mendoza', cel: 27},
  {code: 'CAN', name: 'Canada', flag: '🇨🇦', conf: 'CONCACAF', city: 'Toronto', club: 'Toronto Maple North', stadium: 'Lakeshore Northern Shield', primary: '#dc2626', secondary: '#ffffff', landmark: 'Niagara Falls, Rockies & Aurora Borealis', symbol: 'Eleven-Point Crimson Maple Leaf', poet: 'Leonard Cohen-Davies', cel: 98},
  {code: 'CRC', name: 'Costa Rica', flag: '🇨🇷', conf: 'CONCACAF', city: 'San José', club: 'San José Pura Vida', stadium: 'La Sabana Cloud-Forest Arena', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Arenal Volcano & Monteverde Cloud Forest', symbol: 'Pura Vida Toucan & Ox-Cart Wheel', poet: 'Jorge Debravo-Navas', cel: 33},
  {code: 'PAN', name: 'Panama', flag: '🇵🇦', conf: 'CONCACAF', city: 'Panama City', club: 'Isthmus Canaleros FC', stadium: 'Rommel Bridge-of-Oceans Bowl', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Panama Canal Locks Joining Pacific & Atlantic', symbol: 'Harpy Eagle & Two-Ocean Compass', poet: 'Ricardo Miró-Carrasquilla', cel: 33},
  {code: 'JAM', name: 'Jamaica', flag: '🇯🇲', conf: 'CONCACAF', city: 'Kingston', club: 'Kingston Reggae Boyz', stadium: 'Blue Mountain National Park', primary: '#facc15', secondary: '#15803d', landmark: 'Blue Mountain Coffee Peaks & Kingston Harbour', symbol: 'Doctor Bird Hummingbird & Gold Saltire', poet: 'Claude McKay-Bailey', cel: 33},
  {code: 'HON', name: 'Honduras', flag: '🇭🇳', conf: 'CONCACAF', city: 'Tegucigalpa', club: 'Copán Five-Star Catrachos', stadium: 'Mayan Copán Blue Bowl', primary: '#0284c7', secondary: '#ffffff', landmark: 'Copán Mayan Hieroglyphic Stairway & Bay Islands', symbol: 'Five Turquoise Stars & Scarlet Macaw', poet: 'Roberto Sosa-Palacios', cel: 33},
  {code: 'SLV', name: 'El Salvador', flag: '🇸🇻', conf: 'CONCACAF', city: 'San Salvador', club: 'Cuscatlán Blue Volcanoes', stadium: 'Coloso de Montserrat Bowl', primary: '#1d4ed8', secondary: '#ffffff', landmark: 'Lake Coatepeque & Izalco Volcano', symbol: 'Torogoz Motmot Bird', poet: 'Roque Dalton-González', cel: 3},
  {code: 'GUA', name: 'Guatemala', flag: '🇬🇹', conf: 'CONCACAF', city: 'Guatemala City', club: 'Tikal Quetzal Bicolor', stadium: 'Doroteo Agua Volcano Park', primary: '#38bdf8', secondary: '#ffffff', landmark: 'Tikal Mayan Temples & Lake Atitlán Volcanoes', symbol: 'Resplendent Emerald Quetzal', poet: 'Miguel Ángel Asturias', cel: 15},
  {code: 'TRI', name: 'Trinidad and Tobago', flag: '🇹🇹', conf: 'CONCACAF', city: 'Port of Spain', club: 'Port of Spain Soca Warriors', stadium: 'Hasely Steelpan Carnival Bowl', primary: '#dc2626', secondary: '#0f172a', landmark: 'Maracas Bay & Pitch Lake', symbol: 'Scarlet Ibis & Steelpan Drum', poet: 'Derek Walcott-Yorke', cel: 33},
  {code: 'HAI', name: 'Haiti', flag: '🇭🇹', conf: 'CONCACAF', city: 'Port-au-Prince', club: 'Citadelle Grenadiers FC', stadium: 'Laferrière Mountain Fortress', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Citadelle Laferrière Mountaintop Fortress', symbol: 'Royal Palm & Grenadier Crest', poet: 'Jacques Roumain', cel: 33},
  {code: 'CUW', name: 'Curaçao', flag: '🇨🇼', conf: 'CONCACAF', city: 'Willemstad', club: 'Willemstad Blue Wave Stars', stadium: 'Handelskade Pastel Harbour', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Handelskade Pastel Waterfront & Queen Emma Bridge', symbol: 'Twin Golden Caribbean Stars', poet: 'Pierre Lauffer', cel: 33},
  {code: 'SUR', name: 'Suriname', flag: '🇸🇷', conf: 'CONCACAF', city: 'Paramaribo', club: 'Paramaribo Natio Jaguars', stadium: 'Suriname River Rainforest Bowl', primary: '#15803d', secondary: '#dc2626', landmark: 'Wooden Cathedral of Paramaribo & Amazon Canopy', symbol: 'Golden Rainforest Star & Jaguar', poet: 'Dobru Ravales-Becker', cel: 22},
  {code: 'DOM', name: 'Dominican Republic', flag: '🇩🇴', conf: 'CONCACAF', city: 'Santo Domingo', club: 'Quisqueya Merengue Kings', stadium: 'Pico Duarte Ozama Arena', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Alcázar de Colón & Pico Duarte Caribbean Summit', symbol: 'Palm Chat & Baseball-Footy Crown', poet: 'Pedro Mir-Firpo', cel: 48},
  {code: 'CUB', name: 'Cuba', flag: '🇨🇺', conf: 'CONCACAF', city: 'Havana', club: 'Havana Malecón Lions', stadium: 'Viñales Mogote Sea-Wall Park', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Havana Malecón Seawall & Viñales Valley', symbol: 'Caribbean Lion & Royal Palm', poet: 'José Martí-Hernández', cel: 16},
  {code: 'NCA', name: 'Nicaragua', flag: '🇳🇮', conf: 'CONCACAF', city: 'Managua', club: 'Ometepe Twin-Volcano Pinoleros', stadium: 'Lake Cocibolca Blue Arena', primary: '#1d4ed8', secondary: '#ffffff', landmark: 'Ometepe Twin Volcanoes in Lake Nicaragua', symbol: 'Guardabarranco Turquoise Bird', poet: 'Rubén Darío', cel: 15},
  {code: 'GUY', name: 'Guyana', flag: '🇬🇾', conf: 'CONCACAF', city: 'Georgetown', club: 'Kaieteur Golden Jaguars', stadium: 'Essequibo Waterfall Bowl', primary: '#facc15', secondary: '#15803d', landmark: 'Kaieteur Single-Drop Waterfall & Essequibo River', symbol: 'Golden Arrowhead & Jaguar', poet: 'Martin Carter', cel: 3},
  {code: 'ATG', name: 'Antigua and Barbuda', flag: '🇦🇬', conf: 'CONCACAF', city: 'St. John’s', club: 'English Harbour Benna Boys', stadium: '365-Beach Rising Sun Park', primary: '#dc2626', secondary: '#facc15', landmark: 'Nelson’s Dockyard & 365 Coral Beaches', symbol: 'Seven-Point Rising Golden Sun', poet: 'Jamaica Kincaid', cel: 33},
  {code: 'SKN', name: 'Saint Kitts and Nevis', flag: '🇰🇳', conf: 'CONCACAF', city: 'Basseterre', club: 'Brimstone Sugar Boyz', stadium: 'Nevis Peak Fortress Ground', primary: '#dc2626', secondary: '#15803d', landmark: 'Brimstone Hill Fortress & Nevis Cloud Peak', symbol: 'Twin Sugar Stars & Pelican', poet: 'Caryl Phillips', cel: 33},
  {code: 'LCA', name: 'Saint Lucia', flag: '🇱🇨', conf: 'CONCACAF', city: 'Castries', club: 'Twin Pitons Soufrière FC', stadium: 'Gros Piton Emerald Bay', primary: '#38bdf8', secondary: '#facc15', landmark: 'Gros Piton & Petit Piton Volcanic Spires', symbol: 'Golden Twin Piton Triangles', poet: 'Derek Walcott', cel: 33},
  {code: 'VIN', name: 'Saint Vincent and the Grenadines', flag: '🇻🇨', conf: 'CONCACAF', city: 'Kingstown', club: 'Tobago Cays Vincy Heat', stadium: 'La Soufrière Gem Diamonds', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Tobago Cays Turquoise Reef & La Soufrière', symbol: 'Three Emerald Antilles Gems', poet: 'Shake Keane', cel: 33},
  {code: 'GRN', name: 'Grenada', flag: '🇬🇩', conf: 'CONCACAF', city: 'St. George’s', club: 'St. George’s Spice Boyz', stadium: 'Grand Etang Nutmeg Crater', primary: '#dc2626', secondary: '#facc15', landmark: 'Carenage Harbour & Grand Etang Crater Lake', symbol: 'Golden Nutmeg Clove & Seven Stars', poet: 'Merle Collins', cel: 33},
  {code: 'BRB', name: 'Barbados', flag: '🇧🇧', conf: 'CONCACAF', city: 'Bridgetown', club: 'Bridgetown Bajan Tridents', stadium: 'Bathsheba Coral Surf Bowl', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Bathsheba Coral Boulders & Carlisle Bay', symbol: 'Broken Sovereign Trident Head', poet: 'Kamau Brathwaite', cel: 79},
  {code: 'BER', name: 'Bermuda', flag: '🇧🇲', conf: 'CONCACAF', city: 'Hamilton', club: 'Hamilton Pink-Sand Gombeys', stadium: 'Horseshoe Cove Lighthouse', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Horseshoe Bay Pink Sands & Gibbs Hill Lighthouse', symbol: 'Gombey Peacock Crown', poet: 'Brian Burland', cel: 33},
  {code: 'BLZ', name: 'Belize', flag: '🇧🇿', conf: 'CONCACAF', city: 'Belmopan', club: 'Blue Hole Mayan Jaguars', stadium: 'Caracol Barrier Reef Park', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Great Blue Hole Atoll & Caracol Mayan Pyramid', symbol: 'Mahogany Tree & Black Jaguar', poet: 'Zee Edgell', cel: 38},
  {code: 'BAH', name: 'Bahamas', flag: '🇧🇸', conf: 'CONCACAF', city: 'Nassau', club: 'Nassau Exuma Barracudas', stadium: 'Aquamarine Flamingo Bowl', primary: '#06b6d4', secondary: '#facc15', landmark: 'Exuma Sapphire Cays & Pink Flamingo Lagoons', symbol: 'Blue Marlin & Pink Flamingo', poet: 'Patricia Glinton', cel: 79},
  {code: 'DMA', name: 'Dominica', flag: '🇩🇲', conf: 'CONCACAF', city: 'Roseau', club: 'Boiling Lake Sisserou Parrots', stadium: 'Morne Trois Pitons Rainforest', primary: '#15803d', secondary: '#facc15', landmark: 'Boiling Lake & 365 Rainforest Rivers', symbol: 'Imperial Sisserou Parrot', poet: 'Phyllis Shand Allfrey', cel: 15},
  {code: 'MSR', name: 'Montserrat', flag: '🇲🇸', conf: 'CONCACAF', city: 'Plymouth', club: 'Emerald Isle Volcanoes', stadium: 'Soufrière Hills Lookout', primary: '#15803d', secondary: '#0284c7', landmark: 'Soufrière Hills & Centre Hills Cloud Forest', symbol: 'Montserrat Oriole & Harp', poet: 'Howard Fergus', cel: 33},
  {code: 'PUR', name: 'Puerto Rico', flag: '🇵🇷', conf: 'CONCACAF', city: 'San Juan', club: 'El Morro Coquí Huracán', stadium: 'El Yunque Rainforest Bowl', primary: '#dc2626', secondary: '#1d4ed8', landmark: 'Castillo San Felipe del Morro & El Yunque Forest', symbol: 'Golden Coquí & Lone White Star', poet: 'Julia de Burgos', cel: 48},
  {code: 'ARU', name: 'Aruba', flag: '🇦🇼', conf: 'CONCACAF', city: 'Oranjestad', club: 'Divi-Divi Eagle Beach FC', stadium: 'Hooiberg Compass Star Park', primary: '#38bdf8', secondary: '#facc15', landmark: 'Wind-Sculpted Divi-Divi Trees & Hooiberg Cone', symbol: 'Four-Point Red Compass Star', poet: 'Nydia Ecury', cel: 79},
  {code: 'CAY', name: 'Cayman Islands', flag: '🇰🇾', conf: 'CONCACAF', city: 'George Town', club: 'Seven Mile Green Turtles', stadium: 'Stingray Sandbar Arena', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'Seven Mile Coral Beach & Stingray City', symbol: 'Sea Turtle & Silver Thatch Palm', poet: 'Leonard Dilbert', cel: 79},
  {code: 'VIR', name: 'US Virgin Islands', flag: '🇻🇮', conf: 'CONCACAF', city: 'Charlotte Amalie', club: 'Magens Bay Dashing Eagles', stadium: 'Coral Harbour Eagle Nest', primary: '#facc15', secondary: '#0284c7', landmark: 'Magens Bay & Coral World Reefs', symbol: 'Golden Sea Eagle', poet: 'Tiphanie Yanique', cel: 33},
  {code: 'VGB', name: 'British Virgin Islands', flag: '🇻🇬', conf: 'CONCACAF', city: 'Road Town', club: 'Virgin Gorda Bath Boulders', stadium: 'Sir Francis Drake Channel Park', primary: '#15803d', secondary: '#facc15', landmark: 'The Baths Giant Granite Grottoes', symbol: 'Twelve Golden Oil Lamps', poet: 'Verna Penn Moll', cel: 79},
  {code: 'TCA', name: 'Turks and Caicos Islands', flag: '🇹🇨', conf: 'CONCACAF', city: 'Cockburn Town', club: 'Grace Bay Conch Mariners', stadium: 'Providenciales Coral Bowl', primary: '#0284c7', secondary: '#f97316', landmark: 'Grace Bay Barrier Reef & Salt Cay', symbol: 'Queen Conch Shell & Flamingo', poet: 'Carlton Mills', cel: 79},
  {code: 'AIA', name: 'Anguilla', flag: '🇦🇮', conf: 'CONCACAF', city: 'The Valley', club: 'Shoal Bay Three Dolphins', stadium: 'Turquoise Dolphin Reef Park', primary: '#f97316', secondary: '#38bdf8', landmark: 'Shoal Bay White Coral Sands', symbol: 'Three Interlocking Orange Dolphins', poet: 'Bankie Banx', cel: 79},

  // ==================== OFC • OCEANIA & PACIFIC ISLANDS (11 Nations) ====================
  {code: 'NZL', name: 'New Zealand', flag: '🇳🇿', conf: 'OFC', city: 'Auckland', club: 'Auckland Kiwi Ferns', stadium: 'Eden Harbour Silver-Fern Park', primary: '#0f172a', secondary: '#ffffff', landmark: 'Milford Sound Fjords & Aoraki Mount Cook', symbol: 'Silver Fern & Kiwi Crest', poet: 'Hone Tuwhare-Wood', cel: 26},
  {code: 'FIJ', name: 'Fiji', flag: '🇫🇯', conf: 'OFC', city: 'Suva', club: 'Suva Bula Coral Warriors', stadium: 'Mamanuca Outrigger Reef Bowl', primary: '#38bdf8', secondary: '#ffffff', landmark: 'Mamanuca Coral Lagoons & Sigatoka Valley', symbol: 'Drua Double-Hull Canoe & Tagimoucia Flower', poet: 'Pio Manoa-Krishna', cel: 26},
  {code: 'PNG', name: 'Papua New Guinea', flag: '🇵🇬', conf: 'OFC', city: 'Port Moresby', club: 'Highlands Kapuls Bird-of-Paradise', stadium: 'Kokoda Mount Wilhelm Bowl', primary: '#dc2626', secondary: '#facc15', landmark: 'Mount Wilhelm Highlands & Sepik River', symbol: 'Raggiana Bird-of-Paradise & Kundu Drum', poet: 'Vincent Eri', cel: 26},
  {code: 'SOL', name: 'Solomon Islands', flag: '🇸🇧', conf: 'OFC', city: 'Honiara', club: 'Honiara Bonitos Reef FC', stadium: 'Marovo Lagoon Panpipe Arena', primary: '#1d4ed8', secondary: '#facc15', landmark: 'Marovo Double-Barrier Lagoon & Savo Island', symbol: 'Jumping Bonito Fish & Frigatebird', poet: 'Celo Kulagoe', cel: 38},
  {code: 'NCL', name: 'New Caledonia', flag: '🇳🇨', conf: 'OFC', city: 'Nouméa', club: 'Nouméa Cagous Barrier Reef', stadium: 'Kanak Flèche Faîtière Bowl', primary: '#dc2626', secondary: '#16a34a', landmark: 'Heart of Voh Mangroves & Great Lagoon', symbol: 'Kagu Forest Bird & Nautilus Shell', poet: 'Déwé Gorodé', cel: 26},
  {code: 'TAH', name: 'Tahiti', flag: '🇵🇫', conf: 'OFC', city: 'Papeete', club: 'Papeete Toa Aito Voyagers', stadium: 'Teahupo’o Tiare Lagoon Park', primary: '#dc2626', secondary: '#ffffff', landmark: 'Mount Orohena & Teahupo’o Reef Break', symbol: 'Double-Hull Pirogue & Tiare Blossom', poet: 'Henri Hiro', cel: 79},
  {code: 'VAN', name: 'Vanuatu', flag: '🇻🇺', conf: 'OFC', city: 'Port Vila', club: 'Mount Yasur Black-Gold Voyagers', stadium: 'Champagne Beach Lava Bowl', primary: '#facc15', secondary: '#15803d', landmark: 'Mount Yasur Glowing Volcano & Blue Holes', symbol: 'Curled Tusk & Cycas Fern', poet: 'Grace Mera Molisa', cel: 26},
  {code: 'SAM', name: 'Samoa', flag: '🇼🇸', conf: 'OFC', city: 'Apia', club: 'Apia Manumea Navigators', stadium: 'To Sua Ocean Trench Park', primary: '#1d4ed8', secondary: '#dc2626', landmark: 'To Sua Giant Ocean Trench & Upolu Waterfalls', symbol: 'Southern Cross & Fine-Mat Canoe', poet: 'Albert Wendt', cel: 26},
  {code: 'ASA', name: 'American Samoa', flag: '🇦🇸', conf: 'OFC', city: 'Pago Pago', club: 'Pago Pago Harbour Eagles', stadium: 'Rainmaker Mountain Bay', primary: '#1e3a8a', secondary: '#dc2626', landmark: 'Pago Pago Deep-Water Fjord & Rainmaker Peak', symbol: 'Fue Fly-Whisk & Sea Eagle', poet: 'John Kneubuhl', cel: 26},
  {code: 'TGA', name: 'Tonga', flag: '🇹🇴', conf: 'OFC', city: 'Nuku’alofa', club: 'Ha’amonga Coral Kingdom FC', stadium: 'Friendly Islands Whale Lagoon', primary: '#dc2626', secondary: '#ffffff', landmark: 'Ha’amonga ’a Maui Coral Trilithon & Humpback Bay', symbol: 'Three Golden Stars & Royal Dove', poet: 'Epeli Hau’ofa', cel: 26},
  {code: 'COK', name: 'Cook Islands', flag: '🇨🇰', conf: 'OFC', city: 'Avarua', club: 'Rarotonga Fifteen-Star Voyagers', stadium: 'Aitutaki Turquoise Ring Park', primary: '#15803d', secondary: '#ffffff', landmark: 'Aitutaki Lagoon & Te Rua Manga Needle Peak', symbol: 'Circle of Fifteen Atoll Stars', poet: 'Alistair Te Ariki Campbell', cel: 41},
  {code: 'TUV', name: 'Tuvalu', flag: '🇹🇻', conf: 'OFC', city: 'Funafuti', club: 'Funafuti Nine-Atoll Voyagers', stadium: 'Coral Lagoon Nine-Star Park', primary: '#38bdf8', secondary: '#facc15', landmark: 'Funafuti Conservation Lagoon & Nine Coral Atolls', symbol: 'Nine Golden Atoll Stars & Outrigger', poet: 'Afaese Manoa', cel: 26},
  {code: 'KIR', name: 'Kiribati', flag: '🇰🇮', conf: 'OFC', city: 'Tarawa', club: 'Tarawa Rising Sun Frigatebirds', stadium: 'Equator Golden Frigate Bowl', primary: '#dc2626', secondary: '#facc15', landmark: 'Millennium Atoll First Sunrise & Equator Reefs', symbol: 'Golden Frigatebird Over Rising Sun', poet: 'Tererei Abete', cel: 26},
];

/**
 * Generates or retrieves the complete CountryBespokeLoreProfile for ANY of the 200+ World Nations!
 * Every single country's lore, founding story, geographic landmark, cultural symbol,
 * supporter group, derby, native poet name, and 4-line poem is 100% tailored to that country.
 */
export function getCountryLoreProfile(
  countryCode: string,
  fallbackCity?: string,
  fallbackClubName?: string,
  fallbackStadium?: string,
): CountryBespokeLoreProfile {
  const upper = (countryCode || 'VIE').toUpperCase();
  if (BESPOKE_COUNTRY_PROFILES[upper]) {
    const p = BESPOKE_COUNTRY_PROFILES[upper];
    if (fallbackCity || fallbackClubName || fallbackStadium) {
      return {
        ...p,
        capitalCity: fallbackCity || p.capitalCity,
        clubName: fallbackClubName || p.clubName,
        stadiumName: fallbackStadium || p.stadiumName,
      };
    }
    return p;
  }

  const rawTuple =
    ALL_WORLD_NATIONS_RAW.find((n) => n.code === upper) ||
    ALL_WORLD_NATIONS_RAW[0];

  const city = fallbackCity || rawTuple.city;
  const clubName = fallbackClubName || rawTuple.club;
  const stadiumName = fallbackStadium || rawTuple.stadium;

  const ambienceByConf: Record<
    ConfederationId,
    CountryBespokeLoreProfile['ambienceProfile']
  > = {
    AFC: 'IMPERIAL_GONG_BRASS',
    EUR: 'ULTRAS_CURVA_DRUMS',
    CAF: 'SAMBA_BATUCADA',
    CONMEBOL: 'SAMBA_BATUCADA',
    CONCACAF: 'CYBER_SYNTH_PULSE',
    OFC: 'VIKING_THUNDER_CLAP',
  };

  const regionNamePools: Record<
    ConfederationId,
    {first: string[]; last: string[]}
  > = {
    AFC: {
      first: ['Amir', 'Raza', 'Kaito', 'Minh', 'Zayd', 'Haruto', 'Arjun', 'Faris', 'Soran', 'Dastan'],
      last: ['Al-Mansoor', 'Nguyễn', 'Takahashi', 'Pratama', 'Karimi', 'Rahimov', 'Chhetri', 'Haddad'],
    },
    EUR: {
      first: ['Luka', 'Soren', 'Mateo', 'Florian', 'Nikola', 'Viktor', 'Kieran', 'Henrik', 'Milan', 'Enzo'],
      last: ['Lindqvist', 'Kovacs', 'Novak', 'Jankovic', 'Kowalski', 'Eriksen', 'Rossi', 'Silva'],
    },
    CAF: {
      first: ['Tariq', 'Moussa', 'Kofi', 'Amadou', 'Youssef', 'Chidi', 'Ibrahim', 'Iker', 'Kwame', 'Zane'],
      last: ['Ndiaye', 'Okafor', 'Mensah', 'Diallo', 'Traoré', 'Koulibaly', 'Benali', 'Toure'],
    },
    CONMEBOL: {
      first: ['Mateo', 'Thiago', 'Santiago', 'Enzo', 'Gabriel', 'Darwin', 'Lucas', 'Diego', 'Federico', 'Agustín'],
      last: ['Valverde', 'Alvarez', 'Moreno', 'Cardozo', 'Quintero', 'Mendoza', 'Cavalcanti', 'Paredes'],
    },
    CONCACAF: {
      first: ['Christian', 'Santiago', 'Leon', 'Ricardo', 'Keylor', 'Callum', 'Jonathan', 'Mateo', 'Weston'],
      last: ['MacLeod', 'Montero', 'Giménez', 'Bailey', 'Callahan', 'Salazar', 'Robinson', 'Castillo'],
    },
    OFC: {
      first: ['Chris', 'Roy', 'Liberato', 'Kosta', 'Brian', 'Tommy', 'Tevita', 'Manu', 'Tama', 'Ariki'],
      last: ['Wood', 'Krishna', 'Cacace', 'Kaltak', 'Tuiloma', 'Rojas', 'Marinovic', 'Boxall'],
    },
  };

  const pool = regionNamePools[rawTuple.conf] || regionNamePools.EUR;

  return {
    countryCode: rawTuple.code,
    countryName: rawTuple.name,
    flag: rawTuple.flag,
    confederation: rawTuple.conf,
    capitalCity: city,
    clubName,
    stadiumName,
    primaryColor: rawTuple.primary,
    secondaryColor: rawTuple.secondary,
    awayColor: '#ffffff',
    landmark: rawTuple.landmark,
    culturalSymbol: rawTuple.symbol,
    heritageSymbolism: `${rawTuple.name} National Heritage • ${rawTuple.symbol} & ${rawTuple.landmark}`,
    supportersNickname: `${city} ${rawTuple.symbol.split('&')[0].trim()} Ultras`,
    derbyName: `The ${rawTuple.name} National Heritage Classic`,
    poetName: rawTuple.poet,
    poemTitle: `Anthem of the ${rawTuple.symbol.split('&')[0].trim()} of ${city}`,
    poemLines: [
      `Across ${rawTuple.landmark}, our ${rawTuple.name} banners rise,`,
      `The ${rawTuple.symbol} gleams beneath the floodlit ${city} skies!`,
      `With fearless hearts and woven passes, shoulder next to shoulder we stand,`,
      `For ${clubName} carries the eternal pride of our homeland!`,
    ],
    backgroundStory: `Representing the proud footballing soul of ${city}, ${rawTuple.name}, ${clubName} draws its identity directly from ${rawTuple.landmark} and the sacred emblem of the ${rawTuple.symbol}. Every matchday at ${stadiumName}, supporters chant the verses of national poet ${rawTuple.poet}.`,
    defaultCelebrationNum: rawTuple.cel,
    ambienceProfile: ambienceByConf[rawTuple.conf],
    sampleFirstNames: pool.first,
    sampleLastNames: pool.last,
    coachName: `${pool.first[0]} ${rawTuple.poet.split(' ').pop() || pool.last[0]}`,
  };
}

// ============================================================================
// 100 CONTINUOUSLY ANIMATED SIGNATURE STICKMAN TEAM GOAL CELEBRATIONS (1..100)
// ============================================================================

export type CelebrationCategory =
  | 'STRIKER_ACROBAT'
  | 'WORLD_CULTURE_DANCE'
  | 'TEAM_SKIT'
  | 'MEME_VIRAL'
  | 'SHOWSTOPPER_DYNASTY';

export const CELEBRATION_CATEGORY_LABELS: Record<
  CelebrationCategory,
  {label: string; icon: string; rangeText: string}
> = {
  STRIKER_ACROBAT: {
    label: '1–20 • Striker & Solo Signatures',
    icon: '⚽',
    rangeText: '#1–#20',
  },
  MEME_VIRAL: {
    label: '21–40 • Acrobatics & Athletic Moves',
    icon: '🤸',
    rangeText: '#21–#40',
  },
  WORLD_CULTURE_DANCE: {
    label: '41–65 • World Football Dances',
    icon: '🌍',
    rangeText: '#41–#65',
  },
  TEAM_SKIT: {
    label: '66–85 • On-Pitch Team Skits',
    icon: '🎭',
    rangeText: '#66–#85',
  },
  SHOWSTOPPER_DYNASTY: {
    label: '86–100 • Manager Hugs & Camera Moments',
    icon: '🏟️',
    rangeText: '#86–#100',
  },
};

export interface StickmanCelebration100Spec {
  id: string; // 'CEL_001' .. 'CEL_100' (plus backwards-compat mapping)
  number: number; // 1..100
  name: string;
  shortName: string;
  badge: string;
  category: CelebrationCategory;
  description: string;
  choreographyTag: string;
}

const RAW_100_CELEBRATIONS: ReadonlyArray<{
  num: number;
  name: string;
  short: string;
  badge: string;
  cat: CelebrationCategory;
  tag: string;
  desc: string;
}> = [
  // ================= 1–20: ICONIC STRIKER & SOLO SIGNATURE CELEBRATIONS =================
  {num: 1, name: 'Classic Double-Knee Turf Slide & Fist Pump', short: 'Double-Knee Turf Slide', badge: 'Striker Classic', cat: 'STRIKER_ACROBAT', tag: '⚡ Wet Turf Knee-Slide + Double Fist Pump', desc: 'Sliding smoothly on both knees across the wet turf with grass blades kicking up, leaning back with both fists pumped!'},
  {num: 2, name: 'Power Run & 180° Mid-Air Pirouette Landing', short: '180° Pirouette Jump', badge: 'Iconic Leap', cat: 'STRIKER_ACROBAT', tag: '🌪️ 3-Step Run + Parabolic 180° Jump + Wide Stance', desc: 'Three-step run-up, realistic parabolic jump, 180-degree torso turn, and wide planted two-foot landing with arms swept down!'},
  {num: 3, name: 'Cross-Arms "Cold / Ice in the Veins" Shiver', short: 'Cold Cross-Arms Shiver', badge: 'Ice Cold', cat: 'STRIKER_ACROBAT', tag: '🥶 Crossed Hands on Shoulders + Nod', desc: 'Standing tall on the pitch, crossing hands over shoulders with a subtle shoulder shiver and confident nod to the crowd!'},
  {num: 4, name: 'Finger-to-Lips "Calma / Shush the Away Stand" Jog', short: 'Calma Shush Jog', badge: 'Away Stand Silencer', cat: 'STRIKER_ACROBAT', tag: '🤫 Index Finger to Lips + Calma Palm Down', desc: 'Jogging along the touchline with one hand pressing index finger to lips and the other gesturing "calm down" to the stands!'},
  {num: 5, name: 'Point-to-the-Sky Twin Index Tribute', short: 'Skyward Twin Point', badge: 'Dedicated Goal', cat: 'STRIKER_ACROBAT', tag: '☝️ Slow Walk + Both Index Fingers Skyward', desc: 'Slow walk across the grass looking upward with both index fingers raised toward the stadium roof in tribute!'},
  {num: 6, name: 'Archer Bow-and-Arrow Aim at the Corner Stand', short: 'Archer Bow-and-Arrow', badge: 'El Matador Aim', cat: 'STRIKER_ACROBAT', tag: '🏹 One Knee Planted + Bowstring Draw', desc: 'One knee planted firmly on the turf, pulling back an imaginary bowstring and sighting down the extended front arm!'},
  {num: 7, name: 'Heart-Hands Symbol to the Family Box', short: 'Heart-Hands Emblem', badge: 'True Love', cat: 'STRIKER_ACROBAT', tag: '🫶 Jog to Camera + Two-Handed Heart', desc: 'Jogging toward the touchline camera and forming a crisp two-handed heart emblem at chest height!'},
  {num: 8, name: 'Ear-Cup "I Can\'t Hear You" Stand Pose', short: 'Ear-Cup Stand Pose', badge: 'Louder!', cat: 'STRIKER_ACROBAT', tag: '👂 Wide Stance + Hands Cupped Behind Ears', desc: 'Standing feet wide near the corner flag, cupping both hands behind the ears while turning toward the terraces!'},
  {num: 9, name: 'Kiss the Club Crest on the Jersey', short: 'Kiss The Club Crest', badge: 'Club Loyalty', cat: 'STRIKER_ACROBAT', tag: '🛡️ Lifting Left Chest Shirt + Badge Kiss', desc: 'Lifting the left chest of the jersey with both hands and bowing the head to kiss the club badge in front of the home fans!'},
  {num: 10, name: 'Wristwatch "My Hour / Clutch Time" Tap', short: 'Clutch Wristwatch Tap', badge: '90th Minute Winner', cat: 'STRIKER_ACROBAT', tag: '⌚ Tapping Left Wrist + Teammate Nod', desc: 'Tapping an imaginary watch on the left wrist while nodding to teammates after a clutch late strike!'},
  {num: 11, name: 'Finger-Goggles "Eye Mask" Peer', short: 'Finger-Goggles Peer', badge: 'Playmaker Vision', cat: 'STRIKER_ACROBAT', tag: '👓 Finger Rings Over Eyes + Camera Lean', desc: 'Forming twin rings over the eyes with fingers while leaning playfully toward the broadcast camera!'},
  {num: 12, name: 'Telephone "Call Me" Hand-to-Ear Jog', short: 'Call Me Hand-to-Ear', badge: 'Dialed In', cat: 'STRIKER_ACROBAT', tag: '📞 Thumb-and-Pinky Phone Gesture Jog', desc: 'Thumb and pinky extended to the ear in the classic phone gesture while jogging along the 18-yard line!'},
  {num: 13, name: 'Zen Cross-Legged Turf Sit', short: 'Zen Cross-Legged Sit', badge: 'Grounded Calm', cat: 'STRIKER_ACROBAT', tag: '🧘 Seated Directly on Grass + Calm Breathing', desc: 'Sitting cross-legged directly on the grass pitch with hands resting on knees and calm meditative breathing!'},
  {num: 14, name: 'Sliding One-Knee Fist Uppercut', short: 'One-Knee Uppercut Slide', badge: 'Striker Passion', cat: 'STRIKER_ACROBAT', tag: '👊 Left-Knee Turf Slide + Right Uppercut', desc: 'Sliding on the left knee across the grass while driving a powerful right-fist uppercut toward the corner flag!'},
  {num: 15, name: 'Airplane Wide-Wings Touchline Sprint', short: 'Airplane Wings Sprint', badge: 'Full Throttle', cat: 'STRIKER_ACROBAT', tag: '✈️ Horizontal Arms Banking Left & Right', desc: 'Sprinting full speed along the touchline with arms stretched horizontally, banking left and right like airplane wings!'},
  {num: 16, name: 'Machine-Gun Finger-Point Knee Drop', short: 'Kneeling Target Point', badge: 'Sharpshooter', cat: 'STRIKER_ACROBAT', tag: '👉 One-Knee Drop + Rhythmic Two-Hand Point', desc: 'Dropping to one knee on the grass and miming a rhythmic two-handed target point along the touchline!'},
  {num: 17, name: 'Salute the Captain & Crowd', short: 'Crisp Brow Salute', badge: 'Command Respect', cat: 'STRIKER_ACROBAT', tag: '🫡 Attention Stance + Brow Salute', desc: 'Planting heels together for a crisp military-style brow salute at attention in front of the home terrace!'},
  {num: 18, name: 'Flexing Biceps Power Stance', short: 'Powerhouse Bicep Flex', badge: 'Center-Forward Strength', cat: 'STRIKER_ACROBAT', tag: '💪 Wide Grounded Stance + Twin Arm Flex', desc: 'Planting both boots wide on the turf and flexing both arms in a powerhouse striker pose!'},
  {num: 19, name: 'Kiss the Wrist & Point to Name on Back', short: 'Wrist Kiss & Back Point', badge: 'Remember the Name', cat: 'STRIKER_ACROBAT', tag: '👕 Wrist Kiss + Twin Thumbs to Shirt Number', desc: 'Kissing the wrist tribute then using both thumbs to point over the shoulders at the shirt number!'},
  {num: 20, name: 'Diving Chest-Slide on Wet Grass', short: 'Wet Grass Chest-Slide', badge: 'Rainy Night Glory', cat: 'STRIKER_ACROBAT', tag: '🌊 Low Running Dive + Turf Chest Glide', desc: 'Low running dive onto the chest and stomach, sliding smoothly along the wet turf with arms spread wide!'},

  // ================= 21–40: ACROBATICS & ATHLETIC PITCH MOVES (REALISTICALLY GROUNDED) =================
  {num: 21, name: 'Running Round-Off into Back-Tuck Somersault', short: 'Round-Off Back-Tuck', badge: 'Acrobat Striker', cat: 'MEME_VIRAL', tag: '🤸 Handspring + Parabolic Back-Tuck + Knee Bend', desc: 'Realistic gymnastic round-off onto the turf followed by a tucked parabolic backflip and cushioned two-foot landing!'},
  {num: 22, name: 'Cartwheel into Knee-Slide Combo', short: 'Cartwheel Knee-Slide', badge: 'Athletic Flow', cat: 'MEME_VIRAL', tag: '⚡ Two-Handed Turf Cartwheel + Knee-Slide', desc: 'Two-handed turf cartwheel flowing directly into a low, grounded knee-slide toward the corner!'},
  {num: 23, name: 'Scissor-Jump Fist Punch at Corner Flag', short: 'Scissor-Jump Air Punch', badge: 'High Flyer', cat: 'MEME_VIRAL', tag: '🦵 Parabolic One-Foot Leap + Mid-Air Punch', desc: 'Leaping off one foot with a mid-air scissor kick and punching the air beside the corner flag before landing on both boots!'},
  {num: 24, name: 'Front Handspring Vault & Wide Stance', short: 'Front Handspring Vault', badge: 'Gymnast Forward', cat: 'MEME_VIRAL', tag: '🤸 Turf Hand Plant + Front Arc + Roar Landing', desc: 'Planting both hands on the turf, flipping the legs over in a parabolic arc, and landing in a wide roar stance!'},
  {num: 25, name: 'Side-Flip Aerial Twist & Turf Roar', short: 'Side-Flip Aerial Twist', badge: 'Explosive Hop', cat: 'MEME_VIRAL', tag: '🌪️ Parabolic Tuck Rotation + Cushioned Landing', desc: 'Explosive vertical leap with a tucked aerial rotation and cushioned knee-bend landing on the grass!'},
  {num: 26, name: 'The Robot Lock-and-Pop Dance', short: 'The Robot Lock-and-Pop', badge: '2-Meter Robot', cat: 'MEME_VIRAL', tag: '🤖 90° Mechanical Arm Stops on Planted Feet', desc: 'Classic mechanical 90-degree arm and neck stops while both boots stay firmly planted on the grass!'},
  {num: 27, name: 'Breakdance Top-Rock & Freeze on Turf', short: 'B-Boy Top-Rock & Freeze', badge: 'Street Footy Flair', cat: 'MEME_VIRAL', tag: '🕺 Standing Top-Rock + One-Hand Turf Freeze', desc: 'Rhythmic standing b-boy step transitioning into a controlled, grounded one-handed turf lean freeze!'},
  {num: 28, name: 'Heel-Click Mid-Air Joy Leap', short: 'Heel-Click Joy Leap', badge: 'Pure Elation', cat: 'MEME_VIRAL', tag: '👟 Sideways Parabolic Jump + Boot Heel-Click', desc: 'Jumping sideways in a realistic arc and clicking both football boots together in mid-air before landing!'},
  {num: 29, name: 'Sprint & Hurdle Leap Over Advertising Board', short: 'Ad-Board Hurdle Vault', badge: 'Into the Crowd', cat: 'MEME_VIRAL', tag: '🏃 Touchline Sprint + One-Hand Board Vault', desc: 'Sprinting to the perimeter LED advertising board and vaulting cleanly over it with one hand planted!'},
  {num: 30, name: 'Backward Jog & Double Thumbs-Up', short: 'Backward Jog Thumbs-Up', badge: 'Thanks for the Assist', cat: 'MEME_VIRAL', tag: '👍 Backpedal Stride + Twin Thumbs-Up', desc: 'Backpedaling toward the center circle while flashing twin thumbs-up and a grin to the assist provider!'},
  {num: 31, name: 'One-Legged Balance "Crane Pose" Kick', short: 'Crane Pose Snap Kick', badge: 'Martial Balance', cat: 'MEME_VIRAL', tag: '🥋 Planted Left Leg + Controlled Front Kick', desc: 'Standing balanced on the left leg with arms wide and executing a controlled front snap kick!'},
  {num: 32, name: 'Push-Up Set on the Penalty Spot', short: 'Penalty Spot Push-Ups', badge: 'Fitness Monster', cat: 'MEME_VIRAL', tag: '💪 Plank on Turf + 5 Crisp Push-Ups', desc: 'Dropping to hands and toes on the grass to pump out 5 crisp athletic push-ups while teammates count along!'},
  {num: 33, name: 'Moonwalk Glide Along the 18-Yard Line', short: '18-Yard Line Moonwalk', badge: 'Smooth Footwork', cat: 'MEME_VIRAL', tag: '👟 Heel-Toe Backward Turf Glide', desc: 'Smooth heel-toe backward moonwalk slide across the 18-yard box line while teammates applaud!'},
  {num: 34, name: 'Kangaroo Two-Foot Hop with Teammate', short: 'Synchronized Kangaroo Hop', badge: 'Duo Bounce', cat: 'MEME_VIRAL', tag: '🦘 Grounded Two-Footed Athletic Bounds', desc: 'Scorer and winger perform synchronized athletic two-footed kangaroo bounds toward the corner flag!'},
  {num: 35, name: 'Boxer Shadow-Sparring Near Corner Flag', short: 'Corner Flag Shadow-Box', badge: 'Southpaw Striker', cat: 'MEME_VIRAL', tag: '🥊 Footwork Bounce + Crisp 1-2 Air Jabs', desc: 'Light footwork bounce on the grass while throwing crisp 1-2 shadow jabs into the air near the corner flag!'},
  {num: 36, name: 'The "Griddy" Touchline Rhythm Walk', short: 'Touchline Griddy Walk', badge: 'Viral Footwork', cat: 'MEME_VIRAL', tag: '🕺 Heel-Tap Stride + Arm Swing + Eye Glasses', desc: 'Heel-tap rhythmic stride along the touchline with swinging arms and "ok-glasses" hand tap to the eyes!'},
  {num: 37, name: 'High-Knee Sprint & Chest-Bump Leap', short: 'Mid-Air Chest-Bump', badge: 'Strike Partnership', cat: 'MEME_VIRAL', tag: '💥 Converging Run + Parabolic Shoulder Bump', desc: 'Scorer and winger run together and meet in a realistic mid-air shoulder and chest bump before landing on the turf!'},
  {num: 38, name: 'Split-Leap & Fist Slam to Turf', short: 'Leap & Turf Fist-Slam', badge: 'Raw Adrenaline', cat: 'MEME_VIRAL', tag: '🔥 Parabolic Jump + Kneel + Grass Fist Slam', desc: 'Jumping in celebration, landing on both feet, and dropping to one knee to slam a fist passionately onto the grass!'},
  {num: 39, name: 'Matador Sidestep "Olé" Pass', short: 'Matador Sidestep Olé', badge: 'Iberian Flair', cat: 'MEME_VIRAL', tag: '💃 Graceful Hip-Sway + Sweeping Arm Pass', desc: 'Graceful matador hip-sway and sweeping arm gesture on the turf as a celebrating teammate jogs past!'},
  {num: 40, name: 'Hand-Over-Face "Mask" Gaze', short: 'Striker Mask Gaze', badge: 'Fearless #9', cat: 'MEME_VIRAL', tag: '🎭 Hand Mask Over Lower Face + Camera Stare', desc: 'Planting feet wide and covering the lower face with a hand mask while staring down the sideline camera!'},

  // ================= 41–65: CULTURAL & WORLD FOOTBALL DANCES (AUTHENTIC ON-PITCH TEAM DANCES) =================
  {num: 41, name: 'Brazilian Samba Trio Corner Dance', short: 'Brazilian Samba Trio', badge: 'Brazil • Joga Bonito', cat: 'WORLD_CULTURE_DANCE', tag: '🥁 3-Player Synchronized Samba Footwork', desc: 'Three teammates lined up at the corner flag doing synchronized samba footwork and hip rhythm on the grass!'},
  {num: 42, name: 'African Makossa / Amapiano Trio Groove', short: 'Makossa & Amapiano Trio', badge: 'Africa • Makossa Groove', cat: 'WORLD_CULTURE_DANCE', tag: '🕺 Circle Knee-Bends & Shoulder Shimmies', desc: 'Three players in a circle executing rhythmic knee-bends and shoulder shimmies on the stadium pitch!'},
  {num: 43, name: 'Colombian Cumbia Step & Arm Wave', short: 'Colombian Cumbia Line', badge: 'Colombia • Cafetero', cat: 'WORLD_CULTURE_DANCE', tag: '🎶 4-Player Synchronized Side-Shuffle & Clap', desc: 'Four teammates doing a synchronized two-step cumbia side shuffle with clapping hands at the corner!'},
  {num: 44, name: 'Vietnamese "Chiến Thắng" Circle Huddle & Star Salute', short: 'Chiến Thắng Star Huddle', badge: 'Vietnam • Golden Star', cat: 'WORLD_CULTURE_DANCE', tag: '⭐ Linked-Arm Circle Bow + Skyward Salute', desc: 'Teammates linking arms in a tight circle bow on the pitch, then raising hands together to salute the supporters!'},
  {num: 45, name: 'Viking Thunder-Clap in Front of the Ultra Stand', short: 'Viking Thunder-Clap', badge: 'Nordic • Thunder Clap', cat: 'WORLD_CULTURE_DANCE', tag: '👏 Shoulder-to-Shoulder Overhead Boom-Clap', desc: 'Four players standing shoulder-to-shoulder raising both arms for slow, booming overhead claps with the crowd!'},
  {num: 46, name: 'Japanese Respectful Synchronized Bow', short: 'Synchronized Pitch Bow', badge: 'Japan • Bushido Respect', cat: 'WORLD_CULTURE_DANCE', tag: '🙇 3-Man Line + Crisp 45° Respectful Bow', desc: 'Scorer and two teammates lining up on the touchline and executing a crisp 45-degree bow to the supporters!'},
  {num: 47, name: 'Argentine Tango Two-Step Stride', short: 'Tango Two-Step Stride', badge: 'Argentina • Albiceleste', cat: 'WORLD_CULTURE_DANCE', tag: '💃 Clasped Hands + Playful 3-Step Tango', desc: 'Two teammates clasping hands in a playful three-second tango step on the grass before embracing!'},
  {num: 48, name: 'Scottish Highland Hop & Arm Hook', short: 'Highland Reel Arm-Hook', badge: 'Scotland • Highland Reel', cat: 'WORLD_CULTURE_DANCE', tag: '🎶 Hooked Elbows + Lively Celtic Circle Hop', desc: 'Two players hooking elbows and hopping in a lively Celtic circle on the turf!'},
  {num: 49, name: 'Cossack Low Squat-Kick Dance', short: 'Low Squat-Kick Dance', badge: 'Eastern Europe • Hopak', cat: 'WORLD_CULTURE_DANCE', tag: '🦵 Folded Arms + Grounded Squat Heel-Kicks', desc: 'Arms folded across the chest while alternating realistic heel-kicks from a low athletic squat on the grass!'},
  {num: 50, name: 'Haka-Inspired Power Stance & Thigh Slap', short: 'Power Stance Thigh-Slap', badge: 'Oceania • Pacific Roar', cat: 'WORLD_CULTURE_DANCE', tag: '🌊 Wide Athletic Squat + Thigh Slap & Roar', desc: 'Three teammates plant a wide grounded athletic squat, slapping their thighs and roaring together!'},
  {num: 51, name: 'Mexican "Zapateado" Heel-Tap Dance', short: 'Zapateado Heel-Tap', badge: 'Mexico • Azteca Fiesta', cat: 'WORLD_CULTURE_DANCE', tag: '👟 Hands Behind Back + Rapid Boot-Heel Taps', desc: 'Hands clasped behind the back while tapping rapid rhythmic boot-heels around the football on the turf!'},
  {num: 52, name: 'Indian Bhangra Two-Finger Sky Bounce', short: 'Bhangra Shoulder Bounce', badge: 'India • Bhangra Joy', cat: 'WORLD_CULTURE_DANCE', tag: '🥁 Bouncing Shoulders + Twin Index Fingers Up', desc: 'Bouncing shoulders rhythmically with both index fingers raised overhead in a joyous on-pitch Bhangra groove!'},
  {num: 53, name: 'Greek Sirtaki Linked-Shoulder Line Step', short: 'Sirtaki Shoulder Line', badge: 'Greece • Hellas Sirtaki', cat: 'WORLD_CULTURE_DANCE', tag: '🏛️ Arms Draped Over Shoulders + Unison Step', desc: 'Three teammates with arms draped over each other\'s shoulders stepping and kicking in unison!'},
  {num: 54, name: 'K-Pop Synchronized Finger-Heart Trio', short: 'Finger-Heart Dance Trio', badge: 'South Korea • Taegeuk', cat: 'WORLD_CULTURE_DANCE', tag: '✨ Synchronized Pose + Camera Finger-Hearts', desc: 'Three players hitting a crisp synchronized dance pose and flashing finger-hearts to the sideline camera!'},
  {num: 55, name: 'Flamenco Palmas Hand-Clap & Heel Stomp', short: 'Flamenco Palmas & Stomp', badge: 'Spain • Iberian Fire', cat: 'WORLD_CULTURE_DANCE', tag: '👏 Syncopated Handclaps + Proud Heel Stomp', desc: 'Rhythmic syncopated handclapping and proud upright posture while a teammate executes rapid heel taps!'},
  {num: 56, name: 'Turkish Eagle-Wing Arm Spread', short: 'Eagle-Wing Arm Spread', badge: 'Turkey • Crescent Star', cat: 'WORLD_CULTURE_DANCE', tag: '🦅 One-Knee Turf Plant + Wide Soaring Arms', desc: 'Kneeling on one knee on the grass and spreading both arms wide like soaring eagle wings!'},
  {num: 57, name: 'Caribbean Reggae Bounce & Point', short: 'Island Reggae Bounce', badge: 'Caribbean • Island Groove', cat: 'WORLD_CULTURE_DANCE', tag: '🌴 Relaxed Shoulder Groove + Skyward Point', desc: 'Relaxed island shoulder bounce and pointing to the sky with teammates near the corner flag!'},
  {num: 58, name: 'Alpine Schuhplattler Boot-Tap', short: 'Alpine Boot-Sole Tap', badge: 'Alps • Summit Tradition', cat: 'WORLD_CULTURE_DANCE', tag: '🏔️ Playful Raised Boot-Sole Hand Tap', desc: 'Playfully tapping the sole of the raised football boot with both hands while hopping on the planted leg!'},
  {num: 59, name: 'Arabian Victory Step & Linked Arms', short: 'Arabian Victory Step', badge: 'Arabia • Oasis Falcons', cat: 'WORLD_CULTURE_DANCE', tag: '⚔️ Side-by-Side Shoulder Step + Raised Hand', desc: 'Rhythmic side-by-side shoulder step with one hand raised in celebration along the touchline!'},
  {num: 60, name: 'Salsa Side-Step & Spin with Winger', short: 'Corner Salsa Two-Step', badge: 'Latin Rhythm', cat: 'WORLD_CULTURE_DANCE', tag: '💃 Quick Salsa Side-Step + High-Five Spin', desc: 'Quick celebratory salsa two-step and high-five spin between scorer and winger at the corner!'},
  {num: 61, name: 'Irish Jig Rapid Footwork at the Flag', short: 'Rapid Footwork Jig', badge: 'Ireland • Emerald Jig', cat: 'WORLD_CULTURE_DANCE', tag: '☘️ Straight Arms + Rapid Criss-Cross Toe Taps', desc: 'Arms held straight at the sides while executing rapid criss-cross toe taps on the grass!'},
  {num: 62, name: 'Nigerian "Zanku / Shaku Shaku" Footwork', short: 'Zanku Footwork Groove', badge: 'Nigeria • Super Eagles', cat: 'WORLD_CULTURE_DANCE', tag: '🕺 Wide Stance Cross-Wrist & Foot-Hop Groove', desc: 'Wide stance rhythmic cross-wrist and foot-hop groove performed in unison with two teammates!'},
  {num: 63, name: 'Balkan Hora Circle Shoulder Dance', short: 'Balkan Hora Circle Step', badge: 'Balkans • Hora Circle', cat: 'WORLD_CULTURE_DANCE', tag: '🤝 4-Player Linked Half-Circle Rhythm Step', desc: 'Four players linked shoulder-to-shoulder in a half-circle stepping rhythmically left and right!'},
  {num: 64, name: 'Aussie Rules Finger-Spin & Knee-Pump', short: 'Twin Finger-Spin Roar', badge: 'Australia • Southern Cross', cat: 'WORLD_CULTURE_DANCE', tag: '☝️ Twirling Index Fingers + High-Knee Pump', desc: 'Twirling both index fingers upward while pumping the knee after a long-range strike!'},
  {num: 65, name: 'Nordic Rowing Motion Standing Trio', short: 'Standing Rowing Trio', badge: 'Scandinavia • Viking Crew', cat: 'WORLD_CULTURE_DANCE', tag: '🚣 Staggered Standing Line + Oar Sweep', desc: 'Three players standing in a staggered line leaning forward and back in a rhythmic rowing motion!'},

  // ================= 66–85: CLASSIC MULTI-PLAYER ON-PITCH FOOTBALL SKITS (REAL STADIUM MOMENTS) =================
  {num: 66, name: 'The Boot-Shine on Teammate\'s Knee', short: 'Teammate Knee Boot-Shine', badge: 'Golden Boot Polish', cat: 'TEAM_SKIT', tag: '👟 Scorer Boot on Kneeling Mate + Hand Buff', desc: 'Assist provider drops to one knee; scorer places their boot on the teammate\'s knee while the teammate wipes the boot clean!'},
  {num: 67, name: 'Rocking the "Newborn Baby" Cradle', short: 'Newborn Baby Cradle', badge: 'Bebeto Classic', cat: 'TEAM_SKIT', tag: '👶 3 Teammates Rocking Folded Arms in Sync', desc: 'Scorer and two teammates line up side-by-side and rock their folded arms left and right in unison!'},
  {num: 68, name: '"Human Bowling" with the Football', short: 'Human Bowling Pins', badge: '10-Pin Strike', cat: 'TEAM_SKIT', tag: '🎳 Rolling Match Ball + 3 Teammates Tumble Back', desc: 'Scorer rolls the actual match football along the grass toward three teammates, who playfully fall backward onto the turf like bowling pins!'},
  {num: 69, name: '"Reeling in the Big Fish" Mime', short: 'Reeling in the Big Fish', badge: 'Stjarnan Classic', cat: 'TEAM_SKIT', tag: '🎣 Imaginary Reel Crank + Belly-Flopping Mate', desc: 'Scorer mimes casting and cranking an imaginary fishing reel while a teammate flops playfully on their belly across the grass!'},
  {num: 70, name: 'Corner-Flag Golf Putt Routine', short: 'Corner-Flag Golf Putt', badge: 'Hole-in-One', cat: 'TEAM_SKIT', tag: '⛳ Imaginary Putt Over Ball + Teammates Watch', desc: 'Scorer lines up an imaginary golf putt over the football on the grass while two teammates shade their eyes watching it roll in!'},
  {num: 71, name: 'Imaginary Camera Photographer & Posing Squad', short: 'Squad Photo Pose', badge: 'Team Picture', cat: 'TEAM_SKIT', tag: '📸 Kneeling Cameraman Mime + 3-Man Linked Pose', desc: 'One player kneels and mimes clicking an imaginary camera with their hands while three teammates link arms and strike a team photo pose!'},
  {num: 72, name: 'Imaginary Violin & Maestro Conductor', short: 'Maestro & Air-Violin', badge: 'Symphony Football', cat: 'TEAM_SKIT', tag: '🎻 Finger Conductor + Forearm Air-Violins', desc: 'Scorer waves fingers like an orchestra conductor while two teammates mime playing air-violins with their forearms!'},
  {num: 73, name: 'The 100m Sprinter Starting Blocks', short: '100m Starting Blocks', badge: '99 Pace Race', cat: 'TEAM_SKIT', tag: '🏁 3 Crouched Sprinters + 3-Step Dash', desc: 'Three teammates crouch in track starting positions on the 18-yard line, then burst into a short race when the scorer claps!'},
  {num: 74, name: '"Too Hot to Handle" Fanning the Scorer\'s Boot', short: 'Fanning the Hot Boot', badge: 'Boot on Fire', cat: 'TEAM_SKIT', tag: '🔥 Raised Shooting Foot + Teammates Fanning', desc: 'Scorer holds up their shooting foot while two teammates wave their hands over the boot to "cool it down"!'},
  {num: 75, name: 'Knighting the Goalscorer', short: 'Knighting the Scorer', badge: 'Sir Striker', cat: 'TEAM_SKIT', tag: '⚔️ Kneeling Scorer + Captain Shoulder Tap', desc: 'Scorer kneels on one knee on the grass while the captain taps both shoulders with an imaginary hand-sword!'},
  {num: 76, name: 'Piggyback Ride on the Center-Forward', short: 'Teammate Piggyback Ride', badge: 'Shoulder Joy', cat: 'TEAM_SKIT', tag: '🙌 Scorer Hops on Teammate\'s Back Jog', desc: 'Scorer hops onto a sturdy teammate\'s back for a realistic piggyback jog toward the cheering home stand!'},
  {num: 77, name: 'Shoulder-Lift Hero Carry', short: 'Shoulder-Lift Hero Carry', badge: 'Match Winner', cat: 'TEAM_SKIT', tag: '🏆 Two Teammates Hoist Scorer in Huddle', desc: 'Two teammates clasp hands on the pitch to lift the goalscorer onto their shoulders in a real stadium crowd huddle!'},
  {num: 78, name: 'Rock-Paper-Scissors at the Corner Flag', short: 'Rock-Paper-Scissors', badge: 'Playful Duo', cat: 'TEAM_SKIT', tag: '✌️ 1-2-3 Hand Count + Laughing Jump', desc: 'Scorer and assist maker play a quick 1-2-3 Rock-Paper-Scissors game at the corner flag and jump in laughter!'},
  {num: 79, name: 'Imaginary Binoculars Scanning the Stands', short: 'Hand-Binoculars Scan', badge: 'Spotting the Fans', cat: 'TEAM_SKIT', tag: '🔭 Two-Hand Binoculars Panning Left & Right', desc: 'Two players form hand-binoculars over their eyes while scanning the upper deck for their families and fans!'},
  {num: 80, name: '"Rowing the Boat" Seated on the Grass', short: 'Seated Turf Rowboat', badge: ' Regatta Crew', cat: 'TEAM_SKIT', tag: '🚣 4 Players Seated on Grass Rowing in Sync', desc: 'Four teammates sit in a line directly on the turf and row imaginary oars forward and back in sync!'},
  {num: 81, name: 'The "Fainting / Dead-Fish" Classic Turf Flop', short: 'Dead-Fish Turf Flop', badge: 'Iconic Flop', cat: 'TEAM_SKIT', tag: '🐟 Stiff Sideways Turf Flop + Teammates Laugh', desc: 'Scorer stops and does the classic stiff sideways dead-fish flop onto the soft grass while teammates laugh and pull them up!'},
  {num: 82, name: 'Imaginary Barber Haircut Mime', short: 'Touchline Barber Trim', badge: 'Fresh Fade', cat: 'TEAM_SKIT', tag: '✂️ Two-Finger Clipper Mime + Shoulder Brush', desc: 'Scorer kneels on the grass while a teammate mimes trimming their fade with two fingers and brushing off their shoulders!'},
  {num: 83, name: 'Imaginary Barbell Clean-and-Jerk Mime', short: 'Imaginary Barbell Lift', badge: 'Powerhouse #9', cat: 'TEAM_SKIT', tag: '🏋️ Deep Knee Bend + Overhead Air-Press', desc: 'Scorer bends knees, mimes gripping a heavy bar from the turf, and presses both fists overhead in triumph!'},
  {num: 84, name: '"Checking the VAR Monitor" Hand-Box', short: 'VAR Monitor Hand-Box', badge: 'Goal Confirmed!', cat: 'TEAM_SKIT', tag: '📺 Air-Rectangle Gesture + Center-Spot Point', desc: 'Scorer draws a rectangular TV screen in the air with both index fingers and points dramatically to the center spot!'},
  {num: 85, name: 'Imaginary Chef "Stirring the Pot"', short: 'Chef Stirring the Pot', badge: 'Let Him Cook', cat: 'TEAM_SKIT', tag: '👨‍🍳 Curved Arm Bowl + Circular Hand Whisk', desc: 'Scorer holds an imaginary bowl in one curved arm and whips the other hand in circles — "Let Him Cook!"'},

  // ================= 86–100: TEAM PASSION, TOUCHLINE MANAGER HUGS & BROADCAST CAMERA MOMENTS =================
  {num: 86, name: 'Sprint to the Technical Area & Hug the Head Coach', short: 'Technical Area Coach Hug', badge: 'Gaffer Unity', cat: 'SHOWSTOPPER_DYNASTY', tag: '🫂 Touchline Sprint + Bouncing Manager Group Hug', desc: 'Scorer and two teammates sprint to the touchline and wrap the Head Coach in a bouncing sideline group hug!'},
  {num: 87, name: 'Kiss the Broadcast TV Camera Lens', short: 'Kiss the TV Camera Lens', badge: 'Live Broadcast', cat: 'SHOWSTOPPER_DYNASTY', tag: '🎥 Sideline Camera Grab + Lens Shout & Kiss', desc: 'Scorer runs right up to the sideline broadcast camera, holds the frame, and kisses the lens for the fans at home!'},
  {num: 88, name: 'Pointing Both Thumbs at the Assist Maker', short: 'Point to the Assist Maker', badge: 'Unselfish Class', cat: 'SHOWSTOPPER_DYNASTY', tag: '👉 Twin Point at Playmaker + Respect Bow', desc: 'Scorer turns to the teammate who passed the ball, points both index fingers at them, and applauds in gratitude!'},
  {num: 89, name: 'The 5-Man Corner Pile-On Group Hug', short: '5-Man Corner Group Hug', badge: 'Pure Passion', cat: 'SHOWSTOPPER_DYNASTY', tag: '🏟️ 5 Teammates Converging in Jumping Huddle', desc: 'All nearby teammates converge at the corner flag in an authentic jumping, arm-in-arm stadium huddle!'},
  {num: 90, name: 'Holding Up the Ball for a Late Comeback', short: 'Scoop Ball Comeback Sprint', badge: 'Comeback Mode', cat: 'SHOWSTOPPER_DYNASTY', tag: '⚽ Ball Tucked Under Arm + Center-Circle Urgency', desc: 'Scorer scoops the football out of the net, tucks it under one arm, and sprints back urging teammates to the center circle!'},
  {num: 91, name: 'Captain\'s Armband Raise to the Ultras', short: 'Captain\'s Armband Salute', badge: 'Skipper Pride', cat: 'SHOWSTOPPER_DYNASTY', tag: '©️ Tapping Bicep Armband + Fist Pump', desc: 'Pointing proudly to the captain\'s armband on the bicep while pumping the other fist toward the home terrace!'},
  {num: 92, name: 'Sliding Along the Touchline on Knees to the Bench', short: 'Touchline Bench Knee-Slide', badge: 'Squad Brotherhood', cat: 'SHOWSTOPPER_DYNASTY', tag: '⚡ Smooth Knee-Slide in Front of Cheering Subs', desc: 'Long smooth knee-slide right in front of the substitutes\' bench as the subs jump and cheer along the line!'},
  {num: 93, name: 'High-Five Line Down the Substitutes\' Bench', short: 'Bench High-Five Line', badge: 'Whole Squad In', cat: 'SHOWSTOPPER_DYNASTY', tag: '🖐️ Jogging Down Technical Area Slapping Hands', desc: 'Jogging down the technical area touchline slapping low-fives and high-fives with three teammates in a row!'},
  {num: 94, name: 'Standing on the Advertising Board (Supported by Teammates)', short: 'Ad-Board Crowd Roar', badge: 'Terrace Hero', cat: 'SHOWSTOPPER_DYNASTY', tag: '🏟️ One Foot on Low Ad-Board + Teammates Hold Waist', desc: 'Stepping one boot onto the low perimeter ad-board with arms raised while two teammates steady their waist!'},
  {num: 95, name: 'Double Fist-Pump & Roar at the Corner Flag', short: 'Corner Flag Double Roar', badge: 'Matchday Fury', cat: 'SHOWSTOPPER_DYNASTY', tag: '🦁 Wide Planted Stance + Pumping Fists Roar', desc: 'Classic stadium-style passionate roar at the corner flag with both fists pumping as teammates arrive to celebrate!'},
  {num: 96, name: 'Pointing to the Turf "This Is Our House!"', short: '"This Is Our House" Point', badge: 'Home Fortress', cat: 'SHOWSTOPPER_DYNASTY', tag: '👇 Twin Index Fingers Pointing Straight Down', desc: 'Pointing both index fingers repeatedly straight down at the stadium pitch to declare "This is our house!"'},
  {num: 97, name: 'Counting Goals on Fingers to the Camera', short: 'Hat-Trick Finger Count', badge: '1-2-3 Goals', cat: 'SHOWSTOPPER_DYNASTY', tag: '✋ Holding Up 1, 2, 3 Fingers to Sideline Lens', desc: 'Holding up 1, 2, 3 fingers to the sideline broadcast camera with a wide grin after a clinical brace or hat-trick!'},
  {num: 98, name: 'Synchronized Handshake Routine with Best Friend', short: '4-Step Best-Friend Dap', badge: 'Chemistry 100', cat: 'SHOWSTOPPER_DYNASTY', tag: '🤝 Hand-Slap + Fist-Bump + Shoulder Tap', desc: 'Custom four-step hand-slap, fist-bump, and shoulder-tap dap routine between striker and playmaker!'},
  {num: 99, name: 'Kneeling Prayer / Gratitude Touch to the Grass', short: 'Turf Touch & Sky Gratitude', badge: 'Humble Star', cat: 'SHOWSTOPPER_DYNASTY', tag: '🙏 Right Hand Touch to Grass + Skyward Gaze', desc: 'Touching the emerald turf with the right hand, tapping the chest, and looking skyward in quiet gratitude!'},
  {num: 100, name: 'The Championship Team Circle Jump ("Olé, Olé, Olé!")', short: 'Championship Circle Jump', badge: 'Ultimate #100', cat: 'SHOWSTOPPER_DYNASTY', tag: '🏆 5-Man Linked-Arm Circle Bounce + Confetti', desc: 'Five teammates link arms in a tight circle on the pitch, jumping up and down together in pure football unity as stadium confetti falls!'},
];

const LEGACY_ID_TO_NUMBER: Record<string, number> = {
  KNEE_SLIDE_GUITAR: 1,
  ACROBAT_SIUUU_LEAP: 2,
  VIKING_ROWBOAT: 80,
  ROYAL_TEA_SIP: 17,
  DRAGON_CRANE_WAVE: 44,
  MAESTRO_VIOLIN: 72,
  HUMAN_PYRAMID: 77,
  CHALKBOARD_SELFIE: 86,
  ZEN_LEVITATION: 13,
  BBOY_BREAKDANCE: 27,
};

export function celebrationNumberToId(num: number): string {
  const clamped = Math.max(1, Math.min(100, Math.round(num || 1)));
  return `CEL_${String(clamped).padStart(3, '0')}`;
}

export function resolveCelebrationNumber(idOrNum: string | number): number {
  if (typeof idOrNum === 'number') {
    return Math.max(1, Math.min(100, Math.round(idOrNum)));
  }
  const str = String(idOrNum || 'CEL_001').trim();
  if (LEGACY_ID_TO_NUMBER[str]) {
    return LEGACY_ID_TO_NUMBER[str];
  }
  const match = str.match(/(\d+)/);
  if (match) {
    const parsed = parseInt(match[1], 10);
    if (Number.isFinite(parsed)) {
      return Math.max(1, Math.min(100, parsed));
    }
  }
  return 1;
}

export const STICKMAN_100_CELEBRATIONS: StickmanCelebration100Spec[] =
  RAW_100_CELEBRATIONS.map((r) => ({
    id: celebrationNumberToId(r.num),
    number: r.num,
    name: r.name,
    shortName: r.short,
    badge: r.badge,
    category: r.cat,
    description: r.desc,
    choreographyTag: r.tag,
  }));

export function getCelebration100Spec(
  idOrNum: string | number,
): StickmanCelebration100Spec {
  const num = resolveCelebrationNumber(idOrNum);
  return (
    STICKMAN_100_CELEBRATIONS[num - 1] || STICKMAN_100_CELEBRATIONS[0]
  );
}

/**
 * Helper to draw a multi-jointed kinematic Cel-Shaded Stickman on a 2D Canvas.
 * Every joint (head, neck, hip, left/right elbows, hands, knees, feet) is calculated
 * dynamically from `t` (continuous 60 FPS clock in seconds) so the stickmen NEVER freeze!
 */
interface StickmanJointPose {
  x: number;
  y: number;
  jumpY: number;
  rotation: number; // radians around body center
  torsoLean: number; // radians
  headBobX: number;
  headBobY: number;
  lShoulderAngle: number;
  lElbowAngle: number;
  rShoulderAngle: number;
  rElbowAngle: number;
  lHipAngle: number;
  lKneeAngle: number;
  rHipAngle: number;
  rKneeAngle: number;
  skinColor: string;
  shirtPrimary: string;
  shirtSecondary: string;
  shortsColor?: string;
  isStarScorer?: boolean;
  numberLabel?: string;
}

export interface CelebrationStickmanKitConfig {
  countryCode?: string;
  kitVariant?: 'HOME' | 'AWAY';
  primaryColor: string;
  secondaryColor: string;
  shortsColor?: string;
  shirtNumber?: string | number;
  isStarScorer?: boolean;
  jukeboxDanceMode?: boolean;
}

export interface JukeboxSongCelebrationAssignment {
  trackIndex: number; // 0..19 (Song #1..#20)
  homePrimaryId: number;
  homeSecondaryId: number;
  homeBonusDropId: number | null;
  awayPrimaryId: number;
  awaySecondaryId: number;
  awayBonusDropId: number | null;
}

export interface Jukebox50v50CelebrationPartition {
  seedId: number;
  homeCelebrationPool: number[]; // 50 unique Goal Celebration IDs exclusively for Home Team
  awayCelebrationPool: number[]; // 50 remaining unique Goal Celebration IDs exclusively for Opponent Team
  songAssignments: JukeboxSongCelebrationAssignment[]; // 20 non-overlapping per-song celebration sets
}

/**
 * Randomly partitions all 100 Goal Celebrations (1..100) via Fisher-Yates shuffle into two strictly
 * disjoint 50-celebration pools (`homeCelebrationPool[50]` & `awayCelebrationPool[50]`, zero overlap),
 * then deals distinct, non-overlapping celebrations to each of the 20 Jukebox songs (`0..19`).
 */
export function generateJukebox50v50Partition(): Jukebox50v50CelebrationPartition {
  const all100 = Array.from({length: 100}, (_, idx) => idx + 1);
  // True Fisher-Yates shuffle on [1, 2, ..., 100]
  for (let i = all100.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = all100[i];
    all100[i] = all100[j];
    all100[j] = tmp;
  }

  const homeCelebrationPool = all100.slice(0, 50);
  const awayCelebrationPool = all100.slice(50, 100);

  const songAssignments: JukeboxSongCelebrationAssignment[] = Array.from(
    {length: 20},
    (_, trackIndex) => ({
      trackIndex,
      homePrimaryId: homeCelebrationPool[trackIndex * 2],
      homeSecondaryId: homeCelebrationPool[trackIndex * 2 + 1],
      homeBonusDropId:
        trackIndex < 10 ? homeCelebrationPool[40 + trackIndex] : null,
      awayPrimaryId: awayCelebrationPool[trackIndex * 2],
      awaySecondaryId: awayCelebrationPool[trackIndex * 2 + 1],
      awayBonusDropId:
        trackIndex < 10 ? awayCelebrationPool[40 + trackIndex] : null,
    }),
  );

  return {
    seedId: Math.floor(Math.random() * 1000000),
    homeCelebrationPool,
    awayCelebrationPool,
    songAssignments,
  };
}

function drawKinematicStickman(
  ctx: CanvasRenderingContext2D,
  pose: StickmanJointPose,
  scale = 1,
  groundBaselineY?: number,
) {
  // ==========================================================================
  // STRICT BIOMECHANICAL & GROUND-GRAVITY PHYSICS FILTER (g = 9.8 m/s²)
  // 1. Parabolic Jump Clamping & Ground Baseline Contact:
  //    Stickmen NEVER float or levitate; jumpY is strictly <= 0 (upward arc)
  //    and feet/knees/hips remain anchored to the grass plane `groundBaselineY`.
  // 2. Connected Fixed Bone Lengths & Natural Human Joint Angle Clamping.
  // ==========================================================================
  const clampedJumpY = Math.max(-42, Math.min(0, pose.jumpY || 0));
  const clampedTorsoLean = Math.max(-0.78, Math.min(0.85, pose.torsoLean || 0));
  const clampedY =
    groundBaselineY !== undefined
      ? Math.min(groundBaselineY + 12, Math.max(groundBaselineY - 40, pose.y))
      : pose.y;

  ctx.save();
  ctx.translate(pose.x, clampedY + clampedJumpY);

  // Ground shadow directly on the turf plane (scales in radius & opacity with jump height)
  const heightAboveTurf = Math.abs(clampedJumpY);
  const shadowScale = Math.max(0.32, 1 - heightAboveTurf / 54);
  const shadowAlpha = Math.max(0.18, 0.48 - heightAboveTurf / 110);
  const shadowLocalY =
    groundBaselineY !== undefined
      ? groundBaselineY - (clampedY + clampedJumpY) + 4
      : 24 * scale - clampedJumpY;
  ctx.fillStyle = `rgba(2, 6, 23, ${shadowAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(
    0,
    shadowLocalY,
    Math.max(2, 13.5 * scale * shadowScale),
    Math.max(1.5, 4.2 * scale * shadowScale),
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();

  ctx.rotate(pose.rotation);
  ctx.scale(scale, scale);

  // Connected Anatomical Joints & Fixed Bone Lengths
  const hipX = 0;
  const hipY = 6;
  const torsoLen = 18;
  const neckX = Math.sin(clampedTorsoLean) * torsoLen;
  const neckY = hipY - Math.cos(clampedTorsoLean) * torsoLen;

  const upperArmLen = 10.5;
  const foreArmLen = 10;
  const thighLen = 11;
  const shinLen = 11;

  const lElbowX = neckX - 5 + Math.cos(pose.lShoulderAngle) * upperArmLen;
  const lElbowY = neckY + 2 + Math.sin(pose.lShoulderAngle) * upperArmLen;
  const lHandX = lElbowX + Math.cos(pose.lElbowAngle) * foreArmLen;
  const lHandY = lElbowY + Math.sin(pose.lElbowAngle) * foreArmLen;

  const rElbowX = neckX + 5 + Math.cos(pose.rShoulderAngle) * upperArmLen;
  const rElbowY = neckY + 2 + Math.sin(pose.rShoulderAngle) * upperArmLen;
  const rHandX = rElbowX + Math.cos(pose.rElbowAngle) * foreArmLen;
  const rHandY = rElbowY + Math.sin(pose.rElbowAngle) * foreArmLen;

  const lKneeX = hipX - 3.5 + Math.cos(pose.lHipAngle) * thighLen;
  const lKneeY = hipY + Math.sin(pose.lHipAngle) * thighLen;
  const lFootX = lKneeX + Math.cos(pose.lKneeAngle) * shinLen;
  const lFootY = lKneeY + Math.sin(pose.lKneeAngle) * shinLen;

  const rKneeX = hipX + 3.5 + Math.cos(pose.rHipAngle) * thighLen;
  const rKneeY = hipY + Math.sin(pose.rHipAngle) * thighLen;
  const rFootX = rKneeX + Math.cos(pose.rKneeAngle) * shinLen;
  const rFootY = rKneeY + Math.sin(pose.rKneeAngle) * shinLen;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Draw Cel-Shaded Limbs helper (outer dark ink + inner colored stroke)
  const strokeLimb = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    x3: number,
    y3: number,
    innerColor: string,
    width = 3.8,
  ) => {
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = width + 2.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.stroke();

    ctx.strokeStyle = innerColor;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.stroke();
  };

  // Legs
  strokeLimb(hipX - 3.5, hipY, lKneeX, lKneeY, lFootX, lFootY, '#f8fafc', 3.8);
  strokeLimb(hipX + 3.5, hipY, rKneeX, rKneeY, rFootX, rFootY, '#e2e8f0', 3.8);

  if (pose.shortsColor) {
    ctx.strokeStyle = pose.shortsColor;
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(hipX - 3.5, hipY);
    ctx.lineTo((hipX - 3.5 + lKneeX) * 0.5, (hipY + lKneeY) * 0.5);
    ctx.moveTo(hipX + 3.5, hipY);
    ctx.lineTo((hipX + 3.5 + rKneeX) * 0.5, (hipY + rKneeY) * 0.5);
    ctx.stroke();
  }

  // Football Boots
  ctx.fillStyle = pose.isStarScorer ? '#fbbf24' : pose.shirtSecondary;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(lFootX, lFootY, 3, 0, Math.PI * 2);
  ctx.arc(rFootX, rFootY, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Left Arm
  strokeLimb(
    neckX - 5,
    neckY + 2,
    lElbowX,
    lElbowY,
    lHandX,
    lHandY,
    pose.shirtPrimary,
    3.5,
  );

  // Torso Jersey (Tilted with clampedTorsoLean)
  ctx.save();
  ctx.translate((hipX + neckX) * 0.5, (hipY + neckY) * 0.5);
  ctx.rotate(clampedTorsoLean);
  ctx.fillStyle = pose.shirtPrimary;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-7.5, -10, 15, 19, 4);
  ctx.fill();
  ctx.stroke();

  // Secondary Jersey Stripe
  ctx.fillStyle = pose.shirtSecondary;
  ctx.fillRect(-2.5, -9, 5, 17);

  // Shirt Number
  if (pose.numberLabel) {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 2;
    ctx.font = '900 8px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(pose.numberLabel, 0, 0);
    ctx.fillText(pose.numberLabel, 0, 0);
  }
  ctx.restore();

  // Right Arm
  strokeLimb(
    neckX + 5,
    neckY + 2,
    rElbowX,
    rElbowY,
    rHandX,
    rHandY,
    pose.shirtPrimary,
    3.5,
  );

  // Hands
  ctx.fillStyle = pose.skinColor;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(lHandX, lHandY, 2.5, 0, Math.PI * 2);
  ctx.arc(rHandX, rHandY, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  const hx = neckX + pose.headBobX;
  const hy = neckY - 8 + pose.headBobY;
  ctx.fillStyle = pose.skinColor;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(hx, hy, 7.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Joyful Eyes & Smile
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(hx - 2.4, hy - 1.2, 1.1, 0, Math.PI * 2);
  ctx.arc(hx + 2.4, hy - 1.2, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(hx, hy + 1.2, 2.6, 0.1, Math.PI - 0.1);
  ctx.stroke();

  ctx.restore();
}

/**
 * 60 FPS Grounded Biomechanical Canvas Renderer for ALL 100 Authentic Real-Life Football Goal Celebrations (#1..#100).
 * Every stickman obeys earth gravity (g = 9.8 m/s² parabolic jump arcs), connected anatomical joint limits,
 * and firm turf contact on `turfY` (`groundY`), using only authentic stadium pitch props
 * (match ball, corner flag, broadcast camera, perimeter LED ad-board, captain's armband, and Head Coach).
 */
export function drawStickmanCelebrationCanvas100(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  celebrationIdOrNum: string | number,
  primaryColor: string,
  secondaryColor: string,
  awayColor: string,
  clubFlag: string,
  clubName: string,
  scorerName: string,
  animTime: number,
) {
  const num = resolveCelebrationNumber(celebrationIdOrNum);
  const spec = getCelebration100Spec(num);
  const t = animTime;

  ctx.clearRect(0, 0, width, height);

  // 1. Stadium Night Sky & Animated Floodlight Beams
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#020617');
  skyGrad.addColorStop(0.68, '#0f172a');
  skyGrad.addColorStop(1, '#064e3b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Sweeping Stadium Spotlights
  for (let s = 0; s < 3; s++) {
    const beamX = width * (0.2 + s * 0.3) + Math.sin(t * 2.2 + s * 1.9) * 55;
    ctx.save();
    ctx.globalAlpha = 0.11;
    ctx.fillStyle = s % 2 === 0 ? primaryColor : '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(beamX, 0);
    ctx.lineTo(beamX - 75, height);
    ctx.lineTo(beamX + 75, height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Cheering Background Crowd Silhouette Bouncing in the Stands
  const turfY = height * 0.68;
  for (let cx = 14; cx < width; cx += 20) {
    const idx = Math.floor(cx / 20);
    const bounce = Math.abs(Math.sin(t * 6.5 + idx * 0.9)) * 4.5;
    ctx.fillStyle =
      idx % 3 === 0 ? primaryColor : idx % 3 === 1 ? secondaryColor : '#334155';
    ctx.beginPath();
    ctx.arc(cx, turfY - 8 - bounce, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Emerald Pitch Turf & Crisp White Touchline (Ground Baseline = turfY)
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, turfY, width, height - turfY);
  ctx.fillStyle = '#16a34a';
  for (let sx = 0; sx < width; sx += 56) {
    ctx.fillRect(sx, turfY, 28, height - turfY);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.86)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, turfY + 2);
  ctx.lineTo(width, turfY + 2);
  ctx.stroke();

  // Animated Fluttering Corner Flag on Right (Always intact and respected!)
  const flagX = width - 48;
  const flagWave = Math.sin(t * 9) * 5;
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(flagX, turfY + 6);
  ctx.lineTo(flagX, turfY - 38);
  ctx.stroke();
  ctx.fillStyle = primaryColor;
  ctx.beginPath();
  ctx.moveTo(flagX, turfY - 38);
  ctx.lineTo(flagX + 18, turfY - 32 + flagWave * 0.4);
  ctx.lineTo(flagX, turfY - 25);
  ctx.closePath();
  ctx.fill();

  // 3. Stadium Confetti Particles
  const confettiColors = [
    primaryColor,
    secondaryColor,
    '#fbbf24',
    '#38bdf8',
    '#ffffff',
  ];
  for (let p = 0; p < 18; p++) {
    const px = ((p * 47 + t * (24 + (p % 5) * 7)) % (width - 20)) + 10;
    const py = ((p * 31 + t * (30 + (p % 4) * 10)) % (turfY - 12)) + 6;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * 4 + p);
    ctx.fillStyle = confettiColors[p % confettiColors.length];
    ctx.fillRect(-2.5, -1.2, 5, 2.4);
    ctx.restore();
  }

  // 4. Grounded Biomechanical Stickman Engine (#1..#100)
  const centerX = width * 0.5;
  const baseY = turfY - 14; // Standing hip origin where boots touch turfY + 6
  const skins = ['#fde68a', '#fcd34d', '#fdba74', '#d97706', '#f59e0b'];

  // Parabolic gravity jump helper (g = 9.8 m/s² arc: 0 at takeoff & landing, peak at phase 0.5)
  const parabolicJump = (cyclePhase: number, maxHeightPx: number): number => {
    const p = ((cyclePhase % 1) + 1) % 1;
    if (p > 0.65) return 0; // Grounded recovery phase between jumps
    const norm = p / 0.65;
    return -Math.min(40, maxHeightPx) * Math.sin(norm * Math.PI);
  };

  const makeDefaultPose = (
    idx: number,
    x: number,
    y = baseY,
  ): StickmanJointPose => ({
    x,
    y,
    jumpY: 0,
    rotation: 0,
    torsoLean: 0,
    headBobX: Math.sin(t * 7 + idx) * 1.2,
    headBobY: Math.cos(t * 7 + idx) * 1.0,
    lShoulderAngle: Math.PI * 0.72,
    lElbowAngle: Math.PI * 0.5,
    rShoulderAngle: Math.PI * 0.28,
    rElbowAngle: Math.PI * 0.5,
    lHipAngle: Math.PI * 0.57,
    lKneeAngle: Math.PI * 0.5,
    rHipAngle: Math.PI * 0.43,
    rKneeAngle: Math.PI * 0.5,
    skinColor: skins[idx % skins.length],
    shirtPrimary: primaryColor,
    shirtSecondary: secondaryColor,
    isStarScorer: idx === 0,
    numberLabel:
      idx === 0 ? '9' : idx === 1 ? '10' : idx === 2 ? '7' : idx === 3 ? '8' : '11',
  });

  const drawGroundedPlayer = (pose: StickmanJointPose, scale = 1.06) => {
    // Enlarge stickman preview figures (1.62x scale anchored at turf baseline while compressing X spread to stay safely inside canvas bounds)
    const compressedX = centerX + (pose.x - centerX) * 0.72;
    const scaledPose: StickmanJointPose = {
      ...pose,
      x: Math.max(46, Math.min(width - 46, compressedX)),
    };
    ctx.save();
    ctx.translate(scaledPose.x, turfY);
    ctx.scale(1.62, 1.62);
    ctx.translate(-scaledPose.x, -turfY);
    drawKinematicStickman(ctx, scaledPose, scale, baseY);
    ctx.restore();
  };

  // Helper to draw a realistic match football on the pitch
  const drawPitchBall = (bx: number, by: number, r = 6.5) => {
    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 23, 0.4)';
    ctx.beginPath();
    ctx.ellipse(bx, turfY + 3, r * 0.9, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(bx - 1.5, by - 1, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Helper to draw grass blade spray during turf knee-slides
  const drawTurfSpray = (sx: number) => {
    ctx.save();
    ctx.fillStyle = '#22c55e';
    for (let g = 0; g < 4; g++) {
      const gx = sx - 12 - g * 6;
      const gy = turfY - 2 - ((t * 24 + g * 4) % 9);
      ctx.fillRect(gx, gy, 3, 2);
    }
    ctx.restore();
  };

  // ================= #1–#20: ICONIC STRIKER & SOLO SIGNATURE CELEBRATIONS =================
  if (num >= 1 && num <= 20) {
    switch (num) {
      case 1: {
        // #1 Classic Double-Knee Turf Slide & Fist Pump
        const slideX = centerX - 30 + Math.sin(t * 2.4) * 45;
        const p = makeDefaultPose(0, slideX, baseY + 7);
        p.torsoLean = -0.34;
        p.lHipAngle = 0.75;
        p.lKneeAngle = 2.6;
        p.rHipAngle = 0.6;
        p.rKneeAngle = 2.5;
        p.lShoulderAngle = -2.1 + Math.sin(t * 10) * 0.25;
        p.lElbowAngle = -1.8;
        p.rShoulderAngle = -1.0 - Math.sin(t * 10) * 0.25;
        p.rElbowAngle = -1.3;
        drawGroundedPlayer(p, 1.08);
        drawTurfSpray(slideX);
        [-125, 115].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lHipAngle = 1.5 + Math.sin(t * 9 + idx) * 0.45;
          mate.rHipAngle = 1.5 - Math.sin(t * 9 + idx) * 0.45;
          mate.lShoulderAngle = -2.0;
          mate.rShoulderAngle = -1.1;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 2: {
        // #2 Power Run & 180 Mid-Air Pirouette Landing ("Siuuu" Jump)
        [-95, 0, 95].forEach((ox, idx) => {
          const cycle = (t * 0.85 + idx * 0.08) % 1;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.jumpY = parabolicJump(cycle, 36);
          if (p.jumpY < -2) {
            p.torsoLean = Math.sin(cycle * Math.PI * 2) * 0.22;
            p.lShoulderAngle = -2.1;
            p.lElbowAngle = -1.8;
            p.rShoulderAngle = -1.0;
            p.rElbowAngle = -1.3;
            p.lHipAngle = 1.75;
            p.lKneeAngle = 2.15;
            p.rHipAngle = 1.35;
            p.rKneeAngle = 1.95;
          } else {
            // Wide planted two-foot power landing with arms swept down
            p.lShoulderAngle = 2.35;
            p.lElbowAngle = 2.45;
            p.rShoulderAngle = 0.78;
            p.rElbowAngle = 0.68;
            p.lHipAngle = 2.12;
            p.lKneeAngle = 2.05;
            p.rHipAngle = 1.02;
            p.rKneeAngle = 1.08;
          }
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 3: {
        // #3 Cross-Arms "Cold / Ice in the Veins" Shiver
        [-95, 0, 95].forEach((ox, idx) => {
          const shiver = Math.sin(t * 24) * 1.4;
          const p = makeDefaultPose(idx, centerX + ox + shiver, baseY);
          p.lShoulderAngle = 0.45;
          p.lElbowAngle = -0.35;
          p.rShoulderAngle = 2.68;
          p.rElbowAngle = 3.48;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 4: {
        // #4 Finger-to-Lips "Calma / Shush the Away Stand" Jog
        const jogX = centerX + Math.sin(t * 2.2) * 40;
        const p = makeDefaultPose(0, jogX, baseY);
        const stride = Math.sin(t * 9) * 0.45;
        p.lHipAngle = 1.57 + stride;
        p.rHipAngle = 1.57 - stride;
        p.rShoulderAngle = -0.9;
        p.rElbowAngle = -2.35; // index finger to lips
        p.lShoulderAngle = 0.65;
        p.lElbowAngle = 0.8 + Math.sin(t * 7) * 0.25; // "calma" palm pressing down
        drawGroundedPlayer(p, 1.08);
        [-115, 115].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.0);
        });
        break;
      }
      case 5: {
        // #5 Point-to-the-Sky Twin Index Tribute
        [-95, 0, 95].forEach((ox, idx) => {
          const walk = Math.sin(t * 5 + idx) * 0.3;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.headBobY = -2.2;
          p.lShoulderAngle = -1.72;
          p.lElbowAngle = -1.62;
          p.rShoulderAngle = -1.42;
          p.rElbowAngle = -1.52;
          p.lHipAngle = 1.57 + walk;
          p.rHipAngle = 1.57 - walk;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 6: {
        // #6 Archer Bow-and-Arrow Aim at the Corner Stand
        const archer = makeDefaultPose(0, centerX - 25, baseY + 6);
        archer.lHipAngle = 0.3;
        archer.lKneeAngle = 1.55;
        archer.rHipAngle = 2.08;
        archer.rKneeAngle = 2.55;
        archer.rShoulderAngle = -0.22;
        archer.rElbowAngle = -0.22;
        const pull = (t * 1.4) % 1;
        archer.lShoulderAngle = -0.35;
        archer.lElbowAngle = pull < 0.72 ? -2.55 : -0.45;
        drawGroundedPlayer(archer, 1.08);
        [-115, 95].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 7: {
        // #7 Heart-Hands Symbol to the Family Box
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = 0.55;
          p.lElbowAngle = -0.55;
          p.rShoulderAngle = 2.58;
          p.rElbowAngle = 3.68;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 8: {
        // #8 Ear-Cup "I Can't Hear You" Stand Pose
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = Math.sin(t * 3.5 + idx) * 0.16;
          p.lShoulderAngle = -2.25;
          p.lElbowAngle = -0.85;
          p.rShoulderAngle = -0.88;
          p.rElbowAngle = -2.28;
          p.lHipAngle = 1.95;
          p.rHipAngle = 1.18;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 9: {
        // #9 Kiss the Club Crest on the Jersey
        [-95, 0, 95].forEach((ox, idx) => {
          const bow = Math.sin(t * 4 + idx) > 0 ? 0.18 : 0.05;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = bow;
          p.headBobY = 2.5;
          p.lShoulderAngle = 0.65;
          p.lElbowAngle = -0.85;
          p.rShoulderAngle = 2.45;
          p.rElbowAngle = 3.95;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 10: {
        // #10 Wristwatch "My Hour / Clutch Time" Tap
        [-95, 0, 95].forEach((ox, idx) => {
          const tap = Math.abs(Math.sin(t * 12)) * 0.4;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = 0.35;
          p.lElbowAngle = 0.1;
          p.rShoulderAngle = 1.8;
          p.rElbowAngle = 2.5 - tap;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 11: {
        // #11 Finger-Goggles "Eye Mask" Peer
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = Math.sin(t * 4.5 + idx) * 0.18;
          p.lShoulderAngle = -1.2;
          p.lElbowAngle = -2.2;
          p.rShoulderAngle = -1.9;
          p.rElbowAngle = -0.9;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 12: {
        // #12 Telephone "Call Me" Hand-to-Ear Jog
        [-95, 0, 95].forEach((ox, idx) => {
          const jog = Math.sin(t * 8 + idx) * 0.4;
          const p = makeDefaultPose(idx, centerX + ox + Math.sin(t * 2.5) * 16, baseY);
          p.rShoulderAngle = -1.1;
          p.rElbowAngle = -2.45;
          p.lShoulderAngle = 0.8 + Math.sin(t * 7) * 0.25;
          p.lElbowAngle = 0.4;
          p.lHipAngle = 1.57 + jog;
          p.rHipAngle = 1.57 - jog;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 13: {
        // #13 Zen Cross-Legged Turf Sit (Firmly seated on the grass pitch—never levitating!)
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY + 10);
          p.jumpY = 0; // Strictly grounded on the turf!
          p.lHipAngle = 0.38;
          p.lKneeAngle = 2.62;
          p.rHipAngle = 2.76;
          p.rKneeAngle = 0.52;
          p.lShoulderAngle = 0.82;
          p.lElbowAngle = 0.45;
          p.rShoulderAngle = 2.32;
          p.rElbowAngle = 2.68;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 14: {
        // #14 Sliding One-Knee Fist Uppercut
        const sx = centerX - 20 + Math.sin(t * 2.5) * 38;
        const p = makeDefaultPose(0, sx, baseY + 6);
        p.torsoLean = -0.18;
        p.lHipAngle = 0.35;
        p.lKneeAngle = 1.62;
        p.rHipAngle = 2.15;
        p.rKneeAngle = 2.6;
        p.rShoulderAngle = -1.45 + Math.sin(t * 11) * 0.35;
        p.rElbowAngle = -1.65;
        p.lShoulderAngle = 2.2;
        drawGroundedPlayer(p, 1.08);
        drawTurfSpray(sx);
        [-120, 105].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 15: {
        // #15 Airplane Wide-Wings Touchline Sprint
        [-100, 0, 100].forEach((ox, idx) => {
          const bank = Math.sin(t * 5 + idx) * 0.32;
          const stride = Math.sin(t * 12 + idx) * 0.65;
          const p = makeDefaultPose(idx, centerX + ox + Math.sin(t * 2.8) * 24, baseY);
          p.torsoLean = 0.22;
          p.lShoulderAngle = Math.PI + bank;
          p.lElbowAngle = Math.PI + bank;
          p.rShoulderAngle = bank;
          p.rElbowAngle = bank;
          p.lHipAngle = 1.57 + stride;
          p.rHipAngle = 1.57 - stride;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 16: {
        // #16 Machine-Gun Finger-Point Knee Drop
        [-95, 0, 95].forEach((ox, idx) => {
          const aim = Math.sin(t * 14) * 0.15;
          const p = makeDefaultPose(idx, centerX + ox, baseY + 6);
          p.lHipAngle = 0.3;
          p.lKneeAngle = 1.55;
          p.rHipAngle = 2.1;
          p.rKneeAngle = 2.55;
          p.lShoulderAngle = -0.25 + aim;
          p.lElbowAngle = -0.15 + aim;
          p.rShoulderAngle = -0.1 + aim;
          p.rElbowAngle = -0.1 + aim;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 17: {
        // #17 Salute the Captain & Crowd
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.rShoulderAngle = -0.95;
          p.rElbowAngle = -2.48; // crisp brow salute
          p.lShoulderAngle = 1.57;
          p.lElbowAngle = 1.57;
          p.lHipAngle = 1.62;
          p.rHipAngle = 1.52;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 18: {
        // #18 Flexing Biceps Power Stance
        [-95, 0, 95].forEach((ox, idx) => {
          const flex = Math.sin(t * 8 + idx) * 0.12;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = Math.PI - 0.15;
          p.lElbowAngle = -1.45 + flex;
          p.rShoulderAngle = 0.15;
          p.rElbowAngle = -1.68 - flex;
          p.lHipAngle = 2.02;
          p.rHipAngle = 1.12;
          drawGroundedPlayer(p, 1.09);
        });
        break;
      }
      case 19: {
        // #19 Kiss the Wrist & Point to Name on Back
        [-95, 0, 95].forEach((ox, idx) => {
          const phase = (t * 1.4 + idx * 0.2) % 2;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          if (phase < 1) {
            p.rShoulderAngle = -0.8;
            p.rElbowAngle = -2.35; // kissing wrist
          } else {
            p.lShoulderAngle = -2.15;
            p.lElbowAngle = -0.9; // thumbs pointing over shoulders at jersey name
            p.rShoulderAngle = -0.95;
            p.rElbowAngle = -2.2;
          }
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 20:
      default: {
        // #20 Diving Chest-Slide on Wet Grass
        const gx = centerX - 15 + Math.sin(t * 2.5) * 42;
        const p = makeDefaultPose(0, gx, baseY + 12);
        p.rotation = Math.PI * 0.44;
        p.lShoulderAngle = 2.3;
        p.rShoulderAngle = 2.1;
        p.lHipAngle = 1.58;
        p.rHipAngle = 1.52;
        drawGroundedPlayer(p, 1.05);
        drawTurfSpray(gx);
        [-125, 115].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
    }
  }
  // ================= #21–#40: ACROBATICS & ATHLETIC PITCH MOVES (REALISTICALLY GROUNDED) =================
  else if (num >= 21 && num <= 40) {
    switch (num) {
      case 21:
      case 24:
      case 25: {
        // #21 Round-Off Back-Tuck / #24 Front Handspring / #25 Side-Flip (Parabolic arc + cushioned knee-bend landing!)
        [-95, 0, 95].forEach((ox, idx) => {
          const cycle = (t * 0.9 + idx * 0.15) % 1;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.jumpY = parabolicJump(cycle, 34);
          if (p.jumpY < -2) {
            const norm = cycle / 0.65;
            const dir = num === 24 ? 1 : -1;
            p.rotation = dir * norm * Math.PI * 2;
            p.lHipAngle = 0.85;
            p.lKneeAngle = 2.3;
            p.rHipAngle = 0.75;
            p.rKneeAngle = 2.2;
          } else {
            p.rotation = 0;
            p.lShoulderAngle = -2.1;
            p.rShoulderAngle = -1.0;
            p.lHipAngle = 1.95;
            p.rHipAngle = 1.18;
          }
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 22: {
        // #22 Cartwheel into Knee-Slide Combo
        const cycle = (t * 0.8) % 1;
        const px = centerX - 50 + cycle * 100;
        const p = makeDefaultPose(0, px, cycle < 0.55 ? baseY : baseY + 6);
        if (cycle < 0.55) {
          p.rotation = (cycle / 0.55) * Math.PI * 2;
          p.lShoulderAngle = -2.35;
          p.rShoulderAngle = -0.78;
          p.lHipAngle = 2.35;
          p.rHipAngle = 0.78;
        } else {
          p.rotation = 0;
          p.torsoLean = -0.28;
          p.lHipAngle = 0.7;
          p.lKneeAngle = 2.55;
          p.rHipAngle = 0.55;
          p.rKneeAngle = 2.45;
          p.lShoulderAngle = -2.1;
          p.rShoulderAngle = -1.0;
          drawTurfSpray(px);
        }
        drawGroundedPlayer(p, 1.07);
        [-125, 115].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          drawGroundedPlayer(mate, 1.0);
        });
        break;
      }
      case 23: {
        // #23 Scissor-Jump Fist Punch at Corner Flag
        const p = makeDefaultPose(0, flagX - 38, baseY);
        const cycle = (t * 1.1) % 1;
        p.jumpY = parabolicJump(cycle, 28);
        p.rShoulderAngle = -1.45;
        p.rElbowAngle = -1.55;
        p.lHipAngle = p.jumpY < -3 ? 0.55 : 1.75;
        p.rHipAngle = p.jumpY < -3 ? 2.35 : 1.38;
        drawGroundedPlayer(p, 1.08);
        [-110, -35].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 26: {
        // #26 The Robot Lock-and-Pop Dance
        const step = Math.floor(t * 4.5) % 4;
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = step < 2 ? 0 : -Math.PI / 2;
          p.lElbowAngle = step % 2 === 0 ? -Math.PI / 2 : 0;
          p.rShoulderAngle = step < 2 ? Math.PI : -Math.PI / 2;
          p.rElbowAngle = step % 2 === 1 ? -Math.PI / 2 : Math.PI;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 27: {
        // #27 Breakdance Top-Rock & Freeze on Turf
        const freeze = (t * 0.9) % 2 > 1.1;
        const bboy = makeDefaultPose(0, centerX, freeze ? baseY + 8 : baseY);
        if (freeze) {
          bboy.torsoLean = 0.65;
          bboy.rShoulderAngle = 1.55;
          bboy.lShoulderAngle = -2.1;
          bboy.lHipAngle = 2.3;
          bboy.rHipAngle = 0.7;
        } else {
          const rock = Math.sin(t * 10) * 0.45;
          bboy.lShoulderAngle = 0.6 + rock;
          bboy.rShoulderAngle = 2.5 - rock;
          bboy.lHipAngle = 1.57 + rock;
          bboy.rHipAngle = 1.57 - rock;
        }
        drawGroundedPlayer(bboy, 1.08);
        [-105, 105].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.0;
          mate.rShoulderAngle = -1.1;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 28: {
        // #28 Heel-Click Mid-Air Joy Leap
        [-95, 0, 95].forEach((ox, idx) => {
          const cycle = (t * 1.1 + idx * 0.2) % 1;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.jumpY = parabolicJump(cycle, 26);
          if (p.jumpY < -4) {
            p.lHipAngle = 1.25;
            p.lKneeAngle = 1.45;
            p.rHipAngle = 1.15;
            p.rKneeAngle = 1.35; // boots clicking together in mid-air
            p.lShoulderAngle = -2.2;
            p.rShoulderAngle = -0.9;
          }
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 29: {
        // #29 Sprint & Hurdle Leap Over Advertising Board
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 2;
        ctx.fillRect(centerX - 36, turfY - 12, 72, 14);
        ctx.strokeRect(centerX - 36, turfY - 12, 72, 14);
        const cycle = (t * 0.85) % 1;
        const hx = centerX - 95 + cycle * 190;
        const p = makeDefaultPose(0, hx, baseY);
        const nearBoard = Math.abs(hx - centerX) < 42;
        p.jumpY = nearBoard ? -26 * Math.cos(((hx - centerX) / 42) * (Math.PI / 2)) : 0;
        p.lHipAngle = nearBoard ? 0.55 : 1.57 + Math.sin(t * 12) * 0.6;
        p.rHipAngle = nearBoard ? 2.35 : 1.57 - Math.sin(t * 12) * 0.6;
        drawGroundedPlayer(p, 1.08);
        break;
      }
      case 30: {
        // #30 Backward Jog & Double Thumbs-Up
        [-95, 0, 95].forEach((ox, idx) => {
          const jog = Math.sin(t * 8 + idx) * 0.38;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = -0.65;
          p.lElbowAngle = -1.45;
          p.rShoulderAngle = -2.48;
          p.rElbowAngle = -1.68;
          p.lHipAngle = 1.57 + jog;
          p.rHipAngle = 1.57 - jog;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 31: {
        // #31 One-Legged Balance "Crane Pose" Kick
        [-95, 0, 95].forEach((ox, idx) => {
          const kick = Math.sin(t * 6 + idx) > 0.35;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = -2.4;
          p.rShoulderAngle = -0.75;
          p.lHipAngle = 1.57;
          p.lKneeAngle = 1.57;
          p.rHipAngle = kick ? 0.25 : 0.55;
          p.rKneeAngle = kick ? 0.2 : 2.1;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 32: {
        // #32 Push-Up Set on the Penalty Spot
        const push = Math.sin(t * 9) * 4;
        const p = makeDefaultPose(0, centerX - 15, baseY + 11 + push * 0.4);
        p.rotation = Math.PI * 0.44;
        p.lShoulderAngle = 1.45;
        p.rShoulderAngle = 1.55;
        drawGroundedPlayer(p, 1.06);
        [-110, 95].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.rShoulderAngle = -1.4 + Math.sin(t * 9) * 0.3;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 33: {
        // #33 Moonwalk Glide Along the 18-Yard Line
        [-95, 0, 95].forEach((ox, idx) => {
          const glideX = centerX + ox - ((t * 28) % 44) + 22;
          const stride = Math.sin(t * 9 + idx) * 0.42;
          const p = makeDefaultPose(idx, glideX, baseY);
          p.torsoLean = 0.14;
          p.lHipAngle = 1.57 + stride;
          p.rHipAngle = 1.57 - stride;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 34: {
        // #34 Kangaroo Two-Foot Hop with Teammate
        [-65, 65].forEach((ox, idx) => {
          const cycle = (t * 1.3 + idx * 0.1) % 1;
          const p = makeDefaultPose(idx, centerX + ox + Math.sin(t * 2) * 18, baseY);
          p.jumpY = parabolicJump(cycle, 22);
          p.lShoulderAngle = 0.55;
          p.lElbowAngle = -0.6;
          p.rShoulderAngle = 0.45;
          p.rElbowAngle = -0.5;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 35: {
        // #35 Boxer Shadow-Sparring Near Corner Flag (Respectful distance from flag!)
        const boxer = makeDefaultPose(0, flagX - 42, baseY);
        const jab = Math.sin(t * 18);
        boxer.torsoLean = 0.15;
        boxer.lShoulderAngle = jab > 0 ? -0.15 : -0.85;
        boxer.lElbowAngle = jab > 0 ? -0.1 : -0.25;
        boxer.rShoulderAngle = jab <= 0 ? -0.15 : -0.85;
        boxer.rElbowAngle = jab <= 0 ? -0.1 : -0.25;
        drawGroundedPlayer(boxer, 1.08);
        [-115, -45].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 36: {
        // #36 The "Griddy" Touchline Rhythm Walk
        [-95, 0, 95].forEach((ox, idx) => {
          const griddy = Math.sin(t * 11 + idx);
          const p = makeDefaultPose(idx, centerX + ox + Math.sin(t * 3) * 18, baseY);
          p.torsoLean = 0.18;
          p.lShoulderAngle = griddy > 0 ? -1.2 : 1.1;
          p.lElbowAngle = griddy > 0 ? -2.2 : 1.3;
          p.rShoulderAngle = griddy > 0 ? -1.9 : 2.0;
          p.rElbowAngle = griddy > 0 ? -0.9 : 1.8;
          p.lHipAngle = 1.57 + griddy * 0.48;
          p.rHipAngle = 1.57 - griddy * 0.48;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 37: {
        // #37 High-Knee Sprint & Chest-Bump Leap
        const cycle = (t * 0.95) % 1;
        const jump = parabolicJump(cycle, 26);
        const spread = jump < -4 ? 14 : 36 - cycle * 22;
        const p1 = makeDefaultPose(0, centerX - spread, baseY);
        const p2 = makeDefaultPose(1, centerX + spread, baseY);
        p1.jumpY = jump;
        p2.jumpY = jump;
        p1.torsoLean = -0.18;
        p2.torsoLean = 0.18;
        p1.lShoulderAngle = -2.1;
        p2.rShoulderAngle = -1.0;
        drawGroundedPlayer(p1, 1.08);
        drawGroundedPlayer(p2, 1.08);
        break;
      }
      case 38: {
        // #38 Split-Leap & Fist Slam to Turf
        const cycle = (t * 0.9) % 1;
        const inAir = cycle < 0.55;
        const p = makeDefaultPose(0, centerX, inAir ? baseY : baseY + 6);
        p.jumpY = inAir ? -Math.sin((cycle / 0.55) * Math.PI) * 32 : 0;
        p.torsoLean = inAir ? 0 : 0.42;
        p.rShoulderAngle = inAir ? -1.8 : 1.5;
        p.lHipAngle = inAir ? 0.65 : 0.35;
        p.rHipAngle = inAir ? 2.35 : 2.3;
        drawGroundedPlayer(p, 1.08);
        [-110, 110].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 39: {
        // #39 Matador Sidestep "Olé" Pass
        const matador = makeDefaultPose(0, centerX - 18, baseY);
        matador.torsoLean = -0.2;
        matador.rShoulderAngle = 0.25 + Math.sin(t * 6) * 0.3;
        drawGroundedPlayer(matador, 1.08);
        const runner = makeDefaultPose(1, centerX + Math.sin(t * 3.8) * 75, baseY);
        runner.lHipAngle = 1.57 + Math.sin(t * 11) * 0.55;
        runner.rHipAngle = 1.57 - Math.sin(t * 11) * 0.55;
        drawGroundedPlayer(runner, 1.04);
        break;
      }
      case 40:
      default: {
        // #40 Hand-Over-Face "Mask" Gaze
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.rShoulderAngle = -0.75;
          p.rElbowAngle = -2.42; // hand mask over lower face
          p.lShoulderAngle = 0.85;
          p.lHipAngle = 1.92;
          p.rHipAngle = 1.22;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
    }
  }
  // ================= #41–#65: CULTURAL & WORLD FOOTBALL DANCES (AUTHENTIC ON-PITCH TEAM DANCES) =================
  else if (num >= 41 && num <= 65) {
    switch (num) {
      case 41:
      case 42:
      case 43:
      case 57:
      case 60:
      case 62: {
        // #41 Samba Trio / #42 Makossa-Amapiano / #43 Cumbia / #57 Reggae / #60 Salsa / #62 Zanku
        [-95, 0, 95].forEach((ox, idx) => {
          const sway = Math.sin(t * 11 + idx * 0.7);
          const p = makeDefaultPose(idx, centerX + ox + sway * 6, baseY);
          p.torsoLean = sway * 0.24;
          p.lShoulderAngle = 0.4 + sway * 0.65;
          p.lElbowAngle = 1.35;
          p.rShoulderAngle = 2.7 - sway * 0.65;
          p.rElbowAngle = 1.75;
          p.lHipAngle = 1.57 + sway * 0.45;
          p.rHipAngle = 1.57 - sway * 0.45;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 44: {
        // #44 Vietnamese "Chiến Thắng" Circle Huddle & Star Salute
        const raise = Math.sin(t * 5) > 0;
        [-105, -35, 35, 105].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = raise ? 0 : 0.28;
          p.lShoulderAngle = raise ? -2.0 : 0.4;
          p.rShoulderAngle = raise ? -1.1 : 2.7;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 45: {
        // #45 Viking Thunder-Clap in Front of the Ultra Stand
        const clap = Math.sin(t * 5);
        [-105, -35, 35, 105].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = clap > 0.3 ? -1.75 : -2.35;
          p.lElbowAngle = clap > 0.3 ? -1.6 : -2.2;
          p.rShoulderAngle = clap > 0.3 ? -1.38 : -0.78;
          p.rElbowAngle = clap > 0.3 ? -1.52 : -0.92;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 46: {
        // #46 Japanese Respectful Synchronized Bow
        const bow = Math.sin(t * 3.5) > -0.2 ? 0.48 : 0.05;
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = bow;
          p.lShoulderAngle = 1.57;
          p.rShoulderAngle = 1.57;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 47:
      case 48: {
        // #47 Argentine Tango Two-Step / #48 Scottish Highland Hop & Arm Hook
        [-70, 70].forEach((pairX, pIdx) => {
          const step = Math.sin(t * 8 + pIdx) * 0.38;
          const p1 = makeDefaultPose(pIdx * 2, centerX + pairX - 14, baseY);
          const p2 = makeDefaultPose(pIdx * 2 + 1, centerX + pairX + 14, baseY);
          p1.rShoulderAngle = 0.2;
          p2.lShoulderAngle = 2.9;
          p1.lHipAngle = 1.57 + step;
          p2.rHipAngle = 1.57 - step;
          drawGroundedPlayer(p1, 1.05);
          drawGroundedPlayer(p2, 1.05);
        });
        break;
      }
      case 49: {
        // #49 Cossack Low Squat-Kick Dance
        [-95, 0, 95].forEach((ox, idx) => {
          const kick = Math.sin(t * 11 + idx);
          const p = makeDefaultPose(idx, centerX + ox, baseY + 8);
          p.lShoulderAngle = 0.4;
          p.lElbowAngle = 0.1;
          p.rShoulderAngle = 2.7;
          p.rElbowAngle = 3.0;
          p.lHipAngle = kick > 0 ? 2.75 : 0.65;
          p.lKneeAngle = kick > 0 ? 2.75 : 2.35;
          p.rHipAngle = kick <= 0 ? 0.35 : 2.45;
          p.rKneeAngle = kick <= 0 ? 0.35 : 0.75;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 50: {
        // #50 Haka-Inspired Power Stance & Thigh Slap
        [-95, 0, 95].forEach((ox, idx) => {
          const slap = Math.sin(t * 10);
          const p = makeDefaultPose(idx, centerX + ox, baseY + 4);
          p.lHipAngle = 2.25;
          p.lKneeAngle = 1.65;
          p.rHipAngle = 0.88;
          p.rKneeAngle = 1.48;
          p.lShoulderAngle = 0.65 + slap * 0.25;
          p.rShoulderAngle = 2.48 - slap * 0.25;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 51:
      case 55:
      case 61: {
        // #51 Mexican Zapateado / #55 Flamenco Palmas & Stomp / #61 Irish Jig Footwork
        drawPitchBall(centerX, turfY - 4);
        [-95, 0, 95].forEach((ox, idx) => {
          const tap = Math.sin(t * 16 + idx);
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = num === 55 ? -1.9 + tap * 0.2 : 1.3;
          p.rShoulderAngle = num === 55 ? -1.2 - tap * 0.2 : 1.8;
          p.lHipAngle = 1.57 + tap * 0.32;
          p.rHipAngle = 1.57 - tap * 0.32;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 52:
      case 64: {
        // #52 Indian Bhangra Two-Finger Sky Bounce / #64 Aussie Rules Finger-Spin
        [-95, 0, 95].forEach((ox, idx) => {
          const bounce = Math.sin(t * 11 + idx);
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = -2.25 + bounce * 0.3;
          p.lElbowAngle = -1.6;
          p.rShoulderAngle = -0.88 - bounce * 0.3;
          p.rElbowAngle = -1.5;
          p.lHipAngle = 1.57;
          p.rHipAngle = bounce > 0 ? 0.75 : 1.57;
          p.rKneeAngle = bounce > 0 ? 1.85 : 1.57;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 53:
      case 59:
      case 63: {
        // #53 Greek Sirtaki / #59 Arabian Victory Step / #63 Balkan Hora Linked-Shoulder Line
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(centerX - 105, baseY - 12);
        ctx.lineTo(centerX + 105, baseY - 12);
        ctx.stroke();
        [-105, -35, 35, 105].forEach((ox, idx) => {
          const kick = Math.sin(t * 8);
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = Math.PI;
          p.rShoulderAngle = 0;
          p.lHipAngle = kick > 0 ? 0.65 : 1.57;
          p.rHipAngle = kick <= 0 ? 2.48 : 1.57;
          drawGroundedPlayer(p, 1.04);
        });
        break;
      }
      case 54: {
        // #54 K-Pop Synchronized Finger-Heart Trio
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = Math.sin(t * 7) * 0.14;
          p.lShoulderAngle = -2.25;
          p.lElbowAngle = -0.85;
          p.rShoulderAngle = -0.85;
          p.rElbowAngle = -2.25;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 56: {
        // #56 Turkish Eagle-Wing Arm Spread
        [-95, 0, 95].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY + 6);
          p.lHipAngle = 0.3;
          p.lKneeAngle = 1.57;
          p.rHipAngle = 2.1;
          p.rKneeAngle = 2.55;
          p.lShoulderAngle = -2.8 + Math.sin(t * 6) * 0.15;
          p.rShoulderAngle = -0.34 - Math.sin(t * 6) * 0.15;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 58: {
        // #58 Alpine Schuhplattler Boot-Tap
        [-95, 0, 95].forEach((ox, idx) => {
          const slap = Math.sin(t * 11 + idx);
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lHipAngle = slap > 0 ? 0.45 : 1.57;
          p.lKneeAngle = slap > 0 ? 2.2 : 1.57;
          p.rHipAngle = slap <= 0 ? 2.65 : 1.57;
          p.rKneeAngle = slap <= 0 ? 0.9 : 1.57;
          p.lShoulderAngle = slap > 0 ? 1.1 : -2.0;
          p.rShoulderAngle = slap <= 0 ? 2.0 : -1.1;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
      case 65:
      default: {
        // #65 Nordic Rowing Motion Standing Trio
        [-90, 0, 90].forEach((ox, idx) => {
          const row = Math.sin(t * 6.5);
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = row * 0.32;
          p.lShoulderAngle = 0.35 + row * 0.55;
          p.rShoulderAngle = 0.35 + row * 0.55;
          drawGroundedPlayer(p, 1.06);
        });
        break;
      }
    }
  }
  // ================= #66–#85: CLASSIC MULTI-PLAYER ON-PITCH FOOTBALL SKITS (REAL STADIUM MOMENTS) =================
  else if (num >= 66 && num <= 85) {
    switch (num) {
      case 66:
      case 74: {
        // #66 The Boot-Shine on Teammate's Knee / #74 "Too Hot to Handle" Fanning the Scorer's Boot
        const scorer = makeDefaultPose(0, centerX - 18, baseY);
        scorer.rHipAngle = 0.4;
        scorer.rKneeAngle = 1.45; // boot placed on kneeling teammate's knee
        drawGroundedPlayer(scorer, 1.08);
        const helper = makeDefaultPose(1, centerX + 22, baseY + 6);
        helper.torsoLean = -0.3;
        helper.lHipAngle = 2.35;
        helper.lKneeAngle = 1.6;
        helper.lShoulderAngle = 2.4 + Math.sin(t * 20) * 0.4; // wiping / fanning boot
        drawGroundedPlayer(helper, 1.04);
        const mate2 = makeDefaultPose(2, centerX - 85, baseY);
        mate2.lShoulderAngle = -2.1;
        mate2.rShoulderAngle = -1.0;
        drawGroundedPlayer(mate2, 1.02);
        break;
      }
      case 67: {
        // #67 Rocking the "Newborn Baby" Cradle
        [-95, 0, 95].forEach((ox, idx) => {
          const rock = Math.sin(t * 7) * 0.4;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = rock * 0.28;
          p.lShoulderAngle = 0.6 + rock;
          p.lElbowAngle = 0.1 + rock;
          p.rShoulderAngle = 2.5 + rock;
          p.rElbowAngle = 3.0 + rock;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 68: {
        // #68 "Human Bowling" with the Football (Teammates fall backward onto the turf—no flying into space!)
        const cycle = (t * 0.75) % 1;
        const ballX = centerX - 110 + Math.min(1, cycle * 1.4) * 165;
        const hit = cycle > 0.65;
        const bowler = makeDefaultPose(0, centerX - 125, baseY + 2);
        bowler.torsoLean = 0.36;
        bowler.rShoulderAngle = cycle < 0.3 ? 2.1 : 0.25;
        drawGroundedPlayer(bowler, 1.06);
        drawPitchBall(ballX, turfY - 4);
        [45, 85, 125].forEach((ox, idx) => {
          const fall = hit ? Math.min(1, (cycle - 0.65) * 3.2) : 0;
          const pin = makeDefaultPose(idx + 1, centerX + ox + fall * 10, baseY + fall * 10);
          pin.rotation = fall * 1.15; // grounded backward sit/tumble onto grass
          drawGroundedPlayer(pin, 1.0);
        });
        break;
      }
      case 69: {
        // #69 "Reeling in the Big Fish" Mime
        const angler = makeDefaultPose(0, centerX - 85, baseY);
        angler.torsoLean = -0.22;
        angler.rShoulderAngle = -0.45 + Math.sin(t * 14) * 0.3;
        drawGroundedPlayer(angler, 1.08);
        const fishX = centerX + 75 - ((t * 26) % 95);
        const fish = makeDefaultPose(1, fishX, baseY + 12);
        fish.rotation = Math.PI * 0.45;
        fish.torsoLean = Math.sin(t * 14) * 0.25;
        drawGroundedPlayer(fish, 1.04);
        break;
      }
      case 70: {
        // #70 Corner-Flag Golf Putt Routine
        const swing = (t * 1.1) % 1;
        const golfer = makeDefaultPose(0, centerX - 70, baseY);
        golfer.torsoLean = 0.22;
        golfer.lShoulderAngle = swing < 0.4 ? 1.9 - swing * 2.2 : 0.6;
        golfer.rShoulderAngle = golfer.lShoulderAngle;
        drawGroundedPlayer(golfer, 1.08);
        const bx = centerX - 55 + Math.max(0, swing - 0.35) * 185;
        drawPitchBall(bx, turfY - 4);
        [45, 95].forEach((ox, idx) => {
          const watcher = makeDefaultPose(idx + 1, centerX + ox, baseY);
          watcher.lShoulderAngle = -1.2;
          watcher.lElbowAngle = -2.3; // shading eyes watching the putt roll along the grass
          drawGroundedPlayer(watcher, 1.02);
        });
        break;
      }
      case 71: {
        // #71 Imaginary Camera Photographer & Posing Squad
        const photog = makeDefaultPose(1, centerX - 95, baseY + 6);
        photog.lHipAngle = 0.35;
        photog.lKneeAngle = 1.65;
        photog.rShoulderAngle = -0.4;
        photog.rElbowAngle = -1.8;
        drawGroundedPlayer(photog, 1.02);
        [0, 42, 84].forEach((ox, idx) => {
          const poser = makeDefaultPose(idx === 0 ? 0 : idx + 1, centerX + ox, baseY);
          poser.lShoulderAngle = -2.1;
          poser.rShoulderAngle = -1.0;
          drawGroundedPlayer(poser, 1.06);
        });
        break;
      }
      case 72: {
        // #72 Imaginary Violin & Maestro Conductor
        const maestro = makeDefaultPose(0, centerX - 85, baseY);
        maestro.rShoulderAngle = -0.8 + Math.sin(t * 9) * 0.55;
        maestro.rElbowAngle = -0.5 + Math.cos(t * 9) * 0.55;
        drawGroundedPlayer(maestro, 1.08);
        [0, 75].forEach((ox, idx) => {
          const v = makeDefaultPose(idx + 1, centerX + ox, baseY);
          v.lShoulderAngle = -0.35;
          v.rShoulderAngle = 0.25 + Math.sin(t * 14 + idx) * 0.5;
          drawGroundedPlayer(v, 1.04);
        });
        break;
      }
      case 73: {
        // #73 The 100m Sprinter Starting Blocks
        const cycle = (t * 0.85) % 1;
        [-45, 0, 45].forEach((ox, idx) => {
          const crouch = cycle < 0.35;
          const sx = centerX - 65 + ox + (crouch ? 0 : (cycle - 0.35) * 140);
          const p = makeDefaultPose(idx, sx, crouch ? baseY + 7 : baseY);
          p.torsoLean = crouch ? 0.65 : 0.28;
          p.lHipAngle = crouch ? 0.45 : 1.57 + Math.sin(t * 14 + idx) * 0.7;
          p.rHipAngle = crouch ? 2.25 : 1.57 - Math.sin(t * 14 + idx) * 0.7;
          drawGroundedPlayer(p, 1.05);
        });
        break;
      }
      case 75:
      case 82: {
        // #75 Knighting the Goalscorer / #82 Imaginary Barber Haircut Mime
        const standing = makeDefaultPose(1, centerX - 24, baseY);
        standing.rShoulderAngle = -0.3 + Math.sin(t * 10) * 0.28;
        drawGroundedPlayer(standing, 1.07);
        const kneeling = makeDefaultPose(0, centerX + 18, baseY + 6);
        kneeling.lHipAngle = 0.3;
        kneeling.lKneeAngle = 1.57;
        kneeling.rHipAngle = 2.1;
        kneeling.rKneeAngle = 2.55;
        drawGroundedPlayer(kneeling, 1.06);
        break;
      }
      case 76: {
        // #76 Piggyback Ride on the Center-Forward
        const px = centerX + Math.sin(t * 2.5) * 32;
        const carrier = makeDefaultPose(1, px, baseY);
        carrier.torsoLean = 0.16;
        carrier.lHipAngle = 1.57 + Math.sin(t * 8) * 0.35;
        carrier.rHipAngle = 1.57 - Math.sin(t * 8) * 0.35;
        drawGroundedPlayer(carrier, 1.08);
        const rider = makeDefaultPose(0, px - 7, baseY - 14);
        rider.lHipAngle = 0.45;
        rider.rHipAngle = 0.45;
        rider.lShoulderAngle = -2.1;
        rider.rShoulderAngle = -0.8;
        drawGroundedPlayer(rider, 1.02);
        break;
      }
      case 77: {
        // #77 Shoulder-Lift Hero Carry
        [-20, 20].forEach((ox, idx) => {
          const lifter = makeDefaultPose(idx + 1, centerX + ox, baseY);
          lifter.lShoulderAngle = -1.8;
          lifter.rShoulderAngle = -1.3;
          drawGroundedPlayer(lifter, 1.05);
        });
        const hero = makeDefaultPose(0, centerX, baseY - 22);
        hero.lShoulderAngle = -2.2;
        hero.rShoulderAngle = -0.9;
        drawGroundedPlayer(hero, 1.06);
        break;
      }
      case 78: {
        // #78 Rock-Paper-Scissors at the Corner Flag
        const p1 = makeDefaultPose(0, centerX - 24, baseY);
        const p2 = makeDefaultPose(1, centerX + 24, baseY);
        const pump = Math.sin(t * 10) * 0.4;
        p1.rShoulderAngle = 0.2 + pump;
        p2.lShoulderAngle = 2.9 - pump;
        drawGroundedPlayer(p1, 1.08);
        drawGroundedPlayer(p2, 1.08);
        break;
      }
      case 79: {
        // #79 Imaginary Binoculars Scanning the Stands
        [-65, 65].forEach((ox, idx) => {
          const pan = Math.sin(t * 3.5 + idx) * 0.22;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = pan;
          p.lShoulderAngle = -1.2;
          p.lElbowAngle = -2.3;
          p.rShoulderAngle = -1.9;
          p.rElbowAngle = -0.8;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 80: {
        // #80 "Rowing the Boat" Seated on the Grass
        [-90, -30, 30, 90].forEach((ox, idx) => {
          const row = Math.sin(t * 6.5);
          const p = makeDefaultPose(idx, centerX + ox, baseY + 10);
          p.torsoLean = row * 0.38;
          p.lHipAngle = 0.28;
          p.lKneeAngle = 0.55;
          p.rHipAngle = 0.35;
          p.rKneeAngle = 0.62;
          p.lShoulderAngle = 0.35 + row * 0.55;
          p.rShoulderAngle = 0.35 + row * 0.55;
          drawGroundedPlayer(p, 1.02);
        });
        break;
      }
      case 81: {
        // #81 The "Fainting / Dead-Fish" Classic Turf Flop
        const cycle = (t * 0.8) % 1;
        const flop = Math.min(1, cycle * 1.8);
        const scorer = makeDefaultPose(0, centerX, baseY + flop * 11);
        scorer.rotation = flop * Math.PI * 0.45;
        scorer.lShoulderAngle = 1.57;
        scorer.rShoulderAngle = 1.57;
        drawGroundedPlayer(scorer, 1.07);
        [-95, 95].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 83: {
        // #83 Imaginary Barbell Clean-and-Jerk Mime
        [-80, 0, 80].forEach((ox, idx) => {
          const isUp = Math.sin(t * 3.5 + idx) > 0;
          const p = makeDefaultPose(idx, centerX + ox, isUp ? baseY : baseY + 5);
          p.lShoulderAngle = isUp ? -2.1 : 1.25;
          p.rShoulderAngle = isUp ? -1.0 : 1.85;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 84: {
        // #84 "Checking the VAR Monitor" Hand-Box
        [-80, 0, 80].forEach((ox, idx) => {
          const point = (t * 1.2) % 2 > 1;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = point ? 1.4 : -2.25;
          p.rShoulderAngle = point ? -0.25 : -0.85;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
      case 85:
      default: {
        // #85 Imaginary Chef "Stirring the Pot"
        [-80, 0, 80].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = 0.55;
          p.lElbowAngle = -0.3; // curved arm holding imaginary bowl
          p.rShoulderAngle = 0.25 + Math.sin(t * 12) * 0.45; // whipping hand in circle
          p.rElbowAngle = 0.6 + Math.cos(t * 12) * 0.45;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
    }
  }
  // ================= #86–#100: TEAM PASSION, TOUCHLINE MANAGER HUGS & BROADCAST CAMERA MOMENTS =================
  else {
    switch (num) {
      case 86: {
        // #86 Sprint to the Technical Area & Hug the Head Coach
        const coach = makeDefaultPose(3, centerX + 55, baseY);
        coach.shirtPrimary = '#0f172a';
        coach.shirtSecondary = '#10b981';
        coach.numberLabel = 'HC';
        coach.lShoulderAngle = -2.2;
        coach.rShoulderAngle = -0.9;
        drawGroundedPlayer(coach, 1.1);
        [-30, 12, 36].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.jumpY = parabolicJump(t * 1.4 + idx * 0.15, 12);
          p.lShoulderAngle = -2.0;
          p.rShoulderAngle = -0.8;
          drawGroundedPlayer(p, 1.05);
        });
        break;
      }
      case 87:
      case 97: {
        // #87 Kiss the Broadcast TV Camera Lens / #97 Counting Goals on Fingers to the Camera
        const camX = centerX + 75;
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.fillRect(camX - 10, baseY - 18, 22, 14);
        ctx.strokeRect(camX - 10, baseY - 18, 22, 14);
        ctx.beginPath();
        ctx.moveTo(camX, baseY - 4);
        ctx.lineTo(camX - 10, turfY + 4);
        ctx.moveTo(camX, baseY - 4);
        ctx.lineTo(camX + 10, turfY + 4);
        ctx.stroke();

        const scorer = makeDefaultPose(0, camX - 24, baseY);
        scorer.torsoLean = 0.25;
        scorer.rShoulderAngle = -0.6;
        scorer.lShoulderAngle = -0.4;
        drawGroundedPlayer(scorer, 1.1);
        [-95, -35].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.02);
        });
        break;
      }
      case 88: {
        // #88 Pointing Both Thumbs at the Assist Maker
        const scorer = makeDefaultPose(0, centerX - 32, baseY);
        scorer.torsoLean = 0.18;
        scorer.lShoulderAngle = -0.2;
        scorer.rShoulderAngle = -0.1;
        drawGroundedPlayer(scorer, 1.08);
        const assist = makeDefaultPose(1, centerX + 32, baseY);
        assist.lShoulderAngle = -2.1;
        assist.rShoulderAngle = -1.0;
        drawGroundedPlayer(assist, 1.08);
        break;
      }
      case 89:
      case 100: {
        // #89 The 5-Man Corner Pile-On Group Hug / #100 The Championship Team Circle Jump ("Olé, Olé, Olé!")
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(centerX - 88, baseY - 10);
        ctx.lineTo(centerX + 88, baseY - 10);
        ctx.stroke();
        [-88, -44, 0, 44, 88].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.jumpY = parabolicJump(t * 1.5 + idx * 0.06, 18);
          p.lShoulderAngle = -2.2;
          p.rShoulderAngle = -0.9;
          drawGroundedPlayer(p, 1.05);
        });
        break;
      }
      case 90: {
        // #90 Holding Up the Ball for a Late Comeback
        const rx = centerX + Math.sin(t * 3) * 35;
        const scorer = makeDefaultPose(0, rx, baseY);
        scorer.torsoLean = -0.22;
        scorer.lShoulderAngle = -1.4; // urging teammates back to center circle
        scorer.rShoulderAngle = 0.5;
        drawGroundedPlayer(scorer, 1.08);
        drawPitchBall(rx + 10, baseY - 4, 6);
        break;
      }
      case 91: {
        // #91 Captain's Armband Raise to the Ultras
        [-90, 0, 90].forEach((ox, idx) => {
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.lShoulderAngle = -0.8;
          p.lElbowAngle = -0.6;
          p.rShoulderAngle = 2.4;
          p.rElbowAngle = 3.6; // pointing to captain's armband on left bicep
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 92: {
        // #92 Sliding Along the Touchline on Knees to the Bench
        const sx = centerX - 45 + Math.sin(t * 2.2) * 35;
        const slider = makeDefaultPose(0, sx, baseY + 6);
        slider.torsoLean = -0.28;
        slider.lHipAngle = 0.7;
        slider.lKneeAngle = 2.55;
        slider.rHipAngle = 0.55;
        slider.rKneeAngle = 2.45;
        slider.lShoulderAngle = -2.1;
        slider.rShoulderAngle = -1.0;
        drawGroundedPlayer(slider, 1.08);
        drawTurfSpray(sx);
        [35, 75, 115].forEach((ox, idx) => {
          const sub = makeDefaultPose(idx + 1, centerX + ox, baseY);
          sub.jumpY = parabolicJump(t * 1.3 + idx * 0.2, 14);
          sub.lShoulderAngle = -2.2;
          sub.rShoulderAngle = -0.9;
          drawGroundedPlayer(sub, 1.0);
        });
        break;
      }
      case 93: {
        // #93 High-Five Line Down the Substitutes' Bench
        const runnerX = centerX - 100 + ((t * 65) % 200);
        const scorer = makeDefaultPose(0, runnerX, baseY);
        scorer.rShoulderAngle = -0.35;
        scorer.lHipAngle = 1.57 + Math.sin(t * 12) * 0.5;
        scorer.rHipAngle = 1.57 - Math.sin(t * 12) * 0.5;
        drawGroundedPlayer(scorer, 1.08);
        [-50, 15, 80].forEach((ox, idx) => {
          const sub = makeDefaultPose(idx + 1, centerX + ox, baseY);
          sub.lShoulderAngle = -2.5;
          drawGroundedPlayer(sub, 1.0);
        });
        break;
      }
      case 94: {
        // #94 Standing on the Advertising Board (Supported by Teammates)
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 2;
        ctx.fillRect(centerX - 45, turfY - 12, 90, 14);
        ctx.strokeRect(centerX - 45, turfY - 12, 90, 14);
        const hero = makeDefaultPose(0, centerX, baseY - 12);
        hero.lShoulderAngle = -2.2;
        hero.rShoulderAngle = -0.9;
        drawGroundedPlayer(hero, 1.08);
        [-34, 34].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = ox > 0 ? -2.4 : 0.8;
          mate.rShoulderAngle = ox < 0 ? -0.7 : 2.3;
          drawGroundedPlayer(mate, 1.03);
        });
        break;
      }
      case 95: {
        // #95 Double Fist-Pump & Roar at the Corner Flag
        const pump = Math.sin(t * 12) * 0.35;
        const scorer = makeDefaultPose(0, flagX - 36, baseY);
        scorer.lShoulderAngle = -2.1 + pump;
        scorer.rShoulderAngle = -1.0 - pump;
        scorer.lHipAngle = 1.98;
        scorer.rHipAngle = 1.15;
        drawGroundedPlayer(scorer, 1.1);
        [-95, -25].forEach((ox, idx) => {
          const mate = makeDefaultPose(idx + 1, centerX + ox, baseY);
          mate.lShoulderAngle = -2.1;
          mate.rShoulderAngle = -1.0;
          drawGroundedPlayer(mate, 1.03);
        });
        break;
      }
      case 96: {
        // #96 Pointing to the Turf "This Is Our House!"
        [-90, 0, 90].forEach((ox, idx) => {
          const pointDown = Math.abs(Math.sin(t * 10)) * 0.25;
          const p = makeDefaultPose(idx, centerX + ox, baseY);
          p.torsoLean = 0.16;
          p.lShoulderAngle = 1.35 + pointDown;
          p.lElbowAngle = 1.45;
          p.rShoulderAngle = 1.75 - pointDown;
          p.rElbowAngle = 1.65;
          drawGroundedPlayer(p, 1.08);
        });
        break;
      }
      case 98: {
        // #98 Synchronized Handshake Routine with Best Friend
        const step = Math.floor(t * 4) % 4;
        const p1 = makeDefaultPose(0, centerX - 18, baseY);
        const p2 = makeDefaultPose(1, centerX + 18, baseY);
        p1.rShoulderAngle = step % 2 === 0 ? -0.35 : 0.25;
        p2.lShoulderAngle = step % 2 === 0 ? -2.78 : 2.88;
        if (step === 3) {
          p1.jumpY = -12;
          p2.jumpY = -12;
        }
        drawGroundedPlayer(p1, 1.08);
        drawGroundedPlayer(p2, 1.08);
        break;
      }
      case 99:
      default: {
        // #99 Kneeling Prayer / Gratitude Touch to the Grass
        [-90, 0, 90].forEach((ox, idx) => {
          const touch = Math.sin(t * 3.5) < 0;
          const p = makeDefaultPose(idx, centerX + ox, baseY + 6);
          p.lHipAngle = 0.3;
          p.lKneeAngle = 1.57;
          p.rHipAngle = 2.1;
          p.rKneeAngle = 2.55;
          p.torsoLean = touch ? 0.38 : -0.12;
          p.rShoulderAngle = touch ? 1.45 : -1.55; // touching grass then pointing skyward
          p.lShoulderAngle = touch ? 0.8 : -1.6;
          drawGroundedPlayer(p, 1.07);
        });
        break;
      }
    }
  }

  // Pure unobstructed stickman celebration stage (title & scorer are displayed in the dedicated header bar outside the canvas)
}

/**
 * Shared, Reusable Single-Stickman / Group Goal Celebration Pose & Choreography Renderer
 * (`renderGoalCelebrationStickman`) directly driven by all 100 Goal Celebrations (`STICKMAN_100_CELEBRATIONS`, IDs `1..100`)
 * so BOTH `07. Celebrations` AND `08. Stadium Jukebox` run the exact same authentic 100 Goal Celebration choreographies!
 */
export function renderGoalCelebrationStickman(
  ctx: CanvasRenderingContext2D,
  celebrationId: string | number,
  dancerIndex: number,
  t: number,
  cx: number,
  groundY: number,
  scale: number,
  kitConfig: CelebrationStickmanKitConfig,
  skinTone: string,
  label?: string,
  subLabel?: string,
  maxLabelWidth?: number,
): {drawnX: number; celebrationNum: number; celebrationShortName: string} {
  const num = resolveCelebrationNumber(celebrationId);
  const spec = getCelebration100Spec(num);
  const baseY = groundY - 14;
  const isJukebox = Boolean(kitConfig.jukeboxDanceMode);
  const spanScale = isJukebox ? 0.28 : 1.0;

  // Parabolic gravity jump helper (g = 9.8 m/s² arc)
  const parabolicJump = (cyclePhase: number, maxHeightPx: number): number => {
    const p = ((cyclePhase % 1) + 1) % 1;
    if (p > 0.65) return 0;
    const norm = p / 0.65;
    return -Math.min(40, maxHeightPx) * Math.sin(norm * Math.PI);
  };

  // In Jukebox mode, solo celebrations animate every assigned dancer in that move's lead choreography
  // (staggered slightly by phase), while true partner skits keep Role 0 & Role 1 interactive!
  const PARTNER_SKIT_NUMS = new Set([
    37, 39, 47, 48, 66, 68, 69, 70, 71, 72, 74, 75, 76, 77, 78, 82, 86, 88, 94, 98,
  ]);
  const roleIdx =
    isJukebox && !PARTNER_SKIT_NUMS.has(num) ? 0 : dancerIndex % 2;
  const localT = isJukebox ? t + dancerIndex * 0.16 : t;

  const p: StickmanJointPose = {
    x: cx,
    y: baseY,
    jumpY: 0,
    rotation: 0,
    torsoLean: 0,
    headBobX: Math.sin(localT * 7 + dancerIndex) * 1.2,
    headBobY: Math.cos(localT * 7 + dancerIndex) * 1.0,
    lShoulderAngle: Math.PI * 0.72,
    lElbowAngle: Math.PI * 0.5,
    rShoulderAngle: Math.PI * 0.28,
    rElbowAngle: Math.PI * 0.5,
    lHipAngle: Math.PI * 0.57,
    lKneeAngle: Math.PI * 0.5,
    rHipAngle: Math.PI * 0.43,
    rKneeAngle: Math.PI * 0.5,
    skinColor: skinTone || '#fde68a',
    shirtPrimary: kitConfig.primaryColor,
    shirtSecondary: kitConfig.secondaryColor,
    shortsColor: kitConfig.shortsColor,
    isStarScorer: kitConfig.isStarScorer ?? dancerIndex === 0,
    numberLabel:
      kitConfig.shirtNumber !== undefined
        ? String(kitConfig.shirtNumber)
        : String([9, 10, 7, 11][dancerIndex % 4]),
  };

  let hasSlideSparks = false;
  let hasMiniBall = false;
  let ballDx = 0;
  let ballDy = 0;

  // Compute exact authentic pose across all 100 Goal Celebrations (#1..#100)
  switch (num) {
    case 1: {
      // #1 Classic Double-Knee Turf Slide & Fist Pump
      p.x = cx + Math.sin(localT * 2.4) * 36 * spanScale;
      p.y = baseY + 7;
      p.torsoLean = -0.34;
      p.lHipAngle = 0.75;
      p.lKneeAngle = 2.6;
      p.rHipAngle = 0.6;
      p.rKneeAngle = 2.5;
      p.lShoulderAngle = -2.1 + Math.sin(localT * 10) * 0.25;
      p.lElbowAngle = -1.8;
      p.rShoulderAngle = -1.0 - Math.sin(localT * 10) * 0.25;
      p.rElbowAngle = -1.3;
      hasSlideSparks = true;
      break;
    }
    case 2: {
      // #2 Power Run & 180° Mid-Air Pirouette Landing
      const cycle = (localT * 0.85) % 1;
      p.jumpY = parabolicJump(cycle, 34);
      if (p.jumpY < -2) {
        p.torsoLean = Math.sin(cycle * Math.PI * 2) * 0.22;
        p.lShoulderAngle = -2.1;
        p.lElbowAngle = -1.8;
        p.rShoulderAngle = -1.0;
        p.rElbowAngle = -1.3;
        p.lHipAngle = 1.75;
        p.lKneeAngle = 2.15;
        p.rHipAngle = 1.35;
        p.rKneeAngle = 1.95;
      } else {
        p.lShoulderAngle = 2.35;
        p.lElbowAngle = 2.45;
        p.rShoulderAngle = 0.78;
        p.rElbowAngle = 0.68;
        p.lHipAngle = 2.12;
        p.lKneeAngle = 2.05;
        p.rHipAngle = 1.02;
        p.rKneeAngle = 1.08;
      }
      break;
    }
    case 3: {
      // #3 Cross-Arms Cold Shiver
      p.x = cx + Math.sin(localT * 24) * 1.6;
      p.lShoulderAngle = 0.45;
      p.lElbowAngle = -0.35;
      p.rShoulderAngle = 2.68;
      p.rElbowAngle = 3.48;
      break;
    }
    case 4: {
      // #4 Finger-to-Lips Calma Shush Jog
      const stride = Math.sin(localT * 9) * 0.45;
      p.x = cx + Math.sin(localT * 2.2) * 32 * spanScale;
      p.lHipAngle = 1.57 + stride;
      p.rHipAngle = 1.57 - stride;
      p.rShoulderAngle = -0.9;
      p.rElbowAngle = -2.35;
      p.lShoulderAngle = 0.65;
      p.lElbowAngle = 0.8 + Math.sin(localT * 7) * 0.25;
      break;
    }
    case 5: {
      // #5 Point-to-the-Sky Twin Index Tribute
      const walk = Math.sin(localT * 5) * 0.3;
      p.headBobY = -2.2;
      p.lShoulderAngle = -1.72;
      p.lElbowAngle = -1.62;
      p.rShoulderAngle = -1.42;
      p.rElbowAngle = -1.52;
      p.lHipAngle = 1.57 + walk;
      p.rHipAngle = 1.57 - walk;
      break;
    }
    case 6: {
      // #6 Archer Bow-and-Arrow Aim
      p.y = baseY + 6;
      p.lHipAngle = 0.3;
      p.lKneeAngle = 1.55;
      p.rHipAngle = 2.08;
      p.rKneeAngle = 2.55;
      p.rShoulderAngle = -0.22;
      p.rElbowAngle = -0.22;
      const pull = (localT * 1.4) % 1;
      p.lShoulderAngle = -0.35;
      p.lElbowAngle = pull < 0.72 ? -2.55 : -0.45;
      break;
    }
    case 7: {
      // #7 Heart-Hands Symbol
      p.lShoulderAngle = 0.55;
      p.lElbowAngle = -0.55;
      p.rShoulderAngle = 2.58;
      p.rElbowAngle = 3.68;
      p.jumpY = parabolicJump((localT * 0.9) % 1, 10);
      break;
    }
    case 8: {
      // #8 Ear-Cup Stand Pose
      p.torsoLean = Math.sin(localT * 3.5) * 0.18;
      p.lShoulderAngle = -2.25;
      p.lElbowAngle = -0.85;
      p.rShoulderAngle = -0.88;
      p.rElbowAngle = -2.28;
      p.lHipAngle = 1.95;
      p.rHipAngle = 1.18;
      break;
    }
    case 9: {
      // #9 Kiss the Club Crest
      p.torsoLean = Math.sin(localT * 4) > 0 ? 0.2 : 0.04;
      p.headBobY = 2.5;
      p.lShoulderAngle = 0.65;
      p.lElbowAngle = -0.85;
      p.rShoulderAngle = 2.45;
      p.rElbowAngle = 3.95;
      break;
    }
    case 10: {
      // #10 Clutch Wristwatch Tap
      const tap = Math.abs(Math.sin(localT * 12)) * 0.4;
      p.lShoulderAngle = 0.35;
      p.lElbowAngle = 0.1;
      p.rShoulderAngle = 1.8;
      p.rElbowAngle = 2.5 - tap;
      break;
    }
    case 11: {
      // #11 Finger-Goggles Peer
      p.torsoLean = Math.sin(localT * 4.5) * 0.18;
      p.lShoulderAngle = -1.2;
      p.lElbowAngle = -2.2;
      p.rShoulderAngle = -1.9;
      p.rElbowAngle = -0.9;
      break;
    }
    case 12: {
      // #12 Telephone Hand-to-Ear Jog
      const jog = Math.sin(localT * 8) * 0.4;
      p.x = cx + Math.sin(localT * 2.5) * 18 * spanScale;
      p.rShoulderAngle = -1.1;
      p.rElbowAngle = -2.45;
      p.lShoulderAngle = 0.8 + Math.sin(localT * 7) * 0.25;
      p.lElbowAngle = 0.4;
      p.lHipAngle = 1.57 + jog;
      p.rHipAngle = 1.57 - jog;
      break;
    }
    case 13: {
      // #13 Zen Cross-Legged Turf Sit
      p.y = baseY + 10;
      p.lHipAngle = 0.38;
      p.lKneeAngle = 2.62;
      p.rHipAngle = 2.76;
      p.rKneeAngle = 0.52;
      p.lShoulderAngle = 0.82;
      p.lElbowAngle = 0.45;
      p.rShoulderAngle = 2.32;
      p.rElbowAngle = 2.68;
      break;
    }
    case 14: {
      // #14 Sliding One-Knee Fist Uppercut
      p.x = cx + Math.sin(localT * 2.5) * 32 * spanScale;
      p.y = baseY + 6;
      p.torsoLean = -0.18;
      p.lHipAngle = 0.35;
      p.lKneeAngle = 1.62;
      p.rHipAngle = 2.15;
      p.rKneeAngle = 2.6;
      p.rShoulderAngle = -1.45 + Math.sin(localT * 11) * 0.35;
      p.rElbowAngle = -1.65;
      p.lShoulderAngle = 2.2;
      hasSlideSparks = true;
      break;
    }
    case 15: {
      // #15 Airplane Wide-Wings Sprint
      const bank = Math.sin(localT * 5) * 0.32;
      const stride = Math.sin(localT * 12) * 0.65;
      p.x = cx + Math.sin(localT * 2.8) * 24 * spanScale;
      p.torsoLean = 0.22;
      p.lShoulderAngle = Math.PI + bank;
      p.lElbowAngle = Math.PI + bank;
      p.rShoulderAngle = bank;
      p.rElbowAngle = bank;
      p.lHipAngle = 1.57 + stride;
      p.rHipAngle = 1.57 - stride;
      break;
    }
    case 16: {
      // #16 Kneeling Target Point
      const aim = Math.sin(localT * 14) * 0.16;
      p.y = baseY + 6;
      p.lHipAngle = 0.3;
      p.lKneeAngle = 1.55;
      p.rHipAngle = 2.1;
      p.rKneeAngle = 2.55;
      p.lShoulderAngle = -0.25 + aim;
      p.lElbowAngle = -0.15 + aim;
      p.rShoulderAngle = -0.1 + aim;
      p.rElbowAngle = -0.1 + aim;
      break;
    }
    case 17: {
      // #17 Crisp Brow Salute
      p.rShoulderAngle = -0.95;
      p.rElbowAngle = -2.48;
      p.lShoulderAngle = 1.57;
      p.lElbowAngle = 1.57;
      p.lHipAngle = 1.62;
      p.rHipAngle = 1.52;
      break;
    }
    case 18: {
      // #18 Flexing Biceps Power Stance
      const flex = Math.sin(localT * 8) * 0.14;
      p.lShoulderAngle = Math.PI - 0.15;
      p.lElbowAngle = -1.45 + flex;
      p.rShoulderAngle = 0.15;
      p.rElbowAngle = -1.68 - flex;
      p.lHipAngle = 2.02;
      p.rHipAngle = 1.12;
      break;
    }
    case 19: {
      // #19 Kiss Wrist & Point to Name on Back
      const phase = (localT * 1.4) % 2;
      if (phase < 1) {
        p.rShoulderAngle = -0.8;
        p.rElbowAngle = -2.35;
      } else {
        p.lShoulderAngle = -2.15;
        p.lElbowAngle = -0.9;
        p.rShoulderAngle = -0.95;
        p.rElbowAngle = -2.2;
      }
      break;
    }
    case 20: {
      // #20 Diving Chest-Slide
      p.x = cx + Math.sin(localT * 2.5) * 32 * spanScale;
      p.y = baseY + 11;
      p.rotation = Math.PI * 0.44;
      p.lShoulderAngle = 2.3;
      p.rShoulderAngle = 2.1;
      p.lHipAngle = 1.58;
      p.rHipAngle = 1.52;
      hasSlideSparks = true;
      break;
    }
    case 21:
    case 24:
    case 25: {
      // #21 Back-Tuck / #24 Front Handspring / #25 Side-Flip
      const cycle = (localT * 0.9) % 1;
      p.jumpY = parabolicJump(cycle, 32);
      if (p.jumpY < -2) {
        const norm = cycle / 0.65;
        const dir = num === 24 ? 1 : -1;
        p.rotation = dir * norm * Math.PI * 2;
        p.lHipAngle = 0.85;
        p.lKneeAngle = 2.3;
        p.rHipAngle = 0.75;
        p.rKneeAngle = 2.2;
      } else {
        p.lShoulderAngle = -2.1;
        p.rShoulderAngle = -1.0;
        p.lHipAngle = 1.95;
        p.rHipAngle = 1.18;
      }
      break;
    }
    case 22: {
      // #22 Cartwheel into Knee-Slide
      const cycle = (localT * 0.8) % 1;
      p.x = cx + (cycle - 0.5) * 44 * spanScale;
      if (cycle < 0.55) {
        p.rotation = (cycle / 0.55) * Math.PI * 2;
        p.lShoulderAngle = -2.35;
        p.rShoulderAngle = -0.78;
        p.lHipAngle = 2.35;
        p.rHipAngle = 0.78;
      } else {
        p.y = baseY + 6;
        p.torsoLean = -0.28;
        p.lHipAngle = 0.7;
        p.lKneeAngle = 2.55;
        p.rHipAngle = 0.55;
        p.rKneeAngle = 2.45;
        p.lShoulderAngle = -2.1;
        p.rShoulderAngle = -1.0;
        hasSlideSparks = true;
      }
      break;
    }
    case 23: {
      // #23 Scissor-Jump Fist Punch
      const cycle = (localT * 1.1) % 1;
      p.jumpY = parabolicJump(cycle, 28);
      p.rShoulderAngle = -1.45;
      p.rElbowAngle = -1.55;
      p.lHipAngle = p.jumpY < -3 ? 0.55 : 1.75;
      p.rHipAngle = p.jumpY < -3 ? 2.35 : 1.38;
      break;
    }
    case 26: {
      // #26 The Robot Lock-and-Pop
      const step = Math.floor(localT * 4.5) % 4;
      p.lShoulderAngle = step < 2 ? 0 : -Math.PI / 2;
      p.lElbowAngle = step % 2 === 0 ? -Math.PI / 2 : 0;
      p.rShoulderAngle = step < 2 ? Math.PI : -Math.PI / 2;
      p.rElbowAngle = step % 2 === 1 ? -Math.PI / 2 : Math.PI;
      break;
    }
    case 27: {
      // #27 Breakdance Top-Rock & Freeze
      const freeze = (localT * 0.9) % 2 > 1.1;
      if (freeze) {
        p.y = baseY + 8;
        p.torsoLean = 0.65;
        p.rShoulderAngle = 1.55;
        p.lShoulderAngle = -2.1;
        p.lHipAngle = 2.3;
        p.rHipAngle = 0.7;
      } else {
        const rock = Math.sin(localT * 10) * 0.45;
        p.lShoulderAngle = 0.6 + rock;
        p.rShoulderAngle = 2.5 - rock;
        p.lHipAngle = 1.57 + rock;
        p.rHipAngle = 1.57 - rock;
      }
      break;
    }
    case 28: {
      // #28 Heel-Click Mid-Air Joy Leap
      const cycle = (localT * 1.1) % 1;
      p.jumpY = parabolicJump(cycle, 26);
      if (p.jumpY < -4) {
        p.lHipAngle = 1.25;
        p.lKneeAngle = 1.45;
        p.rHipAngle = 1.15;
        p.rKneeAngle = 1.35;
        p.lShoulderAngle = -2.2;
        p.rShoulderAngle = -0.9;
      }
      break;
    }
    case 29: {
      // #29 Ad-Board Hurdle Vault
      const cycle = (localT * 0.85) % 1;
      const offset = (cycle - 0.5) * 60 * spanScale;
      p.x = cx + offset;
      const nearCenter = Math.abs(cycle - 0.5) < 0.24;
      p.jumpY = nearCenter ? -24 * Math.cos(((cycle - 0.5) / 0.24) * (Math.PI / 2)) : 0;
      p.lHipAngle = nearCenter ? 0.55 : 1.57 + Math.sin(localT * 12) * 0.6;
      p.rHipAngle = nearCenter ? 2.35 : 1.57 - Math.sin(localT * 12) * 0.6;
      break;
    }
    case 30: {
      // #30 Backward Jog & Double Thumbs-Up
      const jog = Math.sin(localT * 8) * 0.38;
      p.lShoulderAngle = -0.65;
      p.lElbowAngle = -1.45;
      p.rShoulderAngle = -2.48;
      p.rElbowAngle = -1.68;
      p.lHipAngle = 1.57 + jog;
      p.rHipAngle = 1.57 - jog;
      break;
    }
    case 31: {
      // #31 Crane Pose Snap Kick
      const kick = Math.sin(localT * 6) > 0.35;
      p.lShoulderAngle = -2.4;
      p.rShoulderAngle = -0.75;
      p.lHipAngle = 1.57;
      p.lKneeAngle = 1.57;
      p.rHipAngle = kick ? 0.25 : 0.55;
      p.rKneeAngle = kick ? 0.2 : 2.1;
      break;
    }
    case 32: {
      // #32 Penalty Spot Push-Ups
      const push = Math.sin(localT * 9) * 4;
      p.y = baseY + 10 + push * 0.35;
      p.rotation = Math.PI * 0.44;
      p.lShoulderAngle = 1.45;
      p.rShoulderAngle = 1.55;
      break;
    }
    case 33: {
      // #33 Moonwalk Glide
      p.x = cx - (((localT * 24) % 32) - 16) * spanScale;
      const stride = Math.sin(localT * 9) * 0.42;
      p.torsoLean = 0.14;
      p.lHipAngle = 1.57 + stride;
      p.rHipAngle = 1.57 - stride;
      break;
    }
    case 34: {
      // #34 Kangaroo Two-Foot Hop
      const cycle = (localT * 1.3) % 1;
      p.jumpY = parabolicJump(cycle, 22);
      p.lShoulderAngle = 0.55;
      p.lElbowAngle = -0.6;
      p.rShoulderAngle = 0.45;
      p.rElbowAngle = -0.5;
      break;
    }
    case 35: {
      // #35 Shadow-Boxing Jabs
      const jab = Math.sin(localT * 18);
      p.torsoLean = 0.15;
      p.lShoulderAngle = jab > 0 ? -0.15 : -0.85;
      p.lElbowAngle = jab > 0 ? -0.1 : -0.25;
      p.rShoulderAngle = jab <= 0 ? -0.15 : -0.85;
      p.rElbowAngle = jab <= 0 ? -0.1 : -0.25;
      break;
    }
    case 36: {
      // #36 Touchline Griddy Walk
      const griddy = Math.sin(localT * 11);
      p.x = cx + Math.sin(localT * 3) * 18 * spanScale;
      p.torsoLean = 0.18;
      p.lShoulderAngle = griddy > 0 ? -1.2 : 1.1;
      p.lElbowAngle = griddy > 0 ? -2.2 : 1.3;
      p.rShoulderAngle = griddy > 0 ? -1.9 : 2.0;
      p.rElbowAngle = griddy > 0 ? -0.9 : 1.8;
      p.lHipAngle = 1.57 + griddy * 0.48;
      p.rHipAngle = 1.57 - griddy * 0.48;
      break;
    }
    case 37: {
      // #37 Mid-Air Chest-Bump Leap
      const cycle = (t * 0.95) % 1;
      p.jumpY = parabolicJump(cycle, 24);
      p.torsoLean = roleIdx === 0 ? -0.18 : 0.18;
      p.lShoulderAngle = -2.1;
      p.rShoulderAngle = -1.0;
      break;
    }
    case 38: {
      // #38 Split-Leap & Fist Slam to Turf
      const cycle = (localT * 0.9) % 1;
      const inAir = cycle < 0.55;
      p.y = inAir ? baseY : baseY + 6;
      p.jumpY = inAir ? -Math.sin((cycle / 0.55) * Math.PI) * 30 : 0;
      p.torsoLean = inAir ? 0 : 0.42;
      p.rShoulderAngle = inAir ? -1.8 : 1.5;
      p.lHipAngle = inAir ? 0.65 : 0.35;
      p.rHipAngle = inAir ? 2.35 : 2.3;
      break;
    }
    case 39: {
      // #39 Matador Sidestep Olé
      if (roleIdx === 0) {
        p.torsoLean = -0.2;
        p.rShoulderAngle = 0.25 + Math.sin(localT * 6) * 0.3;
      } else {
        p.x = cx + Math.sin(localT * 3.8) * 28 * spanScale;
        p.lHipAngle = 1.57 + Math.sin(localT * 11) * 0.55;
        p.rHipAngle = 1.57 - Math.sin(localT * 11) * 0.55;
      }
      break;
    }
    case 40: {
      // #40 Striker Mask Gaze
      p.rShoulderAngle = -0.75;
      p.rElbowAngle = -2.42;
      p.lShoulderAngle = 0.85;
      p.lHipAngle = 1.92;
      p.rHipAngle = 1.22;
      break;
    }
    case 41:
    case 42:
    case 43:
    case 57:
    case 60:
    case 62: {
      // #41 Samba / #42 Makossa-Amapiano / #43 Cumbia / #57 Reggae / #60 Salsa / #62 Zanku
      const sway = Math.sin(localT * 11);
      p.x = cx + sway * 6;
      p.torsoLean = sway * 0.24;
      p.lShoulderAngle = 0.4 + sway * 0.65;
      p.lElbowAngle = 1.35;
      p.rShoulderAngle = 2.7 - sway * 0.65;
      p.rElbowAngle = 1.75;
      p.lHipAngle = 1.57 + sway * 0.45;
      p.rHipAngle = 1.57 - sway * 0.45;
      break;
    }
    case 44: {
      // #44 Vietnamese Chiến Thắng Circle Huddle & Star Salute
      const raise = Math.sin(localT * 5) > 0;
      p.torsoLean = raise ? 0 : 0.28;
      p.lShoulderAngle = raise ? -2.0 : 0.4;
      p.rShoulderAngle = raise ? -1.1 : 2.7;
      break;
    }
    case 45: {
      // #45 Viking Thunder-Clap
      const clap = Math.sin(localT * 5);
      p.lShoulderAngle = clap > 0.3 ? -1.75 : -2.35;
      p.lElbowAngle = clap > 0.3 ? -1.6 : -2.2;
      p.rShoulderAngle = clap > 0.3 ? -1.38 : -0.78;
      p.rElbowAngle = clap > 0.3 ? -1.52 : -0.92;
      break;
    }
    case 46: {
      // #46 Japanese Respectful Synchronized Bow
      p.torsoLean = Math.sin(localT * 3.5) > -0.2 ? 0.48 : 0.05;
      p.lShoulderAngle = 1.57;
      p.rShoulderAngle = 1.57;
      break;
    }
    case 47:
    case 48: {
      // #47 Argentine Tango / #48 Scottish Highland Arm-Hook
      const step = Math.sin(localT * 8) * 0.38;
      p.rShoulderAngle = roleIdx === 0 ? 0.2 : 2.2;
      p.lShoulderAngle = roleIdx === 1 ? 2.9 : 0.9;
      p.lHipAngle = 1.57 + step;
      p.rHipAngle = 1.57 - step;
      break;
    }
    case 49: {
      // #49 Cossack Low Squat-Kick Dance
      const kick = Math.sin(localT * 11);
      p.y = baseY + 8;
      p.lShoulderAngle = 0.4;
      p.lElbowAngle = 0.1;
      p.rShoulderAngle = 2.7;
      p.rElbowAngle = 3.0;
      p.lHipAngle = kick > 0 ? 2.75 : 0.65;
      p.lKneeAngle = kick > 0 ? 2.75 : 2.35;
      p.rHipAngle = kick <= 0 ? 0.35 : 2.45;
      p.rKneeAngle = kick <= 0 ? 0.35 : 0.75;
      break;
    }
    case 50: {
      // #50 Haka Power Stance & Thigh Slap
      const slap = Math.sin(localT * 10);
      p.y = baseY + 4;
      p.lHipAngle = 2.25;
      p.lKneeAngle = 1.65;
      p.rHipAngle = 0.88;
      p.rKneeAngle = 1.48;
      p.lShoulderAngle = 0.65 + slap * 0.25;
      p.rShoulderAngle = 2.48 - slap * 0.25;
      break;
    }
    case 51:
    case 55:
    case 61: {
      // #51 Zapateado / #55 Flamenco / #61 Irish Jig
      const tap = Math.sin(localT * 16);
      p.lShoulderAngle = num === 55 ? -1.9 + tap * 0.2 : 1.3;
      p.rShoulderAngle = num === 55 ? -1.2 - tap * 0.2 : 1.8;
      p.lHipAngle = 1.57 + tap * 0.32;
      p.rHipAngle = 1.57 - tap * 0.32;
      if (roleIdx === 0) {
        hasMiniBall = true;
        ballDx = 12;
      }
      break;
    }
    case 52:
    case 64: {
      // #52 Indian Bhangra / #64 Aussie Finger-Spin
      const bounce = Math.sin(localT * 11);
      p.lShoulderAngle = -2.25 + bounce * 0.3;
      p.lElbowAngle = -1.6;
      p.rShoulderAngle = -0.88 - bounce * 0.3;
      p.rElbowAngle = -1.5;
      p.lHipAngle = 1.57;
      p.rHipAngle = bounce > 0 ? 0.75 : 1.57;
      p.rKneeAngle = bounce > 0 ? 1.85 : 1.57;
      break;
    }
    case 53:
    case 59:
    case 63: {
      // #53 Sirtaki / #59 Arabian Step / #63 Balkan Hora
      const kick = Math.sin(localT * 8);
      p.lShoulderAngle = Math.PI;
      p.rShoulderAngle = 0;
      p.lHipAngle = kick > 0 ? 0.65 : 1.57;
      p.rHipAngle = kick <= 0 ? 2.48 : 1.57;
      break;
    }
    case 54: {
      // #54 K-Pop Finger-Heart Trio
      p.torsoLean = Math.sin(localT * 7) * 0.14;
      p.lShoulderAngle = -2.25;
      p.lElbowAngle = -0.85;
      p.rShoulderAngle = -0.85;
      p.rElbowAngle = -2.25;
      break;
    }
    case 56: {
      // #56 Turkish Eagle-Wing Arm Spread
      p.y = baseY + 6;
      p.lHipAngle = 0.3;
      p.lKneeAngle = 1.57;
      p.rHipAngle = 2.1;
      p.rKneeAngle = 2.55;
      p.lShoulderAngle = -2.8 + Math.sin(localT * 6) * 0.15;
      p.rShoulderAngle = -0.34 - Math.sin(localT * 6) * 0.15;
      break;
    }
    case 58: {
      // #58 Alpine Schuhplattler Boot-Tap
      const slap = Math.sin(localT * 11);
      p.lHipAngle = slap > 0 ? 0.45 : 1.57;
      p.lKneeAngle = slap > 0 ? 2.2 : 1.57;
      p.rHipAngle = slap <= 0 ? 2.65 : 1.57;
      p.rKneeAngle = slap <= 0 ? 0.9 : 1.57;
      p.lShoulderAngle = slap > 0 ? 1.1 : -2.0;
      p.rShoulderAngle = slap <= 0 ? 2.0 : -1.1;
      break;
    }
    case 65: {
      // #65 Nordic Standing Rowing Motion
      const row = Math.sin(localT * 6.5);
      p.torsoLean = row * 0.32;
      p.lShoulderAngle = 0.35 + row * 0.55;
      p.rShoulderAngle = 0.35 + row * 0.55;
      break;
    }
    case 66:
    case 74: {
      // #66 Boot-Shine / #74 Fanning the Hot Boot
      if (roleIdx === 0) {
        p.rHipAngle = 0.4;
        p.rKneeAngle = 1.45;
      } else {
        p.y = baseY + 6;
        p.torsoLean = -0.3;
        p.lHipAngle = 2.35;
        p.lKneeAngle = 1.6;
        p.lShoulderAngle = 2.4 + Math.sin(localT * 20) * 0.4;
      }
      break;
    }
    case 67: {
      // #67 Rocking Newborn Baby Cradle
      const rock = Math.sin(localT * 7) * 0.4;
      p.torsoLean = rock * 0.28;
      p.lShoulderAngle = 0.6 + rock;
      p.lElbowAngle = 0.1 + rock;
      p.rShoulderAngle = 2.5 + rock;
      p.rElbowAngle = 3.0 + rock;
      break;
    }
    case 68: {
      // #68 Human Bowling
      const cycle = (t * 0.75) % 1;
      if (roleIdx === 0) {
        p.y = baseY + 2;
        p.torsoLean = 0.36;
        p.rShoulderAngle = cycle < 0.3 ? 2.1 : 0.25;
        hasMiniBall = true;
        ballDx = 14 + cycle * 18;
      } else {
        const hit = cycle > 0.6;
        const fall = hit ? Math.min(1, (cycle - 0.6) * 3.0) : 0;
        p.y = baseY + fall * 9;
        p.rotation = fall * 1.1;
      }
      break;
    }
    case 69: {
      // #69 Reeling in the Big Fish
      if (roleIdx === 0) {
        p.torsoLean = -0.22;
        p.rShoulderAngle = -0.45 + Math.sin(localT * 14) * 0.3;
      } else {
        p.y = baseY + 11;
        p.rotation = Math.PI * 0.45;
        p.torsoLean = Math.sin(localT * 14) * 0.25;
      }
      break;
    }
    case 70: {
      // #70 Corner-Flag Golf Putt
      const swing = (t * 1.1) % 1;
      if (roleIdx === 0) {
        p.torsoLean = 0.22;
        p.lShoulderAngle = swing < 0.4 ? 1.9 - swing * 2.2 : 0.6;
        p.rShoulderAngle = p.lShoulderAngle;
        hasMiniBall = true;
        ballDx = 8 + Math.max(0, swing - 0.35) * 20;
      } else {
        p.lShoulderAngle = -1.2;
        p.lElbowAngle = -2.3;
      }
      break;
    }
    case 71: {
      // #71 Imaginary Photographer & Poser
      if (roleIdx === 0) {
        p.y = baseY + 6;
        p.lHipAngle = 0.35;
        p.lKneeAngle = 1.65;
        p.rShoulderAngle = -0.4;
        p.rElbowAngle = -1.8;
      } else {
        p.lShoulderAngle = -2.1;
        p.rShoulderAngle = -1.0;
      }
      break;
    }
    case 72: {
      // #72 Maestro Conductor & Air-Violin
      if (roleIdx === 0) {
        p.rShoulderAngle = -0.8 + Math.sin(localT * 9) * 0.55;
        p.rElbowAngle = -0.5 + Math.cos(localT * 9) * 0.55;
      } else {
        p.lShoulderAngle = -0.35;
        p.rShoulderAngle = 0.25 + Math.sin(localT * 14) * 0.5;
      }
      break;
    }
    case 73: {
      // #73 100m Sprinter Starting Blocks
      const cycle = (localT * 0.85) % 1;
      const crouch = cycle < 0.35;
      p.x = cx + (crouch ? 0 : (cycle - 0.35) * 36 * spanScale);
      p.y = crouch ? baseY + 7 : baseY;
      p.torsoLean = crouch ? 0.65 : 0.28;
      p.lHipAngle = crouch ? 0.45 : 1.57 + Math.sin(localT * 14) * 0.7;
      p.rHipAngle = crouch ? 2.25 : 1.57 - Math.sin(localT * 14) * 0.7;
      break;
    }
    case 75:
    case 82: {
      // #75 Knighting Scorer / #82 Barber Trim
      if (roleIdx === 0) {
        p.y = baseY + 6;
        p.lHipAngle = 0.3;
        p.lKneeAngle = 1.57;
        p.rHipAngle = 2.1;
        p.rKneeAngle = 2.55;
      } else {
        p.rShoulderAngle = -0.3 + Math.sin(localT * 10) * 0.28;
      }
      break;
    }
    case 76:
    case 77: {
      // #76 Piggyback / #77 Hero Lift Celebration
      if (roleIdx === 0) {
        p.jumpY = parabolicJump((localT * 1.2) % 1, 20);
        p.lShoulderAngle = -2.2;
        p.rShoulderAngle = -0.9;
      } else {
        p.lShoulderAngle = -1.8;
        p.rShoulderAngle = -1.3;
      }
      break;
    }
    case 78: {
      // #78 Rock-Paper-Scissors
      const pump = Math.sin(localT * 10) * 0.4;
      if (roleIdx === 0) p.rShoulderAngle = 0.2 + pump;
      else p.lShoulderAngle = 2.9 - pump;
      break;
    }
    case 79: {
      // #79 Binoculars Scan
      p.torsoLean = Math.sin(localT * 3.5) * 0.22;
      p.lShoulderAngle = -1.2;
      p.lElbowAngle = -2.3;
      p.rShoulderAngle = -1.9;
      p.rElbowAngle = -0.8;
      break;
    }
    case 80: {
      // #80 Seated Turf Rowboat
      const row = Math.sin(localT * 6.5);
      p.y = baseY + 10;
      p.torsoLean = row * 0.38;
      p.lHipAngle = 0.28;
      p.lKneeAngle = 0.55;
      p.rHipAngle = 0.35;
      p.rKneeAngle = 0.62;
      p.lShoulderAngle = 0.35 + row * 0.55;
      p.rShoulderAngle = 0.35 + row * 0.55;
      break;
    }
    case 81: {
      // #81 Dead-Fish Turf Flop
      const cycle = (localT * 0.8) % 1;
      const flop = Math.min(1, cycle * 1.8);
      p.y = baseY + flop * 10;
      p.rotation = flop * Math.PI * 0.45;
      p.lShoulderAngle = 1.57;
      p.rShoulderAngle = 1.57;
      break;
    }
    case 83: {
      // #83 Imaginary Barbell Clean-and-Jerk
      const isUp = Math.sin(localT * 3.5) > 0;
      p.y = isUp ? baseY : baseY + 5;
      p.lShoulderAngle = isUp ? -2.1 : 1.25;
      p.rShoulderAngle = isUp ? -1.0 : 1.85;
      break;
    }
    case 84: {
      // #84 VAR Monitor Hand-Box
      const point = (localT * 1.2) % 2 > 1;
      p.lShoulderAngle = point ? 1.4 : -2.25;
      p.rShoulderAngle = point ? -0.25 : -0.85;
      break;
    }
    case 85: {
      // #85 Chef Stirring the Pot
      p.lShoulderAngle = 0.55;
      p.lElbowAngle = -0.3;
      p.rShoulderAngle = 0.25 + Math.sin(localT * 12) * 0.45;
      p.rElbowAngle = 0.6 + Math.cos(localT * 12) * 0.45;
      break;
    }
    case 86:
    case 89:
    case 100: {
      // #86 Coach Hug / #89 Corner Group Hug / #100 Championship Circle Jump
      p.jumpY = parabolicJump(localT * 1.45, 18);
      p.lShoulderAngle = -2.2;
      p.rShoulderAngle = -0.9;
      break;
    }
    case 87:
    case 97: {
      // #87 Kiss Broadcast Camera / #97 Hat-Trick Finger Count
      p.torsoLean = 0.24;
      p.rShoulderAngle = -0.6;
      p.lShoulderAngle = -0.4 + Math.sin(localT * 8) * 0.2;
      break;
    }
    case 88: {
      // #88 Pointing Both Thumbs at Assist Maker
      if (roleIdx === 0) {
        p.torsoLean = 0.18;
        p.lShoulderAngle = -0.2;
        p.rShoulderAngle = -0.1;
      } else {
        p.lShoulderAngle = -2.1;
        p.rShoulderAngle = -1.0;
      }
      break;
    }
    case 90: {
      // #90 Scoop Ball Comeback Sprint
      p.x = cx + Math.sin(localT * 3) * 24 * spanScale;
      p.torsoLean = -0.22;
      p.lShoulderAngle = -1.4;
      p.rShoulderAngle = 0.5;
      hasMiniBall = true;
      ballDx = 9;
      ballDy = -16;
      break;
    }
    case 91: {
      // #91 Captain's Armband Salute
      p.lShoulderAngle = -0.8;
      p.lElbowAngle = -0.6;
      p.rShoulderAngle = 2.4;
      p.rElbowAngle = 3.6;
      break;
    }
    case 92: {
      // #92 Touchline Bench Knee-Slide
      p.x = cx + Math.sin(localT * 2.2) * 30 * spanScale;
      p.y = baseY + 6;
      p.torsoLean = -0.28;
      p.lHipAngle = 0.7;
      p.lKneeAngle = 2.55;
      p.rHipAngle = 0.55;
      p.rKneeAngle = 2.45;
      p.lShoulderAngle = -2.1;
      p.rShoulderAngle = -1.0;
      hasSlideSparks = true;
      break;
    }
    case 93: {
      // #93 Bench High-Five Line
      p.x = cx + Math.sin(localT * 3.2) * 26 * spanScale;
      p.rShoulderAngle = -0.35;
      p.lHipAngle = 1.57 + Math.sin(localT * 12) * 0.5;
      p.rHipAngle = 1.57 - Math.sin(localT * 12) * 0.5;
      break;
    }
    case 94: {
      // #94 Ad-Board Crowd Roar
      p.jumpY = roleIdx === 0 ? -8 : 0;
      p.lShoulderAngle = -2.2;
      p.rShoulderAngle = -0.9;
      break;
    }
    case 95: {
      // #95 Double Fist-Pump & Roar at Corner Flag
      const pump = Math.sin(localT * 12) * 0.35;
      p.lShoulderAngle = -2.1 + pump;
      p.rShoulderAngle = -1.0 - pump;
      p.lHipAngle = 1.98;
      p.rHipAngle = 1.15;
      break;
    }
    case 96: {
      // #96 "This Is Our House!" Turf Point
      const pointDown = Math.abs(Math.sin(localT * 10)) * 0.25;
      p.torsoLean = 0.16;
      p.lShoulderAngle = 1.35 + pointDown;
      p.lElbowAngle = 1.45;
      p.rShoulderAngle = 1.75 - pointDown;
      p.rElbowAngle = 1.65;
      break;
    }
    case 98: {
      // #98 4-Step Best-Friend Dap
      const step = Math.floor(localT * 4) % 4;
      if (roleIdx === 0) p.rShoulderAngle = step % 2 === 0 ? -0.35 : 0.25;
      else p.lShoulderAngle = step % 2 === 0 ? -2.78 : 2.88;
      if (step === 3) p.jumpY = -12;
      break;
    }
    case 99:
    default: {
      // #99 Turf Touch & Sky Gratitude
      const touch = Math.sin(localT * 3.5) < 0;
      p.y = baseY + 6;
      p.lHipAngle = 0.3;
      p.lKneeAngle = 1.57;
      p.rHipAngle = 2.1;
      p.rKneeAngle = 2.55;
      p.torsoLean = touch ? 0.38 : -0.12;
      p.rShoulderAngle = touch ? 1.45 : -1.55;
      p.lShoulderAngle = touch ? 0.8 : -1.6;
      break;
    }
  }

  ctx.save();
  ctx.translate(p.x, groundY);
  ctx.scale(scale, scale);
  ctx.translate(-p.x, -groundY);
  drawKinematicStickman(ctx, p, 1, baseY);
  ctx.restore();

  if (hasSlideSparks) {
    ctx.save();
    ctx.fillStyle = isJukebox ? '#22d3ee' : '#22c55e';
    for (let g = 0; g < 3; g++) {
      const gx = p.x - 10 - g * 5;
      const gy = groundY - 2 - ((localT * 24 + g * 4) % 8);
      ctx.fillRect(gx, gy, 3, 2);
    }
    ctx.restore();
  }

  if (hasMiniBall) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(p.x + ballDx, groundY - 4 + ballDy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Pure White Text (#FFFFFF) with Bold Black Outline (#000000) below every dancer (strictly bounded per dancer lane!)
  if (label) {
    const laneMaxW = Math.max(58, maxLabelWidth ?? (isJukebox ? 94 : 165));
    const anchorX = isJukebox ? cx : p.x;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;

    const drawFittedLaneLine = (
      txt: string,
      ly: number,
      baseFont: number,
      fillHex = '#FFFFFF',
    ) => {
      let fSize = baseFont;
      ctx.font = `900 ${fSize}px "Inter", "Chakra Petch", system-ui, sans-serif`;
      const mW = ctx.measureText(txt).width;
      if (mW > laneMaxW) {
        fSize = Math.max(7.2, (baseFont * laneMaxW) / mW);
        ctx.font = `900 ${fSize.toFixed(1)}px "Inter", "Chakra Petch", system-ui, sans-serif`;
      }
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = Math.max(2.6, 3.3 * (fSize / baseFont));
      ctx.strokeText(txt, anchorX, ly);
      ctx.fillStyle = fillHex;
      ctx.fillText(txt, anchorX, ly);
    };

    const line1CenterY = groundY + Math.round(18 * scale) + 25;
    drawFittedLaneLine(label, line1CenterY, 9.2, '#FFFFFF');
    if (subLabel) {
      drawFittedLaneLine(subLabel, line1CenterY + 12.5, 8.5, '#FEF08A');
    }
    ctx.restore();
  }

  return {
    drawnX: p.x,
    celebrationNum: num,
    celebrationShortName: spec.shortName,
  };
}

export const drawCelebrationScene = drawStickmanCelebrationCanvas100;
