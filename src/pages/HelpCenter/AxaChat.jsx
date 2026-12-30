import { useEffect, useRef, useState } from 'react'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { groups } from './content.js'
import mascot from './axa-ai.png'
import './axaChat.css'

const questions = groups.flatMap(([, pairs]) => pairs)
const aliases = {
  roi: 'savings', saving: 'savings', stale: 'reading',
  legacy: 'older', stops: 'stop', cycles: 'cycle', machine: 'machines',
  begin: 'collect', start: 'collect', setup: 'collect', cost: 'savings', ticket: 'support',
  reports: 'report', parts: 'part', readings: 'reading', troubleshooting: 'support',
}

function matchQuestion(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || []
  const terms = new Set(words.map(word => aliases[word] || word))
  const common = new Set('what should how why does show the can for and include are with have from about our'.split(' '))
  let best = 0
  let result
  for (const [title, answer] of questions) {
    const tokens = title.toLowerCase().match(/[a-z0-9]+/g)
    const score = tokens.filter(word => word.length > 2 && !common.has(word) && terms.has(word)).length
    if (score > best) {
      result = answer
      best = score
    }
  }
  return result
}

export default function AxaChat() {
  const dialog = useRef(null)
  const log = useRef(null)
  const [history, setHistory] = useState([])
  const [draft, setDraft] = useState('')
  const [showQuestions, setShowQuestions] = useState(true)

  useEffect(() => {
    const panel = log.current
    panel.scrollTop = showQuestions && history.length === 0
      ? 0 : panel.lastElementChild.offsetTop
  }, [history, showQuestions])

  function ask(question, answer) {
    if (!question) return
    setHistory(previous => [...previous, { question, answer }])
    setShowQuestions(false)
    setDraft('')
  }

  return (
    <div className="axaWidget">
      <button className="axaLauncher" aria-label="Open Axa AI chat" aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        <img src={mascot} alt="" />
        <span>Axa AI</span>
      </button>
      <dialog className="axaChat" ref={dialog} aria-label="Axa AI help chat"
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="axaPanel">
          <div className="axaHeader">
            <img src={mascot} alt="" />
            <div><strong>Axa AI</strong><span>Help Center assistant</span></div>
            <button aria-label="Close chat" onClick={() => dialog.current.close()}>
              <i className="bi bi-x-lg" />
            </button>
          </div>
          <div className="axaLog" ref={log} role="log" aria-label="Conversation">
            <div className="axaReply">Hi, I’m Axa AI. Choose a question or type a few words to search our {questions.length} Help Center answers.</div>
            {history.map(({ question, answer }, index) => (
              <div className="axaExchange" key={index}>
                <div className="axaQuestion">{question}</div>
                <div className="axaReply">{answer || <>
                  I couldn’t match that to a Help Center answer. Try another question or <Link href="/contact-us">contact the team</Link>.
                </>}</div>
              </div>
            ))}
            {showQuestions && <div className="axaSuggestions">
              {questions.map(([question, answer]) => (
                <button key={question} onClick={() => ask(question, answer)}>
                  {question}<i className="bi bi-chevron-right" aria-hidden="true" />
                </button>
              ))}
            </div>}
          </div>
          <div className="axaFooter">
            {history.length > 0 && <button className="axaBrowse" aria-expanded={showQuestions}
              onClick={() => setShowQuestions(!showQuestions)}>
              <i className="bi bi-list-ul" /> {showQuestions ? 'Back to chat' : 'Browse questions'}
            </button>}
            <form onSubmit={event => {
              event.preventDefault()
              ask(draft.trim(), matchQuestion(draft))
            }}>
              <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={300}
                aria-label="Ask Axa AI" placeholder="Ask about downtime, ROI…" />
              <button disabled={!draft.trim()} aria-label="Send question"><i className="bi bi-send-fill" /></button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  )
}
