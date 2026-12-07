<script setup lang="ts">
import type { NavigationMenuItem } from '@bxshefby/b24ui-nuxt'

import { build } from '~/utils/templateRuntime'
const sourceUrl = 'https://github.com/bx-shef/b24-ui-template-dashboard/tree/' + (build.sourceSha || 'port/literal-upstream-dashboard')
const route = useRoute()
const toast = useToast()

const open = ref(false)

const links = [[{
  label: 'Обзор',
  icon: 'i-bx24-outline-home',
  to: '/',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Входящие',
  icon: 'i-bx24-outline-mail',
  to: '/inbox',
  badge: '4',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Клиенты',
  icon: 'i-bx24-outline-group',
  to: '/customers',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Настройки',
  to: '/settings',
  icon: 'i-bx24-outline-settings',
  defaultOpen: true,
  type: 'trigger',
  children: [{
    label: 'Профиль',
    to: '/settings',
    exact: true,
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Команда',
    to: '/settings/members',
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Уведомления',
    to: '/settings/notifications',
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Безопасность',
    to: '/settings/security',
    onSelect: () => {
      open.value = false
    }
  }]
}], [{
  label: 'Обратная связь',
  icon: 'i-bx24-outline-messenger',
  to: 'https://github.com/bx-shef/b24-ui-template-dashboard',
  target: '_blank'
}, {
  label: 'Поддержка',
  icon: 'i-bx24-outline-info-circle',
  to: 'https://github.com/bx-shef/b24-ui-template-dashboard',
  target: '_blank'
}]] satisfies NavigationMenuItem[][]

const groups = computed(() => [{
  id: 'links',
  label: 'Перейти',
  items: links.flat()
}, {
  id: 'code',
  label: 'Исходники',
  items: [{
    id: 'source',
    label: 'Открыть код страницы',
    icon: 'i-bx24-social-github',
    to: `${sourceUrl}/app/pages${route.path === '/' ? '/index' : route.path}.vue`,
    target: '_blank'
  }]
}])

onMounted(async () => {
  const cookie = useCookie('cookie-consent')
  if (cookie.value) {
    return
  }

  toast.add({
    title: 'Для настроек интерфейса используются локальные файлы cookie.',
    duration: 0,
    close: false,
    actions: [{
      label: 'Принять',
      color: 'air-tertiary-no-accent',

      onClick: () => {
        cookie.value = 'accepted'
      }
    }, {
      label: 'Отклонить',
      color: 'air-tertiary-no-accent',
      onClick: () => { cookie.value = 'declined' }

    }]
  })
})
</script>

<template>
  <B24DashboardGroup unit="px">
    <B24DashboardSidebar
      id="default"
      v-model:open="open"
      collapsible
      resizable
      class="bg-elevated/25"
      :b24ui="{ footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <TeamsMenu :collapsed="collapsed" />
      </template>

      <template #default="{ collapsed }">
        <B24DashboardSearchButton :collapsed="collapsed" class="bg-transparent ring-default" />

        <B24NavigationMenu
          :collapsed="collapsed"
          :items="links[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <B24NavigationMenu
          :collapsed="collapsed"
          :items="links[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <div class="min-w-0 flex-1"><UserMenu :collapsed="collapsed" /><TemplateTools v-if="!collapsed" /></div>
      </template>
    </B24DashboardSidebar>

    <B24DashboardSearch :groups="groups" />

    <slot />

    <NotificationsSlideover />
  </B24DashboardGroup>
</template>
