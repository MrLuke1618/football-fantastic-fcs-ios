import React, {useEffect, useMemo, useRef, useState} from 'react';
import {LANGUAGES_LIST, LanguageCode} from './i18nData';
import {gameAudio} from './utils/helper';

/**
 * Safely slices a Unicode string by grapheme clusters (or code points fallback)
 * so surrogate pairs, CJK characters, Arabic ligatures, and combining diacritics
 * (Vietnamese, Thai, Hindi) are NEVER split mid-character.
 */
export function sliceGraphemes(val: string, maxGraphemes = 24): string {
  if (!val) return '';
  const IntlWithSeg = Intl as unknown as {
    Segmenter?: new (
      locales?: string,
      options?: {granularity: 'grapheme'},
    ) => {segment: (input: string) => Iterable<{segment: string}>};
  };
  if (typeof Intl !== 'undefined' && typeof IntlWithSeg.Segmenter === 'function') {
    try {
      const seg = new IntlWithSeg.Segmenter(undefined, {granularity: 'grapheme'});
      const out: string[] = [];
      for (const item of seg.segment(val)) {
        if (out.length >= maxGraphemes) break;
        out.push(item.segment);
      }
      return out.join('');
    } catch {
      // Fall back to code-point Array.from
    }
  }
  return Array.from(val).slice(0, maxGraphemes).join('');
}

export function countGraphemes(val: string): number {
  if (!val) return 0;
  const IntlWithSeg = Intl as unknown as {
    Segmenter?: new (
      locales?: string,
      options?: {granularity: 'grapheme'},
    ) => {segment: (input: string) => Iterable<{segment: string}>};
  };
  if (typeof Intl !== 'undefined' && typeof IntlWithSeg.Segmenter === 'function') {
    try {
      const seg = new IntlWithSeg.Segmenter(undefined, {granularity: 'grapheme'});
      let c = 0;
      for (const _ of seg.segment(val)) {
        void _;
        c += 1;
      }
      return c;
    } catch {
      // Fallback
    }
  }
  return Array.from(val).length;
}

// ============================================================================
// JAPANESE LIVE ROMAJI-TO-KANA PHONETIC AUTO-CONVERTER (HIRAGANA & KATAKANA)
// ============================================================================

const ROMAJI_TO_HIRAGANA_ENTRIES: ReadonlyArray<[string, string]> = [
  ['kya', 'きゃ'], ['kyu', 'きゅ'], ['kyo', 'きょ'],
  ['sha', 'しゃ'], ['shu', 'しゅ'], ['sho', 'しょ'],
  ['sya', 'しゃ'], ['syu', 'しゅ'], ['syo', 'しょ'],
  ['cha', 'ちゃ'], ['chu', 'ちゅ'], ['cho', 'ちょ'],
  ['tya', 'ちゃ'], ['tyu', 'ちゅ'], ['tyo', 'ちょ'],
  ['nya', 'にゃ'], ['nyu', 'にゅ'], ['nyo', 'にょ'],
  ['hya', 'ひゃ'], ['hyu', 'ひゅ'], ['hyo', 'ひょ'],
  ['mya', 'みゃ'], ['myu', 'みゅ'], ['myo', 'みょ'],
  ['rya', 'りゃ'], ['ryu', 'りゅ'], ['ryo', 'りょ'],
  ['gya', 'ぎゃ'], ['gyu', 'ぎゅ'], ['gyo', 'ぎょ'],
  ['ja', 'じゃ'], ['ju', 'じゅ'], ['jo', 'じょ'],
  ['jya', 'じゃ'], ['jyu', 'じゅ'], ['jyo', 'じょ'],
  ['bya', 'びゃ'], ['byu', 'びゅ'], ['byo', 'びょ'],
  ['pya', 'ぴゃ'], ['pyu', 'ぴゅ'], ['pyo', 'ぴょ'],
  ['tsu', 'つ'], ['shi', 'し'], ['chi', 'ち'],
  ['ka', 'か'], ['ki', 'き'], ['ku', 'く'], ['ke', 'け'], ['ko', 'こ'],
  ['sa', 'さ'], ['si', 'し'], ['su', 'す'], ['se', 'せ'], ['so', 'そ'],
  ['ta', 'た'], ['ti', 'ち'], ['tu', 'つ'], ['te', 'て'], ['to', 'と'],
  ['na', 'な'], ['ni', 'に'], ['nu', 'ぬ'], ['ne', 'ね'], ['no', 'の'],
  ['ha', 'は'], ['hi', 'ひ'], ['fu', 'ふ'], ['hu', 'ふ'], ['he', 'へ'], ['ho', 'ほ'],
  ['ma', 'ま'], ['mi', 'み'], ['mu', 'む'], ['me', 'め'], ['mo', 'も'],
  ['ya', 'や'], ['yu', 'ゆ'], ['yo', 'よ'],
  ['ra', 'ら'], ['ri', 'り'], ['ru', 'る'], ['re', 'れ'], ['ro', 'ろ'],
  ['wa', 'わ'], ['wo', 'を'], ['nn', 'ん'], ["n'", 'ん'],
  ['ga', 'が'], ['gi', 'ぎ'], ['gu', 'ぐ'], ['ge', 'げ'], ['go', 'ご'],
  ['za', 'ざ'], ['ji', 'じ'], ['zi', 'じ'], ['zu', 'ず'], ['ze', 'ぜ'], ['zo', 'ぞ'],
  ['da', 'だ'], ['di', 'ぢ'], ['du', 'づ'], ['de', 'で'], ['do', 'ど'],
  ['ba', 'ば'], ['bi', 'び'], ['bu', 'ぶ'], ['be', 'べ'], ['bo', 'ぼ'],
  ['pa', 'ぱ'], ['pi', 'ぴ'], ['pu', 'ぷ'], ['pe', 'ぺ'], ['po', 'ぽ'],
  ['fa', 'ふぁ'], ['fi', 'ふぃ'], ['fe', 'ふぇ'], ['fo', 'ふぉ'],
  ['va', 'ゔぁ'], ['vi', 'ゔぃ'], ['vu', 'ゔ'], ['ve', 'ゔぇ'], ['vo', 'ゔぉ'],
  ['a', 'あ'], ['i', 'い'], ['u', 'う'], ['e', 'え'], ['o', 'お'],
  ['-', 'ー'],
];

function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60),
  );
}

export function convertRomajiStreamToKana(
  input: string,
  toKatakana = false,
): string {
  let result = '';
  let i = 0;
  while (i < input.length) {
    const rem = input.slice(i);
    const lowerRem = rem.toLowerCase();

    // Double consonant Sokuon (e.g. kk -> っk, tt -> っt, ss -> っs, pp -> っp)
    if (
      lowerRem.length >= 2 &&
      lowerRem[0] === lowerRem[1] &&
      /^[bcdfghjklmpqrstvwxyz]$/.test(lowerRem[0]) &&
      lowerRem[0] !== 'n'
    ) {
      result += toKatakana ? 'ッ' : 'っ';
      i += 1;
      continue;
    }

    // Single 'n' followed by non-vowel/non-y consonant -> ん / ン
    if (
      lowerRem.length >= 2 &&
      lowerRem[0] === 'n' &&
      /^[bcdfghjklmpqrstvwxz]$/.test(lowerRem[1])
    ) {
      result += toKatakana ? 'ン' : 'ん';
      i += 1;
      continue;
    }

    let matched = false;
    for (const [rom, hira] of ROMAJI_TO_HIRAGANA_ENTRIES) {
      if (lowerRem.startsWith(rom)) {
        result += toKatakana ? hiraganaToKatakana(hira) : hira;
        i += rom.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      result += input[i];
      i += 1;
    }
  }
  return result;
}

// ============================================================================
// VIETNAMESE LIVE TELEX ACCENT & TONE AUTO-HELPER
// ============================================================================

const VIET_VOWEL_TONE_TABLE: ReadonlyArray<[string, string, string, string, string, string]> = [
  ['a', 'á', 'à', 'ả', 'ã', 'ạ'],
  ['ă', 'ắ', 'ằ', 'ẳ', 'ẵ', 'ặ'],
  ['â', 'ấ', 'ầ', 'ẩ', 'ẫ', 'ậ'],
  ['e', 'é', 'è', 'ẻ', 'ẽ', 'ẹ'],
  ['ê', 'ế', 'ề', 'ể', 'ễ', 'ệ'],
  ['i', 'í', 'ì', 'ỉ', 'ĩ', 'ị'],
  ['o', 'ó', 'ò', 'ỏ', 'õ', 'ọ'],
  ['ô', 'ố', 'ồ', 'ổ', 'ỗ', 'ộ'],
  ['ơ', 'ớ', 'ờ', 'ở', 'ỡ', 'ợ'],
  ['u', 'ú', 'ù', 'ủ', 'ũ', 'ụ'],
  ['ư', 'ứ', 'ừ', 'ử', 'ữ', 'ự'],
  ['y', 'ý', 'ỳ', 'ỷ', 'ỹ', 'ỵ'],
  ['A', 'Á', 'À', 'Ả', 'Ã', 'Ạ'],
  ['Ă', 'Ắ', 'Ằ', 'Ẳ', 'Ẵ', 'Ặ'],
  ['Â', 'Ấ', 'Ầ', 'Ẩ', 'Ẫ', 'Ậ'],
  ['E', 'É', 'È', 'Ẻ', 'Ẽ', 'Ẹ'],
  ['Ê', 'Ế', 'Ề', 'Ể', 'Ễ', 'Ệ'],
  ['I', 'Í', 'Ì', 'Ỉ', 'Ĩ', 'Ị'],
  ['O', 'Ó', 'Ò', 'Ỏ', 'Õ', 'Ọ'],
  ['Ô', 'Ố', 'Ồ', 'Ổ', 'Ỗ', 'Ộ'],
  ['Ơ', 'Ớ', 'Ờ', 'Ở', 'Ỡ', 'Ợ'],
  ['U', 'Ú', 'Ù', 'Ủ', 'Ũ', 'Ụ'],
  ['Ư', 'Ứ', 'Ừ', 'Ử', 'Ữ', 'Ự'],
  ['Y', 'Ý', 'Ỳ', 'Ỷ', 'Ỹ', 'Ỵ'],
];

const TONE_KEY_INDEX: Record<string, number> = {
  z: 0,
  s: 1, // sắc
  f: 2, // huyền
  r: 3, // hỏi
  x: 4, // ngã
  j: 5, // nặng
};

export function applyVietnameseTelexStep(raw: string): string {
  if (!raw || raw.length < 2) return raw;
  let out = raw
    .replace(/dd/g, 'đ')
    .replace(/DD/g, 'Đ')
    .replace(/Dd/g, 'Đ')
    .replace(/aa/g, 'â')
    .replace(/AA/g, 'Â')
    .replace(/Aa/g, 'Â')
    .replace(/aw/g, 'ă')
    .replace(/AW/g, 'Ă')
    .replace(/Aw/g, 'Ă')
    .replace(/ee/g, 'ê')
    .replace(/EE/g, 'Ê')
    .replace(/Ee/g, 'Ê')
    .replace(/oo/g, 'ô')
    .replace(/OO/g, 'Ô')
    .replace(/Oo/g, 'Ô')
    .replace(/ow/g, 'ơ')
    .replace(/OW/g, 'Ơ')
    .replace(/Ow/g, 'Ơ')
    .replace(/uw/g, 'ư')
    .replace(/UW/g, 'Ư')
    .replace(/Uw/g, 'Ư');

  // Check if the last character typed is a Telex tone key (s, f, r, x, j, z) following a word with a Vietnamese vowel
  const lastChar = out[out.length - 1];
  const lowerLast = lastChar?.toLowerCase() || '';
  if (lowerLast in TONE_KEY_INDEX) {
    const toneIdx = TONE_KEY_INDEX[lowerLast];
    const lastSpaceIdx = Math.max(out.lastIndexOf(' '), out.lastIndexOf('-'));
    const wordBody = out.slice(lastSpaceIdx + 1, out.length - 1);
    if (wordBody.length >= 1) {
      const chars = Array.from(wordBody);
      // Find rightmost vowel in the current syllable to place the tone mark cleanly
      let targetPos = -1;
      for (let idx = chars.length - 1; idx >= 0; idx--) {
        const ch = chars[idx];
        const row = VIET_VOWEL_TONE_TABLE.find((r) => r.includes(ch));
        if (row) {
          // Prefer circumflex/horn/breve vowels (ê, ô, ơ, ư, â, ă) immediately if present
          if (['ă', 'â', 'ê', 'ô', 'ơ', 'ư', 'Ă', 'Â', 'Ê', 'Ô', 'Ơ', 'Ư'].includes(row[0])) {
            targetPos = idx;
            break;
          }
          if (targetPos === -1) {
            targetPos = idx;
          }
        }
      }
      if (targetPos >= 0) {
        const curVowel = chars[targetPos];
        const row = VIET_VOWEL_TONE_TABLE.find((r) => r.includes(curVowel));
        if (row) {
          const replacement = row[toneIdx];
          if (replacement !== curVowel) {
            chars[targetPos] = replacement;
            out = out.slice(0, lastSpaceIdx + 1) + chars.join('');
          }
        }
      }
    }
  }
  return out;
}

// ============================================================================
// ON-SCREEN NATIVE CHARACTER DECKS FOR ALL 22 LANGUAGES / SCRIPTS
// ============================================================================

type JaSubPad = 'HIRAGANA' | 'KATAKANA' | 'KANJI';

const JA_HIRAGANA_KEYS = [
  'あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ',
  'さ', 'し', 'す', 'せ', 'そ', 'た', 'ち', 'つ', 'て', 'と',
  'な', 'に', 'ぬ', 'ね', 'の', 'は', 'ひ', 'ふ', 'へ', 'ほ',
  'ま', 'み', 'む', 'め', 'も', 'や', 'ゆ', 'よ', 'ら', 'り',
  'る', 'れ', 'ろ', 'わ', 'ん', 'が', 'ざ', 'だ', 'ば', 'っ',
];

const JA_KATAKANA_KEYS = [
  'ア', 'イ', 'ウ', 'エ', 'オ', 'カ', 'キ', 'ク', 'ケ', 'コ',
  'サ', 'シ', 'ス', 'セ', 'ソ', 'タ', 'チ', 'ツ', 'テ', 'ト',
  'ナ', 'ニ', 'ヌ', 'ネ', 'ノ', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
  'マ', 'ミ', 'ム', 'メ', 'モ', 'ヤ', 'ユ', 'ヨ', 'ラ', 'リ',
  'ル', 'レ', 'ロ', 'ワ', 'ン', 'ガ', 'ザ', 'ダ', 'バ', 'ー',
];

const JA_FOOTBALL_KANJI_KEYS = [
  '翔', '蓮', '翼', '龍', '神', '王', '星', '健', '海', '光',
  '颯', '大', '空', '輝', '勇', '誠', '優', '斗', '太', '郎',
  '佐藤', '鈴木', '高橋', '田中', '山本', '中村', '小林', '吉田',
];

const VI_DIACRITIC_KEYS = [
  'ă', 'â', 'đ', 'ê', 'ô', 'ơ', 'ư', 'Đ',
  'á', 'à', 'ả', 'ã', 'ạ', 'ấ', 'ầ', 'ắ',
  'ế', 'ề', 'ể', 'ố', 'ồ', 'ớ', 'ờ', 'ứ',
  'ừ', 'ử', 'ý', 'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng',
];

const KO_HANGUL_KEYS = [
  '김', '이', '박', '손', '황', '강', '정', '조', '윤', '장',
  '민', '준', '호', '성', '진', '우', '현', '서', '태', '영',
  '규', '석', '훈', '재', '승', '하', '도', '지', '건', '원',
];

const ZH_HANZI_KEYS = [
  '龙', '星', '翔', '威', '豪', '杰', '冠', '军', '风', '雷',
  '云', '武', '王', '李', '张', '陈', '林', '宇', '轩', '鹏',
  '飞', '锋', '神', '耀', '天', '明', '浩', '金', '海', '勝',
];

const AR_ARABIC_KEYS = [
  'ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر',
  'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف',
  'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي', 'ة', 'أ',
];

const HI_DEVANAGARI_KEYS = [
  'अ', 'आ', 'इ', 'ई', 'उ', 'ए', 'ओ', 'क', 'ख', 'ग',
  'च', 'ज', 'त', 'द', 'न', 'प', 'ब', 'म', 'य', 'र',
  'ल', 'व', 'श', 'स', 'ह', 'ा', 'ि', 'ी', 'ु', 'े', 'ो', 'ं',
];

const RU_CYRILLIC_KEYS = [
  'А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'Й',
  'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У',
  'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Э', 'Ю', 'Я', 'а',
  'е', 'и', 'о', 'р', 'с', 'т', 'н', 'в', 'к', 'м',
];

const TH_THAI_KEYS = [
  'ก', 'ข', 'ค', 'ง', 'จ', 'ช', 'ซ', 'ญ', 'ด', 'ต',
  'ถ', 'ท', 'ธ', 'น', 'บ', 'ป', 'ผ', 'พ', 'ฟ', 'ม',
  'ย', 'ร', 'ล', 'ว', 'ศ', 'ส', 'ห', 'อ', 'า', 'ิ', 'ี', 'ุ', 'ู', 'เ', 'แ', 'โ', '่', '้',
];

const EL_GREEK_KEYS = [
  'Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ', 'Ι', 'Κ',
  'Λ', 'Μ', 'Ν', 'Ξ', 'Ο', 'Π', 'Ρ', 'Σ', 'Τ', 'Υ',
  'Φ', 'Χ', 'Ψ', 'Ω', 'ά', 'έ', 'ή', 'ί', 'ό', 'ύ', 'ώ', 'ς',
];

const ACCENTED_LATIN_KEYS = [
  'á', 'é', 'í', 'ó', 'ú', 'ñ', 'Ñ', 'ü', 'Ü', 'ö',
  'ä', 'ß', 'ç', 'Ç', 'ã', 'õ', 'ê', 'â', 'î', 'ô',
  'ğ', 'Ğ', 'ş', 'Ş', 'ı', 'İ', 'ł', 'Ł', 'ń', 'ś', 'ź', 'ż', 'å', 'ø',
];

export interface MultilingualNameInputProps {
  id?: string;
  value: string;
  onChange: (nextVal: string) => void;
  onSubmit?: (finalVal: string) => void;
  language?: LanguageCode;
  maxGraphemes?: number;
  placeholder?: string;
  label?: string;
  autoFocus?: boolean;
  compact?: boolean;
  submitButtonLabel?: string;
  className?: string;
}

/**
 * Universal Multilingual Name Input (`<MultilingualNameInput />`)
 * 1. OS Hardware Keyboard & IME Composition Safe (`isComposingRef`, `keyCode === 229`, `stopPropagation()`)
 * 2. Zero `uppercase` CSS mangling + `dir="auto"` RTL/LTR support + Grapheme-safe slicing (`max 24`)
 * 3. Toggleable Built-In On-Screen `⌨️ Native Script Pad` + Live Japanese Romaji-to-Kana & Vietnamese Telex Helpers!
 */
export function MultilingualNameInput({
  id,
  value,
  onChange,
  onSubmit,
  language = 'en',
  maxGraphemes = 24,
  placeholder = 'Type name in any language...',
  label,
  autoFocus = false,
  compact = false,
  submitButtonLabel,
  className = '',
}: MultilingualNameInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isComposingRef = useRef<boolean>(false);

  const [isPadOpen, setIsPadOpen] = useState<boolean>(false);
  const [padLang, setPadLang] = useState<LanguageCode>(language);
  const [jaSubPad, setJaSubPad] = useState<JaSubPad>('HIRAGANA');
  const [phoneticHelperOn, setPhoneticHelperOn] = useState<boolean>(
    language === 'ja' || language === 'vi',
  );

  useEffect(() => {
    setPadLang(language);
    if (language === 'ja' || language === 'vi') {
      setPhoneticHelperOn(true);
    }
  }, [language]);

  const activeLangSpec = useMemo(
    () => LANGUAGES_LIST.find((l) => l.code === padLang) || LANGUAGES_LIST[0],
    [padLang],
  );

  const applyProcessedValue = (rawVal: string, fromCompositionEnd = false) => {
    let next = rawVal;
    if (!isComposingRef.current && !fromCompositionEnd && phoneticHelperOn) {
      if (padLang === 'ja' && (jaSubPad === 'HIRAGANA' || jaSubPad === 'KATAKANA')) {
        next = convertRomajiStreamToKana(next, jaSubPad === 'KATAKANA');
      } else if (padLang === 'vi') {
        next = applyVietnameseTelexStep(next);
      }
    }
    onChange(sliceGraphemes(next, maxGraphemes));
  };

  const insertTokenAtCursor = (token: string) => {
    const el = inputRef.current;
    if (!el) {
      onChange(sliceGraphemes(value + token, maxGraphemes));
      gameAudio.playCrispClick();
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const merged = value.slice(0, start) + token + value.slice(end);
    const sliced = sliceGraphemes(merged, maxGraphemes);
    onChange(sliced);
    gameAudio.playCrispClick();
    requestAnimationFrame(() => {
      try {
        el.focus();
        const nextPos = Math.min(sliced.length, start + token.length);
        el.setSelectionRange(nextPos, nextPos);
      } catch {
        // Ignore selection errors
      }
    });
  };

  const handleBackspaceKey = () => {
    const chars = Array.from(value);
    if (chars.length === 0) return;
    chars.pop();
    onChange(chars.join(''));
    gameAudio.playCrispClick();
    inputRef.current?.focus();
  };

  const padKeys = useMemo(() => {
    switch (padLang) {
      case 'ja':
        return jaSubPad === 'KATAKANA'
          ? JA_KATAKANA_KEYS
          : jaSubPad === 'KANJI'
            ? JA_FOOTBALL_KANJI_KEYS
            : JA_HIRAGANA_KEYS;
      case 'vi':
        return VI_DIACRITIC_KEYS;
      case 'ko':
        return KO_HANGUL_KEYS;
      case 'zh':
        return ZH_HANZI_KEYS;
      case 'ar':
        return AR_ARABIC_KEYS;
      case 'hi':
        return HI_DEVANAGARI_KEYS;
      case 'ru':
        return RU_CYRILLIC_KEYS;
      case 'th':
        return TH_THAI_KEYS;
      case 'el':
        return EL_GREEK_KEYS;
      default:
        return ACCENTED_LATIN_KEYS;
    }
  }, [jaSubPad, padLang]);

  const graphemeLen = countGraphemes(value);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-black text-emerald-300">
          <label htmlFor={id}>{label}</label>
          <span className="text-[10px] font-bold text-slate-400">
            {graphemeLen}/{maxGraphemes} • OS IME Ready
          </span>
        </div>
      )}

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5">
        <input
          ref={inputRef}
          id={id}
          type="text"
          dir="auto"
          lang={padLang}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            isComposingRef.current = false;
            applyProcessedValue(e.currentTarget.value, true);
          }}
          onChange={(e) => {
            if (isComposingRef.current) {
              // During active OS IME composition, keep raw intermediate text untouched!
              onChange(e.target.value);
              return;
            }
            applyProcessedValue(e.target.value, false);
          }}
          onKeyDown={(e) => {
            // Always stop propagation so Q/W/E/C/1/2/3/Space/Arrows NEVER trigger game hotkeys!
            e.stopPropagation();
            const isImeComposing = Boolean(
              e.nativeEvent.isComposing ||
                isComposingRef.current ||
                e.keyCode === 229,
            );
            if (isImeComposing) {
              return;
            }
            if (e.key === 'Enter' && onSubmit) {
              e.preventDefault();
              onSubmit(sliceGraphemes(value.trim(), maxGraphemes));
            }
          }}
          onKeyUp={(e) => {
            e.stopPropagation();
          }}
          className={`flex-1 min-w-[150px] ${
            compact ? 'min-h-[36px] px-2.5 py-1 text-xs sm:text-sm' : 'min-h-[42px] px-3 py-1.5 text-sm sm:text-base'
          } bg-slate-900 border-2 border-emerald-500/60 focus:border-amber-400 rounded-xl font-bold text-white placeholder-slate-400 leading-normal focus:outline-none`}
        />

        <button
          type="button"
          onClick={() => {
            setIsPadOpen((o) => !o);
            gameAudio.playCrispClick();
          }}
          title="Toggle Built-In Multilingual Native Script Pad & Phonetic Helper (Romaji➔Kana / Telex / Hangul / Kanji / Arabic / Cyrillic)"
          className={`shrink-0 ${
            compact ? 'min-h-[36px] px-2.5 py-1 text-[11px]' : 'min-h-[42px] px-3 py-1.5 text-xs'
          } rounded-xl font-black border transition-colors whitespace-nowrap ${
            isPadOpen
              ? 'bg-amber-400 border-white text-slate-950 shadow'
              : 'bg-slate-900 hover:bg-slate-800 border-emerald-500/45 text-emerald-300'
          }`}>
          ⌨️ {activeLangSpec.nativeName}
        </button>

        {submitButtonLabel && onSubmit && (
          <button
            type="button"
            onClick={() => {
              onSubmit(sliceGraphemes(value.trim(), maxGraphemes));
            }}
            className={`shrink-0 ${
              compact ? 'min-h-[36px] px-3 py-1 text-xs' : 'min-h-[42px] px-4 py-1.5 text-xs sm:text-sm'
            } bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white rounded-xl font-black shadow whitespace-nowrap transition-colors`}>
            {submitButtonLabel}
          </button>
        )}
      </div>

      {/* Built-In Zero-Scroll On-Screen Native Script Pad & Phonetic Converter */}
      {isPadOpen && (
        <div
          onKeyDown={(e) => e.stopPropagation()}
          className="bg-slate-900 border border-amber-400/60 rounded-xl p-2 flex flex-col gap-1.5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                aria-label="Select Native Script Pad Language"
                value={padLang}
                onChange={(e) => {
                  const nextL = e.target.value as LanguageCode;
                  setPadLang(nextL);
                  if (nextL === 'ja' || nextL === 'vi') {
                    setPhoneticHelperOn(true);
                  }
                  gameAudio.playCrispClick();
                }}
                className="min-h-[32px] w-auto min-w-[210px] max-w-full pl-3 pr-8 py-1 leading-normal bg-slate-950 text-amber-300 border border-emerald-500/45 rounded-lg text-xs font-black cursor-pointer">
                {LANGUAGES_LIST.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-950 text-white">
                    ⌨️ {l.nativeName} ({l.englishName})
                  </option>
                ))}
              </select>

              {padLang === 'ja' && (
                <>
                  {(
                    [
                      {id: 'HIRAGANA' as const, lbl: 'あ Hiragana'},
                      {id: 'KATAKANA' as const, lbl: 'ア Katakana'},
                      {id: 'KANJI' as const, lbl: '漢字 Kanji'},
                    ]
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setJaSubPad(m.id);
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[28px] px-2 py-0.5 rounded-lg text-[10px] font-black border ${
                        jaSubPad === m.id
                          ? 'bg-emerald-500 border-white text-slate-950'
                          : 'bg-slate-950 border-slate-700 text-slate-200'
                      }`}>
                      {m.lbl}
                    </button>
                  ))}

                  {jaSubPad !== 'KANJI' && (
                    <button
                      type="button"
                      onClick={() => {
                        setPhoneticHelperOn((v) => !v);
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[28px] px-2 py-0.5 rounded-lg text-[10px] font-black border ${
                        phoneticHelperOn
                          ? 'bg-amber-400 border-white text-slate-950'
                          : 'bg-slate-950 border-slate-700 text-slate-400'
                      }`}>
                      ⚡ Romaji➔Kana: {phoneticHelperOn ? 'ON' : 'OFF'}
                    </button>
                  )}
                </>
              )}

              {padLang === 'vi' && (
                <button
                  type="button"
                  onClick={() => {
                    setPhoneticHelperOn((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  title="Type aa➔â, aw➔ă, dd➔đ, ee➔ê, oo➔ô, ow➔ơ, uw➔ư + s/f/r/x/j tones on any English keyboard!"
                  className={`min-h-[28px] px-2 py-0.5 rounded-lg text-[10px] font-black border ${
                    phoneticHelperOn
                      ? 'bg-amber-400 border-white text-slate-950'
                      : 'bg-slate-950 border-slate-700 text-slate-400'
                  }`}>
                  ⚡ Live Telex (aa➔â, dd➔đ, s/f/r/x/j): {phoneticHelperOn ? 'ON' : 'OFF'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => insertTokenAtCursor(' ')}
                className="min-h-[28px] px-2 py-0.5 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-lg text-[10px] font-black">
                ␣ Space
              </button>
              <button
                type="button"
                onClick={handleBackspaceKey}
                className="min-h-[28px] px-2 py-0.5 bg-slate-950 hover:bg-rose-700 border border-slate-700 text-amber-300 hover:text-white rounded-lg text-[10px] font-black">
                ⌫ Back
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  gameAudio.playCrispClick();
                  inputRef.current?.focus();
                }}
                className="min-h-[28px] px-2 py-0.5 bg-slate-950 hover:bg-rose-600 border border-rose-500/40 text-rose-300 hover:text-white rounded-lg text-[10px] font-black">
                ✕ Clear
              </button>
            </div>
          </div>

          {/* Horizontal 1-Tap Native Character Strip */}
          <div className="flex flex-wrap gap-1">
            {padKeys.map((ch, idx) => (
              <button
                key={`${ch}_${idx}`}
                type="button"
                onClick={() => insertTokenAtCursor(ch)}
                className="min-w-[30px] min-h-[30px] px-1.5 py-0.5 bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/35 rounded-lg text-xs font-bold transition-colors">
                {ch}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
