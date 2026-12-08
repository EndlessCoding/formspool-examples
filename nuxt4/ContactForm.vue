<script setup lang="ts">
const endpoint = 'https://formspool.com/f/YOUR_FORM_ID'
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const errorText = ref('')

async function onSubmit(event: Event) {
  const form = event.target as HTMLFormElement
  status.value = 'sending'
  errorText.value = ''
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok) {
      form.reset()
      status.value = 'sent'
      return
    }
    status.value = 'error'
    errorText.value = data.error || 'Please check your fields and try again.'
  } catch {
    status.value = 'error'
    errorText.value = 'Network error. Please retry.'
  }
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <input name="name" type="text" placeholder="Your name" required>
    <input name="email" type="email" placeholder="you@company.com" required>
    <textarea name="message" rows="4" placeholder="Message" required />
    <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">
    <button type="submit" :disabled="status === 'sending'">
      {{ status === 'sending' ? 'Sending...' : 'Send Message' }}
    </button>
    <p v-if="status === 'sent'" role="status">Message received.</p>
    <p v-if="status === 'error'" role="alert">{{ errorText }}</p>
  </form>
</template>
