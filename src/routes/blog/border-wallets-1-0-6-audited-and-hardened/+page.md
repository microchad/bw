---
layout: blog
title: 'Border Wallets 1.0.6 - Audited, Hardened. Funds Are, and Were, Safe.'
date: '2026-08-30'
description: 'An independent review of the Border Wallets codebase, what it found, and what changed in version 1.0.6.'
---

After the Coldcard hack and various other threats emerging in the era of advanced LLMs, we (and some of you 🤙) asked Rob Hamilton and his team to take a look at the Border Wallets codebase.

Good news: funds are safe, existing grids and backups work as before, and we have released an update (v1.0.6) to include some useful recommendations.

## What the audit found

Most importantly, **the core cryptography is solid.** The reviewers checked the seed-word maths against the official BIP39 test vectors and confirmed it produces standard, valid seeds. The random-number generation uses the browser's secure generator with proper handling, and the word list is the exact, untampered BIP39 list.

The issues they raised fell into three buckets:

1. **The download had fallen behind.** The signed file people could download was last cut in 2022 and did not include the improvements that had since gone into the tool. The features were safe, they just were not in the signed download yet.
2. **Verification and edge cases.** For example, QR codes for unusually long or non-English recovery phrases could fail, mistyping a number during recovery was handled awkwardly, and some corner cases could show a confusing result. None of these affected normal use, but we want our tool to be predictable even in the corners.
3. **Belt and braces.** Ways to make the build reproducible, the release signing stricter, and the encrypted backup format tamper-evident.

We worked through each finding, and fixed and verified them.

## What is new in v1.0.6

- **The download is now current.** The signed file you get now includes the features implemented since 2022.
- **[Grid Fingerprint](/docs/grid-fingerprint) added.** Each entropy grid now shows a short code, printed on the grid and on screen. When you recreate your grid from your recovery phrase, you can check the fingerprint matches the one on your original printout, giving you instant confidence you reproduced the exact same grid. (Grids printed before this release do not have one, which is expected.)
- **Tamper-evident backups.** If you use the optional encrypted backup capability, the new format cryptographically protects its own details, so any tampering is detected when you open it. Backups made with older versions still open normally.
- **Sturdier corners.** Long and non-English recovery phrases, their QR codes, and recovery-number mistypes are all handled cleanly now.
- **Verifiable by anyone.** The build is reproducible and the release process is stricter, so a careful person can rebuild the file from the public source and confirm it matches the signed download, byte for byte.
- **Provably offline.** The tool is locked down to make no network connections at all, which you can now verify in the file itself.

## There is nothing you need to redo

This is important: **none of these changes alter how your grid or seed is created.** Any recovery phrase you used before produces the identical grid, and any backup you made before still opens. There is no need to migrate and nothing to move.

The one forward-looking note: a backup encrypted with v1.0.6 needs v1.0.6 or newer to open again, so if you keep pinned offline copies of the tool, keep a copy of this version with your backups too.

## Verify your download

Always verify before you trust. The [download page](/docs/download-the-entropy-grid-generator) has the full walkthrough with expected output; in short:

```
curl https://borderwallets.com/pgp.txt -L | gpg --import
gpg --verify borderwallets.txt.asc      # verifies the hash file
shasum -a 256 borderwallets.html        # compare the result with borderwallets.txt
```

Then run the verified file on an offline, air-gapped machine. The signing key is the same one we have always used, and is listed on the [PGP keys page](/docs/pgp-keys).

---

Thank you to everyone who requested a review, and to the volunteers of the Bitcoin Red Team for doing one. The scrutiny was welcome and we have made improvements to the tool as a result.

Onwards!
