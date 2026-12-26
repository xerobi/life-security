# Edge cases

Go through each group. Add to the page only what applies, with a source.

## Readers

- Babies, children, teenagers, older people, pregnancy.
- Disability (sight, hearing, mobility, cognition), chronic illness, medicines.
- Low literacy, limited English, someone helping another person.
- Higher-risk readers: abuse survivors, journalists, activists, LGBTQ+ people, migrants.

## Conditions

- No phone, signal, power, internet, money, transport or ID.
- Alone, at night, in a crowd, at work, while travelling.
- Old or cheap device, shared device or account, managed work device.

## Region

- Emergency numbers, laws, services and official advice differ by country. Name the country a claim applies to; use `src/data/emergency-telephone-numbers.ts` for numbers.
- Units and product names differ.

## Adversaries

- The attacker may be a partner, relative, employer or state, with physical access.
- Protective steps can alert the attacker or destroy evidence: removing a tracker, changing a shared password, leaving, blocking. Say this before the step.
- Browsing history may be seen.
- Never give detail that mainly helps someone attack, track or harm. Explain how to recognise and defend.

## Failure

- What if the advice does not work, or only partly?
- What if the reader is locked out, has already paid, clicked or shared, or is too late?
- What makes it worse? When should they stop and get expert or emergency help?

## Sensitive topics

- Self-harm, suicide, eating, abuse, sexual violence: no method detail, calm wording, a cited route to help near the top.
- Medicines and first aid: no dose, step or age limit without current primary guidance.

## Sources and dates

- Guidance replaced, link dead, page changed since access.
- A figure from one vendor, country or sample presented as general.
- Two sources that both copy one original count as one.

## Duplication

- Two pages with a fair claim to a topic: the narrower hazard page owns the detail; overview pages link to it.
- A safety-critical step needed on two pages still has one home. Put the link at the top where it is needed, and ask the maintainer if a link would cost time in an emergency.
- Moving or splitting a page: update links, `meta.json`, assessment `guide` paths and the path in `src/data/share-links.json` (keep the code).

## Components

- Page reads correctly without JavaScript, when printed and with a screen reader: tooltips, ticks and diagrams may be missing.
- Color, highlight and icons removed: is the meaning still clear?
- Phone width and right-to-left languages: info box, diagram labels and image markers.
- A renamed `Checklist` id, moved page or reworded item loses readers' ticks.
- An edited page shows as changed since review. Report it; do not restamp it.
- A reader outside every `Region` listed: say what is not covered.
