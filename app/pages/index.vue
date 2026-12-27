<script setup lang="ts">
import { demoReport, presetRange } from '../utils/report'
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

const range = useState<Range>('dashboard:range', () => presetRange({ days: 14 }, reportTimeZone))
const period = useState<Period>('dashboard:period', () => 'daily')
const report = computed(() => demoReport(range.value, reportTimeZone))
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
      <p class="text-sm text-muted">Демонстрационные данные. Изменения показаны к предыдущему периоду той же длины.</p>
      <HomeStats :stats="report.stats" />
      <HomeChart :period="period" :days="report.days" />
      <HomeSales :data="report.sales" />
    </template>
  </B24DashboardPanel>
</template>
