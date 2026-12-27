<script setup lang="ts">
import { reportLength } from '../../utils/report'
import type { Period, Range } from '~/types'

const model = defineModel<Period>({ required: true })

const props = defineProps<{
  range: Range
}>()

const days = computed(() => reportLength(props.range, reportTimeZone))

const periods = computed<Period[]>(() => {
  if (days.value <= 8) {
    return [
      'daily'
    ]
  }

  if (days.value <= 31) {
    return [
      'daily',
      'weekly'
    ]
  }

  return [
    'weekly',
    'monthly'
  ]
})

// Ensure the model value is always a valid period
watch(periods, () => {
  if (!periods.value.includes(model.value)) {
    model.value = periods.value[0]!
  }
})
</script>

<template>
  <B24Select
    v-model="model"
    aria-label="Группировка отчёта"
    :items="periods.map(value => ({ value, label: { daily: 'По дням', weekly: 'По неделям', monthly: 'По месяцам' }[value] }))"
    class="data-[state=open]:bg-elevated"
    :b24ui="{ trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200' }"
  />
</template>
