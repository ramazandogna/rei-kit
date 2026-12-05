<script setup lang="ts">
import { BaseButton, BaseInput, ErrorSummary, PasswordInput } from 'rei-kit'
import { computed, ref } from 'vue'

const email = ref('')
const password = ref('')
const submitted = ref(false)

const LABELS: Record<string, string> = { email: 'Email', password: 'Password' }
const fieldId = (field: string) => `signup-${field}`

// Derived, so fixing a field clears its entry (and the summary) at once.
const errors = computed<Record<string, string>>(() => {
  if (!submitted.value) return {}
  const found: Record<string, string> = {}
  if (!email.value.includes('@')) found['email'] = 'Enter a valid email address'
  if (password.value.length < 12) found['password'] = 'Use at least 12 characters'
  return found
})
</script>

<template>
  <form class="flex w-80 max-w-full flex-col gap-3" novalidate @submit.prevent="submitted = true">
    <BaseInput
      v-model="email"
      label="Email"
      type="email"
      :error="errors['email']"
      :field-id="fieldId('email')"
    />
    <PasswordInput
      v-model="password"
      label="Password"
      toggle-label="Show password"
      :error="errors['password']"
      :field-id="fieldId('password')"
    />
    <!-- Beside the button that was pressed: on a short form, no scroll at all. -->
    <ErrorSummary
      :errors="errors"
      title="There are fields to fix"
      :label-for="(field) => LABELS[field] ?? field"
      :field-id="fieldId"
      :fields="['email', 'password']"
    />
    <BaseButton type="submit" class="self-start">Sign up</BaseButton>
  </form>
</template>
