<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'

defineProps<{
  collapsed?: boolean
}>()

const teams = useLocalStorage('dashboard:teams', ['Лавка заказов', 'Склад', 'Поддержка'], { initOnMounted: true })
const selectedName = useLocalStorage('dashboard:team', 'Лавка заказов', { initOnMounted: true })
const selectedTeam = computed(() => ({ label: selectedName.value, avatar: { src: '/team.svg', alt: '' } }))
const creating = ref(false)
const newTeam = ref('')
function createTeam() {
  const label = newTeam.value.trim()
  if (!label) return
  if (!teams.value.includes(label)) teams.value.push(label)
  selectedName.value = label
  creating.value = false
  newTeam.value = ''
}

const items = computed<DropdownMenuItem[][]>(() => {
  return [teams.value.map(team => ({
    label: team,
    onSelect() {
      selectedName.value = team
    }
  })), [{
    label: 'Создать команду',
    onSelect: () => { creating.value = true },
    icon: 'i-bx24-outline-circle-plus'
  }, {
    label: 'Управление командами',
    to: '/settings/members',
    icon: 'i-bx24-outline-settings'
  }]]
})
</script>

<template>
  <B24DropdownMenu
    :items="items"
    :content="{ align: 'center', collisionPadding: 12 }"
    :b24ui="{ content: collapsed ? 'w-40' : 'w-(--reka-dropdown-menu-trigger-width)' }"
  >
    <B24Button
      v-bind="{
        ...selectedTeam,
        label: collapsed ? undefined : selectedTeam?.label,
        trailingIcon: collapsed ? undefined : 'i-bx24-actions-expand-1'
      }"
      :aria-label="selectedTeam.label"
      color="air-tertiary-no-accent"

      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :class="[!collapsed && 'py-2']"
      :b24ui="{
        trailingIcon: 'text-muted'
      }"
    />
  </B24DropdownMenu>
  <B24Modal v-model:open="creating" title="Создать команду">
    <template #body>
      <form id="create-team" class="grid gap-3" @submit.prevent="createTeam">
        <B24Input v-model="newTeam" aria-label="Название команды" required />
      </form>
    </template>
    <template #footer>
      <B24Button class="max-md:self-end" type="submit" form="create-team" label="Создать" color="air-primary" />
    </template>
  </B24Modal>
</template>
