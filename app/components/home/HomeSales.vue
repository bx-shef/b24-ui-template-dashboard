<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn } from '@bxshefby/b24ui-nuxt'
import type { Sale } from '~/types'

defineProps<{ data: Sale[] }>()

const B24Badge = resolveComponent('B24Badge')

const columns: TableColumn<Sale>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => `#${row.getValue('id')}`
  },
  {
    accessorKey: 'date',
    header: 'Дата',
    cell: ({ row }) => {
      return new Date(row.getValue('date')).toLocaleString('ru-RU', {
        timeZone: 'UTC',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    }
  },
  {
    accessorKey: 'status',
    header: 'Статус',
    cell: ({ row }) => {
      const color = {
        paid: 'air-primary-success' as const,
        failed: 'air-primary-alert' as const,
        refunded: 'air-secondary' as const
      }[row.getValue('status') as string]

      return h(B24Badge, { color }, () =>
        ({ paid: 'Оплачен', failed: 'Ошибка', refunded: 'Возврат' })[row.original.status]
      )
    }
  },
  {
    accessorKey: 'email',
    header: 'Эл. почта'
  },
  {
    accessorKey: 'amount',
    header: () => h('div', { class: 'text-right' }, 'Сумма'),
    cell: ({ row }) => {
      const amount = Number.parseFloat(row.getValue('amount'))

      const formatted = new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'BYN'
      }).format(amount)

      return h('div', { class: 'text-right font-medium' }, formatted)
    }
  }
]
</script>

<template>
  <B24Table
    :data="data"
    :columns="columns"
    class="shrink-0"
    :b24ui="{
      base: 'table-fixed border-separate border-spacing-0',
      thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
      tbody: '[&>tr]:last:[&>td]:border-b-0',
      th: 'h-[52px] first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
      td: 'border-b border-default'
    }"
  />
</template>
