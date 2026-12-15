// The campaign registry: six sets in rising difficulty. The lie count is
// computed from the scenes themselves so the HUD, README numbers and the
// campaign map can never drift from what is actually planted.
import { harbor } from './harbor.js';
import { market } from './market.js';
import { alpine } from './alpine.js';
import { glasshouse } from './glasshouse.js';
import { rooftop } from './rooftop.js';
import { observatory } from './observatory.js';

export const SETS = [harbor, market, alpine, glasshouse, rooftop, observatory];
export const TOTAL_LIES = SETS.reduce((n, s) => n + s.diffs.length, 0);
export const TOTAL_TIME = SETS.reduce((n, s) => n + s.time, 0);
