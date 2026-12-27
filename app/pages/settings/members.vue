<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import type { Member } from '~/types'

const { data: seed } = await useFetch<Member[]>('/api/members', { default: () => [] })

const additions = useLocalStorage<Member[]>('dashboard:added-members', [], { initOnMounted: true })
const removed = useLocalStorage<string[]>('dashboard:removed-members', [], { initOnMounted: true })
const roles = useLocalStorage<Record<string, Member['role']>>('dashboard:roles', {}, { initOnMounted: true })
const members = computed(() => [...additions.value, ...seed.value].filter(m => !removed.value.includes(m.username)).map(m => ({ ...m, role: roles.value[m.username] || m.role })))
const inviteOpen = ref(false)
const email = ref('')
function invite() {
  const username = email.value.trim().toLowerCase()
  if (!username || members.value.some(m => m.username === username)) return
  removed.value = removed.value.filter(key => key !== username)
  additions.value.unshift({ name: username, username, role: 'member', avatar: { alt: username } })
  email.value = ''
  inviteOpen.value = false
}
const q = ref('')

const filteredMembers = computed(() => {
  const search = q.value.toLowerCase()

  return members.value.filter(member => member.name.toLowerCase().includes(search) || member.username.toLowerCase().includes(search))
})
</script>

<template>
  <div>
    <B24PageCard
      title="Команда"
      description="Пригласите коллегу по электронной почте."
      variant="plain"
      orientation="horizontal"
      class="mb-4"
    >
      <B24Modal v-model:open="inviteOpen" title="Пригласить сотрудника" description="Профиль создаётся в этом браузере.">
        <B24Button label="Пригласить" color="air-primary" class="dashboard-action w-fit lg:ms-auto" />
        <template #body>
          <form id="invite-member" class="grid gap-3" @submit.prevent="invite">
            <B24Input v-model="email" type="email" aria-label="Эл. почта" required placeholder="Адрес коллеги" />
          </form>
        </template>
        <template #footer>
          <B24Button class="dashboard-action max-md:self-end" type="submit" form="invite-member" label="Добавить" color="air-primary" />
        </template>
      </B24Modal>
    </B24PageCard>

    <B24PageCard variant="outline-no-accent" :b24ui="{ container: 'p-0 sm:p-0 gap-y-0', wrapper: 'items-stretch', header: 'p-4 mb-0 border-b border-default' }">
      <template #header>
        <B24Input
          v-model="q"
          icon="i-bx24-outline-search"
          placeholder="Найти сотрудника"
          autofocus
          class="w-full"
        />
      </template>

      <SettingsMembersList :members="filteredMembers" @remove="removed.push($event)" @role="(name, role) => roles[name] = role" />
    </B24PageCard>
  </div>
</template>
