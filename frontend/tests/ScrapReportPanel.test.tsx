// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import ScrapReportPanel from '../src/scrap/components/ScrapReportPanel'

vi.mock('../src/i18n/LanguageContext', async () => {
    const { translations } = await import('../src/i18n/translations');
    return { useLanguage: () => ({ t: translations.pl }) };
});
afterEach(cleanup);

const cells = (nazwa: string) => {
    const row = screen.getAllByRole('row').find((r) => r.textContent?.startsWith(nazwa));
    return Array.from(row!.querySelectorAll('td')).map((td) => td.textContent);
};

describe('ScrapReportPanel: percentage shares', () => {
    const report = [{ groupBy: 'M01', cnt: 5, prodCnt: 300 }, { groupBy: 'M02', cnt: 1, prodCnt: 50 }];

    it('Machine mode: share in scrap, for totalprod and per machine', () => {
        render(<ScrapReportPanel reportData={report} reportMode="Machine" />);
        expect(cells('M01')).toEqual(['M01', '5 (83.3%)', '1.4%', '1.6%', '300']);
        expect(cells('M02')).toEqual(['M02', '1 (16.7%)', '0.3%', '2.0%', '50']);
    });
    it('empty report not breaking full component and doesnt display NaN', () => {
        render(<ScrapReportPanel reportData={[]} reportMode="Machine" />);
        expect(document.body.textContent).not.toContain('NaN');
    });
    it('Reason mode: total production is the same in every row and is not adding up', () => {
        const byReasons = [{ groupBy: 'Pęknięcie', cnt: 6, prodCnt: 450 }, { groupBy: 'Wymiar', cnt: 4, prodCnt: 450 }];
        render(<ScrapReportPanel reportData={byReasons} reportMode="Reason" />);
        expect(cells('Pęknięcie')[2]).toBe('1.3%');
    });
});