<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'

defineProps<{
  collapsed?: boolean
}>()

const colorMode = useColorMode()
const profile = useLocalStorage<{ name?: string, avatar?: string }>('dashboard:profile', {}, { initOnMounted: true })
const user = computed(() => ({
  name: profile.value.name || 'Анна Коваль',
  avatar: { src: profile.value.avatar, alt: profile.value.name || 'Анна Коваль' }
}))

type MenuItem = DropdownMenuItem
  | (DropdownMenuItem & { slot: 'resource', icon: string })

const items = computed<MenuItem[][]>(() => ([[{
  type: 'label',
  label: user.value.name,
  avatar: user.value.avatar
}], [{
  label: 'Профиль',
  to: '/settings',
  icon: 'i-bx24-outline-person'
}, {
  label: 'Оплаты',
  to: '/',
  icon: 'i-bx24-main-credit-debit-card'
}, {
  label: 'Настройки',
  icon: 'i-bx24-outline-settings',
  to: '/settings'
}], [{
  label: 'Оформление',
  slot: 'resource',
  icon: 'i-bx24-outline-contrast',
  children: [{
    label: 'Светлое',
    icon: 'i-bx24-outline-sun',
    type: 'checkbox',
    checked: colorMode.value === 'light',
    onSelect(e: Event) {
      e.preventDefault()

      colorMode.preference = 'light'
    }
  }, {
    label: 'Тёмное',
    icon: 'i-bx24-outline-moon',
    type: 'checkbox',
    checked: colorMode.value === 'dark',
    onSelect(e: Event) {
      e.preventDefault()

      colorMode.preference = 'dark'
    }
  }]
}], [{
  label: 'Шаблоны',
  slot: 'resource',
  icon: 'i-bx24-outline-browser',
  children: [{
    label: 'Starter',
    to: 'https://starter.templates.bx-shef.by/'
  }, {
    label: 'Landing',
    to: 'https://landing.templates.bx-shef.by/'
  }, {
    label: 'Docs',
    to: 'https://docs.templates.bx-shef.by/'
  }, {
    label: 'SaaS',
    to: 'https://saas.templates.bx-shef.by/'
  }, {
    label: 'Dashboard',
    to: 'https://dashboard.templates.bx-shef.by/',
    color: 'air-primary',
    checked: true,
    type: 'checkbox'
  }, {
    label: 'Chat',
    to: 'https://chat.templates.bx-shef.by/'
  }, {
    label: 'Portfolio',
    to: 'https://portfolio-template.nuxt.dev/'
  }, {
    label: 'Changelog',
    to: 'https://changelog-template.nuxt.dev/'
  }, {
    label: 'Editor',
    to: 'https://editor.templates.bx-shef.by/'
  }, {
    label: 'Calendar',
    to: 'https://calendar.templates.bx-shef.by/'
  }]
}], [{
  label: 'Документация',
  slot: 'resource',
  icon: 'i-bx24-crm-book-open',
  to: 'https://b24-ui.bx-shef.by/',
  target: '_blank'
}, {
  label: 'Репозиторий на GitHub',
  slot: 'resource',
  icon: 'i-bx24-social-github',
  to: 'https://github.com/bx-shef/b24-ui-template-dashboard',
  target: '_blank'
}, {
  label: 'Развернуть на Vercel',
  slot: 'resource',
  icon: 'simple-icons:vercel',
  to: 'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbx-shef%2Fb24-ui-template-dashboard',
  target: '_blank'
}, {
  label: 'Сборки Docker',
  slot: 'resource',
  icon: 'simple-icons:docker',
  to: 'https://github.com/bx-shef/b24-ui/actions/workflows/template-images.yml',
  target: '_blank'
}], [{
  label: 'Все шаблоны',
  to: 'https://b24-ui.bx-shef.by/templates/',
  icon: 'i-bx24-outline-arrow-right-m'
}]]))
</script>

<template>
  <B24DropdownMenu
    :items="items"
    :content="{ align: 'center', collisionPadding: 12 }"
    :b24ui="{ content: 'w-72 max-w-[calc(100vw-24px)] overflow-y-auto', itemLabel: 'whitespace-normal break-words' }"
  >
    <B24Button
      v-bind="{
        ...user,
        label: collapsed ? undefined : user?.name,
        trailingIcon: collapsed ? undefined : 'i-bx24-actions-expand-1'
      }"
      color="air-tertiary-no-accent"

      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :b24ui="{
        trailingIcon: 'text-muted'
      }"
    />

    <template #resource-leading="{ item, active, b24ui }">
      <B24Icon
        v-if="item.icon"
        :name="item.icon"
        data-slot="itemLeadingIcon"
        :class="b24ui.itemLeadingIcon({ color: item.color, active })"
      />
    </template>

  </B24DropdownMenu>
</template>
