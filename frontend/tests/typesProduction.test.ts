import { expect, it } from 'vitest';
import { ProductionBatchSchema } from "../src/production/typesProduction";

const wiersz = { id: 1, machine_code: 'M01', timestart: '2025-06-01T08:00:00', worksorder: 'WO1', partnum: 'P1',
    name: 'Receptura A', quantity: 10, fname: 'Obi', sname: 'Kenobi', timework: 20, timewait: 3, reason: 'Awaria' };

it.each([null, undefined])('cycle accept without stoppage (reason = %s)', (reason) => {
    expect(ProductionBatchSchema.safeParse({ ...wiersz, reason }).success).toBe(true);
});

it.each([
    ['id as text', { ...wiersz, id: '1' }],
    ['quantity as text', { ...wiersz, quantity: '10' }],
])('rejects: %s', (_opis, dane) => {
    expect(ProductionBatchSchema.safeParse(dane).success).toBe(false);
});

