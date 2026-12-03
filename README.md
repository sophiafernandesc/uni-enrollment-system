# 🌴 VCIU - Sistema de Matrículas 🦩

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
![Entrega](https://img.shields.io/badge/Entrega_4-Protótipo-36A6A0?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-25-152A40?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.x-152A40?style=for-the-badge&logo=springboot&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-3.9-152A40?style=for-the-badge&logo=apachemaven&logoColor=white)
![React](https://img.shields.io/badge/React-152A40?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-152A40?style=for-the-badge&logo=vite&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-152A40?style=for-the-badge&logo=mongodb&logoColor=white)

| Entrega | Conteúdo | Status |
| :--- | :--- | :---: |
| 1. Modelo de Análise | Diagrama de casos de uso + histórias de usuário | ✅ v1 |
| 2. Projeto Estrutural | Diagrama de classes + projeto Spring Boot com classes, atributos e stubs | ✅ v1 |
| 3. Autenticação | Login de alunos, professores e secretaria com validação de senha | ✅ v2 |
| 4. Protótipo | Funcionalidades principais em React + Vite com persistência no MongoDB Atlas | ✅ v3 |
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
  - [Diagrama de Classes](#diagrama-de-classes)
  - [Diagrama de Arquitetura](#diagrama-de-arquitetura)
  - [Autenticação](#autenticação)
  - [API REST](#api-rest)
  - [Histórico dos modelos](#histórico-dos-modelos)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Design e Identidade Visual](#-design-e-identidade-visual)
- [Demonstração](#-demonstração)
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
> **Projeto acadêmico, sem fins comerciais.** Vice City e Leonida são locais fictícios da série *Grand Theft Auto*, marca registrada da Rockstar Games / Take-Two Interactive. Este trabalho não tem afiliação, patrocínio ou endosso da Rockstar Games. A ambientação é usada apenas como tema.
>
> A VCIU, o PalmNet, o mascote Deco, o escudo, o mapa ilustrado de Leonida, o letreiro neon "Vice City" e todos os textos são criação própria. O projeto não inclui arquivos, capturas de tela, fontes ou logotipos extraídos dos jogos.

---

## ✨ Funcionalidades Principais

- 🔐 **Login por perfil:** alunos, professores e secretaria entram com usuário e senha e veem apenas suas funções.
- 📋 **Catálogo de disciplinas:** disciplinas do semestre com professor, créditos, horário e vagas ocupadas.
- 🎓 **Matrícula 4 + 2:** escolha de 4 disciplinas de 1ª opção e até 2 alternativas, dentro do período de matrículas.
- ❌ **Cancelamento:** cancelamento de matrícula durante o período, liberando a vaga.
- 🕘 **Histórico acadêmico:** o aluno vê todos os semestres em que se matriculou e o que aconteceu com cada escolha (cursada, removida, disciplina cancelada, alternativa promovida ou não usada).
- 👩‍🏫 **Lista de alunos:** professores consultam os alunos matriculados nas suas disciplinas do semestre atual.
- 🗂️ **Gestão acadêmica:** a secretaria cadastra, edita e remove cursos, disciplinas, professores e alunos (inclusive redefinindo a senha) e gera o currículo do semestre.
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

**US01 - Fazer login**
> **Como** usuário do sistema (aluno, professor ou secretaria),
> **quero** entrar com meu usuário e senha,
> **para** acessar somente as funções do meu perfil.

Critérios de aceitação:
- [x] O login é validado com usuário e senha.
- [x] Senhas são armazenadas com hash, nunca em texto puro.
- [x] Credenciais inválidas exibem uma mensagem genérica, sem revelar se o usuário existe.
- [x] Após o login, o usuário é levado ao portal do seu perfil.
- [x] O usuário pode mostrar a senha digitada antes de enviar.
- [x] Com "Remember me", a sessão continua após fechar o navegador e o usuário é preenchido no próximo acesso; sem a opção, a sessão termina ao fechar a aba. A senha nunca é guardada no navegador.
- [x] Um usuário não acessa funções de outro perfil, nem chamando a API diretamente.

#### 🎓 Aluno

**US02 - Consultar disciplinas ofertadas**
> **Como** aluno,
> **quero** ver as disciplinas oferecidas no próximo semestre,
> **para** decidir em quais vou me matricular.

Critérios de aceitação:
- [x] Cada disciplina mostra código, nome, créditos, professor e horário.
- [x] Cada disciplina mostra vagas ocupadas de 60.
- [x] Disciplinas lotadas aparecem como encerradas.
- [x] Disciplinas com menos de 3 inscritos aparecem como em risco de cancelamento.

**US03 - Matricular-se em disciplinas**
> **Como** aluno,
> **quero** escolher 4 disciplinas como 1ª opção e até 2 alternativas,
> **para** garantir minha grade do semestre mesmo que alguma disciplina não seja oferecida.

Critérios de aceitação:
- [x] Só é possível matricular-se dentro do período de matrículas.
- [x] O aluno escolhe exatamente 4 disciplinas de 1ª opção e no máximo 2 alternativas.
- [x] A mesma disciplina não pode ser escolhida duas vezes.
- [x] Uma disciplina com 60 alunos não aceita novas matrículas, mesmo com pedidos simultâneos.
- [x] Ao confirmar, o sistema de cobranças é notificado.
- [x] O aluno recebe confirmação com o resumo das disciplinas e dos créditos.

**US04 - Cancelar matrícula**
> **Como** aluno,
> **quero** cancelar uma matrícula feita anteriormente,
> **para** ajustar minha grade enquanto o período estiver aberto.

Critérios de aceitação:
- [x] Só é possível cancelar dentro do período de matrículas.
- [x] O cancelamento libera a vaga na disciplina.
- [x] Fora do período, o cancelamento é bloqueado também na API.

**US05 - Consultar minhas matrículas**
> **Como** aluno,
> **quero** ver minhas matrículas do semestre e a situação de cada uma,
> **para** saber quais disciplinas vou cursar.

Critérios de aceitação:
- [x] Mostra 1ª opção e alternativas separadamente.
- [x] Mostra a situação de cada matrícula (ativa, alternativa, cancelada pelo aluno, cancelada por falta de alunos).
- [x] Mostra o total de créditos do semestre.
- [x] O aluno também consulta os semestres anteriores, com a situação final de cada disciplina escolhida e a alternativa que assumiu o lugar de uma 1ª opção cancelada.

#### 👩‍🏫 Professor

**US06 - Consultar alunos matriculados**
> **Como** professor,
> **quero** ver os alunos matriculados em cada disciplina que leciono,
> **para** me preparar para as turmas do semestre.

Critérios de aceitação:
- [x] O professor vê apenas as disciplinas que leciona.
- [x] Para cada disciplina, vê a lista de alunos e o total de matriculados.
- [x] O professor não acessa disciplinas de outros professores nem funções da secretaria.

#### 🗂️ Secretaria

**US07 - Gerar currículo do semestre**
> **Como** secretaria,
> **quero** definir quais disciplinas serão oferecidas no semestre e quem vai lecioná-las,
> **para** que os alunos possam se matricular.

Critérios de aceitação:
- [x] A secretaria seleciona as disciplinas oferecidas no semestre.
- [x] Cada disciplina oferecida tem um professor responsável.
- [x] O currículo fica disponível para os alunos quando o período de matrículas abre.
- [x] Até o encerramento, a secretaria corrige professor e horário de uma disciplina ofertada; troca a disciplina ou a retira do currículo só enquanto nenhum aluno a escolheu.

**US08 - Manter cursos**
> **Como** secretaria,
> **quero** cadastrar, editar e remover cursos,
> **para** manter o catálogo acadêmico atualizado.

Critérios de aceitação:
- [x] Um curso tem nome, número de créditos e as disciplinas que o compõem.

**US09 - Manter disciplinas**
> **Como** secretaria,
> **quero** cadastrar, editar e remover disciplinas,
> **para** montar os cursos e os currículos.

Critérios de aceitação:
- [x] Uma disciplina tem código, nome e créditos.
- [x] Uma disciplina pode fazer parte de um ou mais cursos.

**US10 - Manter professores**
> **Como** secretaria,
> **quero** cadastrar, editar e remover professores,
> **para** atribuí-los às disciplinas do semestre.

Critérios de aceitação:
- [x] Todo professor cadastrado recebe usuário e senha de acesso.

**US11 - Manter alunos**
> **Como** secretaria,
> **quero** cadastrar, editar e remover alunos,
> **para** que eles possam se matricular.

Critérios de aceitação:
- [x] Todo aluno cadastrado recebe usuário e senha de acesso.
- [x] Todo aluno está vinculado a um curso.

**US12 - Definir período de matrículas**
> **Como** secretaria,
> **quero** definir as datas de abertura e encerramento das matrículas,
> **para** controlar quando os alunos podem se matricular e cancelar.

Critérios de aceitação:
- [x] O período tem data de início e de fim, com início anterior ao fim.
- [x] Fora do período, matrículas e cancelamentos são bloqueados.

**US13 - Encerrar período de matrículas**
> **Como** secretaria,
> **quero** encerrar o período de matrículas,
> **para** confirmar quais disciplinas vão ocorrer no semestre seguinte.

Critérios de aceitação:
- [x] Disciplinas com 3 ou mais alunos ficam ativas.
- [x] Disciplinas com menos de 3 alunos são canceladas.
- [x] Quando uma 1ª opção é cancelada, uma alternativa do aluno assume o lugar, na ordem escolhida (ver [Premissas](#-premissas-e-decisões)).
- [x] Após o encerramento, não é possível matricular-se nem cancelar.

#### 💵 Sistema de Cobranças

**US14 - Receber notificação de matrícula**
> **Como** sistema de cobranças,
> **quero** ser notificado quando um aluno confirma sua matrícula no semestre,
> **para** cobrar o aluno pelas disciplinas daquele semestre.

Critérios de aceitação:
- [x] A notificação é enviada na confirmação da matrícula e a cada mudança nas disciplinas de 1ª opção.
- [x] A notificação informa o aluno, o semestre, a lista atual de disciplinas de 1ª opção e o total de créditos.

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
| **Alternativas (4 + 2)** | **Decisão final.** As 2 alternativas são reservas, não disciplinas extras: o aluno cursa no máximo 4. Se uma 1ª opção for cancelada no encerramento (menos de 3 alunos), a próxima alternativa em disciplina ativa e com vaga, na ordem escolhida, assume o lugar. Uma disciplina lotada não pode ser escolhida como 1ª opção: o aluno escolhe outra ou a coloca como alternativa, se ainda houver vaga. |
| **Encerramento do período** | Acionado pela secretaria (UC13), que aplica a regra do mínimo de 3 alunos. |
| **Momento da cobrança** | A notificação acontece quando o aluno confirma a matrícula, como descrito no enunciado, e não no encerramento do período. Depois disso, cada inclusão ou cancelamento de 1ª opção envia a lista atualizada, para a cobrança não ficar desatualizada. Alternativas não são cobradas até substituírem uma disciplina cancelada. |
| **Semestre atual** | O semestre usado pelo portal do aluno é o que tem o período de matrículas aberto; se nenhum estiver aberto, o mais recente. |
| **Alternativas no encerramento** | O mínimo de 3 alunos é calculado com as 1ª opções. Depois, para cada 1ª opção cancelada, a próxima alternativa do aluno (na ordem escolhida) que esteja em uma disciplina ativa e com vaga assume o lugar. Alternativas não usadas são descartadas. |
| **Sistema de cobranças** | É externo ao sistema de matrículas. Nesta versão, a integração é representada por uma interface com implementação simples que registra as notificações. |

---

## 📖 Glossário

Termos do enunciado e os nomes usados no código e na interface (em inglês).

| Enunciado | Código / Interface |
| :--- | :--- |
| Curso | `Program` |
| Disciplina (do catálogo) | `Course` |
| Disciplina ofertada no semestre | `CourseOffering` |
| Matrícula do aluno no semestre | `Registration` |
| Inscrição em uma disciplina | `Enrollment` (`PRIMARY` / `ALTERNATE`) |
| Período de matrículas | `RegistrationPeriod` |
| Semestre | `Semester` |
| Aluno / Professor / Secretaria | `Student` / `Professor` / `Secretary` |
| Sistema de cobranças | `BillingNotifier` |

---

## 🛠 Tecnologias Utilizadas

Stack definida pelo enunciado do laboratório.

### 💻 Front-end

* **Biblioteca:** React 19
* **Linguagem:** JavaScript
* **Rotas:** React Router
* **Estilização:** CSS próprio (visual Web 2.0 da VCIU, sem biblioteca de componentes)
* **Estado de sessão:** Context API
* **Build Tool:** Vite
* **Lint:** oxlint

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

Aplicação **cliente-servidor**: um front-end React (SPA) consome uma API REST em Spring Boot organizada em camadas, com persistência no MongoDB Atlas.

| Camada | Pacote | Responsabilidade |
| :--- | :--- | :--- |
| Controller | `controller` | Endpoints REST, um por área do portal (login, aluno, professor, secretaria). |
| Service | `service` | Casos de uso e orquestração: período, vagas, cobrança, encerramento. |
| Model | `model` | Entidades do domínio e regras que dependem só delas (limites 4 + 2, mínimo 3, máximo 60). |
| Repository | `repository` | Acesso ao MongoDB com Spring Data. |
| Billing | `billing` | Porta para o sistema de cobranças externo (`BillingNotifier`). |
| Security | `security` | Login com JWT, acesso por papel (`STUDENT`, `PROFESSOR`, `SECRETARY`), hash de senha com BCrypt e CORS. |
| Exception | `exception` | Exceções de regra de negócio e respostas de erro padronizadas (RFC 9457). |
| Config | `config` | Dados de exemplo para um banco vazio. |
| DTO | `dto` | Objetos de entrada e saída da API. |

**Decisões:**
- **Disciplina × disciplina ofertada.** `Course` é a disciplina do catálogo; `CourseOffering` é a disciplina oferecida em um semestre, com professor, horário e contador de vagas. Os limites de 3 e 60 alunos valem por oferta.
- **Matrícula como agregado.** `Registration` é a matrícula do aluno no semestre e contém as inscrições (`Enrollment`). Assim, os limites de 4 + 2 e a proibição de escolher a mesma disciplina duas vezes ficam em um só lugar, e há um único registro por aluno e semestre (índice único).
- **Última vaga.** A reserva de vaga é um incremento atômico no MongoDB condicionado a `enrolledCount < 60`, para que duas requisições simultâneas não ultrapassem o limite.
- **Cobrança desacoplada.** O serviço de matrícula depende da interface `BillingNotifier`. A implementação atual (`RecordingBillingNotifier`) grava e registra as notificações; trocar pelo sistema real não muda o restante do código.
- **Usuários em uma coleção.** Alunos, professores e secretaria herdam de `User` e ficam na coleção `users`, com o papel gravado em cada documento.
- **Exclusão segura.** A secretaria não exclui o que ainda é usado: professor com disciplina no currículo, aluno com matrícula (a vaga ficaria ocupada), curso com alunos ou disciplina ofertada em um semestre. A disciplina excluída sai também dos cursos que a listavam. Contas da secretaria não são excluídas pela API.

Todas as regras do enunciado estão implementadas e cobertas por testes. A hora atual vem de um `Clock` injetado, para os testes poderem simular "dentro" e "fora" do período de matrículas. As datas gravadas (inscrição, cancelamento, confirmação e notificação de cobrança) usam o mesmo relógio.

### Diagrama de Classes

<p align="center">
  <img src="docs/uml/v4/diagrama-de-classes.svg" alt="Diagrama de Classes do Sistema de Matrículas" width="900px"/>
</p>

Fonte em PlantUML: [`docs/uml/v4/diagrama-de-classes.puml`](docs/uml/v4/diagrama-de-classes.puml)

### Diagrama de Arquitetura

<p align="center">
  <img src="docs/uml/v4/arquitetura.svg" alt="Diagrama de Arquitetura em camadas" width="900px"/>
</p>

Fonte em PlantUML: [`docs/uml/v4/arquitetura.puml`](docs/uml/v4/arquitetura.puml)

### Autenticação

1. O usuário envia usuário e senha para `POST /api/auth/login`.
2. O `AuthService` busca o usuário e compara a senha com o hash BCrypt guardado no banco. Usuário inexistente e senha errada recebem a mesma resposta (`401 Invalid username or password.`), para não revelar quais usuários existem.
3. O `TokenService` emite um JWT assinado (HS256) válido por 8 horas, com o id do usuário como `subject` e o papel na claim `role`.
4. O front-end envia o token no cabeçalho `Authorization: Bearer <token>`. O Spring Security valida a assinatura e a validade e transforma o papel em `ROLE_STUDENT`, `ROLE_PROFESSOR` ou `ROLE_SECRETARY`.
5. Cada área da API aceita apenas um papel: `/api/student/**`, `/api/professor/**` e `/api/secretary/**`. Sem token, a resposta é `401`; com o papel errado, `403`.

A API não guarda sessão (stateless). Os controllers obtêm o id do usuário pelo token (`auth.getName()`), nunca por um parâmetro enviado pelo cliente.

### API REST

| Método | Rota | Perfil | Caso de uso |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/login` | Público | UC01 |
| `GET` | `/api/public/registration-period` (calendário do site) | Público | — |
| `GET` | `/api/student/semester` | Aluno | UC02 |
| `GET` | `/api/student/offerings` | Aluno | UC02 |
| `GET` | `/api/student/registration` (204 se ainda não se matriculou) | Aluno | UC05 |
| `GET` | `/api/student/history` (todos os semestres, do mais recente ao mais antigo) | Aluno | UC05 |
| `POST` | `/api/student/registration` | Aluno | UC03 |
| `POST` | `/api/student/registration/enrollments` | Aluno | UC03 |
| `DELETE` | `/api/student/registration/enrollments/{offeringId}` | Aluno | UC04 |
| `GET` | `/api/professor/offerings` | Professor | UC06 |
| `GET` | `/api/professor/offerings/{offeringId}/students` | Professor | UC06 |
| `GET` `POST` | `/api/secretary/programs` · `PUT` `DELETE /{programId}` | Secretaria | UC08 |
| `GET` `POST` | `/api/secretary/courses` · `PUT` `DELETE /{courseId}` | Secretaria | UC09 |
| `GET` `POST` | `/api/secretary/people?role=STUDENT\|PROFESSOR` · `PUT` `DELETE /{userId}` | Secretaria | UC10, UC11 |
| `GET` `POST` | `/api/secretary/semesters` | Secretaria | UC07 |
| `GET` `POST` | `/api/secretary/semesters/{semesterId}/offerings` · `PUT` `DELETE /{offeringId}` | Secretaria | UC07 |
| `PUT` | `/api/secretary/semesters/{semesterId}/registration-period` | Secretaria | UC12 |
| `POST` | `/api/secretary/semesters/{semesterId}/close-registration` | Secretaria | UC13 |

Erros seguem o formato RFC 9457 (`application/problem+json`), com a mensagem em `detail`, inclusive os `401` e `403` do filtro de segurança: `400` dados inválidos, `401` sem login, `403` perfil errado, `404` registro inexistente e `422` regra de negócio (ex.: *"ENG 101 English Composition I is full. Choose another course or add it as an alternate."*).

### Histórico dos modelos

| Versão | Entrega | Diagramas | O que mudou |
| :---: | :--- | :--- | :--- |
| v1 | 1 e 2 | [Casos de uso](docs/uml/v1/casos-de-uso.svg) · [Classes](docs/uml/v1/diagrama-de-classes.svg) · [Arquitetura](docs/uml/v1/arquitetura.svg) | Modelo de análise e projeto estrutural. |
| v2 | 3 | [Classes](docs/uml/v2/diagrama-de-classes.svg) · [Arquitetura](docs/uml/v2/arquitetura.svg) | Login com JWT: `TokenService`, `InvalidCredentialsException`, `GlobalExceptionHandler`, `DataSeeder` e beans de JWT e CORS no `SecurityConfig`. Casos de uso sem alteração. |
| v3 | 4 | [Classes](docs/uml/v3/diagrama-de-classes.svg) · [Arquitetura](docs/uml/v3/arquitetura.svg) | Serviços implementados. Novos: `NotFoundException`, `CourseOffering.takeSeat()`, `Registration.activeOfferingIds()`, `ClockConfig`, DTOs de cadastro (`CourseRequest`, `ProgramRequest`, `PersonRequest`, `OfferingRequest`) e `OfferingView`. Rotas de listagem da secretaria. Front-end React no diagrama de arquitetura. Revisão de alinhamento com o código: consultas dos repositórios, campos dos DTOs, dependências de `PasswordEncoder`, `Clock` e `findAndModify`, `RequireRole`/`PortalLayout` e "Remember me" no front-end, índices `{unique}` e `Semester` lançando `BusinessRuleException`. Casos de uso sem alteração. |
| v4 | 4 (ajustes) | [Classes](docs/uml/v4/diagrama-de-classes.svg) · [Arquitetura](docs/uml/v4/arquitetura.svg) | Histórico do aluno: rota `history` no `StudentRegistrationController` e no `RegistrationService`, DTOs `SemesterRecordView` e `CourseRecordView`, atributo `Enrollment.promoted`, consulta `findByStudentId`, página `HistoryPage`; o professor passa a ver só o semestre atual (`listByProfessor(professorId, semesterId)`). Correção do currículo: `updateOffering` e `removeOffering` no `SecretaryController` e no `SemesterService`, consulta `existsByEnrollmentsOfferingId` no `RegistrationRepository`. Edição de cadastros: `updateProgram`, `updateCourse` e `updatePerson` no `SecretaryController` e no `AcademicRecordsService`, novo DTO `PersonUpdateRequest` (senha opcional). Exclusão segura na secretaria: novas consultas `existsByProfessorId`, `existsByCourseId` (`CourseOfferingRepository`), `existsByStudentId` (`RegistrationRepository`), `existsByProgramId` (`UserRepository`) e `findByCourseIds` (`ProgramRepository`); `AcademicRecordsService` passa a depender de `CourseOfferingRepository` e `RegistrationRepository`. Notas em `Registration`: prioridade das alternativas e alternativa como reserva (leitura final do "4 + 2"). Página pública `CalendarPage` (calendário acadêmico) no front-end, com o período de matrículas vindo do novo `PublicController` (`GET /api/public/registration-period`, sem login) e do DTO `RegistrationPeriodView`. `Registration.addEnrollment` e `cancelEnrollment` recebem a hora (`now`) do `Clock`. Casos de uso sem alteração. |

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Java JDK:** versão **25**
* **Apache Maven:** 3.9 ou superior (ou o Maven Wrapper `./mvnw` incluído no projeto)
* **Node.js:** versão LTS (v22 ou superior) e npm
* **MongoDB Atlas:** cluster com string de conexão (fornecida por variável de ambiente, nunca versionada)

### 🔑 Variáveis de Ambiente

#### Back-end (Spring Boot)

As variáveis podem vir do ambiente ou de um arquivo `backend/.env`, que o Spring lê ao iniciar (`spring.config.import` em `application.properties`). O `.env` está no `.gitignore`; para criá-lo, copie o modelo `backend/.env.example` e preencha. Senhas com caracteres especiais (`@ : / ? # %`) precisam estar codificadas na URI (ex.: `@` vira `%40`).

```bash
cp backend/.env.example backend/.env   # depois edite MONGODB_URI e JWT_SECRET
```

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `MONGODB_URI` | String de conexão do MongoDB Atlas. | `mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/` |
| `MONGODB_DATABASE` | Nome do banco. Tem prioridade sobre um banco indicado no fim da URI. | `vciu` |
| `JWT_SECRET` | Chave de assinatura dos tokens (mínimo de 32 caracteres). Sem ela, uma chave aleatória é gerada a cada inicialização. | `uma-frase-longa-e-secreta-com-32-chars` |
| `CORS_ALLOWED_ORIGINS` | Origens do front-end autorizadas a chamar a API. | `http://localhost:5173` |
| `SEED_DATA` | Cria os dados de exemplo quando o banco está vazio. | `true` |
| `SEED_PASSWORD` | Senha das contas de exemplo. | `sunshine87` |

Sem `MONGODB_URI`, o back-end tenta usar um MongoDB local (`mongodb://localhost:27017/vciu`).

#### Front-end (React, Vite)

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `VITE_API_URL` | URL da API. Opcional em desenvolvimento: o Vite encaminha `/api` para `http://localhost:8080`. | `https://api.vciu.example/api` |

### 🌴 Dados de exemplo e contas de demonstração

Na primeira execução com o banco vazio, o sistema cria o semestre **Spring 2027** (matrículas de 23/11 a 11/12/2026) com 8 disciplinas ofertadas, 2 cursos e as contas abaixo. Cria também o **Fall 2026**, já encerrado pelas mesmas regras do sistema, para os alunos terem histórico: LIN 101 foi cancelada (2 alunos) e a alternativa da Ana assumiu o lugar, a Keisha removeu LIN 101 durante o período e a alternativa do Marcus não foi necessária. A senha de todas as contas é `sunshine87`.

| Perfil | Usuário | Nome |
| :--- | :--- | :--- |
| Secretaria | `registrar` | Office of the Registrar |
| Professor | `dana.whitlock` | Dana Whitlock |
| Professor | `rafael.ortega` | Rafael Ortega |
| Professor | `simone.baptiste` | Simone Baptiste |
| Professor | `chad.monroe` | Chad Monroe |
| Aluno | `ana.ribeiro` | Ana Ribeiro |
| Aluno | `marcus.delgado` | Marcus Delgado |
| Aluno | `keisha.laurent` | Keisha Laurent |
| Aluno | `tommy.nguyen` | Tommy Nguyen |
| Aluno | `sofia.castellanos` | Sofia Castellanos |

### ⚡ Como Executar

#### Back-end (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run   # lê backend/.env; sem ele, use export MONGODB_URI=... antes
```
🚀 *A API estará disponível em **http://localhost:8080**.*

Para testar o login:

```bash
curl -X POST http://localhost:8080/api/auth/login \
     -H 'Content-Type: application/json' \
     -d '{"username":"ana.ribeiro","password":"sunshine87"}'
```

**Saída esperada:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "role": "STUDENT",
  "name": "Ana Ribeiro"
}
```

#### Front-end (React, Vite)

Em outro terminal, com o back-end rodando:

```bash
cd frontend
npm install
npm run dev
```
🎨 *O portal estará disponível em **http://localhost:5173**. Entre com uma das [contas de demonstração](#-dados-de-exemplo-e-contas-de-demonstração).*

Para gerar a versão de produção: `npm run build` (arquivos em `frontend/dist`).

### ☁️ Deploy no Render (opcional)

O enunciado não exige hospedagem; o projeto vem pronto para o [Render](https://render.com) caso se queira um endereço público. O `render.yaml` na raiz cria os dois serviços:

| Serviço | Tipo | O que faz |
| :--- | :--- | :--- |
| `vciu-palmnet-api` | Web Service (Docker, `backend/Dockerfile`) | API Spring Boot com Java 25. Verifica a saúde em `/api/public/registration-period`. |
| `vciu-palmnet` | Static Site | Front-end gerado por `npm run build`, com todas as rotas reescritas para `index.html`. |

1. No MongoDB Atlas, deixe o **Network Access** liberado para o Render (`0.0.0.0/0`).
2. No Render: **New → Blueprint** → escolha este repositório.
3. Preencha os valores pedidos:
   * `MONGODB_URI`: a string de conexão do Atlas.
   * `VITE_API_URL`: `https://<endereço-da-api>.onrender.com/api`.
   * `CORS_ALLOWED_ORIGINS`: `https://<endereço-do-portal>.onrender.com`.

   O `JWT_SECRET` é gerado pelo próprio Render. Se os endereços só forem conhecidos depois da criação, ajuste as duas últimas variáveis e faça um novo deploy dos serviços (o front lê `VITE_API_URL` na hora do build).
4. Com o banco vazio, a API cria os dados de exemplo na primeira inicialização (`SEED_DATA=true`).

No plano gratuito, a API "dorme" após 15 minutos sem uso e a primeira requisição leva cerca de um minuto.

---

## 📂 Estrutura de Pastas

```
.
├── README.md                    # 📘 Documentação principal do projeto.
├── .gitignore                   # 🧹 Arquivos e pastas não versionados.
├── render.yaml                  # ☁️ Deploy opcional no Render (API + portal).
├── /docs
│   ├── /uml                     # 📐 Modelos UML, uma pasta por versão (.puml + .svg).
│   │   ├── /v1                  # Entregas 1 e 2: casos de uso, classes, arquitetura.
│   │   ├── /v2                  # Entrega 3: classes e arquitetura com autenticação.
│   │   ├── /v3                  # Entrega 4: classes e arquitetura do protótipo.
│   │   └── /v4                  # Ajustes após o protótipo (cadastros, currículo, calendário).
│   ├── /screenshots             # 🎥 Capturas de tela do portal.
│   └── /design                  # 🎨 Identidade visual da VCIU.
│       ├── /logo                # Escudo em SVG.
│       └── /references          # Referências visuais aprovadas.
├── /backend                     # ☕ API Spring Boot.
│   ├── pom.xml                  # 🛠️ Build e dependências (Maven).
│   ├── Dockerfile               # 🐳 Imagem da API (usada no deploy).
│   ├── .env.example             # 🔑 Modelo das variáveis (copiar para .env, que não é versionado).
│   ├── /src/main/java/edu/vciu/enrollment
│   │   ├── /controller          # 🎮 Endpoints REST.
│   │   ├── /service             # ⚙️ Casos de uso e regras de negócio.
│   │   ├── /model               # 🧬 Entidades do domínio (documentos MongoDB).
│   │   ├── /repository          # 🗄️ Repositórios Spring Data MongoDB.
│   │   ├── /billing             # 💵 Integração com o sistema de cobranças.
│   │   ├── /dto                 # ✉️ Objetos de entrada e saída da API.
│   │   ├── /exception           # 💥 Exceções e tratamento de erros da API.
│   │   ├── /config              # 🌴 Dados de exemplo e relógio.
│   │   └── /security            # 🛡️ Login com JWT, autorização por papel e CORS.
│   ├── /src/main/resources      # ⚙️ application.properties.
│   ├── /src/test/java           # 🧪 Testes.
│   └── /src/test/resources      # 🧪 Perfil `test` (MongoDB local, nunca o Atlas).
└── /frontend                    # ⚛️ Aplicação React + Vite.
    ├── index.html               # 📄 Página base (fontes e favicon).
    ├── vite.config.js           # ⚙️ Proxy de /api para o back-end.
    ├── /public                  # 🖼️ Favicon (escudo).
    └── /src
        ├── /api                 # 🔌 Cliente HTTP com o token.
        ├── /auth                # 🔐 Sessão, login e rotas por perfil.
        ├── /components          # 🧱 Layouts, brasão, medidor de vagas, mensagens.
        ├── /content             # 📰 Textos do site público: notícias, programas, campi, calendário, athletics.
        ├── /pages               # 📄 Site público, login, 404 e telas de aluno, professor e secretaria.
        ├── /styles              # 🎨 Visual Web 2.0 da VCIU.
        ├── /assets              # 🖼️ Foto do campus e Deco, o mascote.
        └── /utils               # 🛠️ Datas, dinheiro e estados das disciplinas.
```

---

## 🎨 Design e Identidade Visual

A interface se inspira nos sites fictícios de *GTA V*, aqueles que o personagem acessa pelo celular ou pelo computador do jogo: bancos, redes sociais, lojas e empresas. Eles imitam a internet real do fim dos anos 2000 e começo dos 2010 (a "Web 2.0") e fazem sátira com o conteúdo, sem abandonar um layout sério e funcional. A VCIU segue essa fórmula, como se fosse o site de uma universidade de Vice City, e mistura essa linguagem com o Art Déco tropical de Ocean Beach.

### Layout sério, piada no conteúdo

- A estrutura é a de um portal universitário de verdade: menu, painéis, tabelas e formulários.
- O humor fica nas notícias, nos anúncios falsos, nos rodapés e nos estados vazios: *"Your future has a place in the sun. Sunscreen sold separately."*, *"Map not to scale. Gators not shown."*
- Mensagens de erro, validações, confirmações, valores e datas são sempre diretos e sérios. Ninguém quer piada na hora de descobrir que a disciplina lotou.

### A história do PalmNet

A VCIU lançou o PalmNet em 2005 e fez o último redesign em 2012. Em 2026 ele continua com a mesma cara (o rodapé ainda diz *"Best viewed at 1024×768"*), mas por dentro é um sistema atual: API REST, JWT, React e layout responsivo. **O contraste entre o visual nostálgico e o funcionamento impecável é a assinatura do projeto.**

### Elementos da Web 2.0 (2005–2013)

| Elemento | Como aparece no site |
| :--- | :--- |
| Botões e barras com brilho (*glossy*) | Gradiente com quebra no meio (50% → 51%) e uma linha clara no topo, em botões, menu e cabeçalhos de painel. |
| Menu em barra | Barra horizontal navy com sublinhado coral; no PalmNet, menu lateral navy com ícones de linha. |
| Painéis com cabeçalho colorido | Teal por padrão, coral para avisos, navy para administração e rosa para Athletics. |
| Faixa de notícias rolando | *"Live from Ocean Beach"*, logo abaixo do menu. |
| Widgets e anúncios | Clima de Vice City, mensagem do reitor e anúncios falsos na lateral, cada um com ilustração própria em SVG (o carro da Sunshine Autos, o aerobarco da Grassrivers Airboat Tours, o cofrinho do Flamingo Federal Credit Union). Na lateral da home, abaixo dos outros, o anúncio da taqueria **Taco Tormenta**, com taco desenhado em SVG próprio (*"Hurricane plan: stay in, order out."*). |
| Textura de fundo | Listras diagonais discretas, comuns nos sites da época. |
| Rodapé de época | *"PalmNet v2.0 (2012) · Best viewed at 1024×768"*. |

### Vice City e Leonida

- **Art Déco tropical:** foto do campus com céu de pôr do sol, raios de sol nos cabeçalhos das páginas e moldura Art Déco no mapa.
- **Lugares:** seis campi espalhados pelas regiões de Leonida, com mapa ilustrado, especialização e uma ilustração de cada um. Na home, um cartão-postal *"Greetings from Vice City"* com letreiro neon.
- **Esportes:** os VCIU Flamingos, a rivalidade com os Leonida State Gators no Swamp Bowl e a flâmula do time.
- **Mascote:** Deco the Flamingo, de óculos escuros e jaqueta varsity. Aparece em home, Athletics, login, 404 e estados vazios, nunca em erros, cobrança ou no formulário de matrícula.

**Paleta**

| Cor | Hex | Uso |
| :--- | :--- | :--- |
| Navy | `#152A40` | Navegação, títulos, menu lateral |
| Teal | `#36A6A0` | Ação secundária, estado *Open* |
| Coral | `#F17E75` | Ação principal, destaques |
| Gold | `#EFCB79` | Alertas, *At risk*, foco do teclado |
| Cream | `#F4F0E7` | Fundo das páginas públicas |
| Flamingo | `#F4A3B5` | Mascote, Athletics |
| Sunset | `#2B1B4A → #8E2F6E → #E0606F → #F4A65B` | Hero, faixas e anúncios; nunca atrás de formulário ou tabela |

**Tipografia:** Oswald (títulos e menu, em caixa alta), Inter (texto, formulários e tabelas), DM Serif Display itálico (slogan e citações) e Yellowtail (letreiro neon). Todas do Google Fonts.

### Arte própria

Escudo, Deco, flâmula, mapa de Leonida, cenas dos campi, cartão-postal, letreiro neon e ícones foram desenhados para o projeto em SVG e CSS, sem imagens dos jogos. A foto do campus parte da imagem de referência em `docs/design/references/campus-hero.png`, com o céu tratado para o pôr do sol. Veja o aviso sobre Vice City e Leonida em [Sobre o Projeto](#-sobre-o-projeto).

### Acessibilidade e responsividade

- Foco do teclado visível (contorno dourado) e contraste legível em textos sobre fotos.
- Os pins do mapa são botões, com nome do campus para leitores de tela.
- Quem desativa animações no sistema não vê a faixa de notícias rolando, o neon piscando nem o pulso do pin.
- O layout se ajusta ao celular: colunas viram uma só e o menu do PalmNet vira uma barra horizontal.

---

## 🎥 Demonstração

O sistema tem duas partes. O **site público da VCIU** (home, programas, campi, notícias, calendário acadêmico e athletics) é ambientação: conteúdo estático com o humor de Vice City e as regiões de Leonida, sem regras de negócio. O **PalmNet** é o portal acadêmico com login, onde ficam os requisitos do trabalho. A VCIU o lançou em 2005 e fez o último redesign em 2012: o visual é de 2012, mas o funcionamento é atual.

Na home ficam o cartão-postal "Greetings from Vice City", com o letreiro neon, e o mapa ilustrado de Leonida com os seis campi: cada pin é um botão que mostra o campus. Para entrar no PalmNet, use as [contas de demonstração](#-dados-de-exemplo-e-contas-de-demonstração) (senha `sunshine87`). O mapa completo está em `/campuses`, onde cada campus aparece com especialização, ilustração e descrição. Em `/calendar`, o calendário acadêmico lista as datas de Fall 2026 e Spring 2027 (o período de matrículas vem do PalmNet, como a secretaria definiu; sem a API, ficam as datas do arquivo), marca o que está acontecendo agora e o próximo evento e tem um mini calendário mensal. Em Athletics, a faixa do Swamp Bowl usa a flâmula dos Flamingos, e o Deco veste a jaqueta varsity da VCIU.

| Tela | Captura |
| :---: | :---: |
| **Home pública** | **Campi: mapa de Leonida** |
| <img src="docs/screenshots/home.jpg" alt="Home da VCIU" width="420px"> | <img src="docs/screenshots/campuses.jpg" alt="Página de campi com o mapa de Leonida" width="420px"> |
| **Login** | **Site público: Athletics** |
| <img src="docs/screenshots/login.jpg" alt="Tela de login" width="420px"> | <img src="docs/screenshots/athletics.jpg" alt="Página de Athletics" width="420px"> |
| **Aluno: matrícula 4 + 2** | **Aluno no celular** |
| <img src="docs/screenshots/student.jpg" alt="Matrícula do aluno" width="420px"> | <img src="docs/screenshots/student-mobile.jpg" alt="Matrícula no celular" width="200px"> |
| **Secretaria: semestre, currículo e encerramento** | **Secretaria: cadastros** |
| <img src="docs/screenshots/secretary.jpg" alt="Tela de semestres da secretaria" width="420px"> | <img src="docs/screenshots/records.jpg" alt="Cadastros da secretaria" width="420px"> |
| **Professor: disciplinas e lista de alunos** | **Site público: calendário acadêmico** |
| <img src="docs/screenshots/professor.jpg" alt="Tela do professor" width="420px"> | <img src="docs/screenshots/calendar.jpg" alt="Calendário acadêmico com o período de matrículas do PalmNet" width="420px"> |
| **Aluno: histórico acadêmico** | |
| <img src="docs/screenshots/history.jpg" alt="Histórico acadêmico da aluna, com a alternativa promovida" width="420px"> | |

---

## 🧪 Testes

### Testes Unitários e de Integração

```bash
cd backend
./mvnw test
```
*Ferramentas: JUnit 5, AssertJ e Spring Boot Test.* Os testes não usam o MongoDB Atlas nem precisam de internet: os de integração rodam com o perfil `test` (`src/test/resources/application-test.properties`) e simulam os repositórios.

Os testes automatizados (55) cobrem:
- **Domínio:** limites de 4 + 2, disciplina repetida, prioridade de uma nova alternativa após cancelamento, cancelamento liberando a vaga, confirmação com exatamente 4 primeiras opções, mínimo de 3 e máximo de 60 alunos e o período de matrículas.
- **Matrícula (`RegistrationService`):** reserva das 4 vagas e uma notificação à cobrança; disciplina lotada devolvendo as vagas já reservadas; matrícula e cancelamento fora do período; segunda matrícula no mesmo semestre; cancelamento liberando vaga e atualizando a cobrança; datas de inscrição e cancelamento vindas do `Clock`; histórico com os semestres do mais recente ao mais antigo, a situação de cada escolha, a alternativa promovida e os créditos.
- **Currículo e encerramento (`SemesterService`):** correção e retirada de disciplina ofertada sem alunos, disciplina já escolhida mantida no currículo, currículo congelado após o encerramento, oferta de outro semestre; mínimo de 3 alunos, alternativa assumindo a vaga de uma 1ª opção cancelada, alternativa descartada quando não é necessária, encerramento duplicado.
- **Cadastros (`AcademicRecordsService`):** edição de aluno mantendo a senha quando o campo fica vazio, redefinição de senha do professor, usuário ou código de disciplina já usados por outro registro, conta da secretaria não editável, curso com a lista de disciplinas substituída; exclusão recusada para aluno com matrícula, professor com disciplina no currículo, conta da secretaria, curso com alunos e disciplina ofertada; disciplina excluída sai dos cursos.
- **Login:** senha correta, senha errada e usuário inexistente com a mesma mensagem.
- **Segurança (filtro real do Spring Security):** token emitido no login, `401` sem token ou com token adulterado e `403` ao acessar a área de outro perfil, ambos com corpo RFC 9457, período de matrículas público sem token.

### Teste ponta a ponta

Além dos testes automatizados, o sistema foi exercitado com a API e o front-end rodando sobre um MongoDB real: matrícula de 5 alunos, cancelamento e nova inclusão, professor consultando a turma, encerramento do período (com uma aluna promovida da alternativa para a 1ª opção) e **duas matrículas simultâneas disputando a 60ª vaga**: só uma foi aceita, e as vagas já reservadas pela outra foram devolvidas.

### Cenários

Todos os cenários abaixo foram verificados:

| Cenário | Resultado esperado |
| :--- | :--- |
| Disciplina com 2 alunos no encerramento | Cancelada ✅ |
| Disciplina com exatamente 3 alunos no encerramento | Ativa ✅ |
| Disciplina com 60 alunos | Nova matrícula recusada ✅ |
| Duas matrículas simultâneas na última vaga | Apenas uma é aceita ✅ |
| Matrícula fora do período | Bloqueada ✅ |
| Cancelamento fora do período | Bloqueado ✅ |
| 5ª disciplina de 1ª opção ou 3ª alternativa | Recusada ✅ |
| Mesma disciplina escolhida duas vezes | Recusada ✅ |
| Cancelamento dentro do período | Vaga liberada ✅ |
| 1ª opção cancelada no encerramento | Alternativa assume, na ordem escolhida ✅ |
| Confirmação de matrícula | Sistema de cobranças notificado uma vez ✅ |
| Professor acessa sua disciplina | Vê a lista de alunos ✅ |
| Professor acessa disciplina de outro professor | `403` ✅ |
| Requisição sem token ou com token adulterado | `401` ✅ |
| Aluno acessa área de professor ou secretaria | `403` ✅ |
| Login com senha errada ou usuário inexistente | `401` com a mesma mensagem ✅ |

---

## 🔗 Documentações utilizadas

* 📖 **Back-end:** [Documentação do **Spring Boot**](https://docs.spring.io/spring-boot/index.html)
* 📖 **Persistência:** [**Spring Data MongoDB**](https://docs.spring.io/spring-data/mongodb/reference/)
* 📖 **Banco de Dados:** [**MongoDB Atlas**](https://www.mongodb.com/docs/atlas/)
* 📖 **Front-end:** [Documentação do **React**](https://react.dev/reference/react)
* 📖 **Build Tool:** [Guia do **Vite**](https://vite.dev/guide/)
* 📖 **Modelagem:** [**PlantUML** - Diagrama de Casos de Uso](https://plantuml.com/use-case-diagram)
* 📖 **Template:** [README da disciplina](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)

---

## 👥 Autores

| 👤 Nome | :octocat: GitHub |
|---------|-----------------|
| `Sophia Fernandes` | [@`sophiafernandesc`](https://github.com/sophiafernandesc) |

Claude opus 5.5 High Effort para identidade visual

---

## 🙏 Agradecimentos

* [**Engenharia de Software PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) - pelo apoio institucional e pela estrutura acadêmica.
* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) - pela orientação na disciplina de Desenvolvimento e Integração de Aplicações Web.

---

## 📄 Licença

Projeto acadêmico, sem fins comerciais, desenvolvido para a disciplina DIAW - PUC Minas. Vice City, Leonida e *Grand Theft Auto* pertencem aos seus respectivos donos; veja o aviso em [Sobre o Projeto](#-sobre-o-projeto).
