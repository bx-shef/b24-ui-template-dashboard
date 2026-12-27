<script setup lang="ts">
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'
import type { Member } from '~/types'

defineProps<{
  members: Member[]
}>()

const emit = defineEmits<{ remove: [username: string], role: [username: string, role: Member['role']] }>()
const items = (member: Member) => [{
  label: 'Изменить сотрудника',
  onSelect: () => emit('role', member.username, member.role === 'owner' ? 'member' : 'owner')
}, {
  label: 'Удалить сотрудника',
  color: 'air-primary-alert' as const,
  onSelect: () => emit('remove', member.username)
}] satisfies DropdownMenuItem[]
</script>

<template>
  <ul role="list" class="divide-y divide-default">
    <li
      v-for="(member, index) in members"
      :key="index"
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 px-4 sm:px-6"
    >
      <div class="flex items-center gap-3 min-w-0">
        <B24Avatar
          v-bind="member.avatar"
          size="md"
        />

        <div class="text-sm min-w-0">
          <p class="text-highlighted font-medium truncate">
            {{ member.name }}
          </p>
          <p class="text-muted truncate">
            {{ member.username }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <B24Select
          :model-value="member.role"
          :items="[{ label: 'Сотрудник', value: 'member' as const }, { label: 'Владелец', value: 'owner' as const }]"
          color="default"
          :b24ui="{ value: 'capitalize', item: 'capitalize' }"
          @update:model-value="role => emit('role', member.username, role)"
        />

        <B24DropdownMenu :items="items(member)" :content="{ align: 'end' }">
          <B24Button
            :aria-label="`Действия с сотрудником ${member.name}`"
            icon="i-bx24-outline-more-vertical-l"
            color="air-tertiary-no-accent"

          />
        </B24DropdownMenu>
      </div>
    </li>
  </ul>
</template>
