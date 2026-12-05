<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseInput, LineChart, ToastHost, useMaterial, useToast } from 'rei-kit'
import { BaseModal } from 'rei-kit/web'
import { NumberTicker } from 'rei-kit/motion'

const toast = useToast()
const material = useMaterial()
const email = ref('')
const open = ref(false)
</script>

<template>
  <main class="grid gap-4 p-4">
    <BaseInput v-model="email" label="Email" type="email" hint="We never share it." />
    <BaseButton @click="toast.success('Saved')">Save</BaseButton>
    <BaseButton variant="secondary" @click="material = 'brutal'">Brutal</BaseButton>
    <BaseButton variant="danger" @click="open = true">Delete</BaseButton>
    <NumberTicker :value="1240" />
    <LineChart label="Signups" :labels="['Mon', 'Tue']" :series="[{ name: 'Web', values: [3, 6] }]" />
    <BaseModal v-model="open" title="Delete?" close-label="Close" tone="alert">
      This cannot be undone.
    </BaseModal>
    <ToastHost close-label="Close" />
  </main>
</template>
