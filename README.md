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