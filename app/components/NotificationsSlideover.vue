<script setup lang="ts">
import { formatDistanceToNow } from 'date-fns'
import { ru } from 'date-fns/locale'
import type { Notification } from '~/types'

const { isNotificationsSlideoverOpen } = useDashboard()

const { data: notifications } = await useFetch<Notification[]>('/api/notifications')
</script>

<template>
  <B24Slideover
    v-model:open="isNotificationsSlideoverOpen"
    title="Уведомления"
    :b24ui="{ content: 'bg-(--ui-color-bg-content-primary)!' }"
  >
    <template #body>
      <NuxtLink
        v-for="notification in notifications"
        :key="notification.id"
        to="/inbox"
        class="px-3 py-2.5 rounded-md hover:bg-elevated/50 flex items-center gap-3 relative -mx-3 first:-mt-3 last:-mb-3"
        @click="isNotificationsSlideoverOpen = false"
      >
        <B24Chip
          color="air-primary-alert"
          :show="!!notification.unread"
          inset
        >
          <B24Avatar
            v-bind="notification.sender.avatar"
            :alt="notification.sender.name"
            size="md"
          />
        </B24Chip>

        <div class="text-sm flex-1">
          <p class="flex items-center justify-between">
            <span class="text-highlighted font-medium">{{ notification.sender.name }}</span>

            <time
              :datetime="notification.date"
              class="text-muted text-xs"
              v-text="formatDistanceToNow(new Date(notification.date), { addSuffix: true, locale: ru })"
            />
          </p>

          <p class="text-muted">
            {{ notification.body }}
          </p>
        </div>
      </NuxtLink>
    </template>
  </B24Slideover>
</template>
