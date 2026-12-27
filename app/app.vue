<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import { pageMeta } from './page-meta'

const route = useRoute()
const meta = computed(() => pageMeta(route.path))
useHead(() => ({ link: [{ rel: 'canonical', href: meta.value.url }] }))
useSeoMeta({
  title: () => meta.value.title,
  description: () => meta.value.description,
  ogTitle: () => meta.value.title,
  ogDescription: () => meta.value.description,
  ogUrl: () => meta.value.url
})
</script>
<template>
  <B24App :locale="ru" :toaster="{ position: 'bottom-right' }">
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </B24App>
</template>
