<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useBreakpoints, breakpointsTailwind } from '@vueuse/core'
import type { Mail } from '~/types'

const tabItems = [{
  label: 'Все',
  value: 'all'
}, {
  label: 'Непрочитанные',
  value: 'unread'
}]
const { sent, archived, unread, visibleMails, unreadMails } = useInbox()
const compose = ref(useRoute().query.compose === '1')
const recipient = ref('')
const subject = ref('')
const message = ref('')
function saveMail() {
  const email = recipient.value.trim()
  if (!email || !subject.value.trim() || !message.value.trim()) return
  const id = Date.now()
  const mail: Mail = {
    id, subject: subject.value.trim(), body: message.value.trim(), date: new Date().toISOString(),
    from: { id, email, name: email, status: 'subscribed', location: '' }
  }
  sent.value.unshift(mail)
  selectedTab.value = 'all'
  selectedMail.value = mail
  compose.value = false
  recipient.value = subject.value = message.value = ''
}
const selectedTab = ref('all')

function archive(mail: Mail) {
  archived.value.push(mail.id)
  selectedMail.value = null
}
function markUnread(mail: Mail) {
  if (!unread.value.includes(mail.id)) unread.value.push(mail.id)
  selectedMail.value = null
}
const filteredMails = computed(() => selectedTab.value === 'unread' ? unreadMails.value : visibleMails.value)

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
      <B24DashboardNavbar title="Входящие" :b24ui="{ title: 'text-lg' }">
        <template #leading>
          <B24DashboardSidebarCollapse />
        </template>
        <template #trailing>
          <B24Badge :label="filteredMails.length" />
        </template>

        <template #right>
          <B24Button size="sm" color="air-primary" label="Написать" class="dashboard-compose-button" @click="compose = true" />
        </template>
      </B24DashboardNavbar>
      <B24Tabs
        v-model="selectedTab"
        class="shrink-0 px-3 pb-2"
        :items="tabItems"
        :content="false"
        size="xs"
      />
      <InboxList v-model="selectedMail" :mails="filteredMails" />
    </B24DashboardPanel>

    <InboxMail v-if="selectedMail && !isMobile" :mail="selectedMail" @close="selectedMail = null" @archive="archive(selectedMail)" @unread="markUnread(selectedMail)" />
    <div v-else class="hidden lg:flex flex-1 items-center justify-center">
      <B24Icon name="i-bx24-outline-mail" class="size-32 text-muted" />
    </div>

    <B24Modal v-model:open="compose" title="Новое письмо">
      <template #body>
        <form id="compose-mail" class="grid gap-3" @submit.prevent="saveMail">
          <B24Input v-model="recipient" type="email" required placeholder="Адрес получателя" />
          <B24Input v-model="subject" required placeholder="Тема письма" />
          <B24Textarea v-model="message" required placeholder="Текст письма" />
        </form>
      </template>
      <template #footer>
        <B24Button class="dashboard-action max-md:self-end" type="submit" form="compose-mail" label="Сохранить письмо" color="air-primary" />
      </template>
    </B24Modal>
    <ClientOnly>
      <B24Slideover v-if="isMobile" v-model:open="isMailPanelOpen">
        <template #content>
          <InboxMail v-if="selectedMail" :mail="selectedMail" @close="selectedMail = null" @archive="archive(selectedMail)" @unread="markUnread(selectedMail)" />
        </template>
      </B24Slideover>
    </ClientOnly>
  </div>
</template>
