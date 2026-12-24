# backup-reindeer-oneliner

[![make.fun bounty](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![rank](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/haoyuy260-cloud/backup-reindeer-oneliner/rank.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![reward](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/haoyuy260-cloud/backup-reindeer-oneliner/reward.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)

One-line naming entry for Santa's backup reindeer.

> Meet Standby, the reindeer Santa calls when Rudolph's nose is buffering.

## Run it

Requires Node.js 22 or newer.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

The program validates that the entry is a single line of at most 110 characters, creates the output directory if needed, and writes `entry.txt` with mode `0644`. If `MAKEFUN_OUTPUT_DIR` is not set, it defaults to `/output`.
