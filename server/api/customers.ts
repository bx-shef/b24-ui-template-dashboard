import { defineEventHandler } from 'nuxt/server'
import type { User } from '~/types'

const customers: User[] = [{
  id: 1,
  name: 'Алексей Орлов',
  email: 'client.2886@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=1'
  },
  status: 'subscribed',
  location: 'Гомель'
}, {
  id: 2,
  name: 'Ирина Миронова',
  email: 'client.3101@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=2'
  },
  status: 'unsubscribed',
  location: 'Брест'
}, {
  id: 3,
  name: 'Антон Павлов',
  email: 'client.3107@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=3'
  },
  status: 'bounced',
  location: 'Брест'
}, {
  id: 4,
  name: 'Анна Коваль',
  email: 'client.3100@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=4'
  },
  status: 'subscribed',
  location: 'Витебск'
}, {
  id: 5,
  name: 'Сергей Лесов',
  email: 'client.2879@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=5'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 6,
  name: 'Нина Волкова',
  email: 'client.3196@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=6'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 7,
  name: 'Олег Котов',
  email: 'client.2995@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=7'
  },
  status: 'subscribed',
  location: 'Гомель'
}, {
  id: 8,
  name: 'Елена Белова',
  email: 'client.3124@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=8'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 9,
  name: 'Мария Климова',
  email: 'client.2891@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=9'
  },
  status: 'bounced',
  location: 'Брест'
}, {
  id: 10,
  name: 'Денис Романов',
  email: 'client.3216@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=10'
  },
  status: 'subscribed',
  location: 'Витебск'
}, {
  id: 11,
  name: 'Алина Савина',
  email: 'client.3413@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=11'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 12,
  name: 'Игорь Лавров',
  email: 'client.3096@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=12'
  },
  status: 'unsubscribed',
  location: 'Брест'
}, {
  id: 13,
  name: 'Павел Громов',
  email: 'client.3174@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=13'
  },
  status: 'unsubscribed',
  location: 'Гомель'
}, {
  id: 14,
  name: 'Анна Ильина',
  email: 'client.3005@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=14'
  },
  status: 'unsubscribed',
  location: 'Брест'
}, {
  id: 15,
  name: 'Кирилл Жуков',
  email: 'client.3105@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=15'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 16,
  name: 'Ирина Круглова',
  email: 'client.2996@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=16'
  },
  status: 'subscribed',
  location: 'Витебск'
}, {
  id: 17,
  name: 'Юрий Ветров',
  email: 'client.3225@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=17'
  },
  status: 'unsubscribed',
  location: 'Брест'
}, {
  id: 18,
  name: 'Ольга Михайлова',
  email: 'client.3164@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=18'
  },
  status: 'subscribed',
  location: 'Брест'
}, {
  id: 19,
  name: 'Яна Усова',
  email: 'client.3565@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=19'
  },
  status: 'bounced',
  location: 'Гомель'
}, {
  id: 20,
  name: 'Максим Рудов',
  email: 'client.3109@example.test',
  avatar: {
    src: 'https://i.pravatar.cc/128?u=20'
  },
  status: 'subscribed',
  location: 'Брест'
}]

export default defineEventHandler(async () => {
  return customers
})
