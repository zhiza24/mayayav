/* Настройки лендинга: цена, ссылка оплаты, книги и баннеры. */
window.LANDING = {
  price: "4 999 ₽",
  oldPrice: "10 000 ₽",
  priceNote: "Цена запуска. С января 2027 года — 10 000 ₽",
  purchaseUrl: "https://app.lava.top/products/ec288f51-152c-4a12-836c-c8abe1e2b574",
  /* Книги: {title, description, url, cover} */
  books: [],
  /* Баннеры: {title, description, url, icon или image, button}. Для платной рекламы добавь tag:"Реклама" (по закону нужна пометка). */
  ads: [
    {icon:"📖", title:"Книги Майи Явь", description:"«Путь Алхимика» и другие книги автора", url:"", button:"Смотреть книги"},
    {icon:"▶", title:"YouTube", description:"Видео о состояниях, целях и самонастройке", url:"", button:"Смотреть"},
    {icon:"✈", title:"Telegram", description:"Короткие практики и новости игры", url:"", button:"Подписаться"},
    {icon:"◎", title:"Instagram", description:"Вдохновение и жизнь автора", url:"", button:"Открыть"}
  ]
};
