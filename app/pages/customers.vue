<script setup lang="ts">
import type { TableColumn } from '@bxshefby/b24ui-nuxt'
import { useLocalStorage } from '@vueuse/core'
import { upperFirst } from 'scule'
import { getPaginationRowModel } from '@tanstack/table-core'
import type { Row } from '@tanstack/table-core'
import type { User } from '~/types'

const columnsRu: Record<string,string> = { id: 'Номер', name: 'Имя', location: 'Город', status: 'Статус', email: 'Эл. почта', actions: 'Действия', select: 'Выбор' }
const B24Avatar = resolveComponent('B24Avatar')
const B24Button = resolveComponent('B24Button')
const B24Badge = resolveComponent('B24Badge')
const B24DropdownMenu = resolveComponent('B24DropdownMenu')
const B24Checkbox = resolveComponent('B24Checkbox')

const toast = useToast()
const table = useTemplateRef('table')

const columnFilters = ref([{
  id: 'email',
  value: ''
}])
const columnVisibility = ref()
const rowSelection = ref<Record<string, boolean>>({ 1: true })

const { data: seed, status } = await useFetch<User[]>('/api/customers', {
  lazy: true
})


const added = useLocalStorage<User[]>('dashboard:added-customers', [], { initOnMounted: true })
const removed = useLocalStorage<number[]>('dashboard:removed-customers', [], { initOnMounted: true })
const data = computed(() => [...added.value, ...(seed.value || [])].filter(user => !removed.value.includes(user.id)))
const detail = ref<User>()
const detailsOpen = ref(false)
function showDetail(user: User) {
  detail.value = user
  detailsOpen.value = true
}
function addCustomer(customer: Pick<User, 'name' | 'email'>) {
  added.value.unshift({ ...customer, id: Date.now(), status: 'subscribed', location: '—' })
}
function removeSelected() {
  removed.value.push(...(table.value?.tableApi?.getFilteredSelectedRowModel().rows.map((row: Row<User>) => row.original.id) || []))
  rowSelection.value = {}
}

function getRowItems(row: Row<User>) {
  return [
    {
      type: 'label',
      label: 'Действия'
    },
    {
      label: 'Скопировать номер клиента',
      icon: 'i-bx24-outline-copy',
      onSelect() {
        navigator.clipboard.writeText(row.original.id.toString())
        toast.add({
          title: 'Скопировано',
          description: 'Номер клиента скопирован'
        })
      }
    },
    {
      type: 'separator'
    },
    {
      label: 'Карточка клиента',
      onSelect: () => showDetail(row.original),
      icon: 'i-bx24-outline-bulleted-list'
    },
    {
      label: 'Оплаты клиента',
      onSelect: () => showDetail(row.original),
      icon: 'i-bx24-outline-wallet'
    },
    {
      type: 'separator'
    },
    {
      label: 'Удалить клиента',
      icon: 'i-bx24-outline-trashcan',
      color: 'air-primary-alert',
      onSelect() {
        removed.value.push(row.original.id)
        toast.add({
          title: 'Клиент удалён',
          description: 'Клиент удалён из списка.'
        })
      }
    }
  ]
}

const columns: TableColumn<User>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(B24Checkbox, {
        'modelValue': table.getIsSomePageRowsSelected()
          ? 'indeterminate'
          : table.getIsAllPageRowsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') =>
          table.toggleAllPageRowsSelected(!!value),
        'aria-label': 'Выбрать все'
      }),
    cell: ({ row }) =>
      h(B24Checkbox, {
        'modelValue': row.getIsSelected(),
        'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
        'aria-label': 'Выбрать строку'
      })
  },
  {
    accessorKey: 'id',
    header: 'ID'
  },
  {
    accessorKey: 'name',
    header: 'Имя',
    cell: ({ row }) => {
      return h('div', { class: 'flex items-center gap-3' }, [
        h(B24Avatar, {
          ...row.original.avatar,
          alt: '',
          size: 'lg'
        }),
        h('div', undefined, [
          h('p', { class: 'font-medium text-highlighted' }, row.original.name),
          h('p', { class: '' }, `@${row.original.name}`)
        ])
      ])
    }
  },
  {
    accessorKey: 'email',
    header: ({ column }) => {
      const isSorted = column.getIsSorted()

      return h(B24Button, {
        color: 'air-tertiary-no-accent',

        label: 'Эл. почта',
        icon: isSorted
          ? isSorted === 'asc'
            ? 'i-bx24-outline-letter-sort-up'
            : 'i-bx24-outline-letter-sort-down'
          : 'i-bx24-outline-change-order-2',
        class: '-mx-2.5',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc')
      })
    }
  },
  {
    accessorKey: 'location',
    header: 'Город',
    cell: ({ row }) => row.original.location
  },
  {
    accessorKey: 'status',
    header: 'Статус',
    filterFn: 'equals',
    cell: ({ row }) => {
      const color = {
        subscribed: 'air-primary-success' as const,
        unsubscribed: 'air-primary-alert' as const,
        bounced: 'air-primary-warning' as const
      }[row.original.status]

      return h(B24Badge, { class: 'capitalize', variant: 'subtle', color }, () =>
        ({ subscribed: 'Подписан', unsubscribed: 'Отписан', bounced: 'Ошибка доставки' })[row.original.status]
      )
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return h(
        'div',
        { class: 'text-right' },
        h(
          B24DropdownMenu,
          {
            content: {
              align: 'end'
            },
            items: getRowItems(row)
          },
          () =>
            h(B24Button, {
              'aria-label': `Действия с клиентом ${row.original.name}`,
              icon: 'i-bx24-outline-more-vertical-l',
              color: 'air-tertiary-no-accent',

              class: 'ml-auto'
            })
        )
      )
    }
  }
]

const statusFilter = ref('all')

watch(() => statusFilter.value, (newVal) => {
  if (!table?.value?.tableApi) return

  const statusColumn = table.value.tableApi.getColumn('status')
  if (!statusColumn) return

  if (newVal === 'all') {
    statusColumn.setFilterValue(undefined)
  } else {
    statusColumn.setFilterValue(newVal)
  }
})

const email = computed({
  get: (): string => {
    return (table.value?.tableApi?.getColumn('email')?.getFilterValue() as string) || ''
  },
  set: (value: string) => {
    table.value?.tableApi?.getColumn('email')?.setFilterValue(value || undefined)
  }
})

const pagination = ref({
  pageIndex: 0,
  pageSize: 10
})
</script>

<template>
  <B24DashboardPanel id="customers">
    <template #header>
      <B24DashboardNavbar title="Клиенты">
        <template #leading>
          <B24DashboardSidebarCollapse />
        </template>

        <template #right>
          <CustomersAddModal @create="addCustomer" />
        </template>
      </B24DashboardNavbar>
    </template>

    <template #body>
      <B24Modal v-model:open="detailsOpen" :title="detail?.name" description="Карточка клиента">
        <template #body><p>{{ detail?.email }}</p><p>{{ detail?.location }}</p><p>Привязанных оплат пока нет.</p></template>
      </B24Modal>
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <B24Input
          v-model="email"
          class="max-w-sm"
          icon="i-bx24-outline-search"
          placeholder="Найти по адресу…"
        />

        <div class="flex flex-wrap items-center gap-1.5">
          <CustomersDeleteModal :count="table?.tableApi?.getFilteredSelectedRowModel().rows.length" @confirm="removeSelected">
            <B24Button
              v-if="table?.tableApi?.getFilteredSelectedRowModel().rows.length"
              label="Удалить"
              color="air-primary-alert"
              icon="i-bx24-outline-trashcan"
            >
              <template #trailing>
                <B24Kbd>
                  {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length }}
                </B24Kbd>
              </template>
            </B24Button>
          </CustomersDeleteModal>

          <B24Select
            v-model="statusFilter"
            :items="[
              { label: 'Все', value: 'all' },
              { label: 'Подписан', value: 'subscribed' },
              { label: 'Отписан', value: 'unsubscribed' },
              { label: 'Ошибка доставки', value: 'bounced' }
            ]"
            :b24ui="{ trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200' }"
            aria-label="Статус подписки"
            placeholder="Статус подписки"
            class="min-w-28"
          />
          <B24DropdownMenu
            :items="
              table?.tableApi
                ?.getAllColumns()
                .filter((column: any) => column.getCanHide())
                .map((column: any) => ({
                  label: columnsRu[column.id] || upperFirst(column.id),
                  type: 'checkbox' as const,
                  checked: column.getIsVisible(),
                  onUpdateChecked(checked: boolean) {
                    table?.tableApi?.getColumn(column.id)?.toggleVisibility(!!checked)
                  },
                  onSelect(e?: Event) {
                    e?.preventDefault()
                  }
                }))
            "
            :content="{ align: 'end' }"
          >
            <B24Button
              label="Столбцы"
              color="air-tertiary-no-accent"
              variant="outline"
              trailing-icon="i-bx24-outline-filter-2-lines"
            />
          </B24DropdownMenu>
        </div>
      </div>

      <B24Table
        ref="table"
        v-model:column-filters="columnFilters"
        v-model:column-visibility="columnVisibility"
        v-model:row-selection="rowSelection"
        v-model:pagination="pagination"
        :get-row-id="(row: User) => String(row.id)"
        :pagination-options="{
          getPaginationRowModel: getPaginationRowModel()
        }"
        class="shrink-0"
        :data="data"
        :columns="columns"
        :loading="status === 'pending'"
        :b24ui="{
          base: 'table-fixed border-separate border-spacing-0',
          thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
          tr: 'data-[selected=true]:bg-primary/10',
          tbody: '[&>tr]:last:[&>td]:border-b-0',
          th: 'h-[52px] py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
          td: 'border-b border-default',
          separator: 'h-0'
        }"
      />

      <div class="flex items-center justify-between gap-3 border-t border-default pt-4 mt-auto">
        <div class="text-sm text-muted">
          {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} из
          {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} строк выбрано.
        </div>

        <div class="flex items-center gap-1.5">
          <B24Pagination
            class="customer-pagination"
            :page="(table?.tableApi?.getState().pagination.pageIndex || 0) + 1"
            :items-per-page="table?.tableApi?.getState().pagination.pageSize"
            :total="table?.tableApi?.getFilteredRowModel().rows.length"
            @update:page="(p: number) => table?.tableApi?.setPageIndex(p - 1)"
          />
        </div>
      </div>
    </template>
  </B24DashboardPanel>
</template>
