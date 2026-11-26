````md
# PageSky — Gestão de Tarefas e Produtividade

## 1. Identificação do Projeto

* **Nome do Projeto:** PageSky

* **Descrição da Aplicação:** Aplicação web moderna desenvolvida em React para gerenciamento de tarefas pessoais e acompanhamento de produtividade, oferecendo uma interface responsiva, organizada e intuitiva.

* **Objetivo da Aplicação:** Ajudar usuários a organizar suas tarefas, prioridades e prazos de forma simples e eficiente.

* **Autor:** Kennedy Khaynã

* **Contexto:** Projeto desenvolvido como parte do curso de Desenvolvimento Full Stack — SENAC.

---

## 2. Tecnologias Utilizadas

O projeto utiliza as seguintes tecnologias:

* **React:** Biblioteca utilizada para construção da interface.
* **Vite:** Ferramenta utilizada para desenvolvimento e build da aplicação.
* **React Router DOM:** Gerenciamento das rotas e navegação da aplicação.
* **React Hook Form:** Gerenciamento dos formulários.
* **Zod:** Validação dos dados dos formulários.
* **@hookform/resolvers:** Integração entre React Hook Form e Zod.
* **Lucide React:** Biblioteca de ícones.
* **Fontsource:** Gerenciamento das fontes utilizadas na aplicação.
* **CSS Modules:** Organização e isolamento dos estilos dos componentes.
* **Design Tokens:** Variáveis CSS utilizadas para centralizar cores, espaçamentos, bordas e demais propriedades visuais.
* **LocalStorage:** Utilizado para persistência local das informações da aplicação.

---

## 3. Funcionalidades Principais

### Sistema de Autenticação

* Login de usuários.
* Cadastro de novos usuários.
* Recuperação de senha.
* Validação dos campos dos formulários.
* Validação dos termos de uso.
* Persistência da sessão utilizando `localStorage`.
* Proteção das rotas privadas.

### Gerenciamento de Tarefas

* Criação de tarefas.
* Edição de tarefas.
* Exclusão de tarefas.
* Conclusão e reabertura de tarefas.
* Definição de prioridades.
* Definição de prazos.
* Busca por texto.
* Filtros por status.
* Filtros por prioridade.
* Ordenação das tarefas.

As prioridades disponíveis são:

* `baixa`
* `media`
* `alta`
* `urgente`

### Dashboard

O Dashboard apresenta informações resumidas sobre a produtividade do usuário através de cartões estatísticos.

São apresentados indicadores como:

* Total de tarefas.
* Tarefas pendentes.
* Tarefas concluídas.
* Tarefas atrasadas.

### Analytics

A página de Analytics apresenta informações relacionadas à produtividade do usuário, incluindo:

* Taxa de conclusão.
* Tarefas concluídas nos últimos 7 dias.
* Histórico de tarefas.
* Distribuição das tarefas por prioridade.
* Gráficos e indicadores visuais.

---

## 4. Páginas da Aplicação

As principais páginas da aplicação são:

* **LandingPage (`/`):** Página inicial de apresentação do PageSky.

* **LoginPage (`/login`):** Página de autenticação do usuário.

* **RegisterPage (`/cadastro`):** Página de criação de uma nova conta.

* **RecuperarSenhaPage (`/recuperar-senha`):** Página de recuperação de senha.

* **About (`/sobre`):** Página com informações sobre o projeto.

* **DashboardPage (`/dashboard`):** Painel principal do usuário autenticado.

* **TasksPage (`/tasks`):** Página de gerenciamento de tarefas.

* **AnalyticsPage (`/analytics`):** Página de métricas e indicadores de produtividade.

* **NotFoundPage (`*`):** Página apresentada quando uma rota não é encontrada.

---

## 5. Componentes da Aplicação

Os principais componentes utilizados na aplicação são:

* **`AuthenticatedLayout.jsx`:** Layout utilizado pelas páginas privadas.

* **`Badge.jsx`:** Componente para apresentação de etiquetas e estados.

* **`Button.jsx`:** Botão reutilizável com diferentes variantes.

* **`Card.jsx`:** Componente base para criação de cards.

* **`EmptyState.jsx`:** Apresentação de estados vazios.

* **`Header.jsx`:** Cabeçalho das páginas públicas.

* **`Input.jsx`:** Campo de entrada reutilizável.

* **`LandingBenefits.jsx`:** Seção de benefícios da Landing Page.

* **`LandingCTA.jsx`:** Seção de chamada para ação.

* **`LandingFeatures.jsx`:** Seção de funcionalidades.

* **`LandingFooter.jsx`:** Rodapé da aplicação.

* **`LandingHero.jsx`:** Seção principal da Landing Page.

* **`LoginForm.jsx`:** Formulário de login.

* **`Modal.jsx`:** Componente de janela modal.

* **`PageStateBoundary.jsx`:** Gerenciamento de carregamento, erros e estados vazios.

* **`PriorityBadge.jsx`:** Representação visual da prioridade das tarefas.

* **`PublicLayout.jsx`:** Layout das páginas públicas.

* **`RecuperarSenhaForm.jsx`:** Formulário de recuperação de senha.

* **`RegisterForm.jsx`:** Formulário de cadastro.

* **`RouteErrorBoundary.jsx`:** Tratamento de erros das rotas.

* **`Select.jsx`:** Campo de seleção reutilizável.

* **`SideBar.jsx`:** Menu de navegação lateral.

* **`StatCard.jsx`:** Card para apresentação de estatísticas.

* **`TaskCard.jsx`:** Card individual de uma tarefa.

* **`TaskFilters.jsx`:** Filtros, busca e ordenação das tarefas.

* **`TaskForm.jsx`:** Formulário de criação e edição de tarefas.

* **`TaskList.jsx`:** Lista de tarefas.

* **`TermosDeUsoModal.jsx`:** Modal dos termos de uso.

---

## 6. Estrutura do Projeto

```text
src/

├── assets/              # Recursos gráficos estáticos
├── components/          # Componentes reutilizáveis
├── context/             # Contextos e gerenciamento de estado global
├── hooks/               # Hooks personalizados
├── pages/               # Páginas da aplicação
├── routes/              # Configuração das rotas
├── services/            # Serviços e persistência
├── styles/              # Design Tokens e CSS Modules
└── utils/               # Funções utilitárias
````

---

## 7. Design System

O PageSky utiliza um Design System próprio para manter uma identidade visual consistente em toda a aplicação.

A interface utiliza principalmente uma paleta baseada em azul, azul-marinho, azul-claro, ciano e branco.

### Paleta de cores

```css
:root {
  --background: #D3F9FF;
  --background-app: #F3F4F7;

  --surface: #245175;
  --surface-raised: #FFFFFF;
  --surface-navigation: #F0FDFF;
  --surface-input: #E6E6E6;

  --primary: #245175;
  --primary-light: #C8EFFF;
  --primary-action: #6F96D9;
  --primary-dark: #1E4868;

  --secondary: #A4C3D2;
  --secondary-light: #C8EFFF;
  --secondary-muted: #E3F7FC;
  --secondary-dark: #1E4868;

  --icon-background: #D3F9FF;
  --icon-color: #1E4868;

  --on-surface: #245175;
  --on-surface-strong: #1E4868;
  --on-surface-muted: #6F96D9;
  --on-primary: #FFFFFF;
  --on-secondary: #1E4868;

  --outline: #A4C3D2;

  --accent: #6F96D9;

  --text-heading: var(--on-surface-strong);
  --text-body: var(--on-surface);
  --text-muted: var(--on-surface-muted);
  --text-inverse: var(--on-primary);
  --text-card-title: #FFFFFF;
  --text-card-body: #C8EFFF;
  --text-link: var(--primary-dark);
  --text-link-hover: var(--primary-action);

  --surface-page: var(--background);
  --surface-card: var(--surface);
  --surface-sunken: var(--background-app);
  --surface-sidebar: var(--surface-navigation);
  --surface-field: var(--surface-input);

  --border-subtle: #E3F7FC;
  --border-default: var(--outline);
  --border-strong: #6F96D9;

  --accent-primary: var(--primary-action);
  --accent-primary-hover: var(--primary-dark);
  --accent-secondary: var(--secondary);
  --accent-secondary-hover: var(--secondary-dark);

  --focus-ring: var(--primary-action);
}
```

### Principais cores

| Cor              | Código    | Utilização                                  |
| ---------------- | --------- | ------------------------------------------- |
| Azul principal   | `#245175` | Cards, superfícies e elementos principais   |
| Azul escuro      | `#1E4868` | Títulos, textos e ícones                    |
| Azul de ação     | `#6F96D9` | Botões, links e elementos interativos       |
| Ciano claro      | `#D3F9FF` | Fundo principal                             |
| Azul claro       | `#C8EFFF` | Destaques e elementos auxiliares            |
| Azul acinzentado | `#A4C3D2` | Bordas e divisores                          |
| Branco           | `#FFFFFF` | Cards, campos e textos sobre fundos escuros |

---

## 8. Tipografia

A aplicação utiliza fontes através do Fontsource.

A tipografia foi organizada para proporcionar:

* Boa legibilidade.
* Hierarquia visual.
* Consistência entre as páginas.
* Facilidade de leitura.
* Melhor organização das informações.

Os diferentes pesos e tamanhos são utilizados para diferenciar títulos, subtítulos, textos, labels e informações auxiliares.

---

## 9. Rotas da Aplicação

| Rota               | Página             | Acesso      |
| ------------------ | ------------------ | ----------- |
| `/`                | LandingPage        | Público     |
| `/login`           | LoginPage          | Público     |
| `/cadastro`        | RegisterPage       | Público     |
| `/recuperar-senha` | RecuperarSenhaPage | Público     |
| `/sobre`           | About              | Público     |
| `/dashboard`       | DashboardPage      | Autenticado |
| `/tasks`           | TasksPage          | Autenticado |
| `/analytics`       | AnalyticsPage      | Autenticado |
| `*`                | NotFoundPage       | Público     |

As rotas privadas são protegidas pelo sistema de autenticação.

---

## 10. Validação e Tratamento de Erros

Os formulários utilizam React Hook Form juntamente com Zod para validação dos dados.

A aplicação possui validações para:

* Campos obrigatórios.
* E-mail.
* Senha.
* Título das tarefas.
* Prioridade.
* Dados enviados pelos formulários.

As mensagens de erro são apresentadas próximas aos campos correspondentes.

O projeto também possui componentes específicos para tratamento de estados e erros:

* `PageStateBoundary`
* `RouteErrorBoundary`

Esses componentes auxiliam no tratamento de:

* Carregamento.
* Erros.
* Estados vazios.
* Erros relacionados às rotas.

---

## 11. Autenticação e Persistência

O gerenciamento da autenticação é centralizado através do `AuthContext`.

A aplicação utiliza `localStorage` para persistência das informações utilizadas pela aplicação.

As páginas privadas são protegidas para impedir o acesso de usuários não autenticados.

A arquitetura atual permite executar o projeto localmente sem a necessidade de configurar um banco de dados externo.

---

## 3.7 Instalação e execução

Para executar o PageSky em outro computador, é necessário instalar os pré-requisitos, baixar o projeto e instalar suas dependências.

### Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

* Node.js;
* npm;
* Git.

### 1. Clonar o repositório

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
```

Entre na pasta do projeto:

```bash
cd PageSky
```

### 2. Instalar as dependências

Execute:

```bash
npm install
```

O comando instala automaticamente todas as dependências declaradas no `package.json`.

A pasta `node_modules` **não deve ser enviada para o repositório**.

Ela é criada automaticamente no computador através do comando:

```bash
npm install
```

### 3. Configurações necessárias

As dependências utilizadas pela aplicação são instaladas automaticamente através do `package.json`.

Entre as principais tecnologias utilizadas estão:

* React;
* Vite;
* React Router DOM;
* React Hook Form;
* Zod;
* @hookform/resolvers;
* Lucide React;
* Fontsource.

A aplicação utiliza `localStorage` para persistência local das informações.

### 4. Executar o projeto

Após instalar as dependências, execute:

```bash
npm run dev
```

O Vite iniciará o servidor de desenvolvimento e exibirá no terminal o endereço para acessar a aplicação.

Normalmente:

```text
http://localhost:5173
```

### 5. Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar o build localmente:

```bash
npm run preview
```

### Resumo

```bash
git clone <URL_DO_REPOSITORIO>
cd PageSky
npm install
npm run dev
```

Depois, abra no navegador o endereço informado pelo Vite.

---

## 3.8 Responsividade

O PageSky foi desenvolvido utilizando uma abordagem responsiva para permitir a utilização da aplicação em diferentes tamanhos de tela.

Foram considerados principalmente:

* Computadores desktop;
* Notebooks;
* Tablets;
* Smartphones.

A responsividade foi implementada através de CSS e media queries.

### Adaptações para telas menores

Em telas maiores, a interface utiliza melhor o espaço horizontal, permitindo:

* Cards organizados em múltiplas colunas;
* Estatísticas lado a lado;
* Formulários com múltiplas colunas;
* Navegação lateral;
* Gráficos e indicadores organizados horizontalmente.

Em telas menores, os elementos são reorganizados para melhorar a experiência de uso.

Entre as adaptações estão:

* Redução do número de colunas;
* Cards organizados verticalmente;
* Formulários reorganizados em uma coluna;
* Botões adaptados à largura disponível;
* Ajuste dos espaçamentos;
* Adaptação da navegação;
* Prevenção de overflow horizontal.

Um exemplo utilizado no formulário de tarefas:

```css
@media (max-width: 640px) {
  .linha {
    grid-template-columns: 1fr;
  }

  .acoes {
    justify-content: stretch;
  }

  .acoes button {
    width: 100%;
  }
}
```

Dessa forma, os principais fluxos do PageSky permanecem utilizáveis em desktops, tablets e smartphones.

---

## 3.9 Decisões de design

As decisões de design do PageSky foram tomadas com foco em organização, clareza, consistência visual e facilidade de uso.

### Identidade visual

A identidade visual utiliza uma paleta baseada principalmente em:

* Azul;
* Azul-marinho;
* Azul-claro;
* Ciano;
* Branco.

As principais cores utilizadas são:

```text
#245175 — Azul principal
#1E4868 — Azul escuro
#6F96D9 — Azul de ação
#D3F9FF — Ciano claro
#C8EFFF — Azul claro
#A4C3D2 — Azul acinzentado
#FFFFFF — Branco
```

A paleta foi aplicada nas páginas públicas e privadas para manter uma identidade visual única em toda a aplicação.

### Design System

Foram utilizados Design Tokens através de variáveis CSS para centralizar:

* Cores;
* Espaçamentos;
* Bordas;
* Raios de borda;
* Tipografia;
* Estados de foco;
* Superfícies;
* Elementos interativos.

Essa decisão facilita a manutenção da interface e permite alterações visuais de maneira consistente.

### Componentização visual

Componentes reutilizáveis como:

* `Button`;
* `Card`;
* `Input`;
* `Select`;
* `Modal`;
* `TaskCard`;
* `TaskForm`;
* `TaskList`;
* `TaskFilters`;
* `StatCard`;

foram utilizados para manter padrões visuais entre diferentes partes da aplicação.

### Cards

Os cards foram utilizados para agrupar informações relacionadas e facilitar a leitura.

A interface utiliza cards para:

* Estatísticas;
* Tarefas;
* Formulários;
* Informações de produtividade;
* Conteúdos das páginas.

Foram utilizados cantos arredondados, espaçamentos consistentes e bordas suaves para manter a identidade visual.

### Botões

Os botões utilizam a cor de ação principal para destacar as ações importantes.

Também foram definidos estados visuais para interação, como:

* Hover;
* Focus;
* Disabled.

### Formulários

Os formulários foram desenvolvidos buscando manter os campos organizados e fáceis de compreender.

Os campos possuem:

* Labels;
* Placeholders;
* Estados de foco;
* Estados de erro;
* Mensagens de validação.

A validação utiliza React Hook Form e Zod.

### Hierarquia visual

A hierarquia visual utiliza diferentes tamanhos, pesos e cores para diferenciar:

* Títulos;
* Subtítulos;
* Textos principais;
* Textos auxiliares;
* Informações importantes;
* Ações.

Essa organização facilita a leitura e a identificação das informações mais relevantes.

### Experiência do usuário

As decisões de design consideraram:

* Facilidade de navegação;
* Clareza das informações;
* Organização das tarefas;
* Identificação das prioridades;
* Visualização da produtividade;
* Feedback visual das ações;
* Responsividade;
* Consistência entre páginas;
* Acessibilidade.

---

## 12. Fluxo Principal da Aplicação

O fluxo principal do PageSky pode ser representado da seguinte forma:

```text
Landing Page
     │
     ├── Login
     │     │
     │     └── Dashboard
     │
     └── Cadastro
           │
           └── Dashboard
                  │
                  ├── Tarefas
                  │    ├── Criar
                  │    ├── Editar
                  │    ├── Concluir
                  │    └── Excluir
                  │
                  └── Analytics
```

O usuário inicialmente acessa as páginas públicas.

Após realizar a autenticação, pode acessar as áreas privadas da aplicação.

---

## 13. Principais Decisões de Desenvolvimento

### React + Vite

React foi utilizado para construção da interface e Vite foi utilizado como ferramenta de desenvolvimento e build.

### Componentização

A aplicação foi dividida em componentes reutilizáveis para reduzir duplicação de código e facilitar a manutenção.

### CSS Modules

CSS Modules foram utilizados para manter os estilos isolados por componente e página.

### Design Tokens

As propriedades visuais foram centralizadas em variáveis CSS para manter a identidade visual consistente.

### React Router

O React Router foi utilizado para gerenciamento das rotas e navegação da aplicação.

### AuthContext

O `AuthContext` foi utilizado para centralizar o estado de autenticação.

### React Hook Form + Zod

React Hook Form foi utilizado para gerenciamento dos formulários e Zod para validação dos dados.

### Separação de responsabilidades

A estrutura do projeto separa:

```text
components/ → Componentes reutilizáveis
context/    → Estado global
hooks/      → Lógica reutilizável
pages/      → Páginas
routes/     → Rotas
services/   → Serviços e persistência
styles/     → Estilos e Design System
utils/      → Funções auxiliares
```

Essa organização facilita a manutenção e evolução do projeto.

---

## 14. Acessibilidade

Foram utilizados recursos para melhorar a acessibilidade da aplicação, incluindo:

* HTML semântico;
* Associação entre `label` e campos de formulário;
* `aria-invalid` para campos inválidos;
* `role="alert"` para mensagens importantes;
* Estados de foco;
* Botões semanticamente adequados;
* Links semanticamente adequados;
* Contraste entre texto e fundo;
* Organização hierárquica dos conteúdos.

---

## 15. Considerações Finais

O PageSky é uma aplicação web desenvolvida para gerenciamento de tarefas e acompanhamento de produtividade.

O projeto utiliza React, Vite, React Router DOM, React Hook Form, Zod, Lucide React, Fontsource e CSS Modules.

A aplicação possui funcionalidades de:

* Autenticação;
* Cadastro;
* Recuperação de senha;
* Criação de tarefas;
* Edição de tarefas;
* Exclusão de tarefas;
* Conclusão de tarefas;
* Filtros;
* Prioridades;
* Prazos;
* Dashboard;
* Analytics.

O projeto foi estruturado com componentes reutilizáveis, hooks, contextos, páginas, serviços, rotas, Design Tokens e CSS Modules.

A identidade visual foi desenvolvida utilizando principalmente tons de azul, azul-marinho, azul-claro, ciano e branco.

O desenvolvimento também considerou responsividade, acessibilidade, organização do código, experiência do usuário e facilidade de manutenção.

---