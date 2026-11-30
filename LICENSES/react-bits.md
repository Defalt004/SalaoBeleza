# React Bits

Componentes copiados de [React Bits](https://reactbits.dev) (repositório `DavidHDev/react-bits`, branch `main`, baixados em 30/11/2026), licença **MIT + Commons Clause** (Copyright (c) 2026 David Haz): uso permitido como parte do site; os componentes em si não podem ser vendidos nem redistribuídos isoladamente.

| Componente | Origem | Modificações |
|---|---|---|
| LogoLoop (`src/components/reactbits/LogoLoop.jsx`, `.css`) | `src/content/Animations/LogoLoop/` (variante JS + CSS) | import do CSS movido para `pages/_app.jsx`; rótulo padrão em português |
| PeekRating (`src/components/reactbits/PeekRating.jsx`, `.css`) | `src/content/Micro/PeekRating/` (variante JS + CSS) | ícone do Hugeicons trocado por estrela SVG própria (sem dependência); rótulos acessíveis em português; reserva de `outline` sem `color-mix`; import do CSS movido para `pages/_app.jsx` |
