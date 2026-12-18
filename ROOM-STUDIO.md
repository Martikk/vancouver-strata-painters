# Интерактивная гостиная Paint604

## Анализ

Основная задача посетителя — увидеть, как меняется знакомая комната, и выбрать поверхности для сметы. Текущий вид с уровня глаз показывает окно, мебель и обе стены. Статичная камера сохраняет точку сравнения. В первой версии потолок занимает около четверти высоты кадра, но остаётся без управления. Начальный переход легко пропустить. На небольшом экране образцы могут уйти ниже первого экрана.

Рынок и источники подробно описаны в [исследовании](METRO-RESEARCH.md). Начальная комбинация — приглушённый зелёный и тёплый белый. Более тёмную боковую стену показываем второй, чтобы показать контраст. Результаты исследования не дают оснований публиковать проценты продаж по Ванкуверу.

## Задача 1. Показать результат без первого клика

1. При появлении комнаты автоматически показать исходный интерьер, изменение потолка и стен, акцентную стену и финальное сочетание. Остановиться после одного прохода. При смене вкладки или прокрутке за пределы комнаты приостановить показ.
2. Дать посетителю паузу, продолжение, повтор, увеличение и сравнение с оригиналом. Любое ручное изменение отменяет автопоказ до повтора.
3. Сохранить четыре круглых образца из референса. Разделить потолок, заднюю и правую стены. Выбор обеих стен не меняет потолок.
4. Проверить независимость цветов, доступность с клавиатуры, уменьшение движения, отсутствие горизонтальной прокрутки, стабильность мебели и окна. В режиме без JavaScript показать исходное изображение.
5. Сохранить форму, существующие пути и статический экспорт. Не выдавать визуализацию за реальный заказ.

## Задача 2. Полноценная 3D-сцена для следующей версии

Приоритет после проверки интерактивного прототипа. Подготовить исходную сцену Blender или Maya с единицами в метрах, отдельными объектами потолка, стен, плинтусов, остекления, мебели и растений. Зафиксировать камеру и экспозицию для сравнения. Сопоставить перспективу с утверждённым широким кадром. Сохранить UV, материалы, маски объектов, непрямое освещение и тени. Подготовить два варианта освещения для сравнения дневного и вечернего света.

Для заставки отрендерить короткий проезд камеры с физическим параллаксом. Завершить точно в положении интерактивного кадра. При первом касании перейти к выбору краски без скачка. Не двигать плоскую фотографию для имитации движения камеры. Проверить края листьев и кресла на увеличении, отсутствие мерцания, отсутствие движения в режиме reduced motion и скорость на реальном телефоне. Отдельно измерить загрузку до и после. Отдать исходник, оптимизированные ресурсы, статичный постер и результаты теста. Перед установкой ПО обеспечить место для временных файлов и рендеров.

## Реализация видеопоказа

Вместо таймера смены оттенков на первом экране воспроизводится ролик с проездом камеры. Сначала показаны финишные проходы по потолку, затем боковая и задняя стены. По окончании открывается отдельная меблированная визуализация с соответствующей палитрой. Кнопка Try colours позволяет сразу перейти к ней. Ручная смена цвета останавливает видео. Пауза, повтор и увеличенный просмотр сохранены. При уменьшенном движении видео не запускается.

Рендер выполняется локально командой `scripts/room/render.sh` на macOS с Apple Clang и FFmpeg. Исходники геометрии, трассировки лучей, камеры и материалов находятся в scripts/room/render.cpp. Вид за окном сгенерирован для этого проекта. На сайт попадает только готовое видео /video/roller-room.mp4. Новых зависимостей сборки сайта нет. Это самостоятельная сцена без модели человека. Свет фиксирован, два варианта освещения и исходник Blender из первоначального плана в эту версию не входят.

## Pacific Northwest Luxury — текущая версия

Эта версия заменяет предыдущую схему показа. На первом экране интерьер переходит из дневного света в вечерний один раз. Кнопки Day и Evening оставляют выбранный свет. Watch the film открывает непрерывную версию без звука. Отдельный просмотр помогает людям, которые предпочитают обычное управление видео.

После услуг идёт How it works. Положение страницы определяет кадр. Подготовка, потолок, две стены, проверка при вечернем свете и меблированный интерьер показаны в порядке выполнения работ. Обратная прокрутка возвращает к предыдущим кадрам. При системном ограничении движения доступны статичные шаги и ручной выбор света.


Paint Studio расположен сразу за процессом, чтобы посетитель мог применить увиденное к своей смете. В широком окне визуализация слева, выбор поверхностей и стоимость справа. Для дневной и вечерней визуализаций применяются маски стены, потолка, двери и отделки. Варианты блеска иллюстративные, смету не меняют. Отдельный вид 3D model позволяет повернуть схему. Пользовательское фото и смета сохраняют прежние правила обработки.

Адреса страниц, якоря, расценки и API не изменились. В навигации Process перенесён перед Paint Studio. Кнопка Open Paint Studio ведёт к калькулятору. Запуск фильма и достижение конца прокрутки отмечены событиями film_open и process_complete. Завершение прокрутки не гарантирует просмотр всех кадров.

## Сквозная сцена Hero и How It Works

- Process и его ссылка в меню теперь сразу за Hero, чтобы между комнатой и её покраской не было другой секции. Якоря сохранены.
- Заголовок и пять подписей Process описывают потолок, стены, проверку, мебель и вечернее освещение в порядке кадров. Длительность Watch the film обновлена до 24 секунд.
- bash scripts/room/render.sh собирает /video/coast-room.mp4 и /img/coast-start.webp из coast-bare, coast-day и coast-evening. Новые адреса исключают смешение старого ролика и новой обложки при кешировании.
- Фиксированная камера, трассировка лучей для валика и проекция на плоскости потолка и стены. Мебель и свет проявляются смешиванием совмещённых изображений. Это демонстрационная визуализация.

## Blender 4.2 и WebGL 2

Секция Process теперь загружает /coast.bin (сетки, нормали и ключи камеры из Blender) и /img/coast-view.webp (вид за окном) только при приближении к сцене. В WebGL освещение и тени рассчитываются приближённо для плавной прокрутки. Старый ролик остаётся в Hero и служит резервным режимом. Заголовки, якоря и маршруты не менялись.

Для повторной сборки сцены из корня проекта нужен отдельный Python 3.11 с bpy==4.2.0 и numpy==1.26.4 для моделирования, рендера Cycles и экспорта двоичных массивов. Зависимостей сайта они не добавляют.

    EXPORT=1 SAVE=/tmp/Paint604.blend WIDTH=990 SPP=12 FRAMES="235 288 108" python scripts/room/coast.py

В модели 288 кадров при 12 кадрах в секунду. Интерактивный просмотр интерполирует соседние положения. Фон за окном упакован в файл Blender. Для обновления вида на сайте также скопируйте scripts/room/inlet.webp в public/img/coast-view.webp.

## Освещение Cycles для прокрутки

При приближении к Process браузер загружает три текстуры из public/img (cycles-empty.jpg, cycles-day.jpg, cycles-dusk.jpg) и weave.webp. Камера WebGL движется по траектории Blender. Проекция Cycles использует камеру кадра 235 и объективы 18 и 22 мм. Для проверки видимости браузер однократно строит карту глубины. Ранее закрытые участки, динамическая тень валика и вид за окном дорисовываются в WebGL. На границах предметов возможны небольшие отличия от полного рендера Cycles.

Исходные карты цвета, нормалей и шероховатости в scripts/room/materials взяты из [Rough Linen](https://polyhaven.com/a/rough_linen) и [Wood Table 001](https://polyhaven.com/a/wood_table_001) от Poly Haven по [CC0](https://polyhaven.com/license). Для повторной сборки запустите из корня проекта

    CAPTURE=1 EXPORT=1 SAVE=/tmp/Paint604-Cycles.blend WIDTH=1440 SPP=8 FRAMES='' python scripts/room/coast.py
    node -e 'require("sharp")("scripts/room/materials/rough_linen_nor_gl.jpg").resize(512).webp({quality:88}).toFile("public/img/weave.webp")'

Тексты, ссылки, порядок разделов и адреса страниц сохранены.

## Одна комната для Hero, Process и Paint Studio

- Services и его пункт меню перенесены после Paint Studio, чтобы между тремя состояниями камеры не возникал другой раздел. URL и якоря сохранены.
- Hero получил выбор Walls / Ceiling и пять образцов для быстрой примерки. Автоматический таймер сумерек убран, чтобы сохранять выбранное пользователем освещение. Вечерний свет по-прежнему появляется во время прокрутки.
- В Paint Studio отдельный режим «3D model» заменён постоянно активным WebGL-превью. «Camera angle» управляет ракурсом модели. Фото, сравнение, три степени блеска и палитры сохранены.
- Превью находится перед настройками и закрепляется при подборе цвета. Подсказка уточняет, что просмотр стен и потолка не добавляет работ в смету. Отмеченные поверхности используются для расчёта и PDF.
- RoomProvider хранит палитру и свет. Process инициализирует один WebGL-контекст при загрузке Hero и перемещает холст между секциями. При ограничении анимации и недоступном WebGL используются статические превью, в обычном режиме без WebGL также доступен резервный ролик.

## Корректировка перехода к настройкам

Превью Paint Studio и управление теперь прокручиваются одним блоком. Отдельная фиксация изображения скрывала часть кнопок в середине прокрутки. Ползунок, изображение и клавиатурная рамка движутся в одном контейнере. Переключатели света, блеска и палитра перенесены сразу под сравнением, чтобы результат оставался виден при подборе цвета. Загрузка снимка и пояснения находятся ниже. Тексты, расчёт сметы и адреса страниц не менялись.

## Performance and regional search

- Hero preloads the original day frame. First pointer, touch, keyboard or scroll intent starts WebGL in the background. Deep links start immediately. The ready frame remains during setup. The calculator loads near Paint Studio, PDF generation on download. The room slot stays mounted to preserve scroll geometry.
- npm prebuild and predev generate /room-cache/ content hashes for the lossless gzip mesh and original textures. Only versioned room assets get immutable caching. /coast.bin remains a compatibility fallback.
- / now links regional and editorial pages. /metro-vancouver adds Bowen Island and Electoral Area A access guidance and local links. Availability remains subject to address confirmation.
- /vancouver-interior-painting covers loading and turnover boundaries.
- /burnaby-interior-painting covers bulkheads and shop shelving.
- /richmond-interior-painting covers stair access and office partitions.
- /north-shore-interior-painting covers lobby access and daylight.
- /tri-cities-interior-painting covers open plans and secondary suites.
- /new-westminster-interior-painting covers door faces and amenity bookings.
- /surrey-delta-interior-painting covers phased bedrooms and shared entries.
- /langley-interior-painting separates City storefronts and Township houses.
- /maple-ridge-pitt-meadows-interior-painting covers basement and workspace obstacles.
- /vancouver-interior-painting-cost explains the public benchmark used by the estimator.
- /vancouver-condo-painting-preparation helps coordinate access and handover.
- /choosing-interior-paint-vancouver explains sheen and sample checks.
- Article markup distinguishes editorial content from service pages. Each new URL has a canonical, sitemap entry and internal links. robots.txt allows crawling /thanks so its noindex directive can be read.

## Paint604

- Paint604 replaces the provisional name in navigation, footer, print, quote subject, metadata, structured data, guides and estimates so customers see the same business throughout.
- The P mark in /paint604.svg, favicon, PDF and refreshed share image replaces the H. The image URL includes a version to refresh cached previews.
- https://paint604.ca is the default origin for canonical links, robots, sitemap, schema and PDF links. Existing paths are unchanged.
- The PDF filename and optional analytics preference use the new brand. Hosting identifiers and mail transport settings remain unchanged.
- The footer now includes homes and commercial interiors alongside strata work. The structured business profile uses the same logo as the header.
