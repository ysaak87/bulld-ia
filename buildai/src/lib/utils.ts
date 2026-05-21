import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100)
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatDatetime(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function getInitials(name?: string, email?: string): string {
  const source = name || email || ''
  const parts = source.split(/[\s@]/).filter(Boolean)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function extractCodeFromResponse(content: string): string {
  // Tenta extrair código de dentro de tags <code>
  const codeTagMatch = content.match(/<code>([\s\S]*?)<\/code>/)
  if (codeTagMatch) return codeTagMatch[1].trim()
  
  // Tenta extrair código de blocos markdown ```html
  const htmlBlockMatch = content.match(/```html\n?([\s\S]*?)```/)
  if (htmlBlockMatch) return htmlBlockMatch[1].trim()
  
  // Tenta extrair qualquer bloco de código
  const codeBlockMatch = content.match(/```\w*\n?([\s\S]*?)```/)
  if (codeBlockMatch) return codeBlockMatch[1].trim()
  
  return ''
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'pronto': return 'text-green-400 bg-green-400/10'
    case 'gerando': return 'text-yellow-400 bg-yellow-400/10'
    case 'erro': return 'text-red-400 bg-red-400/10'
    default: return 'text-slate-400 bg-slate-400/10'
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'pronto': return 'Pronto'
    case 'gerando': return 'Gerando...'
    case 'erro': return 'Erro'
    default: return 'Vazio'
  }
}
