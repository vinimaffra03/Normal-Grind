📝 Task List – To-Do List com Autenticação

Aplicação web de lista de tarefas (To-Do List) com sistema de login e cadastro de usuários, onde cada usuário possui suas próprias tarefas armazenadas de forma segura e individual.

🚀 Funcionalidades

🔐 Autenticação de usuários

Cadastro e login

Sessões seguras

👤 Tarefas por usuário

Cada usuário visualiza apenas suas próprias tarefas

✅ Gerenciamento de tarefas

Criar tarefas

Marcar como concluídas

Excluir tarefas

💾 Persistência de dados

As tarefas ficam salvas mesmo após logout

📱 Interface responsiva

Funciona em desktop e mobile

🛠️ Tecnologias Utilizadas
Front-end

HTML5

CSS3

JavaScript

(Opcional: React, Bootstrap, etc.)

Back-end

Node.js

Express.js

Banco de Dados

MongoDB

Mongoose

Autenticação

JWT (JSON Web Token)

Bcrypt para hash de senhas

📂 Estrutura do Projeto (exemplo)
/frontend
  ├── index.html
  ├── login.html
  ├── styles.css
  └── script.js

/backend
  ├── controllers
  ├── models
  ├── routes
  ├── middleware
  └── server.js

🔧 Como Executar o Projeto
1️⃣ Clone o repositório
git clone https://github.com/seu-usuario/task-list.git

2️⃣ Instale as dependências
npm install

3️⃣ Configure as variáveis de ambiente

Crie um arquivo .env:

MONGO_URI=sua_string_de_conexao
JWT_SECRET=sua_chave_secreta

4️⃣ Inicie o servidor
npm start


A aplicação estará disponível em:

http://localhost:3000

🔐 Segurança

Senhas armazenadas com hash

Rotas protegidas por autenticação

Cada tarefa vinculada ao ID do usuário autenticado

🎯 Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de praticar autenticação, CRUD, integração front-end/back-end e persistência de dados, sendo ideal para compor um portfólio de desenvolvedor.

📌 Melhorias Futuras

✏️ Editar tarefas

🔍 Filtro por status (pendente/concluída)

📅 Datas e prioridades

🌙 Modo escuro

🔔 Notificações

👨‍💻 Autor

Vinícius Mafra
Estudante de Análise e Desenvolvimento de Sistemas
Focado em JavaScript, React e desenvolvimento web
