# First to pass: JSONL object filter in Node 22

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/aangerk/jsonl-filter-20261226/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/aangerk/jsonl-filter-20261226/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

Entry for the make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7
Repository: `jsonl-filter-20261226`

## Approach

`main.ts` reads the only file in `/input` (`<id>.in`) as raw bytes and writes
`/output/<id>.out`. Lines are split on LF bytes only, so a CR stays part of its
line. A line is kept when its first non-JSON-whitespace byte is `{`, its last is
`}`, and `JSON.parse` accepts the whole line — Node's parser takes exactly the
RFC 8259 grammar, and a value starting with `{` can only be an object. Kept
lines are written as their original byte slices, in order, each followed by one
LF; nothing is re-serialized, so whitespace, escapes, number forms, duplicate
keys and key order survive untouched. An empty input still produces an (empty)
output file.
