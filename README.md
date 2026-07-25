# VELOURS — Website de Restaurante Fine Dining

Site para restaurante de alta gastronomia. **Dark-first**, hero animado, páginas de cardápio e experiências, com alternância de tema e de paleta de cor.

**Demo:** https://website-velours.vercel.app

---

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — hero animado e transições de seção
- **next-themes** — tema (dark-first) + provider de cor customizado
- **lucide-react** — ícones
- Deploy em **Vercel**

## O que o projeto demonstra

- Design **dark-first** com alternância de tema (`ThemeSwitcher`) e de paleta de cor (`color-provider`)
- Rotas dinâmicas de cardápio (`/cardapio/[slug]`) e experiências (`/experiencias/[slug]`)
- Composição narrativa por seções (Hero, Manifesto, Story, MenuHighlights, Experience, Awards, Reservations)
- Foco em reservas como conversão + botão flutuante de WhatsApp
- Layout responsivo com forte carga estética/editorial

## Estrutura

```
app/
  page.tsx                # home
  cardapio/[slug]/        # pratos (rota dinâmica)
  experiencias/[slug]/    # experiências (rota dinâmica)
components/
  providers/              # theme-provider, color-provider
  layout/                 # Navbar, Footer
  sections/               # Hero, Manifesto, Story, MenuHighlights, Experience, Awards, Reservations
  ThemeSwitcher.tsx
  WhatsAppFab.tsx
```

## Rodando localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

---

*Projeto de portfólio — desenvolvimento front-end com Next.js.*
