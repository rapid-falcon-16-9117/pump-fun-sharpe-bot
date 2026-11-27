// Pump.fun Sharpe Sprint — Cleanest Paper Bot Wins.
// A two-sleeve paper bot tuned for hourly Sharpe, not raw PnL: a rider buys curves once their
// real SOL reserve reaches [40, 60] SOL and holds them toward completion (+100% TP, -12% SL,
// 0.24 SOL stake, 0.25 SOL total exposure cap), while a probe sleeve keeps the counted-mint
// pace at one round trip per 15 minutes of block time so the 20-mint guardrail is met on any
// window length. See strategy.ts for the full design and the dev-window evidence behind it.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
