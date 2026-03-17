# TechBlog

Blog técnico moderno com editor integrado e deploy no GitHub Pages.

## 🚀 Como publicar posts para leitores

O fluxo é simples: você escreve localmente → exporta o JSON → faz push no GitHub → leitores acessam pelo GitHub Pages.

### 1. Configurar o GitHub Pages (uma vez só)

1. Crie um repositório no GitHub (ex: `techblog`)
2. Faça o upload de todos os arquivos do projeto
3. Vá em **Settings → Pages**
4. Em **Source**, selecione `Deploy from a branch`
5. Escolha a branch `main` e pasta `/ (root)`
6. Clique em **Save**
7. Seu blog estará em: `https://seuusuario.github.io/techblog`

### 2. Fluxo para publicar um novo post

```
1. Abra index.html localmente no navegador
2. Clique em "Novo Post" e escreva seu artigo
3. Clique em "Publicar Post"
4. Vá em admin.html → clique em "⬇ Exportar JSON"
5. Substitua o arquivo posts.json na pasta do projeto
6. Faça commit e push no GitHub
```

```bash
git add posts.json
git commit -m "novo post: título do artigo"
git push
```

Pronto! Em segundos o GitHub Pages atualiza e seus leitores já veem o novo post.

### 3. Importar posts em outro computador

Se quiser editar em outra máquina:
1. Abra `admin.html`
2. Clique em **⬆ Importar JSON** e selecione o `posts.json`
3. Os posts são carregados no localStorage para edição

## 📂 Estrutura

```
blog-tecnico/
├── index.html       # Página principal
├── post.html        # Visualização de post
├── admin.html       # Editor de posts
├── posts.json       # Posts publicados (versionado no Git)
├── css/
│   └── styles.css
└── js/
    ├── app.js       # Lógica da home
    ├── admin.js     # Lógica do editor
    └── markdown.js  # Parser Markdown
```

## 🛠️ Tecnologias

- HTML5, CSS3, JavaScript Vanilla
- LocalStorage (edição local)
- GitHub Pages (hospedagem gratuita)
