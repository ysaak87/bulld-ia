# 🚀 BuildAI — Gerador de Apps Web com IA

**BuildAI** é uma plataforma SaaS completa que permite criar aplicativos web usando inteligência artificial (Claude da Anthropic). Os usuários descrevem o app desejado em português e a IA gera código HTML/CSS/JS funcional em segundos.

---

## ✨ Funcionalidades

- 🤖 **Geração com IA** — Powered by Claude Sonnet (Anthropic)
- 💬 **Chat iterativo** — Refine seu app com múltiplas mensagens
- 👁️ **Preview ao vivo** — Veja o resultado em tempo real no editor
- 📦 **Download ZIP** — Baixe o código gerado a qualquer momento
- 💳 **Sistema de créditos** — 10 grátis no cadastro, compre mais quando precisar
- 💰 **Pagamentos via Stripe** — Planos em R$ com assinatura recorrente
- 🛡️ **Área admin** — Dashboard com métricas, gráficos e gestão de usuários
- 🔐 **Auth completa** — Login, cadastro, recuperação de senha via Supabase

---

## 🗂️ Estrutura do Projeto

```
buildai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/         # POST /api/generate — chama Claude API
│   │   │   ├── stripe/           # POST /api/stripe — cria checkout session
│   │   │   │   └── webhook/      # POST /api/stripe/webhook — webhook Stripe
│   │   │   ├── admin/
│   │   │   │   ├── stats/        # GET  /api/admin/stats
│   │   │   │   └── users/        # POST /api/admin/users — ajusta créditos
│   │   │   └── credits/
│   │   │       └── balance/      # GET  /api/credits/balance
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── cadastro/
│   │   │   └── recuperar-senha/
│   │   ├── dashboard/
│   │   ├── projeto/[id]/         # Editor principal
│   │   ├── planos/
│   │   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Landing page
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                   # Componentes base (Button, Input, etc.)
│   │   ├── layout/               # Navbar, Sidebar, Hero, Pricing
│   │   ├── dashboard/            # Dashboard, Planos, Admin
│   │   └── editor/               # Editor principal
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts         # Supabase client (browser)
│   │   │   └── server.ts         # Supabase client (server + admin)
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   └── middleware.ts             # Proteção de rotas
├── supabase/
│   └── schema.sql                # Schema completo do banco de dados
├── .env.local.example
├── vercel.json
├── package.json
└── README.md
```

---

## ⚙️ Configuração Passo a Passo

### 1. Clonar e instalar

```bash
git clone <seu-repo>
cd buildai
npm install
```

---

### 2. Configurar o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto
2. Vá em **SQL Editor** e execute todo o conteúdo de `supabase/schema.sql`
3. No painel do Supabase, vá em **Settings → API** e copie:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_KEY`

4. Vá em **Authentication → Settings**:
   - Habilite **Email Auth**
   - Configure a URL do site: `http://localhost:3000` (dev) ou seu domínio (prod)
   - Configure **Redirect URLs**: `http://localhost:3000/auth/nova-senha`

5. Para criar seu primeiro admin, após criar a conta no site, execute no SQL Editor:
   ```sql
   UPDATE public.users SET role = 'admin' WHERE email = 'seu@email.com';
   ```

---

### 3. Configurar a Anthropic API

1. Acesse [console.anthropic.com](https://console.anthropic.com)
2. Crie uma API Key
3. Copie para `ANTHROPIC_API_KEY`

---

### 4. Configurar o Stripe

1. Acesse [dashboard.stripe.com](https://dashboard.stripe.com)
2. Vá em **Developers → API Keys** e copie:
   - `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `Secret key` → `STRIPE_SECRET_KEY`

3. **Criar produtos e preços** (necessário para os planos):
   - Vá em **Products → Add product**
   - Crie 3 produtos: Starter (R$ 29/mês), Pro (R$ 79/mês), Unlimited (R$ 149/mês)
   - Copie os **Price IDs** de cada plano para as variáveis:
     - `STRIPE_STARTER_PRICE_ID`
     - `STRIPE_PRO_PRICE_ID`
     - `STRIPE_UNLIMITED_PRICE_ID`

4. **Configurar Webhook** (para receber pagamentos):

   **Em desenvolvimento (usando Stripe CLI):**
   ```bash
   # Instalar Stripe CLI
   brew install stripe/stripe-cli/stripe
   
   # Fazer login
   stripe login
   
   # Escutar eventos localmente
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   
   # Copie o webhook secret que aparece no terminal para STRIPE_WEBHOOK_SECRET
   ```

   **Em produção:**
   - Vá em **Developers → Webhooks → Add endpoint**
   - URL: `https://seudominio.com/api/stripe/webhook`
   - Eventos para escutar: `checkout.session.completed`, `invoice.payment_failed`
   - Copie o **Signing secret** → `STRIPE_WEBHOOK_SECRET`

---

### 5. Variáveis de ambiente

Copie `.env.local.example` para `.env.local` e preencha todos os valores:

```bash
cp .env.local.example .env.local
```

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Anthropic
ANTHROPIC_API_KEY=sk-ant-api03-...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_UNLIMITED_PRICE_ID=price_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

### 6. Rodar localmente

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy na Vercel

### Opção 1: Interface web (recomendado)

1. Faça push do código para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Na etapa de configuração, adicione todas as variáveis de ambiente
4. Clique em **Deploy**

### Opção 2: CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel --prod
```

### Após o deploy:
1. Atualize `NEXT_PUBLIC_APP_URL` com seu domínio Vercel
2. Atualize as URLs no Supabase Auth
3. Atualize a URL do webhook no Stripe
4. Atualize os **Redirect URLs** no Supabase

---

## 🗄️ Banco de Dados

O schema completo está em `supabase/schema.sql`. Tabelas criadas:

| Tabela | Descrição |
|--------|-----------|
| `users` | Perfis de usuário (extende auth.users) |
| `credits` | Saldo de créditos por usuário |
| `projects` | Projetos criados, com código gerado |
| `messages` | Histórico de mensagens por projeto |
| `transactions` | Histórico de pagamentos via Stripe |

**Trigger automático:** Ao criar conta, o usuário recebe automaticamente **10 créditos grátis**.

---

## 💳 Planos

| Plano | Preço | Créditos |
|-------|-------|----------|
| Starter | R$ 29/mês | 50 créditos |
| Pro | R$ 79/mês | 200 créditos |
| Unlimited | R$ 149/mês | Ilimitado |

Cada geração/mensagem consome **1 crédito**.

---

## 🔒 Segurança

- **Row Level Security (RLS)** habilitado em todas as tabelas do Supabase
- API key da Anthropic **nunca exposta** no frontend
- Stripe secret key **nunca exposta** no frontend
- Verificação de autenticação em todas as rotas de API
- Verificação de role admin nas rotas administrativas
- Verificação de créditos antes de chamar a API da IA

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|-----------|-----|
| Next.js 14 | Framework React com App Router |
| TypeScript | Tipagem estática |
| Tailwind CSS | Estilização |
| Supabase | Auth + PostgreSQL + RLS |
| Anthropic (Claude) | Geração de código com IA |
| Stripe | Pagamentos e assinaturas |
| Framer Motion | Animações |
| Recharts | Gráficos no admin |
| JSZip | Download em ZIP |
| Vercel | Deploy e hosting |

---

## 📝 Notas Importantes

1. **Modo de teste do Stripe:** Use cartões de teste:
   - Sucesso: `4242 4242 4242 4242`
   - Falha: `4000 0000 0000 9995`

2. **Créditos "ilimitados":** Internamente representados como `999999` no banco.

3. **Modelo Claude:** Usa `claude-sonnet-4-20250514`. Para alterar, edite `src/app/api/generate/route.ts`.

4. **System Prompt:** Customizável em `src/app/api/generate/route.ts` na constante `SYSTEM_PROMPT`.

---

## 🤝 Contribuição

Pull requests são bem-vindos! Para mudanças maiores, abra uma issue primeiro.

---

## 📄 Licença

MIT © BuildAI
