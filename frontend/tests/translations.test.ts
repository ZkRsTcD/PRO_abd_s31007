import { expect, it } from 'vitest';
import { translations } from "../src/i18n/translations";

const klucze = (obj: object, prefix = ''): string[] =>
    Object.entries(obj).flatMap(([k, v]) =>
        typeof v === 'object' && v !== null ? klucze(v, `${prefix}${k}.`) : [`${prefix}${k}`]);

it('pl and en identical keyses', () => {
    const pl = klucze(translations.pl).sort(), en = klucze(translations.en).sort();
    expect({ brakWEn: pl.filter(k => !en.includes(k)), brakWPl: en.filter(k => !pl.includes(k)) })
        .toEqual({ brakWEn: [], brakWPl: [] });
});

