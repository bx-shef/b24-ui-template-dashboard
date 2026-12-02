<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocalStorage, useBreakpoints, breakpointsTailwind } from '@vueuse/core'
import type { Mail } from '~/types'

const tabItems = [{
  label: 'Все',
  value: 'all'
}, {
  label: 'Непрочитанные',
  value: 'unread'
}]
const selectedTab = ref('all')

const { data: mails } = await useFetch<Mail[]>('/api/mails', { default: () => [] })

// Filter mails based on the selected tab
const archived = useLocalStorage<number[]>('dashboard:archived', [], { initOnMounted: true })
const unread = useLocalStorage<number[]>('dashboard:unread', [], { initOnMounted: true })
function archive(mail: Mail) {
  archived.value.push(mail.id)
  selectedMail.value = null
}
function markUnread(mail: Mail) {
  if (!unread.value.includes(mail.id)) unread.value.push(mail.id)
  selectedMail.value = null
}
const filteredMails = computed(() => {
  const visible = mails.value.filter(mail => !archived.value.includes(mail.id)).map(mail => unread.value.includes(mail.id) ? { ...mail, unread: true } : mail)
  if (selectedTab.value === 'unread') {
    return visible.filter(mail => !!mail.unread)
  }

  return visible
})

const selectedMail = ref<Mail | null>()

const isMailPanelOpen = computed({
  get() {
    return !!selectedMail.value
  },
  set(value: boolean) {
    if (!value) {
      selectedMail.value = null
    }
  }
})

// Reset selected mail if it's not in the filtered mails
watch(filteredMails, () => {
  if (!filteredMails.value.find(mail => mail.id === selectedMail.value?.id)) {
    selectedMail.value = null
  }
})

const breakpoints = useBreakpoints(breakpointsTailwind)
const isMobile = breakpoints.smaller('lg')
</script>

<template>
  <div class="contents">
    <B24DashboardPanel
      id="inbox-1"
      :default-size="400"
      :min-size="320"
      :max-size="480"
      resizable
    >
      <B24DashboardNavbar title="Входящие">
        <template #leading>
          <B24DashboardSidebarCollapse />
        </template>
        <template #trailing>
          <B24Badge :label="filteredMails.length" />
        </template>

        <template #right>
          <B24Tabs
            v-model="selectedTab"
            :items="tabItems"
            :content="false"
            size="xs"
          />
        </template>
      </B24DashboardNavbar>
      <InboxList v-model="selectedMail" :mails="filteredMails" />
    </B24DashboardPanel>

    <InboxMail v-if="selectedMail && !isMobile" :mail="selectedMail" @close="selectedMail = null" @archive="archive(selectedMail)" @unread="markUnread(selectedMail)" />
    <div v-else class="hidden lg:flex flex-1 items-center justify-center">
      <B24Icon name="i-bx24-outline-mail" class="size-32 text-dimmed" />
    </div>

    <ClientOnly>
      <B24Slideover v-if="isMobile" v-model:open="isMailPanelOpen">
        <template #content>
          <InboxMail v-if="selectedMail" :mail="selectedMail" @close="selectedMail = null" @archive="archive(selectedMail)" @unread="markUnread(selectedMail)" />
        </template>
      </B24Slideover>
    </ClientOnly>
  </div>
</template>
