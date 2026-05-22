# Estúdio La Folha — Projeto para Pinegrow

## 📁 Estrutura

```
estudio-la-folha/
├── index.html          ← Português (versão padrão)
├── en.html             ← English
├── es.html             ← Español
├── css/
│   └── styles.css      ← CSS compartilhado entre as 3 versões
├── js/
│   └── scripts.js      ← JavaScript compartilhado
├── img/                ← Todas as imagens (47 arquivos)
│   ├── logo-la-folha.png
│   ├── hero-monstera.jpg
│   ├── sobre-arvore.jpg
│   ├── sobre-slide-1.jpg … sobre-slide-5.jpg
│   └── portfolio-01.jpg … portfolio-40.jpg
└── LEIA-ME.md          ← este arquivo
```

## 🔧 Como abrir no Pinegrow

1. Abra o Pinegrow.
2. **File → Open Project…** → selecione a pasta `estudio-la-folha/` (a pasta toda, não um HTML específico).
3. Pinegrow vai indexar tudo automaticamente:
   - Painel **Project**: mostra a árvore de arquivos completa.
   - Painel **Style**: lista todos os estilos do `css/styles.css`.
   - Painel **Assets**: mostra todas as imagens em `img/`.
4. Clique duplo em qualquer `.html` para editar visualmente.

## ✏️ Como editar

| Tarefa | Onde |
|---|---|
| Trocar uma foto do portfólio | Substitua o arquivo em `img/portfolio-NN.jpg` (mantém o mesmo nome) |
| Editar texto em PT | `index.html` |
| Editar texto em EN | `en.html` |
| Editar texto em ES | `es.html` |
| Mudar cores / fontes / layout | `css/styles.css` |
| Mudar contador, lightbox, animações | `js/scripts.js` |
| Adicionar nova página | Crie um HTML novo seguindo o padrão dos existentes |

## 🌐 Seletor de idioma

Funciona em todas as páginas. Os links entre os 3 idiomas são relativos:
- `index.html` ↔ `en.html` ↔ `es.html`

Se quiser renomear (por exemplo, para `/`, `/en/`, `/es/` em subpastas), faça find-and-replace nos 3 HTMLs:
- `index.html` → seu path PT
- `en.html` → seu path EN
- `es.html` → seu path ES

## 🖼️ Imagens — nomenclatura

| Arquivo | Onde aparece |
|---|---|
| `logo-la-folha.png` | Logo no menu e no rodapé |
| `hero-monstera.jpg` | Fundo do topo da home (folhas de Monstera) |
| `sobre-arvore.jpg` | Foto grande na seção "Sobre" |
| `sobre-slide-1.jpg` a `sobre-slide-5.jpg` | Slideshow lateral da seção "Sobre" |
| `portfolio-01.jpg` a `portfolio-40.jpg` | Galeria de projetos (página "Design Paisagístico") |

### Resoluções recomendadas para substituições

- **Hero / Sobre**: 1400 × 1400 px max, JPEG qualidade ~80
- **Portfólio**: 1400 × 1400 px max (orientação livre — retrato ou paisagem)
- **Logo**: PNG transparente, ~1200 × 480 px

## 📍 6 fotos faltando

Procure no HTML por `data-needs-photo="true"` — são 6 lugares onde coloquei placeholders verdes (folhas estilizadas) porque os arquivos originais (`../OneDrive/...`, etc.) não existem mais. Quando tiver as fotos reais:

1. Salve em `img/` com nome semântico (ex: `producao-estufa.jpg`, `shopping-interior.jpg`).
2. No HTML, troque o atributo `src="data:image/svg+xml;utf8,..."` pelo caminho da foto: `src="img/producao-estufa.jpg"`.
3. Remova o atributo `data-needs-photo="true"`.

Faça isso nos 3 HTMLs (PT, EN, ES) para manter consistência.

## 📤 Antes de publicar

1. Substituir as 6 fotos faltantes (acima).
2. No `<head>` dos 3 HTMLs: trocar `https://estudiolafolha.com.br/` pelo domínio real (em `canonical`, `og:url`, `og:image`, JSON-LD).
3. Criar `img/og-cover.jpg` 1200×630 e atualizar `og:image` para apontar para esse arquivo.
4. Configurar o `<form>` da página de contato com Formspree, Netlify Forms, ou similar (atualmente sem `action`).
5. Verificar no Pinegrow → **Preview in Browser** (Cmd/Ctrl + Shift + P) para conferir tudo.

## 📦 Tamanho do projeto

- **Total**: ~12 MB (de 46 MB que era a soma dos 3 arquivos monolíticos)
- **3 HTMLs**: ~88 KB cada (de 15 MB cada)
- **CSS**: 41 KB
- **JS**: 5,6 KB
- **Imagens**: 47 arquivos, ~11,5 MB no total

Carregamento muito mais rápido + cache eficiente (browser baixa as imagens e CSS uma vez só, mesmo navegando entre idiomas).
