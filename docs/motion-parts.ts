/**
 * The parts of rei-kit/motion as the page presents them: an id and a label
 * each. The heading and the sentence on what it is for are words, so they live
 * in the dictionary (`sections.motion.parts[id]`). Shared by the section and the menu, so a
 * part cannot be on the page and missing from the way to it.
 */
export const MOTION_PARTS = [
  {
    id: 'motion-ticker',
    label: 'NumberTicker',
  },
  {
    id: 'motion-count',
    label: 'CountUp',
  },
  {
    id: 'motion-rotate',
    label: 'TextRotate',
  },
  {
    id: 'motion-text-shimmer',
    label: 'TextShimmer',
  },
  {
    id: 'motion-type',
    label: 'TypeWriter',
  },
  {
    id: 'motion-reveal',
    label: 'BaseReveal',
  },
  {
    id: 'motion-marquee',
    label: 'BaseMarquee',
  },
  {
    id: 'motion-shimmer',
    label: 'text-shimmer',
  },
  {
    id: 'motion-attention',
    label: 'Attention effects',
  },
] as const

export type MotionPartId = (typeof MOTION_PARTS)[number]['id']
