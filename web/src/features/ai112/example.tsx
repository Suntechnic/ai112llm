import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { copyToClipboard } from '@/lib/copy-to-clipboard'

import { examples } from './examples'

export function Example({ guide = false }: { guide?: boolean }) {
  const { t } = useTranslation()
  const [language, select] = useState<keyof typeof examples>('cURL')
  const [feedback, setFeedback] = useState('')
  const code = examples[language]
  const tabs = (
    <div className='tabs' role='group' aria-label={t('Select language')}>
      {(['cURL', 'Python', 'JavaScript'] as const).map((item) => (
        <button
          key={item}
          type='button'
          aria-pressed={language === item}
          onClick={() => {
            select(item)
            setFeedback('')
          }}
        >
          {item}
        </button>
      ))}
    </div>
  )
  return (
    <div className='demo'>
      {guide && tabs}
      <div className='terminal'>
        <div className='bar'>
          <i />{t('Example request')}
          <button type='button' id='copy' onClick={async () => {
            const ok = await copyToClipboard(code)
            setFeedback(ok ? t('Copied') : t('Copy failed'))
          }}>{t('Copy')}</button>
        </div>
        <pre tabIndex={0} aria-label={t('Example request')}><code>{code.split(/("[^"]*"|\b(?:curl|import|from|const|await|new|print)\b)/g).map((part, i) =>
          i % 2 === 0 ? part : <span key={i}>{part}</span>
        )}</code></pre>
        <div className='status' aria-live='polite'>{feedback || 'AI112_API_KEY · AI112_MODEL'}</div>
      </div>
      {!guide && tabs}
    </div>
  )
}
