# 🌴 VCIU — Sistema de Matrículas 🦩

> [!NOTE]
> Portal de matrículas da **Vice City International University**, uma universidade fictícia de Vice City, Leonida.
> Alunos escolhem disciplinas, professores consultam suas turmas e a secretaria organiza o semestre, com as regras de vagas, períodos e cobrança aplicadas pelo sistema.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este projeto foi desenvolvido no <b>Laboratório 03</b> da disciplina <b>Desenvolvimento e Integração de Aplicações Web (DIAW)</b> do curso de Engenharia de Software da <b>PUC Minas</b>. O objetivo é informatizar o processo de matrículas de uma universidade: a secretaria gera o currículo de cada semestre, os alunos se matriculam em <i>4 disciplinas de 1ª opção e até 2 alternativas</i> dentro de um período definido, cada disciplina precisa de <i>no mínimo 3 e no máximo 60 alunos</i>, e o sistema de cobranças é notificado a cada matrícula. Para dar identidade ao trabalho, o sistema é apresentado como o portal acadêmico da <b>VCIU</b>, uma instituição fictícia com estética de portal universitário dos anos 2010 e clima tropical Art Déco.
      </div>
    </td>
    <td>
      <div>
        <img src="docs/design/logo/vciu-shield.svg" alt="Escudo da VCIU" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-F17E75?style=for-the-badge)
![Entrega](https://img.shields.io/badge/Entrega_1-Modelo_de_Análise-36A6A0?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-25-152A40?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.x-152A40?style=for-the-badge&logo=springboot&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-3.9-152A40?style=for-the-badge&logo=apachemaven&logoColor=white)
![React](https://img.shields.io/badge/React-152A40?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-152A40?style=for-the-badge&logo=vite&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-152A40?style=for-the-badge&logo=mongodb&logoColor=white)

| Entrega | Conteúdo | Status |
| :--- | :--- | :---: |
| 1. Modelo de Análise | Diagrama de casos de uso + histórias de usuário | ✅ v1 |
| 2. Projeto Estrutural | Diagrama de classes + projeto Spring Boot com classes, atributos e stubs | ⏳ |
| 3. Autenticação | Login de alunos, professores e secretaria com validação de senha | ⏳ |
| 4. Protótipo | Funcionalidades principais em React + Vite com persistência no MongoDB Atlas | ⏳ |
| 5. Correção dos diagramas | Ajustes conforme feedback em aula | ⏳ |

---

## 📚 Índice
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Modelo de Análise](#-modelo-de-análise)
  - [Atores](#atores)
  - [Diagrama de Casos de Uso](#diagrama-de-casos-de-uso)
  - [Casos de Uso](#casos-de-uso)
  - [Histórias de Usuário](#histórias-de-usuário)
- [Regras de Negócio](#-regras-de-negócio)
- [Premissas e Decisões](#-premissas-e-decisões)
- [Glossário](#-glossário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 📝 Sobre o Projeto

Uma universidade pretende informatizar seu sistema de matrículas. Hoje, a secretaria monta o currículo de cada semestre e mantém as informações de disciplinas, professores e alunos; o sistema precisa permitir que:

- **alunos** se matriculem e cancelem matrículas durante o período de matrículas;
- **professores** consultem quais alunos estão matriculados em cada disciplina;
- **a secretaria** organize cursos, disciplinas, professores, alunos e períodos;
- **o sistema de cobranças** seja avisado das matrículas para cobrar o aluno pelo semestre.

**Contexto:** trabalho acadêmico (LAB03 · DIAW · PUC Minas), avaliado pela adequação aos requisitos, pelo alinhamento entre modelos UML e código e pela atualização dos modelos ao longo do projeto.

**Ambientação:** o sistema é o portal da *Vice City International University (VCIU)*, fundada em 1987 em Ocean Beach, Vice City. O portal foi criado em 2005 e redesenhado em 2012; continua com cara de 2012, mas funciona como software moderno. A interface é em inglês, com o humor satírico de uma universidade de Vice City nas notícias e anúncios. Mensagens do sistema, regras e valores são sempre claros e sérios.

> [!IMPORTANT]
> A VCIU é uma instituição fictícia. Vice City e Leonida aparecem apenas como cenário. Este projeto não tem relação com a Rockstar Games e não utiliza marcas, logotipos ou recursos dela.

---

## ✨ Funcionalidades Principais

- 🔐 **Login por perfil:** alunos, professores e secretaria entram com usuário e senha e veem apenas suas funções.
- 📋 **Catálogo de disciplinas:** disciplinas do semestre com professor, créditos, horário e vagas ocupadas.
- 🎓 **Matrícula 4 + 2:** escolha de 4 disciplinas de 1ª opção e até 2 alternativas, dentro do período de matrículas.
- ❌ **Cancelamento:** cancelamento de matrícula durante o período, liberando a vaga.
- 👩‍🏫 **Lista de alunos:** professores consultam os alunos matriculados nas suas disciplinas.
- 🗂️ **Gestão acadêmica:** a secretaria mantém cursos, disciplinas, professores e alunos e gera o currículo do semestre.
- 📅 **Períodos de matrícula:** abertura e encerramento pela secretaria, com ativação ou cancelamento automático das disciplinas.
- 💵 **Integração com cobranças:** notificação ao sistema de cobranças quando o aluno confirma a matrícula.

---

## 🔎 Modelo de Análise

### Atores

| Ator | Descrição |
| :--- | :--- |
| **Usuário** | Ator abstrato que representa qualquer pessoa com login no sistema. |
| **Aluno** | Consulta disciplinas, matricula-se, cancela matrículas e acompanha suas matrículas. |
| **Professor** | Consulta os alunos matriculados nas disciplinas que leciona. |
| **Secretaria** | Gera o currículo do semestre, mantém o cadastro acadêmico e controla o período de matrículas. |
| **Sistema de Cobranças** | Sistema externo notificado após a matrícula para cobrar o aluno pelas disciplinas do semestre. |

### Diagrama de Casos de Uso

<p align="center">
  <img src="docs/uml/v1/casos-de-uso.svg" alt="Diagrama de Casos de Uso do Sistema de Matrículas" width="760px"/>
</p>

Fonte em PlantUML: [`docs/uml/v1/casos-de-uso.puml`](docs/uml/v1/casos-de-uso.puml)

### Casos de Uso

| ID | Caso de uso | Ator(es) | Descrição | História |
| :---: | :--- | :--- | :--- | :---: |
| UC01 | Fazer login | Aluno, Professor, Secretaria | Autentica o usuário com usuário e senha e libera as funções do seu perfil. | US01 |
| UC02 | Consultar disciplinas ofertadas | Aluno | Lista as disciplinas do semestre com professor, créditos, horário e vagas. | US02 |
| UC03 | Matricular-se em disciplinas | Aluno, Sistema de Cobranças | Registra 4 disciplinas de 1ª opção e até 2 alternativas. *Inclui* verificar período, verificar vagas e notificar cobranças. | US03, US14 |
| UC04 | Cancelar matrícula | Aluno | Cancela uma matrícula e libera a vaga. *Inclui* verificar período. | US04 |
| UC05 | Consultar minhas matrículas | Aluno | Mostra as matrículas do semestre e a situação de cada uma. | US05 |
| UC06 | Consultar alunos matriculados | Professor | Lista os alunos matriculados em cada disciplina do professor. | US06 |
| UC07 | Gerar currículo do semestre | Secretaria | Define quais disciplinas serão oferecidas no semestre e quem as leciona. | US07 |
| UC08 | Manter cursos | Secretaria | Cadastra, edita e remove cursos (nome, créditos, disciplinas). | US08 |
| UC09 | Manter disciplinas | Secretaria | Cadastra, edita e remove disciplinas. | US09 |
| UC10 | Manter professores | Secretaria | Cadastra, edita e remove professores. | US10 |
| UC11 | Manter alunos | Secretaria | Cadastra, edita e remove alunos. | US11 |
| UC12 | Definir período de matrículas | Secretaria | Define as datas de abertura e encerramento das matrículas do semestre. | US12 |
| UC13 | Encerrar período de matrículas | Secretaria | Fecha o período. *Inclui* ativar disciplinas com 3 ou mais alunos e cancelar as demais. | US13 |

### Histórias de Usuário

#### 🔐 Todos os usuários

**US01 — Fazer login**
> **Como** usuário do sistema (aluno, professor ou secretaria),
> **quero** entrar com meu usuário e senha,
> **para** acessar somente as funções do meu perfil.

Critérios de aceitação:
- [ ] O login é validado com usuário e senha.
- [ ] Senhas são armazenadas com hash, nunca em texto puro.
- [ ] Credenciais inválidas exibem uma mensagem genérica, sem revelar se o usuário existe.
- [ ] Após o login, o usuário é levado ao portal do seu perfil.
- [ ] Um usuário não acessa funções de outro perfil, nem chamando a API diretamente.

#### 🎓 Aluno

**US02 — Consultar disciplinas ofertadas**
> **Como** aluno,
> **quero** ver as disciplinas oferecidas no próximo semestre,
> **para** decidir em quais vou me matricular.

Critérios de aceitação:
- [ ] Cada disciplina mostra código, nome, créditos, professor e horário.
- [ ] Cada disciplina mostra vagas ocupadas de 60.
- [ ] Disciplinas lotadas aparecem como encerradas.
- [ ] Disciplinas com menos de 3 inscritos aparecem como em risco de cancelamento.

**US03 — Matricular-se em disciplinas**
> **Como** aluno,
> **quero** escolher 4 disciplinas como 1ª opção e até 2 alternativas,
> **para** garantir minha grade do semestre mesmo que alguma disciplina não seja oferecida.

Critérios de aceitação:
- [ ] Só é possível matricular-se dentro do período de matrículas.
- [ ] O aluno escolhe exatamente 4 disciplinas de 1ª opção e no máximo 2 alternativas.
- [ ] A mesma disciplina não pode ser escolhida duas vezes.
- [ ] Uma disciplina com 60 alunos não aceita novas matrículas, mesmo com pedidos simultâneos.
- [ ] Ao confirmar, o sistema de cobranças é notificado.
- [ ] O aluno recebe confirmação com o resumo das disciplinas e dos créditos.

**US04 — Cancelar matrícula**
> **Como** aluno,
> **quero** cancelar uma matrícula feita anteriormente,
> **para** ajustar minha grade enquanto o período estiver aberto.

Critérios de aceitação:
- [ ] Só é possível cancelar dentro do período de matrículas.
- [ ] O cancelamento libera a vaga na disciplina.
- [ ] Fora do período, o cancelamento é bloqueado também na API.

**US05 — Consultar minhas matrículas**
> **Como** aluno,
> **quero** ver minhas matrículas do semestre e a situação de cada uma,
> **para** saber quais disciplinas vou cursar.

Critérios de aceitação:
- [ ] Mostra 1ª opção e alternativas separadamente.
- [ ] Mostra a situação de cada matrícula (ativa, alternativa, cancelada pelo aluno, cancelada por falta de alunos).
- [ ] Mostra o total de créditos do semestre.

#### 👩‍🏫 Professor

**US06 — Consultar alunos matriculados**
> **Como** professor,
> **quero** ver os alunos matriculados em cada disciplina que leciono,
> **para** me preparar para as turmas do semestre.

Critérios de aceitação:
- [ ] O professor vê apenas as disciplinas que leciona.
- [ ] Para cada disciplina, vê a lista de alunos e o total de matriculados.
- [ ] O professor não acessa disciplinas de outros professores nem funções da secretaria.

#### 🗂️ Secretaria

**US07 — Gerar currículo do semestre**
> **Como** secretaria,
> **quero** definir quais disciplinas serão oferecidas no semestre e quem vai lecioná-las,
> **para** que os alunos possam se matricular.

Critérios de aceitação:
- [ ] A secretaria seleciona as disciplinas oferecidas no semestre.
- [ ] Cada disciplina oferecida tem um professor responsável.
- [ ] O currículo fica disponível para os alunos quando o período de matrículas abre.

**US08 — Manter cursos**
> **Como** secretaria,
> **quero** cadastrar, editar e remover cursos,
> **para** manter o catálogo acadêmico atualizado.

Critérios de aceitação:
- [ ] Um curso tem nome, número de créditos e as disciplinas que o compõem.

**US09 — Manter disciplinas**
> **Como** secretaria,
> **quero** cadastrar, editar e remover disciplinas,
> **para** montar os cursos e os currículos.

Critérios de aceitação:
- [ ] Uma disciplina tem código, nome e créditos.
- [ ] Uma disciplina pode fazer parte de um ou mais cursos.

**US10 — Manter professores**
> **Como** secretaria,
> **quero** cadastrar, editar e remover professores,
> **para** atribuí-los às disciplinas do semestre.

Critérios de aceitação:
- [ ] Todo professor cadastrado recebe usuário e senha de acesso.

**US11 — Manter alunos**
> **Como** secretaria,
> **quero** cadastrar, editar e remover alunos,
> **para** que eles possam se matricular.

Critérios de aceitação:
- [ ] Todo aluno cadastrado recebe usuário e senha de acesso.
- [ ] Todo aluno está vinculado a um curso.

**US12 — Definir período de matrículas**
> **Como** secretaria,
> **quero** definir as datas de abertura e encerramento das matrículas,
> **para** controlar quando os alunos podem se matricular e cancelar.

Critérios de aceitação:
- [ ] O período tem data de início e de fim, com início anterior ao fim.
- [ ] Fora do período, matrículas e cancelamentos são bloqueados.

**US13 — Encerrar período de matrículas**
> **Como** secretaria,
> **quero** encerrar o período de matrículas,
> **para** confirmar quais disciplinas vão ocorrer no semestre seguinte.

Critérios de aceitação:
- [ ] Disciplinas com 3 ou mais alunos ficam ativas.
- [ ] Disciplinas com menos de 3 alunos são canceladas.
- [ ] Quando uma 1ª opção é cancelada, uma alternativa do aluno assume o lugar, na ordem escolhida (ver [Premissas](#-premissas-e-decisões)).
- [ ] Após o encerramento, não é possível matricular-se nem cancelar.

#### 💵 Sistema de Cobranças

**US14 — Receber notificação de matrícula**
> **Como** sistema de cobranças,
> **quero** ser notificado quando um aluno confirma sua matrícula no semestre,
> **para** cobrar o aluno pelas disciplinas daquele semestre.

Critérios de aceitação:
- [ ] A notificação é enviada uma vez por confirmação de matrícula.
- [ ] A notificação informa o aluno, o semestre e as disciplinas.

---

## 📏 Regras de Negócio

| ID | Regra |
| :---: | :--- |
| RN01 | O aluno se matricula em **4 disciplinas de 1ª opção** e em **até 2 alternativas**. |
| RN02 | Matrículas e cancelamentos só são aceitos **dentro do período de matrículas**. |
| RN03 | Uma disciplina tem no máximo **60 alunos**; ao atingir esse número, as matrículas nela são encerradas. |
| RN04 | Ao fim do período, uma disciplina com **menos de 3 alunos** é cancelada; com 3 ou mais, fica ativa. |
| RN05 | Após a matrícula do aluno no semestre, o **sistema de cobranças é notificado**. |
| RN06 | O professor consulta apenas os alunos das **suas** disciplinas. |
| RN07 | Todos os usuários acessam o sistema com **usuário e senha**. |

Todas as regras são validadas no back-end. A interface apenas exibe o estado e não é a única barreira.

---

## 🧭 Premissas e Decisões

| Tema | Decisão (v1) |
| :--- | :--- |
| **Alternativas (4 + 2)** | *Provisório, a confirmar com o professor.* As 2 alternativas funcionam como reserva: se uma disciplina de 1ª opção for cancelada (menos de 3 alunos) ou estiver lotada, a alternativa assume o lugar, na ordem escolhida. O aluno não cursa 6 disciplinas ao mesmo tempo. |
| **Encerramento do período** | Acionado pela secretaria (UC13), que aplica a regra do mínimo de 3 alunos. |
| **Momento da cobrança** | A notificação acontece quando o aluno confirma a matrícula, como descrito no enunciado, e não no encerramento do período. |
| **Sistema de cobranças** | É externo ao sistema de matrículas. Nesta versão, a integração é representada por uma interface com implementação simples que registra as notificações. |

---

## 📖 Glossário

Termos do enunciado e os nomes usados no código e na interface (em inglês).

| Enunciado | Código / Interface |
| :--- | :--- |
| Curso | `Program` |
| Disciplina | `Course` |
| Matrícula | `Enrollment` (`PRIMARY` / `ALTERNATE`) |
| Período de matrículas | `RegistrationPeriod` |
| Semestre | `Semester` |
| Aluno / Professor / Secretaria | `Student` / `Professor` / `Secretary` |
| Sistema de cobranças | `BillingNotifier` |

---

## 🛠 Tecnologias Utilizadas

Stack definida pelo enunciado do laboratório.

### 💻 Front-end

* **Biblioteca:** React
* **Linguagem:** JavaScript
* **Build Tool:** Vite

### 🖥️ Back-end

* **Linguagem:** Java 25 (JDK)
* **Framework:** Spring Boot 4.0.x
* **Build e dependências:** Apache Maven
* **Banco de Dados:** MongoDB Atlas
* **Acesso a dados:** Spring Data MongoDB
* **Autenticação:** Spring Security (login com usuário e senha)

### 📐 Modelagem

* **Diagramas UML:** PlantUML

---

## 🏗 Arquitetura

> [!NOTE]
> A arquitetura será detalhada na Entrega 2, junto com o diagrama de classes.

Visão planejada: aplicação **cliente-servidor** com front-end React (SPA) consumindo uma API REST em Spring Boot organizada em camadas (controller → service → repository), com persistência no MongoDB Atlas. As regras de negócio ficam na camada de serviço, e o sistema de cobranças é acessado por uma interface própria.

---

## 🔧 Instalação e Execução

> [!NOTE]
> As instruções completas de execução serão adicionadas junto com o código (Entregas 2 a 4).

### Pré-requisitos

* **Java JDK:** versão **25**
* **Apache Maven:** 3.9 ou superior
* **Node.js:** versão LTS (v22 ou superior) e npm
* **MongoDB Atlas:** cluster com string de conexão (fornecida por variável de ambiente, nunca versionada)

---

## 📂 Estrutura de Pastas

```
.
├── README.md                    # 📘 Documentação principal do projeto.
├── .gitignore                   # 🧹 Arquivos e pastas não versionados.
├── /docs
│   ├── /uml                     # 📐 Modelos UML, uma pasta por versão.
│   │   └── /v1
│   │       ├── casos-de-uso.puml  # Fonte do diagrama de casos de uso.
│   │       └── casos-de-uso.svg   # Diagrama renderizado.
│   └── /design                  # 🎨 Identidade visual da VCIU.
│       ├── /logo                # Escudo em SVG.
│       └── /references          # Referências visuais aprovadas.
├── /backend                     # ☕ API Spring Boot (Entrega 2).
└── /frontend                    # ⚛️ Aplicação React + Vite (Entrega 4).
```

---

## 🧪 Testes

Cenários que serão cobertos pelos testes do back-end:

| Cenário | Resultado esperado |
| :--- | :--- |
| Disciplina com 2 alunos no encerramento | Cancelada |
| Disciplina com exatamente 3 alunos no encerramento | Ativa |
| Disciplina com 60 alunos | Nova matrícula recusada |
| Duas matrículas simultâneas na última vaga | Apenas uma é aceita |
| Matrícula fora do período | Bloqueada |
| Cancelamento fora do período | Bloqueado |
| 5ª disciplina de 1ª opção ou 3ª alternativa | Recusada |
| Mesma disciplina escolhida duas vezes | Recusada |
| Cancelamento dentro do período | Vaga liberada |
| 1ª opção cancelada no encerramento | Alternativa assume, na ordem escolhida |
| Confirmação de matrícula | Sistema de cobranças notificado uma vez |
| Professor acessa sua disciplina | Vê a lista de alunos |
| Professor acessa disciplina de outro professor | Acesso negado |

---

## 🔗 Documentações utilizadas

* 📖 **Back-end:** [Documentação do **Spring Boot**](https://docs.spring.io/spring-boot/index.html)
* 📖 **Persistência:** [**Spring Data MongoDB**](https://docs.spring.io/spring-data/mongodb/reference/)
* 📖 **Banco de Dados:** [**MongoDB Atlas**](https://www.mongodb.com/docs/atlas/)
* 📖 **Front-end:** [Documentação do **React**](https://react.dev/reference/react)
* 📖 **Build Tool:** [Guia do **Vite**](https://vite.dev/guide/)
* 📖 **Modelagem:** [**PlantUML** — Diagrama de Casos de Uso](https://plantuml.com/use-case-diagram)
* 📖 **Template:** [README da disciplina](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)

---

## 👥 Autores

| 👤 Nome | :octocat: GitHub |
|---------|-----------------|
| `<seu nome>` | [@`<seu-usuario>`](https://github.com/) |

---

## 🙏 Agradecimentos

* [**Engenharia de Software PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) — pelo apoio institucional e pela estrutura acadêmica.
* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) — pela orientação na disciplina de Desenvolvimento e Integração de Aplicações Web.

---

## 📄 Licença

Projeto acadêmico desenvolvido para a disciplina DIAW — PUC Minas.
