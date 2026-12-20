"use strict";

const translations = {
  "en": {
    "nav_home": "Overview",
    "nav_support": "Support",
    "nav_privacy": "Privacy",
    "skip": "Skip to content",
    "contact_label": "Email support",
    "footer_owner": "Developed by",
    "home_title": "Use your phone as a mouse",
    "home_intro": "Guide the cursor with your hand or use your screen as a touchpad. AERIS connects directly to a compatible computer over Bluetooth.",
    "home_cta": "Set up Bluetooth",
    "home_requirement": "AERIS runs on your phone. You don’t need Wi-Fi, an AERIS account, or a companion app on your computer.",
    "feature_air": "Air control",
    "feature_air_body": "Guide the pointer with your wrist and adjust the sensitivity for your grip.",
    "feature_touch": "Full-screen touchpad",
    "feature_touch_body": "Move, click and scroll with touch gestures. Hybrid mode lets you aim by motion and refine by touch.",
    "feature_keyboard": "Bluetooth keyboard",
    "feature_keyboard_body": "Type short text on the connected computer with a matching English (US), Ukrainian or Russian keyboard layout.",
    "home_check": "Check your setup",
    "home_check_body": "Bluetooth input support depends on your phone and computer. Check the requirements before connecting.",
    "home_check_link": "Compatibility & help",
    "support_title": "AERIS Support",
    "support_intro": "Check compatibility, pair with your computer and get help with pointer or keyboard control.",
    "compat": "Compatibility",
    "compat_android": "Android 9 or later. The phone must support Bluetooth HID Device. Air control needs motion sensors, including a gyroscope.",
    "compat_ios": "iOS 17 or later. Compatibility depends on the iPhone, its iOS version and the computer’s Bluetooth Low Energy input support.",
    "compat_host": "Computer with Bluetooth input support. Keep AERIS open while controlling the pointer.",
    "pair": "Pair with a computer",
    "android_1": "Open AERIS → Bluetooth. Turn on Bluetooth and grant the requested Nearby devices permissions on Android 12 or later.",
    "android_2": "Make the phone discoverable. In your computer’s Bluetooth settings, add the phone and confirm the pairing prompts.",
    "android_3": "Return to AERIS, select the paired computer and tap Connect. In the controls screen, start in Touch mode and try moving the pointer.",
    "ios_1": "Open AERIS → Bluetooth → Start pairing, then allow Bluetooth access if asked.",
    "ios_2": "On the computer, open Bluetooth settings, select AERIS Mobile and confirm pairing.",
    "ios_3": "Return to AERIS and approve the computer when prompted. Open Control, choose Touch and start pointer control.",
    "faq": "Troubleshooting",
    "no_pair": "The phone does not appear in Bluetooth settings",
    "no_pair_body": "Check permissions, keep the pairing screen open and start discovery again. If an old pairing exists, remove it from both devices and retry. On Android, check the HID status in AERIS.",
    "no_move": "Connected, but the pointer does not move",
    "no_move_body": "Select Touch, choose Toggle and activate control. Move a finger on the touch surface. If Touch works and Air does not, check the motion-sensor status and try calibrating with the phone resting on a stable surface.",
    "wrong_keys": "The computer types different characters",
    "wrong_keys_body": "Match the layout in AERIS to the active layout on the computer. Try a short test phrase in a plain text editor before entering longer text.",
    "contact_heading": "Contact support",
    "contact_include": "Include your phone model, phone OS, AERIS version, computer OS and the step that failed. Leave out passwords, private text and files unrelated to the issue.",
    "privacy_title": "Privacy Policy",
    "privacy_intro": "How AERIS Mobile handles data on your phone, over Bluetooth and when you contact support.",
    "last_updated": "Last updated 20 December 2026",
    "publisher_label": "Publisher",
    "input_title": "Phone and Bluetooth input",
    "input_body": "AERIS processes motion sensors and touch on your phone. When you control a computer, the app sends pointer, click, scroll and keyboard commands to the Bluetooth computer you approve. The developer does not receive your commands or typed text. The receiving computer and app may process or keep the input according to their own settings.",
    "audio_title": "Optional Android voice commands",
    "audio_body": "If you activate voice commands on a compatible Android device, the app requests microphone access and uses Android’s on-device speech recognition. AERIS does not upload microphone audio. You can revoke permission in Android settings.",
    "storage_title": "Settings, diagnostics and deletion",
    "storage_body": "Your app preferences and trusted Bluetooth device identifiers are stored on your phone. On Android, you can choose to export diagnostics or profiles to a location you select. AERIS does not automatically send exported files to the developer. Clear app data where supported or uninstall the app to remove its local settings. Remove pairings in Bluetooth settings and delete exported files in the location where you saved them.",
    "services_title": "Accounts, analytics and purchases",
    "services_body": "AERIS Mobile does not require an account. This version has no developer-operated analytics, advertising or AERIS server. Any store purchase is handled by Apple or Google under the store’s own terms and privacy policy.",
    "support_data_title": "Support and your rights",
    "support_data_body": "If you contact us, we use your email, message and any files you send to investigate and reply. We keep support correspondence only as long as needed to resolve the request and meet applicable obligations. You can contact us to ask about access, correction or deletion of the information you shared with support.",
    "website_title": "This support website",
    "website_body": "This static website uses no advertising, analytics scripts or cookies of its own. The hosting provider may process routine request data, such as IP addresses, to deliver and protect the site."
  },
  "uk": {
    "nav_home": "Огляд",
    "nav_support": "Підтримка",
    "nav_privacy": "Конфіденційність",
    "skip": "До основного вмісту",
    "contact_label": "Написати в підтримку",
    "footer_owner": "Розробник",
    "home_title": "Телефон як миша для ПК",
    "home_intro": "Наводьте вказівник рухом руки або користуйтеся екраном як тачпадом. AERIS під’єднується до сумісного комп’ютера напряму через Bluetooth.",
    "home_cta": "Налаштувати Bluetooth",
    "home_requirement": "AERIS працює на телефоні. Wi-Fi, обліковий запис AERIS і окрема програма на комп’ютері не потрібні.",
    "feature_air": "Керування в повітрі",
    "feature_air_body": "Керуйте вказівником рухом кисті та налаштуйте чутливість під свій хват.",
    "feature_touch": "Повноекранний тачпад",
    "feature_touch_body": "Рухайте вказівник, клацайте та прокручуйте жестами. У гібридному режимі наведіть рухом, а положення уточніть дотиком.",
    "feature_keyboard": "Bluetooth-клавіатура",
    "feature_keyboard_body": "Вводьте короткий текст на під’єднаному комп’ютері з відповідною англійською (США), українською чи російською розкладкою.",
    "home_check": "Перевірте сумісність",
    "home_check_body": "Підтримка введення через Bluetooth залежить від телефона й комп’ютера. Звірте вимоги перед під’єднанням.",
    "home_check_link": "Сумісність і допомога",
    "support_title": "Підтримка AERIS",
    "support_intro": "Перевірте сумісність, створіть пару з комп’ютером і знайдіть допомогу з керуванням чи введенням тексту.",
    "compat": "Сумісність",
    "compat_android": "Android 9 або новіший. Телефон має підтримувати Bluetooth HID Device. Для керування в повітрі потрібні датчики руху, зокрема гіроскоп.",
    "compat_ios": "iOS 17 або новіша. Сумісність залежить від iPhone, версії iOS та підтримки пристроїв введення Bluetooth Low Energy на комп’ютері.",
    "compat_host": "Комп’ютер має підтримувати Bluetooth-пристрої введення. Під час керування залишайте AERIS відкритим.",
    "pair": "Під’єднання до комп’ютера",
    "android_1": "Відкрийте AERIS → Bluetooth. Увімкніть Bluetooth і надайте дозволи для пристроїв поблизу на Android 12 або новішому.",
    "android_2": "Зробіть телефон видимим. У налаштуваннях Bluetooth комп’ютера додайте телефон і підтвердьте створення пари.",
    "android_3": "Поверніться до AERIS, виберіть комп’ютер і натисніть «Підключитися». На екрані керування ввімкніть тачпад і спробуйте рухати вказівник.",
    "ios_1": "Відкрийте AERIS → Bluetooth → «Увімкнути сполучення», а потім надайте доступ до Bluetooth, якщо з’явиться запит.",
    "ios_2": "На комп’ютері відкрийте налаштування Bluetooth, виберіть AERIS Mobile і підтвердьте створення пари.",
    "ios_3": "Поверніться до AERIS і підтвердьте комп’ютер після запиту. На екрані «Курсор» виберіть «Тачпад» і ввімкніть керування.",
    "faq": "Усунення проблем",
    "no_pair": "Телефона немає в налаштуваннях Bluetooth",
    "no_pair_body": "Перевірте дозволи, залиште екран під’єднання відкритим і повторіть пошук. Якщо є стара пара, видаліть її на обох пристроях. На Android перевірте стан HID в AERIS.",
    "no_move": "Підключено, але вказівник не рухається",
    "no_move_body": "Виберіть тачпад, режим перемикача й увімкніть керування. Проведіть пальцем по робочій поверхні. Якщо тачпад працює, а керування рухом — ні, перевірте датчики й відкалібруйте телефон на нерухомій поверхні.",
    "wrong_keys": "Комп’ютер вводить інші символи",
    "wrong_keys_body": "Зіставте розкладку AERIS з активною розкладкою комп’ютера. Спочатку перевірте коротку фразу в текстовому редакторі.",
    "contact_heading": "Зв’язок із підтримкою",
    "contact_include": "Укажіть модель телефона, версію його ОС, версію AERIS, ОС комп’ютера та крок, на якому виникла проблема. Не надсилайте паролі, приватний текст і файли, які не стосуються проблеми.",
    "privacy_title": "Політика конфіденційності",
    "privacy_intro": "Як AERIS Mobile працює з даними на телефоні, під час передавання через Bluetooth і у зверненнях до підтримки.",
    "last_updated": "Оновлено 20 грудня 2026 року",
    "publisher_label": "Розробник",
    "input_title": "Керування й введення через Bluetooth",
    "input_body": "AERIS обробляє дані датчиків руху й дотиків на телефоні. Під час керування команди вказівника, кліки, прокручування та натискання клавіш передаються комп’ютеру, який ви підтвердили в Bluetooth. Розробник не отримує ваших команд або введеного тексту. Комп’ютер і програма, що приймають введення, можуть обробляти та зберігати його за власними налаштуваннями.",
    "audio_title": "Необов’язкові голосові команди Android",
    "audio_body": "Якщо ви вмикаєте голосові команди на сумісному Android-пристрої, AERIS запитує доступ до мікрофона й використовує розпізнавання мовлення на пристрої. AERIS не завантажує аудіо з мікрофона. Дозвіл можна відкликати в налаштуваннях Android.",
    "storage_title": "Налаштування, діагностика та видалення",
    "storage_body": "Налаштування застосунку й ідентифікатори довірених Bluetooth-пристроїв зберігаються на телефоні. На Android можна експортувати діагностику або профілі до вибраного місця. AERIS не надсилає ці файли розробнику автоматично. Видаліть дані застосунку, якщо система це дозволяє, або видаліть застосунок. Пари Bluetooth видаляються в системних налаштуваннях, а експортовані файли — там, де ви їх зберегли.",
    "services_title": "Облікові записи, аналітика й покупки",
    "services_body": "Для AERIS Mobile не потрібен обліковий запис. У цій версії немає аналітики розробника, реклами або сервера AERIS. Покупки в магазинах обробляють Apple або Google за власними умовами й політиками конфіденційності.",
    "support_data_title": "Підтримка й ваші права",
    "support_data_body": "Якщо ви звертаєтеся до нас, ми використовуємо вашу адресу, повідомлення й надіслані файли, щоб розглянути запит і відповісти. Зберігаємо листування лише стільки, скільки потрібно для розгляду запиту та виконання відповідних зобов’язань. Зверніться до нас щодо доступу, виправлення або видалення наданої інформації.",
    "website_title": "Сайт підтримки",
    "website_body": "Цей статичний сайт не використовує власних рекламних скриптів, аналітики чи файлів cookie. Постачальник хостингу може обробляти звичайні дані запитів, зокрема IP-адреси, щоб надавати й захищати сайт."
  },
  "ru": {
    "nav_home": "Обзор",
    "nav_support": "Поддержка",
    "nav_privacy": "Конфиденциальность",
    "skip": "К основному содержанию",
    "contact_label": "Написать в поддержку",
    "footer_owner": "Разработчик",
    "home_title": "Телефон как мышь для ПК",
    "home_intro": "Наводите курсор движением руки или используйте экран как тачпад. AERIS подключается напрямую к совместимому компьютеру по Bluetooth.",
    "home_cta": "Настроить Bluetooth",
    "home_requirement": "AERIS работает на телефоне. Wi-Fi, учётная запись AERIS и отдельная программа на компьютере не нужны.",
    "feature_air": "Управление в воздухе",
    "feature_air_body": "Управляйте курсором движением кисти и настройте чувствительность под свой хват.",
    "feature_touch": "Полноэкранный тачпад",
    "feature_touch_body": "Перемещайте курсор, нажимайте и прокручивайте жестами. В гибридном режиме наведите курсор движением и уточните положение касанием.",
    "feature_keyboard": "Bluetooth-клавиатура",
    "feature_keyboard_body": "Вводите короткий текст на подключённом компьютере с совпадающей английской (США), украинской или русской раскладкой.",
    "home_check": "Проверьте совместимость",
    "home_check_body": "Поддержка ввода через Bluetooth зависит от телефона и компьютера. Сверьте требования перед подключением.",
    "home_check_link": "Совместимость и помощь",
    "support_title": "Поддержка AERIS",
    "support_intro": "Проверьте совместимость, подключитесь к компьютеру и найдите помощь с управлением или вводом текста.",
    "compat": "Совместимость",
    "compat_android": "Android 9 или новее. Телефон должен поддерживать Bluetooth HID Device. Для управления в воздухе нужны датчики движения, включая гироскоп.",
    "compat_ios": "iOS 17 или новее. Совместимость зависит от iPhone, версии iOS и поддержки устройств ввода Bluetooth Low Energy на компьютере.",
    "compat_host": "Компьютер должен поддерживать Bluetooth-устройства ввода. Во время управления держите AERIS открытым.",
    "pair": "Подключение к компьютеру",
    "android_1": "Откройте AERIS → Bluetooth. Включите Bluetooth и выдайте разрешения для устройств поблизости на Android 12 или новее.",
    "android_2": "Сделайте телефон видимым. В настройках Bluetooth компьютера добавьте телефон и подтвердите сопряжение.",
    "android_3": "Вернитесь в AERIS, выберите компьютер и нажмите «Подключиться». На экране управления включите тачпад и попробуйте двигать курсор.",
    "ios_1": "Откройте AERIS → Bluetooth → «Включить сопряжение» и разрешите доступ к Bluetooth, если появится запрос.",
    "ios_2": "Откройте настройки Bluetooth компьютера, выберите AERIS Mobile и подтвердите сопряжение.",
    "ios_3": "Вернитесь в AERIS и подтвердите компьютер, когда появится запрос. На экране «Курсор» выберите «Тачпад» и включите управление.",
    "faq": "Решение проблем",
    "no_pair": "Телефон не появляется в настройках Bluetooth",
    "no_pair_body": "Проверьте разрешения, оставьте экран подключения открытым и повторите поиск. Если есть старая пара, удалите её на обоих устройствах. На Android проверьте статус HID в AERIS.",
    "no_move": "Подключено, но курсор не движется",
    "no_move_body": "Выберите тачпад, режим переключателя и включите управление. Проведите пальцем по рабочей поверхности. Если тачпад работает, а управление движением — нет, проверьте датчики и откалибруйте телефон на неподвижной поверхности.",
    "wrong_keys": "Компьютер вводит другие символы",
    "wrong_keys_body": "Сопоставьте раскладку AERIS с активной раскладкой компьютера. Сначала проверьте короткую фразу в текстовом редакторе.",
    "contact_heading": "Связь с поддержкой",
    "contact_include": "Укажите модель телефона, версию его ОС, версию AERIS, ОС компьютера и шаг, на котором возникла проблема. Не присылайте пароли, личный текст и файлы, не относящиеся к проблеме.",
    "privacy_title": "Политика конфиденциальности",
    "privacy_intro": "Как AERIS Mobile работает с данными на телефоне, при передаче по Bluetooth и в обращениях в поддержку.",
    "last_updated": "Обновлено 20 декабря 2026 года",
    "publisher_label": "Разработчик",
    "input_title": "Управление и ввод по Bluetooth",
    "input_body": "AERIS обрабатывает данные датчиков движения и касаний на телефоне. Во время управления команды курсора, клики, прокрутка и нажатия отправляются на одобренный вами Bluetooth-компьютер. Разработчик не получает эти команды или введённый текст. Принимающий компьютер и приложение могут обрабатывать и сохранять ввод в соответствии со своими настройками.",
    "audio_title": "Необязательные голосовые команды Android",
    "audio_body": "Если вы включаете голосовые команды на совместимом устройстве Android, AERIS запрашивает доступ к микрофону и использует распознавание речи на устройстве. AERIS не загружает аудио с микрофона. Разрешение можно отозвать в настройках Android.",
    "storage_title": "Настройки, диагностика и удаление",
    "storage_body": "Настройки приложения и идентификаторы доверенных Bluetooth-устройств хранятся на телефоне. На Android можно экспортировать диагностику или профили в выбранное место. AERIS не отправляет экспортированные файлы разработчику автоматически. Для удаления локальных настроек очистите данные приложения, если система это позволяет, или удалите приложение. Сопряжения удаляются в настройках Bluetooth, а экспортированные файлы — там, где вы их сохранили.",
    "services_title": "Учётные записи, аналитика и покупки",
    "services_body": "Для AERIS Mobile не нужна учётная запись. В этой версии нет аналитики разработчика, рекламы или сервера AERIS. Покупки в магазине обрабатывают Apple или Google в соответствии со своими условиями и политиками конфиденциальности.",
    "support_data_title": "Поддержка и ваши права",
    "support_data_body": "Если вы обращаетесь к нам, мы используем адрес, сообщение и приложенные файлы, чтобы разобраться и ответить. Переписка хранится столько, сколько нужно для обработки запроса и выполнения применимых обязательств. Вы можете запросить доступ, исправление или удаление информации, переданной в поддержку.",
    "website_title": "Сайт поддержки",
    "website_body": "Этот статический сайт не использует собственные рекламные скрипты, аналитику или cookie. Хостинг-провайдер может обрабатывать обычные данные запросов, например IP-адреса, чтобы обслуживать и защищать сайт."
  }
};

const languageSelector = document.querySelector(".languages");
const languageButtons = [...document.querySelectorAll("[data-language]")];
const requestedLanguage = new URLSearchParams(location.search).get("lang");
const browserLanguage = (navigator.languages || [navigator.language])
  .map(value => value?.split("-")[0])
  .find(value => Object.hasOwn(translations, value));

function selectLanguage(locale, updateUrl) {
  document.documentElement.lang = locale;
  for (const element of document.querySelectorAll("[data-copy]")) {
    element.textContent = translations[locale][element.dataset.copy];
  }
  if (document.body.dataset.documentTitle) {
    document.title = `${translations[locale][document.body.dataset.documentTitle]} · AERIS Mobile`;
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === locale));
  }
  for (const link of document.querySelectorAll("[data-page-link]")) {
    const url = new URL(link.href);
    url.searchParams.set("lang", locale);
    link.href = url.href;
  }
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set("lang", locale);
    history.replaceState(null, "", url);
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => selectLanguage(button.dataset.language, true));
}
languageSelector.hidden = false;
selectLanguage(Object.hasOwn(translations, requestedLanguage) ? requestedLanguage : browserLanguage || "en", false);

