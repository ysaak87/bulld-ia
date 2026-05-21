import { Navbar } from '@/components/layout/navbar'
import { HeroSection } from '@/components/layout/hero-section'
import { PricingSection } from '@/components/layout/pricing-section'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  MessageSquare, Wand2, Download, Zap, Shield, Globe,
  ChevronDown, Star, ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: MessageSquare,
    title: 'Descreva em português',
    description: 'Fale com a IA em português brasileiro. Sem necessidade de saber inglês ou programação.',
  },
  {
    icon: Wand2,
    title: 'IA gera o código',
    description: 'Nossa IA cria HTML, CSS e JavaScript completo e funcional baseado na sua descrição.',
  },
  {
    icon: Download,
    title: 'Baixe e use',
    description: 'Faça download do projeto em ZIP e use como quiser. Código limpo e bem estruturado.',
  },
  {
    icon: Zap,
    title: 'Rápido como um raio',
    description: 'Seu app é gerado em segundos. Itere quantas vezes precisar com o histórico de chat.',
  },
  {
    icon: Shield,
    title: 'Seguro e confiável',
    description: 'Seus projetos ficam salvos na nuvem. Acesse de qualquer dispositivo, a qualquer hora.',
  },
  {
    icon: Globe,
    title: 'Feito para o Brasil',
    description: 'Plataforma 100% em português, com suporte em PT-BR e preços em reais.',
  },
]

const testimonials = [
  {
    name: 'João Silva',
    role: 'Empreendedor',
    avatar: 'JS',
    content: 'Criei o site da minha empresa em menos de 10 minutos. Economizei R$ 5.000 que pagaria a um desenvolvedor!',
    rating: 5,
  },
  {
    name: 'Maria Andrade',
    role: 'Designer Gráfica',
    avatar: 'MA',
    content: 'Finalmente consigo transformar meus designs em código sem depender de programadores. BuildAI é incrível!',
    rating: 5,
  },
  {
    name: 'Rafael Costa',
    role: 'Consultor de Negócios',
    avatar: 'RC',
    content: 'Uso para criar dashboards e relatórios para meus clientes. O retorno é enorme comparado ao custo da plataforma.',
    rating: 5,
  },
]

const faqs = [
  {
    q: 'Preciso saber programar para usar o BuildAI?',
    a: 'Não! O BuildAI foi criado exatamente para pessoas que não sabem programar. Você descreve em português o que quer criar, e a IA gera todo o código automaticamente.',
  },
  {
    q: 'O código gerado é meu?',
    a: 'Sim, 100%. Todo código gerado pertence a você. Pode baixar, modificar, vender ou usar como quiser, sem restrições.',
  },
  {
    q: 'Posso usar os apps gerados comercialmente?',
    a: 'Sim, absolutamente. Os apps gerados são seus para usar como quiser, inclusive em projetos comerciais.',
  },
  {
    q: 'O que é um crédito?',
    a: 'Cada vez que você envia uma mensagem para a IA e ela gera ou atualiza código, isso consome 1 crédito. Ao criar sua conta, você ganha 10 créditos grátis para começar.',
  },
  {
    q: 'Posso cancelar quando quiser?',
    a: 'Sim, sem fidelidade. Você pode cancelar seu plano a qualquer momento direto pelo painel. Não há multas ou taxas de cancelamento.',
  },
  {
    q: 'Que tipo de apps posso criar?',
    a: 'Sites, landing pages, dashboards, calculadoras, jogos simples, formulários, portfólios, apps de lista, cronômetros, e muito mais. Qualquer coisa que possa ser feita em HTML, CSS e JavaScript.',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#020817]">
      <Navbar />
      
      {/* Hero */}
      <HeroSection />

      {/* Como funciona */}
      <section id="como-funciona" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 glass-green rounded-full px-4 py-2 text-sm text-green-400 mb-6">
              <Zap className="w-4 h-4" />
              Como funciona
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Tão simples quanto
              <br />
              <span className="text-gradient">mandar uma mensagem</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              { step: '01', title: 'Descreva seu app', desc: 'Digite em português o que você quer criar. Seja específico ou geral — a IA entende os dois.' },
              { step: '02', title: 'IA gera o código', desc: 'Em segundos, o BuildAI cria código HTML, CSS e JS completo e funcional, exibido ao vivo.' },
              { step: '03', title: 'Itere e baixe', desc: 'Peça ajustes, adicione funcionalidades, e quando estiver pronto, baixe em ZIP.' },
            ].map((step) => (
              <div key={step.step} className="relative">
                <div className="glass rounded-2xl p-8 card-hover h-full">
                  <div className="text-6xl font-black text-green-500/20 mb-4 font-mono">{step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Features grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass rounded-xl p-6 card-hover">
                <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-green-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              O que nossos <span className="text-gradient">usuários dizem</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 font-semibold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-slate-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              Perguntas <span className="text-gradient">frequentes</span>
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="glass rounded-xl group">
                <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-medium list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="glass-green rounded-3xl p-12">
            <div className="text-5xl mb-6">🚀</div>
            <h2 className="text-4xl font-black text-white mb-4">
              Pronto para criar seu primeiro app?
            </h2>
            <p className="text-slate-400 mb-8 text-lg">
              Comece grátis com 10 créditos. Sem cartão de crédito.
            </p>
            <Link href="/auth/cadastro">
              <Button size="xl" className="gap-3 glow-green-strong">
                Criar minha conta grátis
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-500 rounded-md flex items-center justify-center">
                <Zap className="w-3 h-3 text-white" />
              </div>
              <span className="text-white font-bold">BuildAI</span>
            </div>
            <div className="text-slate-500 text-sm">
              © 2024 BuildAI. Feito com 💚 no Brasil.
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
              <Link href="#" className="hover:text-white transition-colors">Privacidade</Link>
              <Link href="#" className="hover:text-white transition-colors">Termos</Link>
              <Link href="#" className="hover:text-white transition-colors">Contato</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
