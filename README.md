# 🎬 Catálogo de Filmes — API REST + Front-End

Aplicação full-stack desenvolvida durante o **Bootcamp 1000DEVs** (SoulCode Academy, Johnson & Johnson e Hospital Israelita Albert Einstein). O sistema permite cadastrar, listar, editar, excluir e ordenar filmes e avaliações em tempo real.

## 🚀 Tecnologias Utilizadas
- **Back-end:** Node.js, Express e TypeScript
- **Front-end:** HTML5, CSS3 e TypeScript (Fetch API)

## ⚙️ Como rodar o projeto localmente

```bash
# 1. Clone o repositório
git clone https://github.com/RobsonFerreiraSilva/catalogo-filmes.git
https://github.com/RobsonFerreiraSilva/catalogo-filmes.git

# 2. Entre na pasta e instale as dependências
cd catalogo-filmes
npm install

# 3. Compile o servidor e o front-end
npx tsc
npx tsc api.ts --target es2022 --module es2022 --ignoreConfig

# 4. Inicie o servidor
node server.js
```