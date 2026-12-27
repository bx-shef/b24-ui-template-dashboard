import { createSharedComposable, useLocalStorage } from '@vueuse/core'
import type { Mail } from '~/types'

// Меню и фильтр используют одну и ту же видимую переписку.
export const useInbox = createSharedComposable(() => {
  const { data: mails } = useFetch<Mail[]>('/api/mails', { default: () => [] })
  const sent = useLocalStorage<Mail[]>('dashboard:sent', [], { initOnMounted: true })
  const archived = useLocalStorage<number[]>('dashboard:archived', [], { initOnMounted: true })
  const unread = useLocalStorage<number[]>('dashboard:unread', [], { initOnMounted: true })
  const visibleMails = computed(() => [...sent.value, ...mails.value]
    .filter(mail => !archived.value.includes(mail.id))
    .map(mail => unread.value.includes(mail.id) ? { ...mail, unread: true } : mail))
  const unreadMails = computed(() => visibleMails.value.filter(mail => mail.unread))
  return { sent, archived, unread, visibleMails, unreadMails }
})
