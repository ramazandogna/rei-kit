<script setup lang="ts">
import { ref } from 'vue'
import { TransferList } from 'rei-kit/web'

const granted = ref<string[]>(['read'])
const permissions = [
  { value: 'read', label: 'Read' },
  { value: 'write', label: 'Write' },
  { value: 'admin', label: 'Administer' },
  { value: 'billing', label: 'Manage billing and invoices for the whole workspace' },
]
</script>

<template>
  <TransferList
    v-model="granted"
    class="max-w-lg"
    :options="permissions"
    available-label="Available"
    chosen-label="Granted"
    add-label="Grant the chosen permissions"
    remove-label="Take back the chosen permissions"
  />
</template>
