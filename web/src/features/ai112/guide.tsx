import { Example } from './example'

import './pages.css'

export function Guide() {
  return (
    <div lang='ru' className='ai112-guide ai112-page'>
      <div className='wrap guide'>
        <header>
          <a className='label' href='/'>
            <img src='/branding/symbol.svg' width='32' height='32' alt='' />{' '}
            Ai-112 LLM Gateway
          </a>
          <a href='/dashboard'>Личный кабинет ↗</a>
        </header>
        <main>
          <nav aria-label='Разделы документации'>
            <a href='#access'>01 · Ключ и модель</a>
            <a href='#setup'>02 · Настройка</a>
            <a href='#request'>03 · Первый запрос</a>
            <a href='#response'>04 · Ответ и расход</a>
            <a href='#errors'>05 · Ошибки</a>
            <a href='#opencode'>06 · OpenCode</a>
            <a href='#help'>07 · Поддержка</a>
          </nav>
          <article>
            <h1>
              Подключение к <mark>API</mark>
            </h1>
            <p className='lead'>
              Отправьте первый запрос к языковой модели через Chat Completions.
              Если вы уже используете OpenAI SDK, замените базовый адрес, ключ и
              идентификатор модели.
            </p>
            <div className='hero'>
              <p>
                Базовый адрес: <code>{window.location.origin}/v1</code>
                <br />
                Метод: <code>POST /v1/chat/completions</code>
              </p>
            </div>
            <h2 id='access'>01 · Получите ключ и выберите модель</h2>
            <p>
              После активации тарифа откройте <a href='/keys'>Ключи API</a> и
              создайте ключ для своего приложения. В разделе{' '}
              <a href='/pricing'>«Модели»</a> выберите доступную вашему ключу
              модель с поддержкой Chat Completions. Скопируйте её точный
              идентификатор.
            </p>
            <p>
              Храните ключ на сервере. Не добавляйте его в код браузера,
              репозиторий или сообщения поддержке.
            </p>
            <h2 id='setup'>02 · Подготовьте окружение</h2>
            <p>
              Выполните команды в Bash. Введите ключ и идентификатор модели по
              приглашению. Ключ при вводе не отображается. Переменные действуют
              в текущем сеансе терминала.
            </p>
            <pre>
              <code>{`read -rsp 'Ключ API: ' AI112_API_KEY; echo
    read -rp 'Модель: ' AI112_MODEL
    export AI112_API_KEY AI112_MODEL`}</code>
            </pre>
            <p>
              Для cURL достаточно утилиты <code>curl</code>. Для Python
              установите SDK командой <code>python3 -m pip install openai</code>{' '}
              в виртуальном окружении. Для Node.js выполните{' '}
              <code>npm install openai</code> в каталоге проекта.
            </p>
            <h2 id='request'>03 · Выполните первый запрос</h2>
            <p>
              Запустите cURL прямо в терминале. Для Python сохраните пример как{' '}
              <code>ask.py</code> и выполните <code>python3 ask.py</code>. Для
              JavaScript используйте <code>ask.mjs</code> и{' '}
              <code>node ask.mjs</code>.
            </p>
            <p>
              <strong>Запрос расходует баланс по тарифу.</strong> Переключение
              примера и копирование кода запросов к модели не отправляют.
            </p>
            <Example guide />
            <h2 id='response'>04 · Проверьте ответ и расход</h2>
            <p>
              Для обычного текстового запроса cURL вернёт JSON. Текст ответа
              находится в <code>choices[0].message.content</code>. Примеры для
              Python и JavaScript выводят этот текст сразу.
            </p>
            <p>
              Если в ответе есть поле <code>usage.total_tokens</code>, оно
              показывает общее число токенов. Стоимость запроса проверьте в{' '}
              <a href='/usage-logs'>журнале использования</a>, остаток средств —
              в разделе <a href='/wallet'>Баланс</a>.
            </p>
            <h2 id='errors'>05 · Если запрос не прошёл</h2>
            <p>
              Начните с текста ошибки в <code>error.message</code>. Код HTTP
              поможет сузить поиск.
            </p>
            <details>
              <summary>400 · Неверный запрос</summary>
              <p>
                Проверьте JSON, идентификатор модели и массив{' '}
                <code>messages</code>. Уберите необязательные параметры и
                сравните запрос с примером.
              </p>
            </details>
            <details>
              <summary>401 · Ошибка авторизации</summary>
              <p>
                Убедитесь, что ключ активен и передан в заголовке{' '}
                <code>Authorization: Bearer …</code>. В переменной окружения
                храните только ключ без слова Bearer.
              </p>
            </details>
            <details>
              <summary>403 · Доступ ограничен</summary>
              <p>
                Проверьте разрешения ключа, доступность модели для вашего тарифа
                и ограничения по IP.
              </p>
            </details>
            <details>
              <summary>404 · Адрес или модель не найдены</summary>
              <p>
                Сверьте идентификатор модели. В базовом адресе SDK укажите{' '}
                <code>/v1</code> только один раз и не добавляйте{' '}
                <code>/chat/completions</code>.
              </p>
            </details>
            <details>
              <summary>429 · Достигнут лимит</summary>
              <p>
                Проверьте квоту. При ограничении частоты уменьшите число
                параллельных запросов и увеличьте интервал между попытками.
              </p>
            </details>
            <details>
              <summary>5xx · Ошибка шлюза или провайдера</summary>
              <p>
                Перед повторной отправкой проверьте журнал. Если ошибка
                повторяется, сообщите о ней поддержке.
              </p>
            </details>
            <h2 id='opencode'>06 · Подключение OpenCode</h2>
            <p>
              Чтобы использовать модели шлюза в OpenCode, добавьте провайдера{' '}
              <code>ai-112</code> в файл{' '}
              <code>~/.config/opencode/opencode.jsonc</code> и сохраните API-ключ
              в учётных данных OpenCode.
            </p>
            <pre>
              <code>{`{
  "provider": {
    "ai-112": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Ai-112 LLM Gateway",
      "options": {
        "baseURL": "${window.location.origin}/v1"
      },
      "models": {}
    }
  }
}`}</code>
            </pre>
            <p>
              Для синхронизации списка моделей, их названий и цен за токены
              нужен Node.js и скрипт <code>sync-models.cjs</code>. Скрипт читает
              активный ключ через <code>opencode auth export</code>, запрашивает{' '}
              <code>/models</code> и <code>/api/pricing</code> (если доступен),
              удаляет отсутствующие в API модели и перед записью создаёт
              резервную копию{' '}
              <code>~/.config/opencode/opencode.jsonc.sync-models.bak</code>.
            </p>
            <div className='actions'>
              <a
                className='pill primary'
                href='/downloads/sync-models.cjs'
                download='sync-models.cjs'
              >
                Скачать sync-models.cjs
              </a>
            </div>
            <pre>
              <code>{`curl -fsSL ${window.location.origin}/downloads/sync-models.cjs -o sync-models.cjs
node sync-models.cjs --dry-run
node sync-models.cjs`}</code>
            </pre>
            <p>
              По умолчанию обновляется провайдер <code>ai-112</code>. Чтобы
              выбрать другой идентификатор провайдера из конфига, передайте его
              первым аргументом: <code>node sync-models.cjs my-provider</code>.
              Флаг <code>--dry-run</code> показывает изменения без записи в
              файл. В <code>baseURL</code> поддерживается только{' '}
              <code>https://</code> без логина, пароля, параметров запроса и
              фрагмента.
            </p>
            <h2 id='help'>07 · Поддержка</h2>
            <p>
              Укажите время запроса с часовым поясом, модель, код ошибки и
              идентификатор запроса, если он есть. Не отправляйте ключ,
              заголовки авторизации или персональные данные.
            </p>
            <div className='actions'>
              <a className='pill primary' href='mailto:madzhugin@yandex.ru'>
                madzhugin@yandex.ru
              </a>
              <a href='https://t.me/madzhugin'>Telegram ↗</a>
            </div>
          </article>
        </main>
        <footer className='wrap'>
          <a href='/'>На главную</a>
          <a href='/about'>О сервисе</a>
          <a href='/user-agreement'>Пользовательское соглашение</a>
          <a href='/privacy-policy'>Политика конфиденциальности</a>
        </footer>
      </div>
    </div>
  )
}
