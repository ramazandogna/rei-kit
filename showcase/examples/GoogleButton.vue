<script setup lang="ts">
import { BaseSeparator, GoogleButton } from 'rei-kit'

function signInWithGoogle() {
  // …
}
</script>

<template>
  <div class="surface rounded-card flex w-72 max-w-full flex-col gap-1 p-5">
    <h3 class="text-ink text-base font-semibold">Welcome back</h3>
    <p class="text-ink-soft mb-3 text-sm">Sign in to continue.</p>
    <GoogleButton label="Continue with Google" @click="signInWithGoogle" />
    <BaseSeparator label="or" spacing="sm" />
    <p class="text-ink-soft text-center text-xs">Email sign-in is available too.</p>
  </div>
</template>
