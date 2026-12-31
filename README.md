# JM Bike — Site Oficial

Landing page moderna e interativa para a **JM Bike** (bicicletaria em Cuiabá – MT), focada em conversão direta pelo WhatsApp.

## ✨ Funcionalidades

- **Hero animado** com parallax, aurora verde, linhas de velocidade e status da loja em tempo real (fuso `America/Cuiaba`)
- **Quiz "Qual bike é pra você?"** em 3 etapas com barra de progresso, confete ao finalizar e mensagem pronta para o WhatsApp
- **Catálogo por categoria** (Bikes, Infantil, Peças, Capacetes e roupas, Manutenção) com link direto para o WhatsApp
- **Montador de orçamento de revisão** com seleção múltipla de serviços (chips) e prévia da mensagem
- **Aviso de revisão** no próprio orçamento, conforme a quantidade de sinais marcados
- **Dias fechados e aviso de feriado** configuráveis em `js/data.js` (`closedDates` e `holidayNotice`)
- **Informações da loja** (endereço com link para Google Maps, horários, WhatsApp e Instagram)
- **Efeitos modernos**: barra de progresso de scroll, spotlight que segue o mouse, tilt 3D, ripple click, shimmer nos CTAs, stagger reveal e suporte a `prefers-reduced-motion`

## 📁 Estrutura do Projeto

```text
site-jmbike/
├── index.html                 # Estrutura principal da página
├── README.md                  # Documentação do projeto
├── assets/
│   └── images/                # Imagens otimizadas da loja (.webp e .jpg)
│       ├── img-01.webp
│       ├── img-02.jpg
│       ├── img-03.jpg
│       ├── img-04.jpg
│       ├── img-05.jpg
│       ├── img-06.jpg
│       ├── img-07.webp
│       └── img-08.jpg
├── css/
│   ├── base.css               # Variáveis, reset, tipografia e botões
│   ├── sections.css           # Estilos de cada seção e layout
│   └── effects.css            # Animações, efeitos modernos e responsividade
└── js/
    ├── main.js                # Ponto de entrada (inicializa os componentes)
    ├── data.js                # Configurações, WhatsApp, textos e dados
    └── components/
        ├── status.js          # Letreiro (marquee) e badge aberta/fechada
        ├── quiz.js            # Lógica do quiz interativo
        ├── catalog.js         # Renderização dos cards de categoria
        ├── maintenance.js     # Orçamento de revisão e checklist de sinais
        └── effects.js         # Parallax, reveal, scroll bar, spotlight, tilt, ripple e confete
```

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Grid/Flexbox, keyframes, `backdrop-filter`, `prefers-reduced-motion`)
- JavaScript Vanilla (ES Modules)
- Google Fonts (`Archivo` e `Archivo Narrow`)

## 🚀 Como rodar localmente

Como o projeto utiliza **ES Modules** (`type="module"`), não abra o `index.html` diretamente via `file://`. Use um servidor local:

### Opção 1 — Python (mais rápida)
```bash
cd /home/layssa/site-jmbike
python3 -m http.server 8080
```
Depois acesse: `http://localhost:8080`

### Opção 2 — VS Code (Live Server)
1. Instale a extensão **Live Server**.
2. Clique com o botão direito em `index.html` → **Open with Live Server**.

### Opção 3 — Node.js (`npx serve`)
```bash
cd /home/layssa/site-jmbike
npx serve .
```

## ☁️ Como subir (deploy)

O site é 100% estático (não precisa de backend nem build). Você pode publicar gratuitamente em qualquer uma das opções abaixo:

### 1. GitHub + GitHub Pages
```bash
cd /home/layssa/site-jmbike
git init
git add .
git commit -m "chore: estrutura inicial do site JM Bike"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/site-jmbike.git
git push -u origin main
```
No repositório do GitHub: **Settings → Pages → Branch: `main` / `/ (root)` → Save**.

### 2. Vercel
```bash
npx vercel --prod
```
Ou conecte o repositório do GitHub em [vercel.com](https://vercel.com) (framework preset: **Other**, sem comando de build).

### 3. Netlify
- Arraste a pasta `site-jmbike` em [app.netlify.com/drop](https://app.netlify.com/drop), **ou**
- Conecte o repositório do GitHub em [netlify.com](https://netlify.com) (publish directory: `.`).

### 4. Hospedagem tradicional (cPanel / FTP)
Envie todos os arquivos e pastas (`index.html`, `assets/`, `css/`, `js/`) diretamente para a pasta `public_html` mantendo a mesma estrutura.

## ⚙️ Como personalizar

Todo o conteúdo dinâmico (número do WhatsApp, frases, perguntas do quiz, categorias, serviços e sinais de revisão) está centralizado em [`js/data.js`](js/data.js).

- **WhatsApp:** altere a constante `WA` em `js/data.js` e os links diretos em `index.html`.
- **Horários / fuso horário:** ajuste a função `initOpenStatus()` em `js/components/status.js` e a lista em `index.html`.
- **Cores e tema:** edite as variáveis CSS em `:root` no arquivo `css/base.css`.

## 📍 Informações da Loja

- **Endereço:** Av. 30, nº 99 — Jardim Industriário I, Cuiabá – MT (CEP 78098-666)
- **Horário:** Seg–Sex `7h30–11h30` e `13h30–17h30` | Sáb `7h30–12h00` | Dom fechado
- **WhatsApp:** (65) 99605-9919
- **Instagram:** [@jm_bike_cba](https://www.instagram.com/jm_bike_cba)
