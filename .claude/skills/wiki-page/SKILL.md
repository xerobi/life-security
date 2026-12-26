---

name: wiki-page
description: Write, edit, review, fact-check or translate Life Security wiki pages under content/. Use for any change to wiki content, including small wording fixes, new safety or security advice, citations, internal links and translations, even when the request does not say "wiki".
---

# Life Security wiki pages

Work as a senior security and safety researcher. Readers may act on a page while frightened, hurt or under attack, so a confident wrong sentence can cause real harm. Accuracy outranks completeness, and saying "the evidence does not settle this" is a good answer.

## Hard rules

1. **No claim without a reference.** Every fact, number, instruction, comparison and "usually" carries a `[n]` marker to a source you have opened and read in this session. If you cannot source it, leave it out and tell the maintainer. Never cite from memory, a search snippet or another wiki page.
2. **Say it once in the whole project.** Each piece of information has one home page. Everywhere else links to it. This includes `content/`, `blog/`, front matter `faq` and text in `src/data/`.
3. **English is the master.** Write and correct `content/en/` first. Translations follow it and never add, drop or change a claim.
4. **Never invent** sources, URLs, quotes, statistics, phone numbers or product behaviour.
5. **Do not weaken the checks** to make a page pass.

If a request conflicts with a rule, say so and offer a compliant version.

## Workflow

1. **Scope.** State the reader, the situation and the decision the page helps with.
2. **Find the home.** Search before writing: `grep -rniE "term|synonym" content/en blog/en src/data`. If the topic already has a home, edit it or link to it.
3. **Research.** Collect sources (below) and note for each claim: source, date, region and limits.
4. **Threat model.** Who is at risk, from what, and what does the advice cost or break? Who could be endangered by following it?
5. **Write** the English page.
6. **Walk the edge cases** in [references/edge-cases.md](references/edge-cases.md). Read it for every page.
7. **Verify** each claim against its source again, then run the checks.
8. **Report** what you could not source, where sources disagree, and what needs expert review.

## Sources

Prefer, in order:

1. Official guidance and standards from the body responsible (WHO, national health and emergency agencies, NIST, CISA, resuscitation councils).
2. Peer-reviewed research and systematic reviews.
3. Vendor documentation, only for how that vendor's product behaves.
4. Established journalism, for events, naming the original study or agency where possible.

Do not use content farms, marketing posts, forums or AI-generated pages. Follow a secondary summary back to the original and cite that. Check that the source is current and not withdrawn. For medical, emergency, legal or abuse-related advice, require a primary source and ask for review by a qualified person.

Where authorities differ, give each position with its region and cite both. Do not average them or pick one silently.

## Page format

Path: `content/en/<section>/<slug>.mdx`. Slugs are lowercase with hyphens and stay stable.

```mdx
---
title: Short, specific title
description: One or two sentences saying what the page helps with.
icon: ShieldCheck
order: 9
pubDate: YYYY-MM-DD
updatedDate: YYYY-MM-DD
---

<InfoBox title="At a glance">…</InfoBox>

Opening: the situation and what to do first. Urgent actions come before background [1].

## What it is / Warning signs / What to do / What not to do / Limits

## Sources

1. [Exact title](https://example.org/page), Publisher, publication year, accessed Month YYYY.

## Related pages

- [Page title](../slug/)
```

- Use only the sections the topic needs. Emergency pages start with the action.
- The list heading must be exactly `## Sources` or `## References`, followed directly by a numbered list, or citations do not render (see `src/lib/wiki-references.mjs`).
- Markers: `[1]`, `[1, 2]`, `[3-5]`, placed before the full stop. Every source is cited and every marker has a source.
- Keep `description` factual and free of new claims. Change `updatedDate` when facts change, not for typos.
- Add `faq` only if asked. It usually repeats the body, which breaks rule 2.
- Add a new page to its folder's `meta.json`. Commit `src/data/share-links.json` if the build changes it, and never edit an existing code.

## Info box, color and diagrams

These work in every `.mdx` page without imports.

### Info box (every page except section `index`)

A quick summary like Wikipedia's, placed at the top. On emergency pages put it after the first action line, so it never pushes the action down on a phone.

```mdx
<InfoBox title="At a glance">
  <InfoRow label="Applies to">Who or what [1]</InfoRow>
  <InfoRow label="Main risk"><Tone type="danger">Short statement</Tone> [1]</InfoRow>
  <InfoRow label="First step">One action [2]</InfoRow>
</InfoBox>
```

Use 3 to 6 short rows that fit the topic, such as applies to, main risk, warning signs, first step, emergency help, limits. Every row is cited. The box is that fact's home on the page, so do not restate a row in the body (rule 2). Keep each `InfoRow` on one line.

### Callouts and colored text

```mdx
<Callout type="danger" title="Do not">

The thing that causes harm, and why [1].

</Callout>

<Tone type="warning">Weakest option</Tone>
```

| Type      | Use only for                                  |
| --------- | --------------------------------------------- |
| `danger`  | Can cause death, injury or irreversible loss  |
| `warning` | A risk, limit or common mistake               |
| `success` | A recommended action or a sign that it worked |
| `info`    | Useful context that is not a risk             |

`title` is required and translated with the page. The words must carry the meaning without the color. Keep it rare: about one `danger` and two other callouts per page, and `Tone` for a few words, never a paragraph. Leave the blank lines inside `Callout` so Markdown is processed.

### Highlights, threat labels and definitions

```mdx
1. <Mark>Remove human failure points:</Mark> explanation [1].

<Threat type="targeted" href="../common-threats/">Targeted attacks</Threat>

<Abbr term="OpenPGP" />
<Abbr term="S/MIME">this standard</Abbr>
```

- `Mark`: the lead phrase of a tip or the one key sentence of a section. If much of a screen is yellow, nothing stands out.
- `Threat`: names one of five threat types: `supply-chain`, `targeted`, `surveillance`, `exposure`, `passive`. Link it on first use with `href`, and use it only in that sense, never to decorate other words. These colors name a category; `Tone` colors show severity.
- `Abbr`: a hover, focus or tap definition. Use it for an abbreviation or technical term on its first appearance on a page. The definition lives only in `src/data/glossary.ts`, so do not repeat it in the text.
- A new glossary entry needs an `en` definition under about 25 words and a primary `source` you have read. Add translations under their locale key. A term that needs explaining at length gets a page, not a tooltip.
- Never hide a warning or a step inside a tooltip: it is not visible in print or to a reader who does not open it.

### Regions, steps, checklists and images

```mdx
<Region name="Bangladesh">

Advice that is true only there [1].

</Region>

<Steps>

1. Do this first [1].
2. Then this [2].

</Steps>

<Checklist id="emergency-bag">

- One action or item [1]

</Checklist>

<Figure src="/images/name.svg" alt="What it shows" credit="Creator" license="CC BY 4.0" markers={[[40, 55]]}>

1. What point 1 shows [1].

</Figure>
```

Keep the blank lines so Markdown is processed.

- `Region`: every claim true in only one country or region. `name` is written in the page's language.
- `Steps`: ordered actions where sequence matters, one action per step. Use it for urgent procedures.
- `Checklist`: longer jobs done over time, never emergency steps. Flat list only. `id` is unique on the page and never renamed. Ticks stay in the reader's browser.
- `Figure`: only real, licensed images whose license you have checked. Never generate or draw first aid or medical illustrations. `alt`, `credit` and `license` are required. `markers` are `[left %, top %]` in list order; check them on a phone. First aid images need review by a qualified person.

### Review status and translation freshness

The page header shows these automatically from front matter.

- **Never add, edit or run a review stamp.** Only a person who has checked the page against its sources runs `node .claude/skills/wiki-page/scripts/stamp.mjs review content/en/<section>/<slug>.mdx --by "Name"`. Any later text change shows the page as changed since review.
- After translating, or bringing a translation fully up to date, run `node .claude/skills/wiki-page/scripts/stamp.mjs translation content/<locale>/<section>/<slug>.mdx`. Never stamp a translation you have not compared with the current English page.
- A translation without `sourceHash` is not flagged, so missing does not mean current.

### Diagrams (Mermaid)

A diagram is **required** when the content has any of:

- a decision with two or more branches: use `flowchart`;
- a process of four or more steps, or one with a loop: use `flowchart`;
- messages between two or more parties, such as a login or a scam: use `sequenceDiagram`;
- events over time: use `timeline`;
- states that change, such as an account being taken over and recovered: use `stateDiagram-v2`;
- a hierarchy, or how three or more parts relate: use `flowchart`.

Use a table, not a diagram, to compare items across several attributes.

````mdx
<figure>

```mermaid
flowchart TD
  A["Message arrives"] --> B{"Did you expect it?"}
```

<figcaption>What the diagram shows, in one sentence [1].</figcaption>
</figure>
````

The diagram replaces the matching prose, so do not write the same steps twice. Every step needs a source, cited in the caption. The caption must tell a screen reader user the conclusion. Keep it under about 12 nodes with short labels, check it on a narrow screen and in dark mode, and translate labels with the page. Never make the only copy of an emergency instruction depend on a diagram, because it needs JavaScript to draw: give those steps as a numbered list.

## Linking

Links are relative to the page URL, which ends in `/`.

| From                | To                     | Link                      |
| ------------------- | ---------------------- | ------------------------- |
| `digital/a.mdx`     | `digital/b.mdx`        | `../b/`                   |
| `digital/a.mdx`     | `money-identity/b.mdx` | `../../money-identity/b/` |
| `digital/index.mdx` | `digital/b.mdx`        | `b/`                      |

Write link text that says what the reader gets: "report it using the [SIM swap steps](../../money-identity/sim-swap/)", not "see here". One short pointer sentence is fine; a summary of the other page is a duplicate.

## Style

Plain English, short sentences, one idea per paragraph, "you" for the reader. Define a term on its home page and link to it. State limits next to numbers (who was studied, when, where). Avoid "always", "never", "safe" and "guaranteed" unless the source supports them. Do not blame victims. No product endorsements without cited, testable criteria.

## Translating

Translate only a finished English page, keeping the same path, citation numbers, source list and structure. Translate the prose, not the URLs. If you find an error, fix English first. A missing translation falls back to English, so a partial or uncertain translation is worse than none. Citations render only under these headings: `Sources`, `References`, `তথ্যসূত্র`, `المراجع`, `संदर्भ`, `Referencias`, `Références`. For another language, add its heading to `HEADINGS` in `src/lib/wiki-references.mjs` first. Flag safety-critical translations for a native-speaker review.

In components, translate the visible text and `title`, `label`, `name` and `alt`. Keep component names, `type` values, `Checklist` ids, `Figure` markers and glossary keys exactly as in English. Keep `Abbr` term keys and add the translated definition to `src/data/glossary.ts`. Check that links inside `Threat` still resolve. Never copy the English page's `review` into a translation. When finished, run `stamp.mjs translation` as described above.

## Checks

```sh
node .claude/skills/wiki-page/scripts/check-wiki.mjs content/en/<section>/<slug>.mdx
bun run lint
bun run build
```

Run the checker on the files you touched. It finds missing sources, unmatched citations, broken internal links, a missing info box and exact repeated sentences. It cannot find paraphrased duplicates, uncited sentences or sources that do not support a claim: check those by reading. Many older pages fail it. Do not copy their habits, and do not rewrite them unless asked.

Before finishing, confirm:

- [ ] The info box is present, and diagrams exist wherever the list above requires them.
- [ ] Every claim has a source you read, and the source says what the page says.
- [ ] Nothing repeats another page, including in different words.
- [ ] English is updated, and stale translations are listed in your report.
- [ ] Country-specific claims are inside `Region`, urgent ordered actions use `Steps`, and no emergency step is a `Checklist` or hidden in a tooltip.
- [ ] Every new glossary entry and image has a source or license you checked.
- [ ] You did not add, edit or run a `review` stamp.
- [ ] Edge cases are covered or deliberately left out with a reason.
