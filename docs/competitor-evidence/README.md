# Competitor evidence

Every claim about a competitor on a CoachOne page must be backed by a dated screenshot in this folder.
If a claim has no evidence here, it does not run.

## Rules

1. Quote the competitor's own pages (pricing, terms, help centre, feature pages). Never a third-party opinion blog.
2. Write "not published as of <date>" when a competitor shows no price. Never write "they hide it".
3. One folder per competitor and capture date: `classplus/2026-12-19/`.
4. Each folder holds the screenshots and a `claims.md` listing, for every claim: the exact words used on our page, the screenshot file that proves it, and the URL that was captured.
5. Re-check every claim each quarter. Fix it or remove it when the competitor's page has changed. Record the re-check date in `claims.md`.
6. A lawyer or the co-founder reads each comparison page before it goes live. Record who read it and when in `claims.md`.
7. No fake reviews, no invented numbers, no competitor logos.

## claims.md template

```
# <Competitor>: claims captured <date>

| Claim on our page | Evidence file | Source URL | Captured | Next re-check |
|---|---|---|---|---|
| "<exact words>" | <file>.png | https://... | 2026-12-19 | 2027-03-19 |

Reviewed before publishing by: <name>, <date>
```

## Folder layout

```
docs/competitor-evidence/
  README.md
  classplus/
    2026-12-19/
      claims.md
      pricing-page.png
```
