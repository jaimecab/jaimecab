# Where did the third row go?

This is a synthetic, AI-assisted example of a [small bug fix](../PILOT.md). It uses no customer data. It illustrates the deliverable and is separate from the open-source PRs on my profile.

Three records arrive from an export. The report counts two. Adding a final newline makes the problem disappear.

```text
A,12.00
B,35.00
C,10.00
```

The example accepts one record per nonblank line, with LF or CRLF line breaks. The last line break is optional. The input has no headers, quoted fields or multiline records.

## The patch

The original function always discarded the final part after splitting the input. When the file ends with a newline the final part is empty. Otherwise it holds a real record. The filter already ignores empty lines, so removing one operation fixes the count.

```diff
- return input.split(/\r?\n/).slice(0, -1).filter(line => line.trim() !== '').length;
+ return input.split(/\r?\n/).filter(line => line.trim() !== '').length;
```

## Verify both versions

Run from the `record-check` directory with Docker. Building may need to download the pinned Node image. Both test runs are offline, read-only and use an unprivileged user.

```sh
docker build --target before -t record-check:before .
docker run --rm --network none --read-only --cap-drop=ALL record-check:before
```

The first run intentionally exits with code 1. Run the fixed version separately.

```sh
docker build --target fixed -t record-check:fixed .
docker run --rm --network none --read-only --cap-drop=ALL record-check:fixed
```

| Input | Expected count | Original | Fixed |
|---|---:|---:|---:|
| Three rows, LF, final newline | 3 | 3 | 3 |
| Three rows, LF, no final newline | 3 | 2 | 3 |
| Single row without a newline | 1 | 0 | 1 |
| Three rows, CRLF, final newline | 3 | 3 | 3 |
| Three rows, CRLF, no final newline | 3 | 2 | 3 |
| Empty file | 0 | 0 | 0 |
| Two rows with blank lines between them | 2 | 2 | 2 |

Seven checks ran against each version. The original passed four. The fix passed all seven. With Node 22 installed, you can also run the fixed version directly using `node --test count.test.mjs`.
