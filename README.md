# Portfólio Pessoal — Luiz Augusto Lopes de Melo Junior

Site estático leve (HTML5, CSS3 e JavaScript puros, sem dependências de build) para apresentação profissional como desenvolvedor de software e portfólio dos projetos **CIBIPE**, **CAIS (OJC TRF5)**, **FAS**, **Mala e Conta** e **Automações PJe / Multi-IA**.

## Visualizar localmente

Opção 1 — Abrir diretamente o arquivo `index.html` no navegador.

Opção 2 — Servir localmente via Python:
```bash
cd "/home/augusto_lopes/Documentos/PORTFOLIO_AUGUSTO"
python3 -m http.server 8090 --bind 127.0.0.1
```
Depois acesse: `http://127.0.0.1:8090`

## Como personalizar

- **Links de contato (E-mail, GitHub, LinkedIn)** e **lista de projetos:** edite as constantes `CONTACTS` e `PROJECTS` no topo de `app.js`.
- **Textos de perfil e formação:** edite `index.html`.
- **Cores e temas (Claro/Escuro):** ajuste as variáveis CSS em `:root` e `[data-theme="dark"]` em `styles.css`.

## Publicação gratuita sugerida

Por ser 100% estático, basta enviar os arquivos (`index.html`, `styles.css`, `app.js`) para:
- **GitHub Pages**
- **Cloudflare Pages**
- **Netlify**
- Ou um bloco estático no **Caddy/Nginx** da sua VPS.
