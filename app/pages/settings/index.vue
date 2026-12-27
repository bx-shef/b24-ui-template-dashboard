<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import * as z from 'zod'
import type { FormSubmitEvent } from '@bxshefby/b24ui-nuxt'

const fileRef = ref<HTMLInputElement>()

const profileSchema = z.object({
  name: z.string().min(2, 'Введите минимум два символа'),
  email: z.email('Введите корректную почту'),
  username: z.string().min(2, 'Введите минимум два символа'),
  avatar: z.string().optional(),
  bio: z.string().optional()
})

type ProfileSchema = z.output<typeof profileSchema>

const profile = reactive<Partial<ProfileSchema>>({
  name: 'Анна Коваль',
  email: 'anna@example.test',
  username: 'anna.koval',
  avatar: undefined,
  bio: undefined
})
const saved = useLocalStorage<Partial<ProfileSchema>>('dashboard:profile', {}, { initOnMounted: true })
onMounted(() => Object.assign(profile, saved.value))
const toast = useToast()
async function onSubmit(event: FormSubmitEvent<ProfileSchema>) {
  toast.add({
    title: 'Готово',
    description: 'Изменения сохранены.',
    icon: 'i-bx24-outline-check-l',
    color: 'air-primary-success'
  })
  saved.value = { ...event.data }
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement

  if (!input.files?.length) {
    return
  }

  const image = input.files[0]!
  if (!['image/jpeg', 'image/gif', 'image/png'].includes(image.type) || image.size > 1_000_000) {
    toast.add({ title: 'Выберите JPG, GIF или PNG до 1 МБ' })
    return
  }
  const reader = new FileReader()
  reader.onload = () => { profile.avatar = String(reader.result) }
  reader.readAsDataURL(image)
}

function onFileClick() {
  fileRef.value?.click()
}
</script>

<template>
  <B24Form
    id="settings"
    :schema="profileSchema"
    :state="profile"
    @submit="onSubmit"
  >
    <B24PageCard
      title="Профиль"
      description="Этот профиль видят коллеги."
      variant="plain"
      orientation="horizontal"
      class="mb-4"
    >
      <B24Button
        form="settings"
        label="Сохранить изменения"
        color="air-primary"
        type="submit"
        class="dashboard-action w-fit lg:ms-auto"
      />
    </B24PageCard>

    <B24PageCard variant="outline-no-accent">
      <B24FormField
        name="name"
        label="Имя"
        description="Отображается в счетах и письмах клиентам."
        required
        class="flex max-sm:flex-col justify-between items-start gap-4"
      >
        <B24Input
          v-model="profile.name"
          autocomplete="off"
        />
      </B24FormField>
      <B24Separator />
      <B24FormField
        name="email"
        label="Эл. почта"
        description="Адрес для входа, чеков и новостей."
        required
        class="flex max-sm:flex-col justify-between items-start gap-4"
      >
        <B24Input
          v-model="profile.email"
          type="email"
          autocomplete="off"
        />
      </B24FormField>
      <B24Separator />
      <B24FormField
        name="username"
        label="Логин"
        description="Ваш логин для входа и ссылки на профиль."
        required
        class="flex max-sm:flex-col justify-between items-start gap-4"
      >
        <B24Input
          v-model="profile.username"
          autocomplete="off"
        />
      </B24FormField>
      <B24Separator />
      <B24FormField
        name="avatar"
        label="Фото"
        description="JPG, GIF или PNG до 1 МБ."
        class="flex max-sm:flex-col justify-between sm:items-center gap-4"
      >
        <div class="flex flex-wrap items-center gap-3">
          <B24Avatar
            :src="profile.avatar"
            :alt="profile.name"
            size="lg"
          />
          <B24Button
            label="Выбрать"
            color="air-tertiary-no-accent"
            @click="onFileClick"
          />
          <input
            ref="fileRef"
            type="file"
            class="hidden"
            accept=".jpg, .jpeg, .png, .gif"
            @change="onFileChange"
          >
        </div>
      </B24FormField>
      <B24Separator />
      <B24FormField
        name="bio"
        label="О себе"
        description="Кратко расскажите о себе."
        class="flex max-sm:flex-col justify-between items-start gap-4"
        :b24ui="{ container: 'w-full' }"
      >
        <B24Textarea
          v-model="profile.bio"
          :rows="5"
          autoresize
          class="w-full"
        />
      </B24FormField>
    </B24PageCard>
  </B24Form>
</template>
