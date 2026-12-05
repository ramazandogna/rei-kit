import { createApp } from 'vue'

/* Every entry, so the build resolves each one through the exports map. */
import * as kit from 'rei-kit'
import * as app from 'rei-kit/app'
import * as web from 'rei-kit/web'
import * as pwa from 'rei-kit/pwa'
import * as motion from 'rei-kit/motion'
import * as check from 'rei-kit/check'
import * as supabase from 'rei-kit/supabase'

import './main.css'
import App from './App.vue'

const entries = { kit, app, web, pwa, motion, check, supabase }
for (const [name, mod] of Object.entries(entries)) {
  if (Object.keys(mod).length === 0) throw new Error(`rei-kit entry ${name} is empty`)
}

createApp(App).mount('#app')
