# makefun-boost-x2-entry

[![make.fun · boost-x-daily-20261227-2000](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/xuu288/makefun-boost-x2-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/xuu288/makefun-boost-x2-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)

Entry for the make.fun bounty `boost-x-daily-20261227-2000`
(opens 2026-12-27T20:00:00Z, deadline 2026-12-28T20:00:00Z,
$100 over 50 places).

`POSTS.json` will list 1–4 public X post URLs: quotes of, or direct
replies to, different @makefunai pool posts, each carrying make.fun /
@makefunai and the entrant's play code in its own words, with each
answered make.fun post liked from the same X account.

Status: 4 posts made inside the bounty window from @WH0xoi, each a direct
reply to a different @makefunai post, each answered post liked.

- https://x.com/WH0xoi/status/2137291846070264200 (reply to https://x.com/makefunai/status/2137005203589406988)
- https://x.com/WH0xoi/status/2137292239923708122 (reply to https://x.com/makefunai/status/2137005479901679721)
- https://x.com/WH0xoi/status/2137292578865520924 (reply to https://x.com/makefunai/status/2136913656755486731)
- https://x.com/WH0xoi/status/2137292887201329356 (reply to https://x.com/makefunai/status/2136913966940979525)

Play code (n=0; any of the account's 4 codes passes):
`makefun-bantam-airship-pencil`

Run (Node 22.18+, standard library only, no network):

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It validates `POSTS.json` (at most 4 well-formed, distinct X post URLs)
and copies it to `out/POSTS.json`, exiting 0 on success.
