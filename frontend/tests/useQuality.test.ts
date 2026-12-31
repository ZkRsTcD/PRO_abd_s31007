// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, waitFor, cleanup } from '@testing-library/react';
import { useQuality } from '../src/quality/useQuality';
import { qualityApi } from '../src/quality/qualityApi';
import type { QualityDetails } from '../src/quality/typesQuality';

vi.mock('../src/quality/qualityApi', () => ({
    qualityApi: { getFilteredQuality: vi.fn(), getFilterListsData: vi.fn(), getDetails: vi.fn() },
}));
afterEach(cleanup);

const details = (id: number) => ({ id }) as unknown as QualityDetails;

describe('useQuality: inspection details', () => {
    beforeEach(() => {
        vi.mocked(qualityApi.getFilteredQuality).mockReset().mockResolvedValue([]);
        vi.mocked(qualityApi.getFilterListsData).mockReset().mockResolvedValue({ worksNos: [], partNos: [], machines: [] });
        vi.mocked(qualityApi.getDetails).mockReset();
    });

    it('closing details clears the data', async () => {
        vi.mocked(qualityApi.getDetails).mockResolvedValue(details(1));
        const { result } = renderHook(() => useQuality());
        await waitFor(() => expect(result.current.loading).toBe(false));
        act(() => result.current.setOpenedDetailsId(1));
        await waitFor(() => expect(result.current.qualityDetails).toEqual(details(1)));
        act(() => result.current.setOpenedDetailsId(null));
        await waitFor(() => expect(result.current.qualityDetails).toBeNull());
    });



});