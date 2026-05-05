# Utilinks

Utilinks é uma aplicação web criada com Next.js 15 e React 19 para centralizar links oficiais de serviços governamentais municipais, estaduais e federais, com foco em Açailândia, Maranhão.

## Descrição

O projeto reúne serviços e links oficiais em uma interface simples e responsiva. A página principal mostra um hero, estatísticas e destaques, enquanto a rota `/links` oferece busca e filtros por escopo.

## Tecnologias

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS v4
- Lucide React
- Yarn

## Como rodar

```bash
yarn install
yarn dev
```

Depois, abra [http://localhost:3000](http://localhost:3000).

Para rodar em produção:

```bash
yarn build
yarn start
```

## Estrutura do projeto

```
utilinks/
├── app/
│   ├── layout.tsx          # Layout raiz do Next.js
│   ├── globals.css         # Estilos globais e tokens de design
│   ├── page.tsx            # Página inicial (landing page)
│   └── links/
│       └── page.tsx        # Página com lista de serviços e filtros
├── components/
│   ├── Navbar.tsx          # Navbar responsiva
│   ├── Footer.tsx          # Rodapé do site
│   └── ServiceCard.tsx     # Cartões de serviço com links e sublinks
└── lib/
    ├── data.ts             # Dados estáticos dos serviços
    └── utils.ts            # Funções utilitárias
```

## Páginas disponíveis

| Rota      | Descrição |
|-----------|-----------|
| `/`       | Landing page com hero e estatísticas |
| `/links`  | Lista de serviços com busca e filtros |

## Conteúdo principal

Os serviços são definidos em `lib/data.ts` com o tipo `ServiceLink`.
Cada item contém:

- `name` — nome do serviço
- `scope` — municipal, estadual ou federal
- `category` — categoria do serviço
- `description` — descrição resumida
- `problem` — problema que o serviço resolve
- `mainUrl` — link principal
- `subLinks` — links adicionais
- `howToUse` — instruções opcionais de uso

A página de `/links` utiliza esses dados para:

- pesquisar por nome, categoria ou descrição
- filtrar por escopo
- listar resultados em cards interativos

## Personalização

Para adicionar ou editar serviços, altere `lib/data.ts`.

Exemplo de registro:

```ts
{
  id: "novo-servico",
  name: "Novo Serviço",
  scope: "municipal",
  category: "Serviços públicos municipais",
  description: "Descrição do serviço.",
  problem: "Problema que esse serviço resolve.",
  mainUrl: "https://example.com",
  subLinks: [
    { label: "Acesso rápido", url: "https://example.com/rapido" },
  ],
}
```

## Observações

- A aplicação usa o App Router do Next.js.
- A página `/links` é um componente cliente (`use client`) para habilitar a busca e filtros dinâmicos.
- O projeto usa alias `@/*` para importação de módulos via TypeScript.

---

Este README foi atualizado para refletir a estrutura real do projeto `utilinks`.