"use client"

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { 
  Send, Download, Code, Eye, ArrowLeft, Sparkles, 
  Loader2, Coins, RefreshCw, Copy, Check, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { User, Credits, Project, Message } from '@/types'
import { createClient } from '@/lib/supabase/client'
import { toast } from '@/components/ui/toaster'
import { extractCodeFromResponse, formatDatetime } from '@/lib/utils'
import JSZip from 'jszip'

interface ProjectEditorProps {
  user: User
  credits: Credits | null
  project: Project
  initialMessages: Message[]
}

export function ProjectEditor({ user, credits: initialCredits, project: initialProject, initialMessages }: ProjectEditorProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [project, setProject] = useState<Project>(initialProject)
  const [credits, setCredits] = useState<Credits | null>(initialCredits)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeView, setActiveView] = useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = useState(false)
  const [iframeKey, setIframeKey] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const supabase = createClient()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    if ((credits?.balance ?? 0) <= 0) {
      toast({ 
        title: 'Sem créditos', 
        description: 'Compre mais créditos para continuar gerando.',
        variant: 'destructive' 
      })
      return
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      project_id: project.id,
      role: 'user',
      content: input.trim(),
      created_at: new Date().toISOString(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Update project status
    setProject(prev => ({ ...prev, status: 'gerando' }))

    try {
      // Build conversation history for context
      const history = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content,
      }))

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: project.id,
          messages: history,
          currentCode: project.code,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Erro ao gerar')
      }

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        project_id: project.id,
        role: 'assistant',
        content: data.content,
        created_at: new Date().toISOString(),
      }

      setMessages(prev => [...prev, assistantMessage])
      
      if (data.code) {
        setProject(prev => ({ ...prev, code: data.code, status: 'pronto' }))
        setIframeKey(k => k + 1)
      }

      // Update credits
      setCredits(prev => prev ? { ...prev, balance: prev.balance - 1 } : prev)

    } catch (err: any) {
      toast({ 
        title: 'Erro ao gerar', 
        description: err.message,
        variant: 'destructive' 
      })
      setProject(prev => ({ ...prev, status: 'erro' }))
      // Remove the optimistic user message on error
      setMessages(prev => prev.filter(m => m.id !== userMessage.id))
    } finally {
      setLoading(false)
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const downloadZip = async () => {
    if (!project.code) {
      toast({ title: 'Nenhum código para baixar', variant: 'destructive' })
      return
    }

    const zip = new JSZip()
    zip.file('index.html', project.code)
    zip.file('README.md', `# ${project.name}\n\nGerado com BuildAI\n\nAbra o arquivo index.html no seu navegador para visualizar o projeto.`)
    
    const blob = await zip.generateAsync({ type: 'blob' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}.zip`
    a.click()
    URL.revokeObjectURL(url)
    
    toast({ title: '✅ Download iniciado!', variant: 'success' })
  }

  const copyCode = () => {
    if (!project.code) return
    navigator.clipboard.writeText(project.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({ title: 'Código copiado!', variant: 'success' })
  }

  return (
    <div className="h-screen bg-[#020817] flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-white/5 flex items-center px-4 gap-4 bg-[#0a0f1a] flex-shrink-0">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <h1 className="font-medium text-white text-sm truncate">{project.name}</h1>
          <Badge 
            variant={project.status === 'pronto' ? 'default' : project.status === 'erro' ? 'destructive' : 'secondary'}
            className="text-xs flex-shrink-0"
          >
            {project.status === 'gerando' && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
            {project.status === 'pronto' ? 'Pronto' : project.status === 'gerando' ? 'Gerando...' : project.status === 'erro' ? 'Erro' : 'Vazio'}
          </Badge>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Credits */}
          <div className="flex items-center gap-1.5 glass-green rounded-lg px-3 py-1.5 text-xs">
            <Coins className="w-3 h-3 text-green-400" />
            <span className="text-green-400 font-medium">{credits?.balance ?? 0}</span>
            <span className="text-slate-400">créditos</span>
          </div>

          {project.code && (
            <>
              <Button variant="glass" size="sm" className="gap-1.5" onClick={copyCode}>
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copiado' : 'Copiar'}
              </Button>
              <Button variant="glass" size="sm" className="gap-1.5" onClick={downloadZip}>
                <Download className="w-3 h-3" />
                ZIP
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Chat */}
        <div className="w-[400px] flex flex-col border-r border-white/5 flex-shrink-0">
          {/* Chat header */}
          <div className="px-4 py-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-white">Chat com BuildAI</span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Descreva o que quer criar ou modificar
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-white font-medium mb-2">Comece descrevendo seu app</h3>
                <p className="text-slate-500 text-sm max-w-48">
                  Diga o que você quer criar e nossa IA vai construir para você.
                </p>
                <div className="mt-6 space-y-2 text-left w-full">
                  {[
                    'Crie um app de lista de tarefas com dark mode',
                    'Faça uma calculadora moderna e bonita',
                    'Crie uma landing page para um restaurante',
                    'Faça um cronômetro pomodoro',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      className="w-full text-left text-xs glass rounded-lg px-3 py-2 text-slate-400 hover:text-white hover:border-green-500/30 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <div key={message.id}>
                {message.role === 'user' ? (
                  <div className="flex justify-end">
                    <div className="chat-bubble-user">
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <div className="chat-bubble-ai">
                      <div className="text-xs text-green-400 font-medium mb-1">BuildAI</div>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed">
                        {message.content.replace(/<code>[\s\S]*?<\/code>/g, '[Código gerado e aplicado ✓]')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
                <div className="chat-bubble-ai">
                  <div className="text-xs text-green-400 font-medium mb-1">BuildAI</div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Gerando seu app...
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/5">
            {(credits?.balance ?? 0) <= 0 ? (
              <div className="glass-green rounded-xl p-4 text-center">
                <p className="text-sm text-green-400 font-medium mb-2">Sem créditos</p>
                <Link href="/planos">
                  <Button size="sm">Comprar créditos</Button>
                </Link>
              </div>
            ) : (
              <div className="flex gap-2">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Descreva o que quer criar ou modificar... (Enter para enviar)"
                  className="flex-1 min-h-[80px] max-h-[160px] text-sm"
                  disabled={loading}
                />
                <Button
                  onClick={sendMessage}
                  disabled={!input.trim() || loading}
                  size="icon"
                  className="h-auto w-12 flex-shrink-0"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            )}
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-slate-500">Shift+Enter para nova linha</span>
              <span className="text-xs text-slate-500">1 crédito por geração</span>
            </div>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* View toggle */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <button
              onClick={() => setActiveView('preview')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                activeView === 'preview'
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
            <button
              onClick={() => setActiveView('code')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                activeView === 'code'
                  ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-4 h-4" />
              Código
            </button>
            {project.code && (
              <button
                onClick={() => setIframeKey(k => k + 1)}
                className="ml-auto flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                Atualizar
              </button>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            {!project.code ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-white/3 border border-white/10 rounded-3xl flex items-center justify-center mb-6">
                  <Eye className="w-10 h-10 text-slate-600" />
                </div>
                <h3 className="text-lg font-medium text-slate-400 mb-2">Preview aparecerá aqui</h3>
                <p className="text-slate-600 text-sm max-w-sm">
                  Descreva o que você quer criar no chat ao lado e o preview do seu app será exibido aqui em tempo real.
                </p>
              </div>
            ) : activeView === 'preview' ? (
              <iframe
                key={iframeKey}
                srcDoc={project.code}
                className="w-full h-full border-0"
                title="Preview"
                sandbox="allow-scripts allow-forms allow-modals"
              />
            ) : (
              <div className="h-full overflow-auto">
                <div className="relative">
                  <button
                    onClick={copyCode}
                    className="absolute top-4 right-4 z-10 glass rounded-lg px-3 py-1.5 text-xs text-slate-400 hover:text-white flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copiado!' : 'Copiar'}
                  </button>
                  <pre className="p-6 text-xs text-slate-300 font-mono whitespace-pre-wrap break-all leading-relaxed">
                    <code>{project.code}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
