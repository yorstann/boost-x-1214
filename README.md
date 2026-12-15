# Boost X — 14 December edition

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/yorstann/boost-x-1214/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/yorstann/boost-x-1214/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

Four quote posts from [@yorstan_id](https://x.com/yorstan_id), each quoting a
different [@makefunai](https://x.com/makefunai) pool post, with each quoted
post liked from the same account:

- The Token Launch Radar results announcement
- Shelf-Made Tycoon, a cozy warehouse game built with Claude Code
- Swipefast, a checkout for coaches with verified Stripe revenue
- WalletFeed, Apple Card transactions exported to CSV and YNAB

`POSTS.json` names the four posts. `main.ts` (Node 22, standard library only,
no network) validates the list — count, URL shape, single account, no
duplicates, nothing predating the pool floor — and copies it into the output
directory unchanged. Running it twice writes identical bytes.

MIT licensed.
