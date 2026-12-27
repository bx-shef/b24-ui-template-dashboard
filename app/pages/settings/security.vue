<script setup lang="ts">
import * as z from 'zod'
import type { FormError } from '@bxshefby/b24ui-nuxt'

const toast = useToast()
const confirmReset = ref(false)
function reset() {
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('dashboard:')) localStorage.removeItem(key)
  }
  confirmReset.value = false
  window.location.assign('/')
}
function validatePassword() {
  password.current = ''
  password.new = ''
  toast.add({ title: 'Формат пароля проверен', description: 'Демонстрация работает без настоящих учётных записей.' })
}
const passwordSchema = z.object({
  current: z.string().min(8, 'Введите не менее 8 символов'),
  new: z.string().min(8, 'Введите не менее 8 символов')
})

type PasswordSchema = z.output<typeof passwordSchema>

const password = reactive<Partial<PasswordSchema>>({
  current: '',
  new: ''
})

const validate = (state: Partial<PasswordSchema>): FormError[] => {
  const errors: FormError[] = []
  if (state.current && state.new && state.current === state.new) {
    errors.push({ name: 'new', message: 'Пароли должны различаться' })
  }
  return errors
}
</script>

<template>
  <div class="contents">
    <B24PageCard
      title="Пароль"
      description="Подтвердите текущий пароль перед сменой."
      variant="outline-no-accent"
    >
      <B24Form
        :schema="passwordSchema"
        :state="password"
        :validate="validate"
        class="flex flex-col gap-4 max-w-xs"
        @submit="validatePassword"
      >
        <B24FormField name="current">
          <B24Input
            v-model="password.current"
            type="password"
            placeholder="Текущий пароль"
            class="w-full"
          />
        </B24FormField>

        <B24FormField name="new">
          <B24Input
            v-model="password.new"
            type="password"
            placeholder="Новый пароль"
            class="w-full"
          />
        </B24FormField>

        <B24Button label="Обновить" class="w-fit" type="submit" />
      </B24Form>
    </B24PageCard>

    <B24PageCard
      title="Учётная запись"
      description="Восстановите исходные данные рабочего места в этом браузере."
      class="bg-linear-to-tl from-error/10 from-5% to-default"
    >
      <template #footer>
        <B24Modal
          v-model:open="confirmReset"
          title="Сбросить данные демо?"
          description="Письма, клиенты и настройки вернутся к исходному состоянию. Отменить сброс нельзя."
          :confirm="{
            warning: true,
            actions: [
              { key: 'cancel', label: 'Отмена' },
              { key: 'confirm', label: 'Сбросить' }
            ]
          }"
          @confirm="reset"
        >
          <B24Button label="Сбросить данные демо" color="air-primary-alert" />
        </B24Modal>
      </template>
    </B24PageCard>
  </div>
</template>
