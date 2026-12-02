import { defineEventHandler } from 'nuxt/server'
import { sub } from 'date-fns'

const notifications = [{
  id: 1,
  unread: true,
  sender: {
    name: 'Ирина Миронова',
    email: 'client.3101@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=2'
    }
  },
  body: 'прислал сообщение',
  date: sub(new Date(), { minutes: 7 }).toISOString()
}, {
  id: 2,
  sender: {
    name: 'Алла Смолина'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { hours: 1 }).toISOString()
}, {
  id: 3,
  unread: true,
  sender: {
    name: 'Антон Павлов',
    email: 'client.3107@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=3'
    }
  },
  body: 'прислал сообщение',
  date: sub(new Date(), { hours: 3 }).toISOString()
}, {
  id: 4,
  sender: {
    name: 'Роман Якшин',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=4'
    }
  },
  body: 'добавил вас в проект',
  date: sub(new Date(), { hours: 3 }).toISOString()
}, {
  id: 5,
  sender: {
    name: 'Анна Степина',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=5'
    }
  },
  body: 'оставил товары в корзине',
  date: sub(new Date(), { hours: 7 }).toISOString()
}, {
  id: 6,
  sender: {
    name: 'Игорь Лавров',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=6'
    }
  },
  body: 'оплатил заказ',
  date: sub(new Date(), { days: 1, hours: 3 }).toISOString()
}, {
  id: 7,
  unread: true,
  sender: {
    name: 'Елена Белова',
    email: 'client.3124@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=8'
    }
  },
  body: 'прислал сообщение',
  date: sub(new Date(), { days: 2 }).toISOString()
}, {
  id: 8,
  sender: {
    name: 'Нина Волкова',
    email: 'client.3196@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=9'
    }
  },
  body: 'запросил возврат',
  date: sub(new Date(), { days: 5, hours: 4 }).toISOString()
}, {
  id: 9,
  unread: true,
  sender: {
    name: 'Алина Савина',
    email: 'client.3413@example.test'
  },
  body: 'прислал сообщение',
  date: sub(new Date(), { days: 6 }).toISOString()
}, {
  id: 10,
  sender: {
    name: 'Мария Климова'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 6 }).toISOString()
}, {
  id: 11,
  sender: {
    name: 'Олег Котов'
  },
  body: 'оставил товары в корзине',
  date: sub(new Date(), { days: 7 }).toISOString()
}, {
  id: 12,
  sender: {
    name: 'Денис Романов'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 9 }).toISOString()
}, {
  id: 13,
  sender: {
    name: 'Елена Белова',
    email: 'client.3124@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=8'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 10 }).toISOString()
}, {
  id: 14,
  sender: {
    name: 'Нина Волкова',
    email: 'client.3196@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=9'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 11 }).toISOString()
}, {
  id: 15,
  sender: {
    name: 'Алина Савина'
  },
  body: 'оплатил заказ',
  date: sub(new Date(), { days: 12 }).toISOString()
}, {
  id: 16,
  sender: {
    name: 'Мария Климова',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=16'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 13 }).toISOString()
}, {
  id: 17,
  sender: {
    name: 'Олег Котов'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 14 }).toISOString()
}, {
  id: 18,
  sender: {
    name: 'Денис Романов'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 15 }).toISOString()
}, {
  id: 19,
  sender: {
    name: 'Елена Белова',
    email: 'client.3124@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=8'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 16 }).toISOString()
}, {
  id: 20,
  sender: {
    name: 'Нина Волкова',
    email: 'client.3196@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=9'
    }
  },
  body: 'оплатил заказ',
  date: sub(new Date(), { days: 17 }).toISOString()
}, {
  id: 21,
  sender: {
    name: 'Алина Савина'
  },
  body: 'оставил товары в корзине',
  date: sub(new Date(), { days: 17 }).toISOString()
}, {
  id: 22,
  sender: {
    name: 'Мария Климова'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 18 }).toISOString()
}, {
  id: 23,
  sender: {
    name: 'Олег Котов'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 19 }).toISOString()
}, {
  id: 24,
  sender: {
    name: 'Денис Романов',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=24'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 20 }).toISOString()
}, {
  id: 25,
  sender: {
    name: 'Елена Белова',
    email: 'client.3124@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=8'
    }
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 20 }).toISOString()
}, {
  id: 26,
  sender: {
    name: 'Нина Волкова',
    email: 'client.3196@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=9'
    }
  },
  body: 'оставил товары в корзине',
  date: sub(new Date(), { days: 21 }).toISOString()
}, {
  id: 27,
  sender: {
    name: 'Алина Савина'
  },
  body: 'подписался на рассылку',
  date: sub(new Date(), { days: 22 }).toISOString()
}]

export default defineEventHandler(async () => {
  return notifications
})
