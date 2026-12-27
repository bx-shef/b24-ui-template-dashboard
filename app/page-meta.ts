const pages = new Map([
  ['/', { title: 'Заказы интернет-магазина', description: 'Рабочее место интернет-магазина с графиком выручки, входящей почтой, клиентской базой и настройками команды.' }],
  ['/customers', { title: 'Клиенты', description: 'Найдите клиента интернет-магазина по адресу электронной почты и проверьте статус подписки.' }],
  ['/inbox', { title: 'Входящие', description: 'Читайте письма клиентов интернет-магазина и отвечайте на обращения в демонстрационном почтовом ящике.' }],
  ['/settings', { title: 'Профиль', description: 'Измените имя, фотографию и контактные данные в профиле сотрудника.' }],
  ['/settings/members', { title: 'Сотрудники', description: 'Посмотрите состав команды интернет-магазина и настройте роли сотрудников.' }],
  ['/settings/notifications', { title: 'Уведомления', description: 'Выберите события и способы получения уведомлений для своей учётной записи.' }],
  ['/settings/security', { title: 'Безопасность', description: 'Посмотрите, как устроены смена пароля и сброс демонстрационных данных.' }],
])

export function pageMeta(path: string) {
  const key = path.toLowerCase().replace(/\/$/, '') || '/'
  const page = pages.get(key)
  return {
    title: (page?.title ?? 'Страница не найдена') + ' · Лавка заказов',
    description: page?.description ?? 'Проверьте адрес или вернитесь на главную.',
    url: 'https://dashboard.templates.bx-shef.by' + (page ? key : '/')
  }
}
