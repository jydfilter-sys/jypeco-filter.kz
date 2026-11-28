# Jing Yong Da LLP — сайт

## Как запустить в VS Code
1. Откройте папку проекта: File → Open Folder (папка, где лежит `index.html`).
2. Установите расширение **Live Server** (VS Code сам предложит).
3. Правой кнопкой по `index.html` → **Open with Live Server**.
Важно: открывайте именно папку целиком, иначе пути к стилям и картинкам не найдутся.

## Структура
```
index.html              главная
about/index.html        о компании
products/index.html     каталог (9 товаров)
products/<товар>/       отдельная папка и страница на каждый товар
contact/index.html      контакты и форма
assets/css/style.css    стили
assets/js/data.js       ВСЕ тексты (ru/en/zh) и описание товаров
assets/js/config.js     адрес приёма заявок и почта
assets/js/site.js       логика: язык, каталог, форма
assets/img/             логотип, favicon, фото товаров
404.html, robots.txt, sitemap.xml
```

## Что менять
- **Тексты и переводы** — `assets/js/data.js`.
- **Фото товара** — файл `assets/img/products/<id>.jpg` (или .svg, тогда поправьте IMGEXT в data.js).
- **Новый товар** — добавьте блок в массив `P` в data.js, создайте папку `products/<id>/` и положите туда копию `index.html` из соседней папки товара (внутри меняется только `data-slug="<id>"`).
- **Куда уходят заявки** — `assets/js/config.js`, переменная `ENDPOINT`. Пусто = открывается почтовая программа на info@kz-green.com.

## Адрес вида 127.0.0.1
Это адрес вашего компьютера, он есть только при разработке. После публикации на хостинге с доменом адреса будут вида `https://ваш-домен/about/` и `https://ваш-домен/products/melt-blown/`.
Если хотите красивое имя уже локально: добавьте в файл hosts строку `127.0.0.1 jingyongda.local` (нужны права администратора) и в настройках Live Server укажите host `jingyongda.local`.

## Перед публикацией
- Замените `ВАШ-ДОМЕН` в `robots.txt` и `sitemap.xml`.
- Проверьте телефон, почту, адрес и переводы на китайский.
