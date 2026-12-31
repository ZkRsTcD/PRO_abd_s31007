import { expect, it } from 'vitest';
import { formatSecondsToTime } from "../src/shared/formatters";

it.each([[0,'00:00'],[59,'00:59'],[3600,'01:00:00'],[3661,'01:01:01'],[90061,'25:01:01']])
('%i s -> %s', (input, expected) => expect(formatSecondsToTime(input)).toBe(expected));

