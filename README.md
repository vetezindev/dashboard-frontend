<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/4dc36e09-56ae-4c6b-bfa5-69e53e7bbfbb" /><div align="center">

<br />

```
██████╗  █████╗ ███████╗██╗  ██╗██████╗  ██████╗  █████╗ ██████╗ ██████╗ 
██╔══██╗██╔══██╗██╔════╝██║  ██║██╔══██╗██╔═══██╗██╔══██╗██╔══██╗██╔══██╗
██║  ██║███████║███████╗███████║██████╔╝██║   ██║███████║██████╔╝██║  ██║
██║  ██║██╔══██║╚════██║██╔══██║██╔══██╗██║   ██║██╔══██║██╔══██╗██║  ██║
██████╔╝██║  ██║███████║██║  ██║██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝
╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ 
```

### A modern, fast and beautiful React dashboard starter

<br />

![React](https://img.shields.io/badge/React-18.x-61dafb?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.x-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-a855f7?style=flat-square)

<br />

[**Live Demo**](https://seu-deploy.vercel.app) · [**Reportar Bug**](https://github.com/seu-usuario/dashboard/issues) · [**Sugerir Feature**](https://github.com/seu-usuario/dashboard/issues)

<br />

</div>

---

## 📸 Preview

> _Adicione aqui screenshots ou um GIF do seu dashboard_

```
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2f16ad93-c97a-4c61-aa2b-e8dcab40aeb0" />

```

---

## ✨ Features

- ⚡ **Blazing fast** — Vite + React 18 com HMR instantâneo
- 🎨 **Design system próprio** — componentes consistentes e reutilizáveis
- 🌙 **Dark / Light mode** — troca de tema sem flash
- 📱 **Totalmente responsivo** — mobile-first por padrão
- 🔐 **Auth ready** — estrutura de autenticação pronta para integrar
- 🧩 **Componentes modulares** — sidebar, topbar, cards, tabelas e modais
- 🗂️ **Roteamento** — React Router v6 com rotas protegidas
- 📊 **Gráficos** — Recharts integrado e pronto para uso
- 🎭 **Animações** — Motion (Framer Motion) para transições fluidas
- 🧪 **Testes** — Vitest + Testing Library configurados
- 📦 **Estado global** — Zustand leve e sem boilerplate
- 🔗 **Data fetching** — TanStack Query com cache e loading states

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Estilização | Tailwind CSS + CSS Variables |
| Roteamento | React Router v6 |
| Estado | Zustand |
| Data Fetching | TanStack Query (React Query) |
| Animações | Motion (Framer Motion) |
| Gráficos | Recharts |
| Ícones | Lucide React |
| Formulários | React Hook Form + Zod |
| Testes | Vitest + Testing Library |
| Linting | ESLint + Prettier |

---

## 🚀 Começando

### Pré-requisitos

Certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) `>= 18.0.0`
- [npm](https://npmjs.com/) `>= 9.0.0` ou [pnpm](https://pnpm.io/) `>= 8.0.0`
- [Git](https://git-scm.com/)

### Instalação

**1. Clone o repositório**

```bash
git clone https://github.com/seu-usuario/dashboard.git
cd dashboard
```

**2. Instale as dependências**

```bash
# npm
npm install

# ou pnpm (recomendado)
pnpm install
```

**3. Configure as variáveis de ambiente**

```bash
cp .env.example .env.local
```

Edite o `.env.local` com suas configurações:

```env
VITE_APP_NAME=Dashboard
VITE_API_BASE_URL=https://sua-api.com
VITE_APP_VERSION=1.0.0
```

**4. Inicie o servidor de desenvolvimento**

```bash
npm run dev
# ou
pnpm dev
```

Acesse [http://localhost:5173](http://localhost:5173) no seu browser. ✅

---

## 📁 Estrutura do Projeto

```
dashboard/
├── public/
│   └── favicon.ico
│
├── src/
│   ├── assets/              # Imagens, fontes e arquivos estáticos
│   │
│   ├── components/          # Componentes reutilizáveis
│   │   ├── ui/              # Componentes base (Button, Input, Modal...)
│   │   ├── layout/          # Sidebar, Topbar, Footer
│   │   └── charts/          # Componentes de gráficos
│   │
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useTheme.ts
│   │   └── useLocalStorage.ts
│   │
│   ├── pages/               # Páginas da aplicação
│   │   ├── Dashboard/
│   │   ├── Tickets/
│   │   ├── Settings/
│   │   └── Login/
│   │
│   ├── routes/              # Configuração de rotas
│   │   ├── index.tsx
│   │   └── PrivateRoute.tsx
│   │
│   ├── services/            # Chamadas à API
│   │   ├── api.ts           # Instância do axios/fetch
│   │   └── endpoints/
│   │
│   ├── store/               # Estado global (Zustand)
│   │   ├── useAuthStore.ts
│   │   └── useUIStore.ts
│   │
│   ├── types/               # Tipos TypeScript globais
│   │   └── index.ts
│   │
│   ├── utils/               # Funções utilitárias
│   │   ├── format.ts
│   │   └── cn.ts            # Merge de classNames
│   │
│   ├── styles/
│   │   └── globals.css      # Variáveis CSS + reset
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── index.html
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia o servidor de desenvolvimento

# Build
npm run build        # Build de produção
npm run preview      # Preview do build de produção

# Qualidade de código
npm run lint         # Roda o ESLint
npm run lint:fix     # Corrige erros automaticamente
npm run format       # Formata com Prettier
npm run type-check   # Verifica tipos TypeScript

# Testes
npm run test         # Roda os testes
npm run test:ui      # Testes com interface visual
npm run test:cov     # Relatório de cobertura
```

---

## 🧩 Componentes Principais

### Layout

```tsx
import { AppLayout } from '@/components/layout/AppLayout'

export default function Page() {
  return (
    <AppLayout>
      {/* seu conteúdo aqui */}
    </AppLayout>
  )
}
```

### Cards de Estatística

```tsx
import { StatCard } from '@/components/ui/StatCard'

<StatCard
  title="Tickets Abertos"
  value={42}
  trend="+12%"
  trendUp={true}
  icon={<TicketIcon />}
/>
```

### Tabela de Dados

```tsx
import { DataTable } from '@/components/ui/DataTable'

<DataTable
  columns={columns}
  data={tickets}
  searchable
  pagination
/>
```

---

## 🔐 Autenticação

O projeto vem com a estrutura de autenticação pronta. Implemente seu provider em `src/services/auth.ts`:

```ts
// src/services/auth.ts
export async function signIn(email: string, password: string) {
  // integre com sua API aqui
}

export async function signOut() {
  // limpar sessão
}
```

Rotas protegidas são gerenciadas pelo `PrivateRoute`:

```tsx
<Route element={<PrivateRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/tickets" element={<Tickets />} />
</Route>
```

---

## 🎨 Customização do Tema

Edite as variáveis CSS em `src/styles/globals.css`:

```css
:root {
  --bg-base:      #0d0e11;
  --bg-surface:   #13151a;
  --accent:       #7c6ef7;
  --text-primary: #eceef2;
  /* ... */
}
```

E o `tailwind.config.ts` para adicionar cores customizadas ao Tailwind:

```ts
theme: {
  extend: {
    colors: {
      accent: 'var(--accent)',
      surface: 'var(--bg-surface)',
    }
  }
}
```

---

## 🚢 Deploy

### Vercel (recomendado)

```bash
npm install -g vercel
vercel --prod
```

### Netlify

```bash
npm run build
# arraste a pasta /dist para o Netlify
```

### Docker

```bash
docker build -t dashboard .
docker run -p 80:80 dashboard
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Veja como:

1. **Fork** o projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/nova-feature`)
3. **Commit** suas mudanças (`git commit -m 'feat: adiciona nova feature'`)
4. **Push** para a branch (`git push origin feature/nova-feature`)
5. Abra um **Pull Request**

Por favor, siga o padrão de commits [Conventional Commits](https://www.conventionalcommits.org/).

---

## 📄 Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais informações.

---

<div align="center">

Feito com 💜 por [**seu-usuario**](https://github.com/vetezindev)

⭐ Se esse projeto te ajudou, deixa uma estrela!

</div>
