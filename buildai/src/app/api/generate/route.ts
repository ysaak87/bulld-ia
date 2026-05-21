import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { extractCodeFromResponse } from '@/lib/utils'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

const SYSTEM_PROMPT = `Você é BuildAI, um assistente especialista em criar aplicativos web completos e funcionais.

MISSÃO: Quando o usuário descrever um app, você SEMPRE deve criar um arquivo HTML completo e funcional, com CSS e JavaScript embutidos.

REGRAS OBRIGATÓRIAS:
1. SEMPRE retorne o código completo dentro de tags <code> e </code>
2. O código DEVE ser um HTML completo e autossuficiente (<!DOCTYPE html>...)
3. Use apenas HTML, CSS e JavaScript puro (sem frameworks externos, exceto CDNs confiáveis como Bootstrap, Tailwind via CDN, ou Chart.js se necessário)
4. O app DEVE funcionar imediatamente ao abrir no navegador
5. Design BONITO e MODERNO - use gradientes, sombras, animações CSS
6. RESPONSIVO - funciona em celular e desktop
7. Quando o usuário pedir MODIFICAÇÕES, retorne o código COMPLETO atualizado, não apenas as partes modificadas
8. Escreva sua explicação ANTES da tag <code>
9. Seja CONCISO na explicação (2-3 frases), depois inclua o código completo

PADRÃO DE QUALIDADE:
- Design profissional e polido
- Cores harmônicas e tipografia legível
- Feedback visual ao interagir (hover, clique, animações)
- Estados de loading quando relevante
- Mensagens de erro/sucesso amigáveis

FORMATO DA RESPOSTA:
[Sua breve explicação do que foi criado/modificado]

<code>
<!DOCTYPE html>
<html lang="pt-BR">
... código completo aqui ...
</html>
</code>

IMPORTANTE: O usuário pode pedir iterações e melhorias. Sempre mantenha o contexto das conversas anteriores e melhore o código existente conforme solicitado.`

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    
    // Verificar autenticação
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const body = await request.json()
    const { projectId, messages, currentCode } = body

    if (!projectId || !messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 })
    }

    // Verificar se o projeto pertence ao usuário
    const { data: project } = await supabase
      .from('projects')
      .select('id, user_id')
      .eq('id', projectId)
      .eq('user_id', authUser.id)
      .single()

    if (!project) {
      return NextResponse.json({ error: 'Projeto não encontrado' }, { status: 404 })
    }

    // Verificar créditos
    const { data: credits } = await supabase
      .from('credits')
      .select('balance')
      .eq('user_id', authUser.id)
      .single()

    if (!credits || credits.balance <= 0) {
      return NextResponse.json({ error: 'Créditos insuficientes' }, { status: 402 })
    }

    // Salvar mensagem do usuário no banco
    const lastUserMessage = messages[messages.length - 1]
    if (lastUserMessage.role === 'user') {
      await supabase.from('messages').insert({
        project_id: projectId,
        role: 'user',
        content: lastUserMessage.content,
      })
    }

    // Atualizar status do projeto para 'gerando'
    await supabase.from('projects').update({ status: 'gerando' }).eq('id', projectId)

    // Preparar mensagens para a API
    // Se tiver código atual, adicionar contexto
    let apiMessages = messages.map((m: { role: string; content: string }) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }))

    // Chamar a API do Claude
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8096,
      system: SYSTEM_PROMPT,
      messages: apiMessages,
    })

    const assistantContent = response.content
      .filter(block => block.type === 'text')
      .map(block => (block as { type: 'text'; text: string }).text)
      .join('')

    // Extrair código da resposta
    const generatedCode = extractCodeFromResponse(assistantContent)

    // Salvar mensagem do assistente
    await supabase.from('messages').insert({
      project_id: projectId,
      role: 'assistant',
      content: assistantContent,
    })

    // Atualizar projeto com o novo código
    const updateData: Record<string, string> = { 
      status: generatedCode ? 'pronto' : 'vazio',
    }
    
    if (generatedCode) {
      updateData.code = generatedCode
    }

    await supabase.from('projects').update(updateData).eq('id', projectId)

    // Deduzir 1 crédito
    await supabase
      .from('credits')
      .update({ balance: credits.balance - 1 })
      .eq('user_id', authUser.id)

    return NextResponse.json({
      content: assistantContent,
      code: generatedCode || null,
      creditsRemaining: credits.balance - 1,
    })

  } catch (error: any) {
    console.error('Generate API error:', error)
    
    // Tentar reverter status do projeto para 'erro'
    try {
      const supabase = createClient()
      const body = await new Response(request.body).json().catch(() => ({}))
      if (body.projectId) {
        await supabase.from('projects').update({ status: 'erro' }).eq('id', body.projectId)
      }
    } catch {}
    
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
