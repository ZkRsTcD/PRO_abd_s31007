import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/shared/httpClient', () => ({ httpClient: { get: vi.fn() } }));

import { httpClient } from '../src/shared/httpClient';
import { liveStatusApi } from '../src/liveStatus/liveStatusApi';

describe('liveStatusApi: Zod types validation', () => {
    beforeEach(() => { vi.mocked(httpClient.get).mockReset(); });

    it('empty list is valid', async () => {
        vi.mocked(httpClient.get).mockResolvedValue({ data: [] });
        await expect(liveStatusApi.getLiveStatus()).resolves.toEqual([]);
    });
    it.each([
        ['wrong structure element', [{ id: 'abc' }]],
        ['not list but object', {}],
        ['null', null],
    ])('rejects answer: %s', async (_opis, odpowiedz) => {
        vi.mocked(httpClient.get).mockResolvedValue({ data: odpowiedz });
        await expect(liveStatusApi.getLiveStatus()).rejects.toThrow();
    });
});