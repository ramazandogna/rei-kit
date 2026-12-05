/**
 * rei-kit/pwa — installing the app, and updating it.
 *
 * A separate entry because these reach for `beforeinstallprompt` and a service
 * worker: an app that is a website should not download them, and the main
 * barrel has to stay importable on a server.
 *
 * Both phone apps had all of this, 95–100% identical — the same three-way
 * platform check, the same week-long snooze, the same two cards. What differed
 * was a storage key and a colour.
 */
export { useInstall, watchInstallability } from './use-install'
export { useSnooze } from './use-snooze'

/**
 * The card that offers to install the app, and remembers being turned
 * down.
 *
 * @example
 * ```vue
 * <div class="flex w-full max-w-sm flex-col items-start gap-4">
 *   <InstallPrompt
 *     :open="shown"
 *     storage-key="my-app-install"
 *     title="Install My app"
 *     body="Open it from your home screen, even offline."
 *     action="Install"
 *     later="Not now"
 *     @install="shown = false"
 *     @dismiss="shown = false"
 *   />
 *   <BaseButton v-if="!shown" variant="secondary" @click="shown = true">Show prompt</BaseButton>
 * </div>
 * ```
 */
export { default as InstallPrompt } from './InstallPrompt.vue'
/**
 * The way back to installing after the card has been dismissed.
 *
 * @example
 * ```vue
 * <div class="flex w-full max-w-sm flex-col gap-4">
 *   <SegmentedControl
 *     v-model="state"
 *     :options="[
 *       { value: 'available', label: 'Chrome' },
 *       { value: 'ios', label: 'iPhone' },
 *       { value: 'installed', label: 'Installed' },
 *     ]"
 *   />
 *   <InstallSettings
 *     :state="state"
 *     title="App"
 *     label="Install on this device"
 *     installed-label="Installed"
 *     body="Opens from your home screen, works offline."
 *     ios-body="Tap Share, then Add to Home Screen."
 *     action="Install"
 *   />
 * </div>
 * ```
 */
export { default as InstallSettings } from './InstallSettings.vue'
/**
 * The card that says a new version is waiting.
 *
 * @example
 * ```vue
 * <div
 *   class="rounded-shell border-hair surface relative flex h-64 w-full max-w-sm transform-gpu flex-col items-start gap-4 overflow-hidden border p-6"
 * >
 *   <BaseButton variant="secondary" @click="needRefresh = true">Show prompt</BaseButton>
 *   <UpdatePrompt
 *     :open="needRefresh"
 *     title="A new version is ready"
 *     body="Reload to get it."
 *     action="Reload"
 *     dismiss-label="Later"
 *     @update="needRefresh = false"
 *     @dismiss="needRefresh = false"
 *   />
 * </div>
 * ```
 */
export { default as UpdatePrompt } from './UpdatePrompt.vue'
