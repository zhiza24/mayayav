/* Настройки лендинга: цена, ссылка оплаты, книги и баннеры. */
window.LANDING = {
  price: "4 999 ₽",
  oldPrice: "7 999 ₽",
  priceNote: "Цена запуска. С января 2027 года — 7 999 ₽",
  purchaseUrl: "https://app.lava.top/products/ec288f51-152c-4a12-836c-c8abe1e2b574",
  /* Книги: {title, description, url, cover} */
  books: [
    {icon:"📖", title:"Точка сборки", description:"Книга Майи Явь", url:"https://app.lava.top/products/906d2c16-2bd8-448a-9464-823784984fe7", button:"Подробнее"},
    {icon:"📖", title:"Код изобилия", description:"Книга Майи Явь", url:"https://app.lava.top/products/6e78425f-ec9d-4db0-86d0-7ad56e144c65", button:"Подробнее"},
    {icon:"✦", title:"Архитектура личности", description:"Практикум Майи Явь", url:"https://app.lava.top/products/257f06c5-3890-4bda-b59e-b0586ed796a7", button:"Подробнее"}
  ],
  /* Баннеры: {title, description, url, icon или image, button}. Для платной рекламы добавь tag:"Реклама" (по закону нужна пометка). */
  ads: [
    {icon:"📖", title:"Книги Майи Явь", description:"Все книги, практикумы и игра автора", url:"https://app.lava.top/mayayav", button:"Смотреть книги"},
    {icon:"▶", title:"YouTube", description:"Видео о состояниях, целях и самонастройке", url:"", button:"Смотреть"},
    {icon:"✈", title:"Telegram", description:"Короткие практики и новости игры", url:"", button:"Подписаться"},
    {icon:"◎", title:"Instagram", description:"Вдохновение и жизнь автора", url:"", button:"Открыть"}
  ]
};
