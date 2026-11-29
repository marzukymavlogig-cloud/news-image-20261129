[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/marzukymavlogig-cloud/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/marzukymavlogig-cloud/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

# news-image-20261129 — THE WORLD. front page for 29 November 2026

A one-day front page summing up the world's news of **Sunday, 29 November 2026**,
as reported by early Sunday morning (UTC), for the make.fun bounty
[Sum up 29 November's world news in one image](https://make.fun/bounty/news-image-20261129).

**Lead — Spain decides.** Spaniards vote in a snap general election that could end
Pedro Sánchez's eight years as prime minister; the conservative People's Party leads
the final polls (31.4% vs 29.1% Socialists, 17.9% Vox), and a deal with Vox would
put the far right in national government for the first time since the Franco era.

**Also on the page:** Victoria's Coalition landslide is confirmed on Sunday, with
Jess Wilson, 36, starting her first day as premier-elect — the youngest Victorian
premier and the first woman elected to the job; Taiwan's DPP gains ground while
Taipei stays blue, and Beijing answers that "reunification" cannot be stopped;
a magnitude 6.7 earthquake strikes Kamchatka at 01:15 local time; plus the day
ahead (Spain's count tonight, Netanyahu–Eisenkot talks, Iran power cuts begin)
and a ticker. Sources: Reuters, AP, AFP, AAP, Al Jazeera, US Geological Survey, ABC.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `entry.png` — PNG magic,
IHDR, a whole file ending in a valid IEND chunk, at most 1 MiB and 1024×1024 —
and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), printing
the destination, dimensions and size.

## Files

- `entry.png` — the front page, 1024×1024 PNG.
- `main.ts` — the entrypoint.
- `poster.html` — the page source (workdir only, not committed).
- `NEWS_29NOV.md` — the verified research behind the page, with sources per claim.
