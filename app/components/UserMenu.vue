<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core'
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'

defineProps<{
  collapsed?: boolean
}>()

const colorMode = useColorMode()
const palette = useLocalStorage('dashboard:palette', { primary: 'blue', neutral: 'zinc' }, { initOnMounted: true })
watchEffect(() => {
  if (!import.meta.client) return
  document.documentElement.style.setProperty('--ui-color-accent-main-primary', `var(--color-${palette.value.primary}-500)`)
  document.documentElement.style.setProperty('--ui-color-base-3', `var(--color-${palette.value.neutral}-500)`)
})
const colors = ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']
const neutrals = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']

const profile = useLocalStorage<{ name?: string, avatar?: string }>('dashboard:profile', {}, { initOnMounted: true })
const user = computed(() => ({
  name: profile.value.name || 'Анна Коваль',
  avatar: { src: profile.value.avatar, alt: profile.value.name || 'Анна Коваль' }
}))

type MenuItem = DropdownMenuItem
  | (DropdownMenuItem & { slot: 'resource', icon: string })
  | (DropdownMenuItem & { slot: 'chip', chip: string })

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
  label: 'Тема',
  slot: 'resource',
  icon: 'i-bx24-outline-palette',
  children: [{
    label: 'Акцент',
    slot: 'chip',
    chip: palette.value.primary,
    content: {
      align: 'center',
      collisionPadding: 16
    },
    children: colors.map(color => ({
      label: color,
      chip: color,
      slot: 'chip',
      checked: palette.value.primary === color,
      type: 'checkbox',
      onSelect: (e) => {
        e.preventDefault()

        palette.value.primary = color
      }
    }))
  }, {
    label: 'Нейтральный',
    slot: 'chip',
    chip: palette.value.neutral === 'neutral' ? 'old-neutral' : palette.value.neutral,
    content: {
      align: 'end',
      collisionPadding: 16
    },
    children: neutrals.map(color => ({
      label: color,
      chip: color === 'neutral' ? 'old-neutral' : color,
      slot: 'chip',
      type: 'checkbox',
      checked: palette.value.neutral === color,
      onSelect: (e) => {
        e.preventDefault()

        palette.value.neutral = color
      }
    }))
  }]
}, {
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
  icon: simple-icons:docker'i-bx24-outline-apps',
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
    :b24ui="{ content: collapsed ? 'w-48' : 'w-(--reka-dropdown-menu-trigger-width)' }"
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
        trailingIcon: 'text-dimmed'
      }"
    />

    <template #resource-leading="{ item }">
      <B24Icon v-if="item.icon" :name="item.icon" class="size-5 shrink-0" />
    </template>

    <template #chip-leading="{ item }">
      <div class="inline-flex items-center justify-center shrink-0 size-5">
        <span
          class="rounded-full ring ring-bg bg-(--chip-light) dark:bg-(--chip-dark) size-2"
          :style="{
            '--chip-light': `var(--color-${item.chip}-500)`,
            '--chip-dark': `var(--color-${item.chip}-400)`
          }"
        />
      </div>
    </template>
  </B24DropdownMenu>
</template>
