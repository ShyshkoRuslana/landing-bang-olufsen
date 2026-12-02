# Bang & Olufsen — Landing Page

- **Варіант:** №1
- **Макет (Figma):** [Bang & Olufsen](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6818-740&t=WG31o4vuNc0Rf6bl-0)
- **Live Demo (GitHub Pages):** [https://shyshkoruslana.github.io/landing-bang-olufsen/](https://shyshkoruslana.github.io/landing-bang-olufsen/)

---

## Команди запуску та розробки

```bash
# Встановлення залежностей
npm install

# Запуск локального сервера для розробки
npm run dev

# Збірка проєкту для продакшену (у папку dist/)
npm run build

# Локальний попередній перегляд зібраного проєкту
npm run preview

# Перевірка коду лінтерами
npm run lint

# Автоматичне форматування коду
npm run format

# Оптимізація зображень (конвертація у WebP)
npm run images
```

---

## БЕМ-декомпозиція лендінгу Bang & Olufsen

### Службові та загальні блоки
- `page` — кореневий блок сторінки (`page__body`, `page__menu`, `page__section`).
- `container` — обмежувач ширини контенту та бокових відступів для різних брейкпоінтів.
- `section-title` — заголовок секції з модифікаторами (наприклад, `section-title--align-left`).
- `button` — універсальна кнопка (`button--primary` для темної кнопки Send, `button--accent` для помаранчевої View all).
- `icon` — блок для іконок (`icon--phone`, `icon--menu`, `icon--close`).
- `logo` — логотип бренду B&O.

### Навігація та перший екран
- `header` — шапка сайту (логотип + панель іконок).
- `top-bar` — верхня панель з логотипом та діями, спільна для `header` і `menu`.
- `menu` — виїзне бургер-меню на весь екран (`menu__nav`, `menu__phone`, `menu__call-to-order`).
- `nav` — список навігаційних посилань (`nav__list`, `nav__item`, `nav__link`).
- `hero` — головний банер із фоновим зображенням та слоганом *"Your senses. Set free."*

### Основний контент
- `recommended` — секція рекомендованих товарів (сітка карток).
- `product-card` — картка товару (`product-card__photo`, `product-card__title`, `product-card__description`, `product-card__price`).
- `categories` — секція категорій товарів (*"Sound. Vision. It's your pick."*).
- `category` — окрема категорія з парою фотографій різної ширини (`category__photos`, `category__photo--wide`, `category__photo--square`, `category__title`).
- `about` — інформаційний блок про бренд (*"Timeless, for 50 years and counting"*) з банером на всю ширину та бежевим фоном.

### Футер та контакти
- `contacts` — секція зворотного зв'язку (*"Contact us"*).
- `form` — форма відправки повідомлення (`form__field`, `form__button`).
- `field` — текстове поле або `textarea` (`field--textarea`).
- `contact-info` — блок із контактними даними: телефон, email, адреса (`contact-info__item`, `contact-info__label`, `contact-info__value`).

---

## Архітектура стилів (BEM + SMACSS)

### Структура директорії `src/styles/`
- `abstracts/` — SCSS-змінні, функції та міксини (не компілюються у CSS).
- `theme/` — CSS Custom Properties (`:root`) для кольорів, шрифтів та відступів.
- `base/` — скидання стилів (`reset`), базові стилі для `html`, `body` та тегів типографіки (`h1`–`h3`, `p`, `a`). Містить виключно селектори елементів без класів.
- `layout/` — макроструктура сторінки та сітки з префіксом `l-` (`.l-container`, `.l-grid`, `.l-header`, `.l-footer`).
- `modules/` — незалежні БЕМ-блоки (один блок = один SCSS-partial: `_button.scss`, `_product-card.scss`, `_category.scss`, `_hero.scss`, `_nav.scss`, `_menu.scss`, `_field.scss`, `_contacts.scss`, `_about.scss`, `_section-title.scss`).
- `state/` — глобальні стани інтерфейсу з префіксами `is-` / `has-` (`.is-open`, `.is-hidden`, `.is-active`). Локальні стани модулів описуються безпосередньо в файлі модуля (наприклад, `.nav.is-open`).
- `main.scss` — точка входу, що об'єднує всі шари у правильному порядку каскаду.

### Правила іменування та написання коду
- **BEM для модулів:** `block`, `block__element`, `block--modifier`, `block__element--modifier`.
- **SMACSS префікси:** `l-` для сіткових обгорток (`layout/`), `is-` / `has-` для станів (`state/`).
- **Зовнішня геометрія:** БЕМ-блоки не мають власних `margin` чи позиціонування — зовнішні відступи задаються через мікс із елементом батьківського блоку (наприклад, `class="product-card recommended__item"`).
- **Обмеження селекторів:** заборонено використовувати `#id`, тегові селектори всередині блоків (наприклад, `.product-card h3`), `!important`, а максимальна глибина вкладеності становить `≤ 3`.

### Пояснення порядку каскаду
1. `abstracts` та `theme` готують змінні та токени перед генерацією стилів.
2. `base` задає фундамент для HTML-тегів з мінімальною специфічністю (`0,0,1`).
3. `layout` формує каркас сторінки та колонки сітки (`0,1,0`).
4. `modules` описують візуальний вигляд компонентів, перевизначаючи базові стилі (`0,1,0`).
5. `state` підключається останнім, щоб класи станів (`.is-open`, `.is-hidden`) гарантовано перекривали стандартні стилі модулів за рахунок порядку в каскаді без використання `!important`.

---

## Параметри сітки та її реалізація

Адаптивна сітка реалізована на **CSS Grid** через клас `.l-grid` та SCSS-міксини брейкпоінтів із підходом **Mobile First**:

| Пристрій | Брейкпоінт | Кількість колонок | Міжколонковий відступ (`column-gap`) | Бічні поля контейнера (`padding-inline`) | Макс. ширина контенту |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Mobile** | `< 744px` | `2` колонки (`1fr`) | `20px` | `20px` | `100%` |
| **Tablet** | `>= 744px` | `6` колонок (`1fr`) | `24px` | `72px` | `100%` |
| **Desktop** | `>= 1260px` | `12` колонок (`1fr`) | `24px` | `120px` | `1020px` (`max-width: 1260px`) |

---

## Pixel Perfect та адаптивність

### Mobile
![Pixel Perfect Mobile](./src/assets/screenshots/pixel-perfect-mobile.png)

### Tablet
![Pixel Perfect Tablet](./src/assets/screenshots/pixel-perfect-tablet.png)

### Desktop
![Pixel Perfect Desktop](./src/assets/screenshots/pixel-perfect-desktop.png)

---

## Quality Assurance

### W3C HTML Validation (0 Errors)
![W3C Validator](./src/assets/screenshots/w3c.png)

### PageSpeed Insights — Mobile
![PageSpeed Mobile](./src/assets/screenshots/pagespeed-mobile.png)

### PageSpeed Insights — Desktop
![PageSpeed Desktop](./src/assets/screenshots/pagespeed-desktop.png)