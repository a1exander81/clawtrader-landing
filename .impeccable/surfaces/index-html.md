---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## Scope and mode
The public landing page (`index.html` + `scripts.js`, Vercel, auto-deploys from `main`). Mode: Persuade. Visual system: `DESIGN.md` ("The Open Ledger").

## Audience and job
A cold visitor, mostly on a phone, arriving from X or Telegram. Job: decide in seconds whether the record is real, then join @RightclawTrade and ask for an invite. Proof: the example Telegram card and the live paper book (BingX now / Bybit archive / Hyperliquid side book). Action: Join the channel.

## Section contract (fixed order)
1. **Hero:** chip, slogan "TRADE LIKE A MACHINE", one paragraph, Join + "See the paper book", invitation note, three stats, example card (MOCK, figures that add up, not-financial-advice line inside).
2. **Paper book `#book`:** "EVERY TRADE. ON THE RECORD."; intro; live all-books line; risk line; panel (tabs, verdict, five metrics, curve, folded "What's in this book", note, "See every trade").
3. **How it works `#how`:** "THREE SESSIONS. ONE DECISION."; intro; scan-time clocks `#sessions` in visitor time; four steps.
4. **Features `#features`:** "EVERY RULE. AUTOMATED."; one intro line; four mechanisms (Liquidation Guard and Kill Rule state their thresholds). No Telegram strip: the Join buttons carry the channel.
5. **FAQ `#faq`:** seven questions, native details, one open at a time.
6. **CTA `#cta`:** "LET THE RULES TRADE."; Join; invitation note; risk line.

## Owner decisions (binding until the owner changes them)
- Keep the hype slogans and headlines; critique a headline only if it is factually wrong.
- Positive narrative (2026-12-12): no loss language in headlines or prose; the record stays complete (every trade, each book's real result, drawdown row, red-below-start curve, risk / not-financial-advice line).
- Say "BingX"; don't state that real-money trading isn't open.
- Headline figures are the full book; "What invited users run" and operator-only tests live in the fold.
- The Bybit archive carries one factual note: recorded before paper liquidation was modelled.
- Session clocks show no reward:risk floors or pair lists.
- The decoration layer (canvas, glows, hero grid, ghost numerals, emoji tiles) is retired: removed in `U-LANDING-BASELINE1`.

## Definition of done
The page is done when a critique finds no P0 or P1, every factual claim checks out against the bot repo, and the page matches `DESIGN.md` and this brief. After that, a critique round is opened only by: a regression, a new fact from the owner, a deliberate change to this brief or `DESIGN.md`, or a change in the bot that a claim depends on. P2/P3 findings that conflict with an owner decision above are not re-raised.

## Unresolved (owner inputs)
- Operator FAQ: who runs it, what happens after someone asks in the channel, contact line.
- Bybit archive: page total (trades table) vs the bot's 9,706.33 archive ledger, $330.04 apart; to be explained from the VPS.
- Hyperliquid side book: whether its pre-11-Dec trades need the same liquidation note.
