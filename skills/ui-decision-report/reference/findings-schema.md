# findings.json

The one file a round revolves around. Reviewers return pieces of it, synthesis merges them, `build.mjs` validates and renders it, and `writeback.mjs` adds the user's decisions. `scripts/validate.mjs` is the authority; this page explains the fields.

```jsonc
{
  "meta": {
    "title": "The admin views, reviewed",       // report heading
    "project": "Acme",                           // eyebrow
    "round": 2,                                  // 1 for the first round
    "date": "2026-11-26",
    "language": "sv",                            // "sv" | "en": report UI, findings.md, plan and issues
    "stage": "decisions",                        // "decisions" | "discussion" | "verify"
    "decisionSet": "standard",                   // "standard" (default) | "triage": the statuses the user decides with
    "discussionRound": 1,                        // the current discussion loop, when stage is "discussion"
    "lede": "Twelve views at desktop and phone width …",
    "previousRounds": ["docs/design-review/2026-10-29"],
    "artifactUrl": "https://claude.ai/artifact/…",          // set after the first publish
    "accent": {                                   // optional, from the project's tokens
      "color": "#7d0a2b", "colorFg": "#fff", "colorDark": "#e0547a", "colorDarkFg": "#14070b",
      "display": "\"Chakra Petch\", sans-serif", "body": "Inter, sans-serif", "mono": "\"JetBrains Mono\", monospace",
      "fontsHref": "https://fonts.googleapis.com/css2?family=…"   // only Google Fonts loads
    }
  },
  "views": [
    { "id": "orders-admin-empty", "label": "/orders", "area": "Orders", "role": "admin", "state": "empty",
      "job": "Find the order that needs the advisor next.",
      "inventory": ["See which orders wait on me", "Open an order", "Create an order"],
      "summary": "One sentence on how the view does overall.",
      "strengths": ["What works, kept short"],
      "scores": { "h1": 2, "h2": 3, "h3": 3, "h4": 2, "h5": null, "h6": 2, "h7": 1, "h8": 2, "h9": null, "h10": 1 } },
    { "id": "orders-all", "label": "Orders: across views", "area": "Orders" }   // cross-cutting view, no screens
  ],
  "screens": [
    { "view": "orders-admin-empty", "viewport": "desktop", "w": 1440, "h": 2210, "file": "screens/orders-admin-empty.desktop.jpg" }
  ],
  "audit": {
    "scores": { "accessibility": 2, "performance": 3, "theming": 4, "responsive": 3, "integrity": 3 },
    "notes": { "accessibility": "One line on why" }
  },
  "questions": [
    { "id": "Q1", "round": 0, "theme": "Words", "question": "What is the start page called?",
      "why": "The menu says X, the tab says Y.", "findings": ["orders-start-name"],
      "options": [
        { "key": "a", "label": "Översikt", "detail": "One line on the trade-off.", "recommended": true,
          "mockup": "mockups/Q1/a.jpg",            // the zoom: the changed part only
          "mockupView": "mockups/Q1/a-vy.html",     // the full view, behind a link
          "madeUp": "the date and the sixth row" }, // invented content, printed under the zoom
        { "key": "b", "label": "Start", "detail": "…", "mockup": "mockups/Q1/b.jpg", "mockupView": "mockups/Q1/b-vy.html" }
      ] }
  ],
  "findings": [
    { "id": "orders-status-ambiguous",           // lower-case ASCII slug: view + subject; final once published
      "view": "orders-admin-empty", "viewport": "desktop",   // viewport null = the whole view
      "title": "Three statuses read the same", "severity": "P1",
      "source": "critique",                      // "critique" | "audit"
      "category": "copy",                        // lens: hierarchy, friction, consistency, states, mobile, a11y, copy, delight, layout
      "theme": "Status and wording",             // required: the plan task it lands in
      "why": "What goes wrong for whom.", "fix": "What to change.",
      "selector": "main .order-list li:nth-child(3)",       // capture.mjs pins turns it into pin
      "pin": { "x": 12.5, "y": 30.1, "w": 40, "h": 3.2 },   // % of the full-page screenshot, when viewport is set
      // "pins": { "phone": {…}, "tablet": {…} }          // instead of pin, when viewport is null
      "rule": { "ref": "DESIGN.md §Colour", "says": "…", "does": "…" },
      "suggested": "fix", "suggestedWhy": "Known answer, small change on the main flow.",
      "alsoFlaggedBy": ["Impeccable audit"],
      "detectorRule": "low-contrast-text",       // audit findings from the detector
      "appliesTo": ["orders-admin", "orders-admin-empty"],  // cross-cutting findings
      "newFeature": false,                       // true: only a new feature solves it
      "brand": false,                            // true: caused by a locked brand element
      "mockup": { "after": "mockups/orders-status-ambiguous/after.jpg",          // layout and hierarchy findings: the zoom
                  "afterView": "mockups/orders-status-ambiguous/after-vy.html", // and the full view
                  "madeUp": "…" },
      "question": "Q1",                          // an open question settles it; its answer makes the finding fix
      "finalFix": "…",                            // hand-off: the one criterion when an answer or note changes the fix
      "history": "new",                          // follow-up rounds: "new" | "remaining" | "changed"
      "verification": "done",                    // verify rounds: "done" | "partial" | "missing" | "regression"
      "before": "verify/orders-status-ambiguous.before.jpg", "after": "verify/orders-status-ambiguous.after.jpg"
    }
  ]
}
```

## Decision sets

`meta.decisionSet` picks the statuses the report offers; `scripts/decision-sets.mjs` defines them. The rest of the skill names statuses by the standard set. Under `triage`, read each one by its role:

| Role | `standard` | `triage` |
|---|---|---|
| Act on it in this round; an answered question gives this status | `fix` | `owner` (Issue to feature owner); `self` (I fix it) also acts now |
| Worth doing, not now | `later` | `cooldown` (Issue to cooldown) |
| Intentional or not worth it | `accept` | `ignore` (Ignore), with a reason in the note |
| Needs a conversation first | `discuss` | `discuss` |

So "planned" means `fix` and `later` in the standard set, and `self`, `owner` and `cooldown` in the triage set. How each lands in the plan and tracker is in `tracker.md`.

## Field rules

- **ids** are lower-case ASCII slugs that say what the item is about (`orders-status-ambiguous`), never counters. Once published they are final. A follow-up round reuses the earlier id for the same problem.
- **severity** uses Impeccable's scale: P0 Blocking, P1 Major, P2 Minor, P3 Polish.
- **suggested** is your recommendation, shown as a label under its button. It never counts as a decision.
  - `fix`: the answer is known and belongs in this round.
  - `later`: worth doing, but not now (large refactor, low value, blocked, or a new feature).
  - `accept`: intentional, a locked brand element, or a placeholder that other work replaces.
  - `discuss`: a product or behaviour question with no clear answer. When the open part is a choice between concrete design alternatives, write a question instead, link the finding to it, and suggest `fix`.
  - Under `triage`: `self` for a small visual change the user can make alone (spacing, colour, copy, icon, token); `owner` for behaviour, flow or data; `cooldown` and `ignore` as `later` and `accept`; `discuss` as above. A finding linked to a question gets `owner`.
- **pin** marks one element. Leave it out for findings about the whole view; the card then shows ▣ instead of a number.
- **mockup** is a pair: a zoom image (`.jpg`, `.png`, `.webp`) of the changed part, and the full view as standalone HTML in `mockupView` / `afterView` / `beforeView` (see `synthesis.md`). A mockup without a zoom may be the HTML alone; it then shows in a scaled frame. Sketches are not used.
- **question** links a finding to the question that settles it, and the question lists it in `findings`. Set both.
- **finalFix** is written at hand-off, never before (see `tracker.md`).
- **theme** names the plan task the finding lands in.

## Decisions in the Artifact

The published report writes to its database:

- `decisions/<findingId>`: `{ status, note, via, by, at }`. A null `status` means undecided. `via` (`"Q14 a"`) marks a `fix` that the answer to a question set; a status the user clicks clears it.
- `answers/<questionId>`: `{ option, note, by, at }`. A null `option` means unanswered.

Read both collections with `ArtifactData` `list`, and write them to `<round>/.work/decisions.json`, in the shape `open-items.mjs` and `writeback.mjs` take:

```json
{ "decisions": { "<findingId>": { "status": "later", "note": "…", "via": null } },
  "answers": { "Q1": { "option": "b", "note": "" } } }
```
