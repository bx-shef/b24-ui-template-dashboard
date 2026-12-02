import { defineEventHandler } from 'nuxt/server'
import { sub } from 'date-fns'

const mails = [{
  id: 1,
  from: {
    name: 'Алексей Орлов',
    email: 'client.2886@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=1'
    }
  },
  subject: 'Поставка к открытию нового склада',
  body: `К открытию нового склада нужны витрины и упаковка. Пришлите накладную и подтвердите время разгрузки до конца дня.`,
  date: new Date().toISOString()
}, {
  id: 2,
  unread: true,
  from: {
    name: 'Ирина Миронова',
    email: 'client.3101@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=2'
    }
  },
  subject: 'Уточнение размера в заказе',
  body: `В заказе указан размер M. На складе подтвердили наличие L. Можно изменить позицию до передачи курьеру?`,
  date: sub(new Date(), { minutes: 7 }).toISOString()
}, {
  id: 3,
  unread: true,
  from: {
    name: 'Антон Павлов',
    email: 'client.3107@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=3'
    }
  },
  subject: 'Самовывоз из пункта выдачи',
  body: `Заказ оплачен. Подтвердите, пожалуйста, готовность к выдаче и часы работы пункта.`,
  date: sub(new Date(), { hours: 3 }).toISOString()
}, {
  id: 4,
  from: {
    name: 'Анна Коваль',
    email: 'client.3100@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=4'
    }
  },
  subject: 'Коммерческое предложение для магазина',
  body: `Направляем предложение на следующую партию товаров. Укажите объём, и мы подготовим расчёт.`,
  date: sub(new Date(), { days: 1 }).toISOString()
}, {
  id: 5,
  from: {
    name: 'Сергей Лесов',
    email: 'client.2879@example.test'
  },
  subject: 'Согласование графика доставки',
  body: `Можем принять груз в четверг после 14 часов. Передайте водителю телефон ответственного.`,
  date: sub(new Date(), { days: 1 }).toISOString()
}, {
  id: 6,
  from: {
    name: 'Нина Волкова',
    email: 'client.3196@example.test'
  },
  subject: 'Сверка продаж за квартал',
  body: `Проверьте сводку оплат и возвратов до закрытия квартала. По двум позициям ожидаем документы.`,
  date: sub(new Date(), { days: 2 }).toISOString()
}, {
  id: 7,
  from: {
    name: 'Олег Котов',
    email: 'client.2995@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=7'
    }
  },
  subject: 'Обучение сотрудников склада',
  body: `Коллеги, вводное занятие по комплектации пройдёт завтра утром. Подтвердите состав смены.`,
  date: sub(new Date(), { days: 2 }).toISOString()
}, {
  id: 8,
  unread: true,
  from: {
    name: 'Елена Белова',
    email: 'client.3124@example.test',
    avatar: {
      src: 'https://i.pravatar.cc/128?u=8'
    }
  },
  subject: 'Благодарность за доставку',
  body: `Спасибо за аккуратную упаковку. Курьер позвонил заранее, заказ привезли вовремя.`,
  date: sub(new Date(), { days: 2 }).toISOString()
}, {
  id: 9,
  from: {
    name: 'Мария Климова',
    email: 'client.2891@example.test'
  },
  subject: 'Обратная связь о новом каталоге',
  body: `Покупатели спрашивают, где посмотреть состав и сроки доставки. Предлагаем дополнить карточки.`,
  date: sub(new Date(), { days: 5 }).toISOString()
}, {
  id: 10,
  from: {
    name: 'Денис Романов',
    email: 'client.3216@example.test'
  },
  subject: 'Продление договора с поставщиком',
  body: `У договора заканчивается срок. Подскажите контакт для обмена подписанными документами.`,
  date: sub(new Date(), { days: 5 }).toISOString()
}, {
  id: 11,
  unread: true,
  from: {
    name: 'Алина Савина',
    email: 'client.3413@example.test'
  },
  subject: 'Изменение условий страхования',
  body: `Со следующей недели действуют новые условия страхования груза. Отправим обновлённый документ.`,
  date: sub(new Date(), { days: 12 }).toISOString()
}, {
  id: 12,
  from: {
    name: 'Игорь Лавров',
    email: 'client.3096@example.test'
  },
  subject: 'Подготовка весенней коллекции',
  body: `Подготовьте свободные места на стеллажах к поступлению весенней коллекции.`,
  date: sub(new Date(), { months: 1 }).toISOString()
}, {
  id: 13,
  from: {
    name: 'Павел Громов',
    email: 'client.3174@example.test'
  },
  subject: 'Фотографии новой линейки',
  body: `Снимки готовы. Проверьте цвет и названия новой линейки перед загрузкой в каталог.`,
  date: sub(new Date(), { months: 1 }).toISOString()
}, {
  id: 14,
  from: {
    name: 'Анна Ильина',
    email: 'client.3005@example.test'
  },
  subject: 'Обновление графика смен',
  body: `На выходные добавляем вечернюю смену. Подтвердите доступность сотрудников.`,
  date: sub(new Date(), { months: 1 }).toISOString()
}, {
  id: 15,
  from: {
    name: 'Кирилл Жуков',
    email: 'client.3105@example.test'
  },
  subject: 'Резерв товара до пятницы',
  body: `Покупатель просит отложить два комплекта до пятницы и прислать ссылку на оплату.`,
  date: sub(new Date(), { months: 1 }).toISOString()
}, {
  id: 16,
  from: {
    name: 'Ирина Круглова',
    email: 'client.2996@example.test'
  },
  subject: 'Регистрация на встречу партнёров',
  body: `Открыта регистрация на встречу. Пришлите список участников от отдела закупок.`,
  date: sub(new Date(), { months: 1, days: 4 }).toISOString()
}, {
  id: 17,
  from: {
    name: 'Юрий Ветров',
    email: 'client.3225@example.test'
  },
  subject: 'Заказ образцов упаковки',
  body: `Нужны три образца коробок для хрупкой посуды. Уточните стоимость и срок изготовления.`,
  date: sub(new Date(), { months: 1, days: 15 }).toISOString()
}, {
  id: 18,
  from: {
    name: 'Ольга Михайлова',
    email: 'client.3164@example.test'
  },
  subject: 'Встреча с поставщиками',
  body: `Встреча пройдёт в переговорной после приёмки. Пришлите вопросы для повестки.`,
  date: sub(new Date(), { months: 1, days: 18 }).toISOString()
}, {
  id: 19,
  from: {
    name: 'Яна Усова',
    email: 'client.3565@example.test'
  },
  subject: 'Отгрузка благотворительного заказа',
  body: `Волонтёры заберут партию в среду. Подготовьте упаковочный лист и контакт ответственного.`,
  date: sub(new Date(), { months: 1, days: 25 }).toISOString()
}, {
  id: 20,
  from: {
    name: 'Максим Рудов',
    email: 'client.3109@example.test'
  },
  subject: 'Техосмотр машины доставки',
  body: `Сервис предлагает утро понедельника. Подскажите, какую машину можно снять с маршрута.`,
  date: sub(new Date(), { months: 2 }).toISOString()
}]

export default defineEventHandler(async () => {
  return mails
})
