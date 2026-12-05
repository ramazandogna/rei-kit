import measured from './sizes.generated.json' with { type: 'json' }

/**
 * What the kit costs, as `scripts/size.mjs` last measured it (minified,
 * gzipped, Vue excluded). Every number the site quotes comes from here, so
 * a release that changes a size changes the copy with it.
 */
export const SIZE = {
  button: measured['BaseButton alone'],
  trio: measured['Button + Input + Modal'],
  all: measured['every component'],
  css: measured['core only'],
  preset: measured['mobile.css preset'],
}

/** `1.3` → `'1.3 KB'`. */
export const kb = (value: number) => `${value.toFixed(1)} KB`
