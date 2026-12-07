// Open Trivia DB metinleri HTML kodlu gelir:  &quot; → "   &#039; → '   &amp; → &
// Bu dosya o kodları gerçek karakterlere çevirir.

// İsimli kodların karşılıkları. API'de en sık görülenler.
const NAMED_ENTITIES = {
  quot: '"',
  apos: "'",
  amp: '&',
  lt: '<',
  gt: '>',
  deg: '°',
  sup2: '²',
  atilde: 'ã',
  aacute: 'á',
  eacute: 'é',
  oacute: 'ó',
  ocirc: 'ô',
  ouml: 'ö',
  uuml: 'ü',
  ccedil: 'ç',
  ntilde: 'ñ',
};

// Üç biçimi yakalar: &#039; (onluk)  &#x27; (onaltılık)  &quot; (isimli)
const ENTITY_PATTERN = /&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi;

export function decodeHtml(text) {
  // Metin değilse (undefined, null, sayı) dokunmadan geri döndür
  if (typeof text !== 'string') {
    return text;
  }

  // replace, desene uyan HER kod için bu fonksiyonu çağırır;
  // fonksiyon ne döndürürse kod onunla değiştirilir.
  return text.replace(ENTITY_PATTERN, (match, code) => {
    // match → bulunan kodun tamamı, örn. "&#039;"
    // code  → & ile ; arasındaki kısım, örn. "#039"

  
    if (code.startsWith('#')) {
      const isHex = code.startsWith('#x');
      const num = parseInt(isHex ? code.slice(2) : code.slice(1), isHex ? 16 : 10);
      if (isNaN(num)) {
        return match;
      }
      return String.fromCodePoint(num);
    }

    // ───────── BOŞLUK 2 (1–2 satır) ─────────
    // İsimli kod: tabloda varsa karşılığını, yoksa match'i döndür
    // ─────────────────────────────────────────

  });
}