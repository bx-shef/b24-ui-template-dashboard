<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@bxshefby/b24ui-nuxt'

const emit = defineEmits<{ create: [value: { name: string, email: string }] }>()
const schema = z.object({
  name: z.string().min(2, 'Введите минимум два символа'),
  email: z.email('Введите корректную почту')
})
const open = ref(false)

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  name: '',
  email: ''
})

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  emit('create', event.data)
  state.name = ''
  state.email = ''
  toast.add({ title: 'Готово', description: `Клиент ${event.data.name} добавлен`, color: 'air-primary-success' })
  open.value = false
}
</script>

<template>
  <B24Modal v-model:open="open" title="Новый клиент" description="Введите имя и электронную почту клиента.">
    <B24Button label="Новый клиент" icon="i-bx24-outline-plus-l" />

    <template #body>
      <B24Form
        :schema="schema"
        :state="state"
        class="space-y-4"
        @submit="onSubmit"
      >
        <B24FormField label="Имя" name="name">
          <B24Input v-model="state.name" placeholder="Иван Петров" class="w-full" />
        </B24FormField>
        <B24FormField label="Эл. почта" name="email">
          <B24Input v-model="state.email" placeholder="john.doe@example.com" class="w-full" />
        </B24FormField>
        <div class="flex justify-end gap-2">
          <B24Button
            label="Отмена"
            color="air-tertiary-no-accent"
            @click="open = false"
          />
          <B24Button
            label="Создать"
            color="air-primary"
            type="submit"
          />
        </div>
      </B24Form>
    </template>
  </B24Modal>
</template>
