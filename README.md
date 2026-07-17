<<<<<<< HEAD
# Khulio Web — Landing Page

Estrutura organizada do projeto (antes era um único arquivo `.html`).

```
khulio-web/
├── index.html          → Marcação HTML (estrutura da página)
├── css/
│   └── style.css       → Estilos customizados (scrollbar, glass, reveal, glow)
├── js/
│   ├── tailwind.config.js  → Configuração do Tailwind (cores, fontes, dark mode)
│   └── main.js          → Lógica de tema (claro/escuro), menu mobile e scroll reveal
└── assets/
    └── images/          → Pasta reservada para imagens do projeto (vazia por enquanto)
```

## Como visualizar

Basta abrir o `index.html` no navegador — não precisa de servidor nem build,
pois o Tailwind é carregado via CDN.

Se quiser rodar com um servidor local (recomendado para evitar problemas de
cache/CORS ao trocar de arquivo):

```bash
cd khulio-web
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## O que mudou em relação ao arquivo original

- O `<style>` interno foi movido para `css/style.css`.
- O `tailwind.config` interno foi movido para `js/tailwind.config.js`.
- O `<script>` de interação (tema, menu mobile, scroll reveal) foi movido
  para `js/main.js`.
- O conteúdo HTML (navbar, hero, serviços, portfólio, sobre, CTA, footer)
  permanece 100% igual, só que agora só no `index.html`, sem CSS/JS inline.
=======
# Khulio
Landing page premium para estúdio de desenvolvimento web, com dark mode, animações de scroll e design responsivo. HTML + Tailwind CSS.
>>>>>>> f7cc7e4febf62f886696ed63364ec7589b4041b3
