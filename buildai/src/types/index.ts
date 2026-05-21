export interface User {
  id: string
  email: string
  name?: string
  avatar_url?: string
  role: 'user' | 'admin'
  created_at: string
}

export interface Project {
  id: string
  user_id: string
  name: string
  code?: string
  status: 'vazio' | 'gerando' | 'pronto' | 'erro'
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  project_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

export interface Credits {
  id: string
  user_id: string
  balance: number
  updated_at: string
}

export interface Transaction {
  id: string
  user_id: string
  amount: number
  credits: number
  plan: string
  stripe_id?: string
  status: 'pending' | 'completed' | 'failed'
  created_at: string
}

export interface Plan {
  id: string
  name: string
  price: number
  credits: number | 'unlimited'
  features: string[]
  stripePriceId: string
  popular?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 2900,
    credits: 50,
    stripePriceId: process.env.STRIPE_STARTER_PRICE_ID || '',
    features: [
      '50 gerações por mês',
      'Projetos ilimitados',
      'Download em ZIP',
      'Suporte por email',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 7900,
    credits: 200,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || '',
    popular: true,
    features: [
      '200 gerações por mês',
      'Projetos ilimitados',
      'Download em ZIP',
      'Histórico completo',
      'Suporte prioritário',
      'Acesso a templates',
    ],
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 14900,
    credits: -1, // -1 = unlimited
    stripePriceId: process.env.STRIPE_UNLIMITED_PRICE_ID || '',
    features: [
      'Gerações ilimitadas',
      'Projetos ilimitados',
      'Download em ZIP',
      'Histórico completo',
      'Suporte VIP',
      'Acesso a templates',
      'API Access',
      'Whitelabel',
    ],
  },
]
