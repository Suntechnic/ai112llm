import { Example } from './example'

import './pages.css'

export function Landing() {
  return (
    <div lang='ru' className='ai112-landing ai112-page'>
      <main>
        <section className='hero'>
          <div className='wrap split'>
            <div>
              <div className='label'>
                <img src='/branding/symbol.svg' width='32' height='32' alt='' />{' '}
                Ai-112 LLM Gateway
              </div>
              <h1>
                Разные модели ИИ.
                <br />
                <mark>Один API.</mark>
              </h1>
              <p className='lead'>
                Подключайте языковые модели к сайту, CRM или боту. Меняйте
                модель в запросе и следите за расходами в одном кабинете.
              </p>
              <div className='actions'>
                <a className='pill primary' href='/pricing'>
                  Выбрать модель <span aria-hidden='true'>↗</span>
                </a>
                <a className='pill' href='#start'>
                  Как подключиться
                </a>
              </div>
              <p className='note'>
                Для ИП и юрлиц · Счёт в рублях · Акты и УПД
              </p>
            </div>
            <Example />
          </div>
        </section>
        <section id='start'>
          <div className='wrap'>
            <div className='label'>Подключение</div>
            <h2>От выбора модели до первого запроса</h2>
            <ol>
              <li>
                <h3>Выберите модель</h3>Сравните варианты в разделе{' '}
                <a href='/pricing'>«Модели»</a>. Для примера на этой странице
                нужна модель с поддержкой Chat Completions.
              </li>
              <li>
                <h3>Получите доступ</h3>Напишите, какую модель планируете
                использовать и для каких задач. Поможем подобрать тариф и{' '}
                <a href='mailto:madzhugin@yandex.ru?subject=Ai-112%20LLM%20Gateway'>
                  выставим счёт
                </a>
                .
              </li>
              <li>
                <h3>Отправьте запрос</h3>После оплаты и активации тарифа
                получите ключ в <a href='/dashboard'>личном кабинете</a>.
                Задайте переменные окружения и запустите пример.
              </li>
            </ol>
            <details>
              <summary>Как запустить пример на сервере?</summary>
              <p>
                Укажите ключ в переменной <code>AI112_API_KEY</code>, а
                идентификатор доступной модели — в <code>AI112_MODEL</code>. Не
                вставляйте ключ в код сайта. Для запуска cURL нужен Bash, для
                Python — пакет <code>openai</code>, для JavaScript — Node.js с
                пакетом <code>openai</code> и файл <code>.mjs</code>.
              </p>
              <p>
                Базовый адрес: <code>{window.location.origin}/v1</code>. Запрос
                к модели расходует баланс согласно вашему тарифу.
              </p>
            </details>
            <details>
              <summary>Как получить закрывающие документы?</summary>
              <p>
                Принимаем оплату в рублях по счёту. Ежемесячно отправляем акт
                или УПД через ЭДО либо на электронную почту из личного кабинета.
                Для подписки документы оформляем за каждый оплаченный период.
              </p>
            </details>
          </div>
        </section>
        <section className='support wrap'>
          <h2>Обсудим вашу задачу?</h2>
          <p>
            Расскажите, куда хотите встроить ИИ. Подскажем, с какой модели
            начать.
          </p>
          <div className='actions'>
            <a
              className='pill primary'
              href='https://t.me/madzhugin'
              target='_blank'
              rel='noopener noreferrer'
            >
              Написать в Telegram ↗
            </a>
            <a href='mailto:madzhugin@yandex.ru'>madzhugin@yandex.ru</a>
          </div>
        </section>
      </main>
      <footer className='wrap'>
        <a href='/about'>О сервисе</a>
        <a href='/user-agreement'>Пользовательское соглашение</a>
        <a href='/privacy-policy'>Политика конфиденциальности</a>
        <a href='https://github.com/Suntechnic/ai112llm'>Исходный код AI-112</a>
        <a
          target='_blank'
          rel='noopener noreferrer'
          href='https://github.com/QuantumNous/new-api'
        >
          На базе New API
        </a>
      </footer>
    </div>
  )
}
