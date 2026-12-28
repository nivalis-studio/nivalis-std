/* Letters that Unicode does not decompose into a base letter and an accent */
const LIGATURES: Record<string, string> = {
  œ: 'oe',
  æ: 'ae',
  ß: 'ss',
  ø: 'o',
  ł: 'l',
};

/**
 * Turns a text into a URL slug.
 * @example
 * slugify("Bonjour l'Amérique !"); // 'bonjour-lamerique'
 * slugify('Œuvre d’été'); // 'oeuvre-dete'
 */
export const slugify = (text: string): string =>
  text
    .normalize('NFD')
    .toLowerCase()
    .replaceAll(/[œæßøł]/g, letter => LIGATURES[letter])
    .replaceAll(/\s+/g, '-')
    .replaceAll(/[^\w-]+/g, '')
    .replaceAll(/-{2,}/g, '-')
    .replaceAll(/^-|-$/g, '');
