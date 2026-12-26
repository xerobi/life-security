import H2 from '@/components/heading/H2.astro'
import H3 from '@/components/heading/H3.astro'
import H4 from '@/components/heading/H4.astro'
import MdxLink from '@/components/MdxLink.astro'

import Abbr from './Abbr.astro'
import Callout from './Callout.astro'
import Checklist from './Checklist.astro'
import Figure from './Figure.astro'
import InfoBox from './InfoBox.astro'
import InfoRow from './InfoRow.astro'
import Mark from './Mark.astro'
import Region from './Region.astro'
import Steps from './Steps.astro'
import Threat from './Threat.astro'
import Tone from './Tone.astro'

/** Available in every MDX page without an import. */
export const mdxComponents = {
  a: MdxLink,
  h2: H2,
  h3: H3,
  h4: H4,
  Abbr,
  Callout,
  Checklist,
  Figure,
  InfoBox,
  InfoRow,
  Mark,
  Region,
  Steps,
  Threat,
  Tone,
}
