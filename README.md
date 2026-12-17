# Marine Photon KQMYQ

Entry for the make.fun bounty "Boost make.fun's newest posts on X".

## Posts

Four quote posts by @nanaqadn, each carrying its code:

1. https://x.com/nanaqadn/status/2133574632363978790 — `makefun-tamarind-hillside-tuxedo`
2. https://x.com/nanaqadn/status/2133574795895968112 — `makefun-vase-nettle-citadel`
3. https://x.com/nanaqadn/status/2133574981535649826 — `makefun-scarab-lotus-mangrove`
4. https://x.com/nanaqadn/status/2133575147730665924 — `makefun-bead-skylark-lion`

The same four links are listed in `POSTS.json` at the repository root.

## Run

`main.ts` reads `POSTS.json`, checks that it holds 1-4 unique X post
links, prints them, and writes `posts.txt` plus `result.json` into
`MAKEFUN_OUTPUT_DIR` when that directory is set. It has no dependencies
and exits with code 0 on success, so it can be run twice in a row.

## License

MIT — see `LICENSE`.
