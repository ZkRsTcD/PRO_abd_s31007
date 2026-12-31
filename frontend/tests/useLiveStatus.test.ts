// @vitest-environment jsdom

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act, cleanup } from '@testing-library/react';
import { getMachineStatus, useLiveStatus } from '../src/liveStatus/useLiveStatus';
import { liveStatusApi } from '../src/liveStatus/liveStatusApi';
import type { LiveStatusPanelData } from '../src/liveStatus/typesLiveStatus';

vi.mock('../src/liveStatus/liveStatusApi', () => ({ liveStatusApi: { getLiveStatus: vi.fn() } }));
afterEach(cleanup);

const ONE_MINUTE = 60_000;
const NOW = new Date('2026-12-24T12:00:00Z');
const data = (updatedAt?: string | null) => ({ UpdatedAt: updatedAt }) as unknown as LiveStatusPanelData;
const timeAgo = (ms: number) => new Date(NOW.getTime() - ms).toISOString();

describe('getMachineStatus (offline status after 10 minutes)', () => {
    beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(NOW); });
    afterEach(() => { vi.useRealTimers(); });

    it('machine updated a minute ago is running', () => {
        expect(getMachineStatus(data(timeAgo(ONE_MINUTE)))).toEqual({ status: 'RUNNING', howLongAgo: 1 });
    });
    it('more than 10 minutes means OFFLINE', () => {
        expect(getMachineStatus(data(timeAgo(10 * ONE_MINUTE + 1))).status).toBe('OFFLINE');
    });
    it.each([null, undefined])('no UpdatedAt (%s) means OFFLINE', (brak) => {
        expect(getMachineStatus(data(brak))).toEqual({ status: 'OFFLINE', howLongAgo: Infinity });
    });
});

describe('useLiveStatus (getting data)', () => {
    const getData = vi.mocked(liveStatusApi.getLiveStatus);
    const timeGoesBy = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
    const isHidden = (wartosc: boolean) =>
        Object.defineProperty(document, 'hidden', { configurable: true, value: wartosc });

    beforeEach(() => {
        vi.useFakeTimers();
        getData.mockReset();
        getData.mockResolvedValue([]);
        isHidden(false);
    });
    afterEach(() => { vi.useRealTimers(); });

    it('download data at start and then every 5 seconds', async () => {
        renderHook(() => useLiveStatus());
        await timeGoesBy(0); 
        expect(getData).toHaveBeenCalledTimes(1);
        await timeGoesBy(5000); 
        expect(getData).toHaveBeenCalledTimes(2);
        await timeGoesBy(5000); 
        expect(getData).toHaveBeenCalledTimes(3);
    });
    it('no data polling with hidden browser', async () => {
        renderHook(() => useLiveStatus());
        await timeGoesBy(0);
        isHidden(true);
        await timeGoesBy(20_000);
        expect(getData).toHaveBeenCalledTimes(1);
    });
    it('no data polling after unmount', async () => {
        const { unmount } = renderHook(() => useLiveStatus());
        await timeGoesBy(0);
        unmount();
        await timeGoesBy(30_000);
        expect(getData).toHaveBeenCalledTimes(1);
    });
    it('enabled=false no data polling', async () => {
        renderHook(() => useLiveStatus(false));
        await timeGoesBy(30_000);
        expect(getData).not.toHaveBeenCalled();
    });
    it('API error goes to "error" and previously fetched data remains on the screen', async () => {
        getData.mockResolvedValueOnce([{ id: 1 } as unknown as LiveStatusPanelData]);
        const { result } = renderHook(() => useLiveStatus());
        await timeGoesBy(0);
        expect(result.current.liveStatusData).toHaveLength(1);
        getData.mockRejectedValueOnce(new Error('Brak połączenia'));
        await timeGoesBy(5000);
        expect(result.current.error).toBe('Brak połączenia');
        expect(result.current.liveStatusData).toHaveLength(1);
    });
});



