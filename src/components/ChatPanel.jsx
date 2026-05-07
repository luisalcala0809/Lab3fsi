import { useCallback, useState } from 'react'

const WEBHOOK_URL =
  'https://luis-alcalao.app.n8n.cloud/webhook/crm-chat'

export default function ChatPanel() {
  const [messages, setMessages] = useState([
    {
      id: 'm-1',
      role: 'assistant',
      text: 'Hola. Pregúntame por pipeline, win rate o próximos cierres.',
      at: new Date().toLocaleTimeString('es', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ])

  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = useCallback(async () => {
    const text = draft.trim()

    if (!text || loading) return

    const now = new Date().toLocaleTimeString('es', {
      hour: '2-digit',
      minute: '2-digit',
    })

    const userMessage = {
      id: `m-${Date.now()}`,
      role: 'user',
      text,
      at: now,
    }

    setMessages((prev) => [...prev, userMessage])

    setDraft('')
    setLoading(true)

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()

      const assistantText =
        data.response ||
        data.output ||
        data.text ||
        'No se recibió respuesta del asistente.'

      const assistantMessage = {
        id: `m-${Date.now()}-a`,
        role: 'assistant',
        text: assistantText,
        at: new Date().toLocaleTimeString('es', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error(error)

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}-e`,
          role: 'assistant',
          text: 'Error conectando con el asistente IA.',
          at: new Date().toLocaleTimeString('es', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ])
    } finally {
      setLoading(false)
    }
  }, [draft, loading])

  return (
    <div className="card chatWrap">
      <div className="chatTitle">
        <h2>Asistente</h2>

        <span className="chatHint">
          {loading ? 'Consultando IA...' : 'IA conectada'}
        </span>
      </div>

      <div className="chatStream">
        {messages.map((m) => (
          <div key={m.id} className="msg">
            <div className="msgMeta">
              {m.role === 'user' ? 'Tú' : 'Asistente'} · {m.at}
            </div>

            <div className={`bubble ${m.role === 'user' ? 'me' : ''}`}>
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="msg">
            <div className="msgMeta">Asistente</div>

            <div className="bubble">
              Pensando...
            </div>
          </div>
        )}
      </div>

      <div className="chatComposer">
        <input
          className="input"
          style={{ flex: 1 }}
          placeholder="Escribe un mensaje…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          aria-label="Mensaje"
        />

        <button
          type="button"
          className="sendBtn"
          onClick={handleSend}
          disabled={loading}
        >
          Enviar
        </button>
      </div>
    </div>
  )
}