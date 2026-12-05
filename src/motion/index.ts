/**
 * rei-kit/motion — numbers that count, words that change, content that
 * arrives.
 *
 * Every part here renders its final state on a server and for a reader who
 * asked for less motion, keeps assistive tech to the finished value, and
 * stops when hovered or focused if it moves on its own. The utilities that go
 * with them are in `rei-kit/motion.css`, which both presets include.
 *
 * @example
 * ```vue
 * <div class="flex flex-col items-center gap-6">
 *   <NumberTicker
 *     :value="balance"
 *     :format="{ style: 'currency', currency: 'TRY' }"
 *     class="text-ink text-5xl font-semibold tabular-nums sm:text-6xl"
 *   />
 *   <div class="flex gap-2">
 *     <BaseButton variant="secondary" @click="change(-1250)">−</BaseButton>
 *     <BaseButton variant="secondary" @click="balance = Math.round(Math.random() * 99999)">
 *       Random
 *     </BaseButton>
 *     <BaseButton variant="secondary" @click="change(1250)">+</BaseButton>
 *   </div>
 * </div>
 * ```
 *
 * @see {@link CountUp} — the near-neighbour this is mistaken for
 */
export { default as NumberTicker } from './NumberTicker.vue'
/**
 * A number that counts up to its value once it scrolls into view.
 *
 * @example
 * ```vue
 * <div class="flex flex-col items-center gap-6">
 *   <CountUp :value="total" class="text-ink text-5xl font-semibold tabular-nums sm:text-6xl" />
 *   <div class="flex gap-2">
 *     <BaseButton variant="secondary" @click="change(-1000)">−</BaseButton>
 *     <BaseButton variant="secondary" @click="total = Math.round(Math.random() * 99999)">
 *       Random
 *     </BaseButton>
 *     <BaseButton variant="secondary" @click="change(1000)">+</BaseButton>
 *   </div>
 * </div>
 * ```
 *
 * @see {@link NumberTicker} — the near-neighbour this is mistaken for
 */
export { default as CountUp } from './CountUp.vue'
/**
 * One word in a sentence that changes on its own: "Build it *glass*", then
 * *brutal*, then *soft*.
 *
 * @example
 * ```vue
 * <div class="flex flex-col items-center gap-6">
 *   <h1 class="text-ink text-4xl font-semibold sm:text-5xl">
 *     Build it <TextRotate :key="run" :words="['glass', 'brutal', 'soft']" />
 *   </h1>
 *   <BaseButton variant="secondary" @click="run++">Restart</BaseButton>
 * </div>
 * ```
 */
export { default as TextRotate } from './TextRotate.vue'
/**
 * Text that types itself out, and — given several lines — deletes each one
 * and types the next.
 *
 * @example
 * ```vue
 * <div class="flex flex-col items-center gap-6">
 *   <TypeWriter
 *     :key="run"
 *     :text="['Write it once.', 'Change the look.', 'Ship it.']"
 *     class="text-ink text-4xl font-semibold sm:text-5xl"
 *   />
 *   <BaseButton variant="secondary" @click="run++">Replay</BaseButton>
 * </div>
 * ```
 */
export { default as TypeWriter } from './TypeWriter.vue'
/**
 * Text whose colour sweeps across and back while the letters stay put — for
 * a wordmark or one short phrase.
 *
 * @example
 * ```vue
 * <p class="text-4xl font-bold tracking-tight sm:text-5xl">
 *   <TextShimmer :duration="3">rei-kit</TextShimmer>
 * </p>
 * ```
 */
export { default as TextShimmer } from './TextShimmer.vue'
/**
 * Content that fades or rises into place as it scrolls into view.
 *
 * @example
 * ```vue
 * <div class="flex w-full max-w-sm flex-col gap-4">
 *   <BaseButton class="self-start" size="sm" variant="secondary" @click="run++">Replay</BaseButton>
 *   <div :key="run" class="flex flex-col gap-3">
 *     <BaseReveal v-for="(item, i) in items" :key="item" :delay="i * 120">
 *       <BaseCard class="p-4">{{ item }}</BaseCard>
 *     </BaseReveal>
 *   </div>
 * </div>
 * ```
 */
export { default as BaseReveal } from './BaseReveal.vue'
/**
 * A row that scrolls sideways without end: logos, testimonials, a ticker.
 *
 * @example
 * ```vue
 * <BaseMarquee :duration="40">
 *   <BaseBadge v-for="name in names" :key="name">{{ name }}</BaseBadge>
 * </BaseMarquee>
 * ```
 */
export { default as BaseMarquee } from './BaseMarquee.vue'
/**
 * A decorative backdrop for a hero: dots, grid, aurora, blobs or grain, from
 * the palette, picked by the material when left on `auto`.
 *
 * @example
 * ```vue
 * <div class="flex w-full max-w-2xl flex-col items-center gap-4">
 *   <SegmentedControl v-model="variant" :options="variants" />
 *   <!-- The key restarts the drift, so each pattern arrives the way it would on a page. -->
 *   <HeroBackdrop
 *     :key="variant"
 *     :variant="variant as Variant"
 *     intensity="bold"
 *     loop
 *     class="bg-canvas rounded-card border-hair w-full overflow-hidden border px-6 py-20 text-center"
 *   >
 *     <h2 class="text-ink text-4xl font-semibold tracking-tight">Change one attribute</h2>
 *     <p class="text-ink-soft mt-3">Auto follows the material: try Glass or Brutal above.</p>
 *   </HeroBackdrop>
 * </div>
 * ```
 */
export { default as HeroBackdrop } from './HeroBackdrop.vue'
/**
 * A card with a light that follows the pointer and lights its edge.
 *
 * @example
 * ```vue
 * <SpotlightCard>
 *   <h3 class="text-ink font-semibold">Move over me</h3>
 *   <p class="text-ink-soft mt-1 text-sm">A light follows the pointer and lights the edge.</p>
 * </SpotlightCard>
 * ```
 */
export { default as SpotlightCard } from './SpotlightCard.vue'
/**
 * A highlight that circles the border of whatever it wraps, then rests.
 *
 * @example
 * ```vue
 * <BorderBeam radius="card">
 *   <div class="surface rounded-card p-5">
 *     <p class="text-ink text-sm font-medium">A highlight circles the edge, then rests.</p>
 *   </div>
 * </BorderBeam>
 * ```
 */
export { default as BorderBeam } from './BorderBeam.vue'
/**
 * A decorative curved line between two elements with a pulse of light travelling
 * along it. Hidden from assistive tech, so state the relationship in text too.
 *
 * @example
 * ```vue
 * <div ref="box" class="relative flex items-center justify-between px-6 py-10">
 *   <div ref="a" class="surface rounded-control px-4 py-2 text-sm">Source</div>
 *   <div ref="b" class="surface rounded-control px-4 py-2 text-sm">Hub</div>
 *   <AnimatedBeam :container="box" :from="a" :to="b" :curvature="40" />
 *   <p class="sr-only">Source sends data to Hub.</p>
 * </div>
 * ```
 */
export { default as AnimatedBeam } from './AnimatedBeam.vue'
/**
 * A card that leans toward the pointer, with a sliding sheen; focus lifts it
 * instead of tilting it.
 *
 * @example
 * ```vue
 * <TiltCard>
 *   <h3 class="text-ink font-semibold">Lean in</h3>
 *   <p class="text-ink-soft mt-1 text-sm">Hover to tilt. Focus lifts it instead.</p>
 * </TiltCard>
 * ```
 */
export { default as TiltCard } from './TiltCard.vue'
