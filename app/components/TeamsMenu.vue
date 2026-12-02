<script setup lang="ts">
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'

defineProps<{
  collapsed?: boolean
}>()

const teams = ref([{
  label: 'Лавка заказов',
  avatar: {
    src: '/team.svg',
    alt: 'Лавка заказов'
  }
}, {
  label: 'Склад',
  avatar: {
    src: '/team.svg',
    alt: 'Склад'
  }
}, {
  label: 'Поддержка',
  avatar: {
    src: '/team.svg',
    alt: 'Поддержка'
  }
}])
const selectedTeam = ref(teams.value[0])

const items = computed<DropdownMenuItem[][]>(() => {
  return [teams.value.map(team => ({
    ...team,
    onSelect() {
      selectedTeam.value = team
    }
  })), [{
    label: 'Создать команду',
    to: '/settings/members',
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
        trailingIcon: collapsed ? undefined : 'i-bx24-outline-chevron-down-m'
      }"
      color="air-tertiary-no-accent"

      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :class="[!collapsed && 'py-2']"
      :b24ui="{
        trailingIcon: 'text-dimmed'
      }"
    />
  </B24DropdownMenu>
</template>
