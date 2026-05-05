# Utilinks

SaaS de links para serviços governamentais de Açailândia, Maranhão.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (ícones)
- **Yarn** (gerenciador de pacotes)

## Como rodar

```bash
# Instalar dependências
yarn install

# Servidor de desenvolvimento
yarn dev

# Build para produção
yarn build
yarn start
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

```
utilinks/
├── app/
│   ├── layout.tsx          # Layout raiz
│   ├── globals.css         # CSS global + tokens de design
│   ├── page.tsx            # Landing page
│   ├── links/
│   │   └── page.tsx        # Página de todos os serviços (com busca e filtros)
│   ├── plans/
│   │   └── page.tsx        # Página de planos
│   └── dashboard/
│       └── page.tsx        # Dashboard do usuário (mock)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ServiceCard.tsx
└── lib/
    ├── data.ts             # Todos os dados mockados (16 serviços)
    └── utils.ts            # Utilitário cn()
```

## Páginas

| Rota         | Descrição                                      |
|--------------|------------------------------------------------|
| `/`          | Landing page com hero, stats, features e CTA   |
| `/links`     | Lista completa com busca e filtro por escopo    |
| `/plans`     | Página de planos (Gratuito / Cidadão / Prefeitura) |
| `/dashboard` | Painel do usuário com favoritos e toggle de view |

## Dados

Todos os dados estão em `lib/data.ts`. Para adicionar um novo serviço, basta inserir um novo objeto no array `services` seguindo o tipo `ServiceLink`.

## Próximos passos sugeridos

- [ ] Autenticação com NextAuth.js
- [ ] Banco de dados (Supabase / Prisma + PostgreSQL)
- [ ] Favoritos persistentes por usuário
- [ ] Notificações de novos serviços
- [ ] Painel admin para curadoria de links
- [ ] Deploy na Vercel
