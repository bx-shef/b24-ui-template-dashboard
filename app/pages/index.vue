<script setup lang="ts">
import { sub } from 'date-fns'
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'
import type { Period, Range } from '~/types'

const { isNotificationsSlideoverOpen } = useDashboard()

const items = [[{
  label: 'Новое письмо',
  icon: 'i-bx24-outline-send',
  to: '/inbox?compose=1'
}, {
  label: 'Новый клиент',
  icon: 'i-bx24-outline-add-person',
  to: '/customers'
}]] satisfies DropdownMenuItem[][]

const range = useState<Range>('dashboard:range', () => {
  const end = new Date()
  return { start: sub(end, { days: 14 }), end }
})
const period = ref<Period>('daily')
</script>

<template>
  <B24DashboardPanel id="home">
    <template #header>
      <B24DashboardNavbar title="Обзор" :b24ui="{ right: 'gap-3' }">
        <template #leading>
          <B24DashboardSidebarCollapse />
        </template>

        <template #right>
          <B24Tooltip text="Уведомления" :kbds="['n']">
            <B24Button
              color="air-tertiary-no-accent"

              aria-label="Уведомления"
              @click="isNotificationsSlideoverOpen = true"
            >
              <B24Chip color="air-primary-alert" inset>
                <B24Icon name="i-bx24-outline-notification" class="size-5 shrink-0" />
              </B24Chip>
            </B24Button>
          </B24Tooltip>

          <B24DropdownMenu :items="items">
            <B24Button aria-label="Создать" icon="i-bx24-outline-plus-l" size="md" class="rounded-full" />
          </B24DropdownMenu>
        </template>
      </B24DashboardNavbar>

      <B24DashboardToolbar class="flex-wrap justify-start py-1.5">
        <HomeDateRangePicker v-model="range" />
        <HomePeriodSelect v-model="period" :range="range" />
      </B24DashboardToolbar>
    </template>

    <template #body>
      <HomeStats :period="period" :range="range" />
      <HomeChart :period="period" :range="range" />
      <HomeSales :period="period" :range="range" />
    </template>
  </B24DashboardPanel>
</template>
