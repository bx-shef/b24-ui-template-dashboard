<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import type { Mail } from '~/types'

const props = defineProps<{
  mail: Mail
}>()

const emits = defineEmits(['close', 'archive', 'unread'])
const important = useLocalStorage<number[]>('dashboard:important', [], { initOnMounted: true })
const muted = useLocalStorage<number[]>('dashboard:muted', [], { initOnMounted: true })
const drafts = useLocalStorage<Record<string, string>>('dashboard:drafts', {}, { initOnMounted: true })
const responses = useLocalStorage<Record<string, string[]>>('dashboard:responses', {}, { initOnMounted: true })
const attachments = ref<Record<number, string>>({})
const attached = computed(() => attachments.value[props.mail.id])
function attach(event: Event) {
  const input = event.target as HTMLInputElement
  const name = input.files?.[0]?.name
  if (name) attachments.value[props.mail.id] = name
  input.value = ''
}
const file = ref<HTMLInputElement>()
function toggle(list: Ref<number[]>) {
  list.value = list.value.includes(props.mail.id) ? list.value.filter(id => id !== props.mail.id) : [...list.value, props.mail.id]
}

const dropdownItems = [[{
  label: 'Отметить непрочитанным',
  onSelect: () => emits('unread'),
  icon: 'i-bx24-outline-circle-check'
}, {
  label: 'Отметить важным',
  onSelect: () => toggle(important),
  icon: 'i-bx24-outline-alert-accent'
}], [{
  label: 'В избранное',
  onSelect: () => toggle(important),
  icon: 'i-bx24-outline-favorite'
}, {
  label: 'Отключить уведомления',
  onSelect: () => toggle(muted),
  icon: 'i-bx24-outline-notification-off'
}]]

const toast = useToast()

const reply = computed({
  get: () => drafts.value[props.mail.id] || '',
  set: value => { drafts.value[props.mail.id] = value }
})
const composer = useTemplateRef('composer')
const focusReply = () => composer.value?.textareaRef?.focus()

function onSubmit() {
  if (!reply.value.trim()) return
  const id = props.mail.id
  const body = [reply.value.trim(), attached.value].filter(Boolean).join(' · ')
  responses.value[id] = [...(responses.value[id] || []), body]
  attachments.value[id] = ''
  reply.value = ''

  toast.add({
    title: 'Ответ сохранён',
    description: 'Ответ добавлен в демопереписку.',
    icon: 'i-bx24-outline-circle-check',
    color: 'air-primary-success'
  })
}
</script>

<template>
  <B24DashboardPanel id="inbox-2">
    <B24DashboardNavbar :title="mail.subject" :toggle="false">
      <template #leading>
        <B24Button
          aria-label="Закрыть письмо" icon="i-bx24-outline-cross-l"
          color="air-tertiary-no-accent"
          class="-ms-1.5"
          @click="emits('close')"
        />
      </template>

      <template #right>
        <B24Tooltip text="Архивировать">
          <B24Button
            aria-label="Архивировать"
            icon="i-bx24-outline-mail"
            color="air-tertiary-no-accent"
            @click="emits('archive')"

          />
        </B24Tooltip>

        <B24Tooltip text="Ответить">
          <B24Button aria-label="Ответить" icon="i-bx24-outline-reply" color="air-tertiary-no-accent" @click="focusReply" />
        </B24Tooltip>

        <B24DropdownMenu :items="dropdownItems">
          <B24Button
            aria-label="Действия с письмом"
            icon="i-bx24-outline-more-vertical-l"
            color="air-tertiary-no-accent"

          />
        </B24DropdownMenu>
      </template>
    </B24DashboardNavbar>

    <div class="flex flex-col sm:flex-row justify-between gap-1 p-4 sm:px-6 border-b border-default">
      <div class="flex items-start gap-4 sm:my-1.5">
        <B24Avatar
          v-bind="mail.from.avatar"
          :alt="mail.from.name"
          size="3xl"
        />

        <div class="min-w-0">
          <p class="font-semibold text-highlighted">
            {{ mail.from.name }}
          </p>
          <p class="text-muted">
            {{ mail.from.email }}
          </p>
        </div>
      </div>

      <p class="max-sm:pl-16 text-muted text-sm sm:mt-2">
        {{ format(new Date(mail.date), 'dd MMM HH:mm', { locale: ru }) }}
      </p>
    </div>

    <div class="flex-1 p-4 sm:p-6 overflow-y-auto">
      <p class="whitespace-pre-wrap">
        {{ mail.body }}
      </p>
      <p v-if="important.includes(mail.id)" class="mt-3 text-primary">В избранном</p>
      <p v-if="muted.includes(mail.id)" class="mt-3 text-muted">Уведомления отключены</p>
      <div v-for="(answer, i) in responses[mail.id]" :key="i" class="mt-4 rounded-lg bg-elevated p-3">
        <strong>Ваш ответ</strong><p class="whitespace-pre-wrap">{{ answer }}</p>
      </div>
    </div>

    <div class="pb-4 px-4 sm:px-6 shrink-0">
      <B24Card variant="outline-no-accent" class="mt-auto" :b24ui="{ header: 'flex items-center gap-1.5 text-muted' }">
        <template #header>
          <B24Icon name="i-bx24-outline-reply" class="size-5" />

          <span class="text-sm truncate">
            Ответ для {{ mail.from.name }} ({{ mail.from.email }})
          </span>
        </template>

        <form @submit.prevent="onSubmit">
          <B24Textarea
            ref="composer"
            v-model="reply"
            color="default"

            required
            autoresize
            placeholder="Напишите ответ…"
            :rows="4"
            class="w-full"
            :b24ui="{ base: 'p-0 resize-none' }"
          />

          <div class="flex flex-wrap items-center justify-between gap-2">
            <input ref="file" type="file" hidden @change="attach">
            <small v-if="attached" class="min-w-0 max-w-full break-all">{{ attached }}</small>
            <B24Tooltip text="Прикрепить файл">
              <B24Button
                color="air-tertiary-no-accent"
                aria-label="Прикрепить файл" icon="i-bx24-outline-attach"
                @click="file?.click()"
              />
            </B24Tooltip>

            <div class="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2">
              <B24Button
                color="air-tertiary-no-accent"
                label="Сохранить черновик"
                @click="toast.add({ title: 'Черновик сохранён' })"
              />
              <B24Button
                type="submit"
                class="dashboard-action" color="air-primary"
                label="Отправить"
                icon="i-bx24-outline-send"
              />
            </div>
          </div>
        </form>
      </B24Card>
    </div>
  </B24DashboardPanel>
</template>
