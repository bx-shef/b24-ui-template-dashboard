<script setup lang="ts">
import type { NavigationMenuItem } from '@bxshefby/b24ui-nuxt'

const sourceUrl = 'https://github.com/bx-shef/b24-ui-template-dashboard/blob/main'
const route = useRoute()

const open = ref(false)
const { unreadMails } = useInbox()

const links = computed(() => [[{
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
  badge: unreadMails.value.length || undefined,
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
}]] satisfies NavigationMenuItem[][])

const groups = computed(() => [{
  id: 'links',
  label: 'Перейти',
  items: links.value.flat()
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

const cookie = useCookie('cookie-consent')
</script>

<template>
  <B24DashboardGroup unit="px">
    <B24DashboardSidebar
      id="default"
      v-model:open="open"
      collapsible
      resizable
      class="bg-elevated/25"
      :b24ui="{ content: 'bg-(--ui-color-bg-content-primary)!', footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <TeamsMenu :collapsed="collapsed" />
      </template>

      <template #default="{ collapsed }">
        <B24DashboardSearchButton :collapsed="collapsed" class="bg-transparent ring-default" />

        <B24NavigationMenu
          aria-label="Разделы кабинета"
          :collapsed="collapsed"
          :items="links[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <B24NavigationMenu
          aria-label="Дополнительные ссылки"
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

    <div class="flex min-h-0 min-w-0 flex-1 flex-col">
      <main data-dashboard-content class="flex min-h-0 min-w-0 flex-1">
        <slot />
      </main>

      <section
        v-if="!cookie"
        aria-label="Настройки cookie"
        class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-default bg-default px-3 py-2"
      >
        <p class="min-w-0 text-sm">Для настроек интерфейса используются локальные файлы cookie.</p>
        <div class="flex flex-wrap items-center gap-2">
          <B24Button label="Принять" color="air-primary" @click="cookie = 'accepted'" />
          <B24Button label="Отклонить" color="air-tertiary-no-accent" @click="cookie = 'declined'" />
        </div>
      </section>
    </div>

    <NotificationsSlideover />
  </B24DashboardGroup>
</template>
