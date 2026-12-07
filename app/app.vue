<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
const route = useRoute()
const canonical = computed(() => new URL(route.path, 'https://dashboard.templates.bx-shef.by').href)
useHead(() => ({ link: [{ rel: 'canonical', href: canonical.value }] }))
useSeoMeta({ ogUrl: () => canonical.value })
</script>
<template>
  <B24App :locale="ru" :toaster="{ position: 'bottom-right' }">
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </B24App>
</template>
