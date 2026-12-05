/**
 * rei-kit/app — the parts a phone app is made of.
 *
 * Separate from the main entry because these are not primitives: they assume
 * an app with tabs, an account and a sign-in screen. A wide site importing the
 * kit should not have to know they exist.
 *
 * Everything here came out of two apps that had written it identically —
 * `AuthShell` was thirty-seven lines with no difference at all between them,
 * the tab transition thirty-four. What differs between two phone apps is the
 * product; this is the part underneath it.
 *
 * @example
 * ```vue
 * <AuthForm
 *   v-model:remember="remember"
 *   mode="signUp"
 *   :labels="labels"
 *   :busy="busy"
 *   @submit="signUp"
 *   @google="signInWithGoogle"
 * />
 * ```
 */
export { default as AuthForm } from './AuthForm.vue'
export type { AuthFormLabels, AuthFormValues } from './auth-form'
/**
 * The frame every sign-in screen sits in.
 *
 * @example
 * ```vue
 * <AuthShell>
 *   <template #brand>My app</template>
 *
 *   <AuthForm mode="signIn" :labels="labels" @submit="signIn" />
 * </AuthShell>
 * ```
 */
export { default as AuthShell } from './AuthShell.vue'
/**
 * The one action the app is built around, reachable from every screen.
 *
 * @example
 * ```vue
 * <div
 *   class="rounded-shell border-hair surface relative h-96 w-full max-w-xs overflow-hidden border"
 * >
 *   <ul class="divide-hair flex h-full flex-col divide-y overflow-y-auto p-4 pb-24">
 *     <li v-for="e in entries" :key="e" class="text-ink py-3 text-sm">{{ e }}</li>
 *   </ul>
 *   <div class="absolute inset-x-0 bottom-0 flex justify-end p-4">
 *     <FabButton label="New entry" @click="create"><Plus class="size-5" /></FabButton>
 *   </div>
 * </div>
 * ```
 */
export { default as FabButton } from './FabButton.vue'
/**
 * Choosing the interface language, from a settings row.
 *
 * @example
 * ```vue
 * <LocaleSheet
 *   v-model="locale"
 *   label="Language"
 *   system-label="Same as device"
 *   :options="[
 *     { value: 'en', label: 'English' },
 *     { value: 'tr', label: 'Türkçe' },
 *   ]"
 *   close-label="Close"
 * />
 * ```
 */
export { default as LocaleSheet } from './LocaleSheet.vue'
/**
 * A floating note that the connection has gone.
 *
 * @example
 * ```vue
 * <div
 *   class="rounded-shell border-hair surface relative flex h-72 w-full max-w-sm flex-col gap-6 overflow-hidden border p-6"
 * >
 *   <OfflineBanner
 *     :offline="offline"
 *     label="You are offline. Changes will sync when you are back."
 *   />
 *   <BaseSwitch v-model="offline" label="Simulate offline" />
 *   <p class="text-ink-soft mt-auto text-sm">The banner floats over the page; nothing reflows.</p>
 * </div>
 * ```
 */
export { default as OfflineBanner } from './OfflineBanner.vue'
/**
 * The phone frame the whole app sits inside.
 *
 * @example
 * ```vue
 * <div
 *   class="rounded-shell border-hair h-[32rem] w-full max-w-sm transform-gpu overflow-hidden border [&_.shell-frame]:h-full [&_.shell-frame]:rounded-none [&_.shell-frame]:border-0 [&_.shell-frame]:shadow-none"
 * >
 *   <TabShell>
 *     <template #chrome>
 *       <TabBar :items="tabs" :active="active" label="Main" />
 *     </template>
 *     <main class="flex h-full flex-col gap-2 px-6 pt-10">
 *       <h2 class="text-ink text-2xl font-semibold">{{ current.label }}</h2>
 *       <p class="text-ink-soft text-sm">This is the {{ current.label.toLowerCase() }} tab.</p>
 *     </main>
 *   </TabShell>
 * </div>
 * ```
 */
export { default as TabShell } from './TabShell.vue'
/**
 * The frame an onboarding guide runs inside.
 *
 * @example
 * ```vue
 * <BaseButton @click="start">Start the tour</BaseButton>
 * <TourShell
 *   v-model="open"
 *   :index="step"
 *   :total="total"
 *   dialog-label="Welcome tour"
 *   skip-label="Skip"
 *   back-label="Back"
 *   next-label="Next"
 *   last-label="Done"
 *   :step-label="(n) => `Step ${n}`"
 *   @next="next"
 *   @back="step--"
 *   @goTo="(i) => (step = i)"
 *   @dismiss="open = false"
 * >
 *   <template #default="{ index }">
 *     <h2 :key="index" class="text-ink text-3xl font-semibold">Step {{ index + 1 }}</h2>
 *   </template>
 * </TourShell>
 * ```
 */
export { default as TourShell } from './TourShell.vue'

export { createAuthGuard, createRouteAnnouncer, createTitleGuard } from './guards'
export type { AuthGuardOptions } from './guards'

export { createQueryDefaults } from './query-defaults'
export type { QueryDefaultsOverrides } from './query-defaults'

export { createWriteReport } from './write-report'
export type { WriteReport, WriteReportMessages } from './write-report'

export { fieldErrors } from './field-errors'
export type { SafeParsable } from './field-errors'

export { createTabTransition } from './use-tab-transition'
export type { SlideDirection } from './use-tab-transition'

export { useThemeSync } from './use-theme-sync'
