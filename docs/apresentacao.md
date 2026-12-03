# Roteiro da apresentação: LAB03 · Sistema de Matrículas

Tempo previsto: 10 a 12 minutos. O enunciado pede apresentar o protótipo, comparando-o com os modelos iniciais e mostrando as modificações feitas para o software funcionar.

## Antes da aula (preparação)

1. **Período aberto na data da apresentação.** O Spring 2027 dos dados de exemplo aceita matrículas até 11/12/2026. Se a apresentação for depois, entre como `registrar` → *Semesters* → *Registration period* e estenda o fim.
2. **Dados limpos.** Se houver matrículas de testes no Atlas: *Browse Collections* → apague o banco `vciu` → suba a API uma vez com `SEED_DATA=true` (os dados de exemplo só são criados com o banco vazio).
3. **Matrículas de apoio** (para o encerramento mostrar uma disciplina ativa, uma cancelada e uma alternativa promovida). Senha de todos: `sunshine87`.

   | Aluno | 1ª opção (4) | Alternativa |
   | :--- | :--- | :--- |
   | `keisha.laurent` | ENG 101, FRE 150, SPA 210, POR 120 | — |
   | `sofia.castellanos` | ENG 101, FRE 150, SPA 210, POR 120 | — |
   | `marcus.delgado` | ENG 101, FRE 150, SPA 210, POR 120 | — |
   | `tommy.nguyen` | BUS 199, MKT 240, INT 230, LIN 101 | — |

   A `ana.ribeiro` fica sem matrícula no Spring 2027: ela é feita ao vivo. O Fall 2026 (já encerrado) vem pronto nos dados de exemplo e dá a todos os alunos um histórico.
4. Abra o site uns minutos antes (se estiver no plano gratuito do Render, a API "acorda" em cerca de um minuto) e deixe abertas as abas do README nos diagramas.

## 1. Abertura (1 min)

* Problema: a universidade informatiza as matrículas. Secretaria gera o currículo e mantém cadastros; aluno escolhe 4 disciplinas + 2 alternativas; professor vê suas turmas; cobrança é notificada.
* Stack exigida: Java 25, Spring Boot 4, Maven, React + Vite, MongoDB Atlas, login com senha.
* Tema: a VCIU, universidade fictícia de Vice City. O tema é só a "embalagem"; as regras são as do enunciado.

## 2. Modelos: do v1 ao v4 (3 min)

Use a tabela **Histórico dos modelos** do README.

* **v1 (Entregas 1 e 2):** casos de uso UC01–UC13, histórias de usuário e o diagrama de classes do domínio.
* **O domínio se manteve:** `Registration`, `Enrollment`, `CourseOffering`, `Semester`, `RegistrationPeriod`, `Program`, `Course` e a hierarquia `User` são as mesmas do v1 até o v4. As mudanças vieram ao redor do domínio:
  * **v2 (login):** `TokenService` (JWT), `SecurityConfig`, `GlobalExceptionHandler`, `DataSeeder`.
  * **v3 (protótipo):** serviços implementados, DTOs, `ClockConfig` e o front-end no diagrama de arquitetura.
  * **v4 (ajustes):** edição e exclusão segura de cadastros, correção do currículo, histórico do aluno (`Enrollment.promoted`), calendário público (`PublicController`) e datas vindas do `Clock`.
* **Decisões que vale citar:**
  * "4 + 2": as alternativas são reservas, só entram no lugar de uma 1ª opção cancelada no encerramento.
  * Cobrança: notificada na confirmação e a cada mudança nas 1ª opções (`BillingNotifier`).
  * 60ª vaga: incremento atômico no MongoDB (`findAndModify` com `enrolledCount < 60`); duas matrículas simultâneas nunca passam de 60.
  * Toda regra é validada no back-end; o React só mostra o estado.

## 3. Demonstração (6 a 7 min)

1. **Site público (20 s):** home e *Calendar*, cujo período de matrículas vem do PalmNet.
2. **Login (30 s):** senha errada → mensagem genérica ("Invalid username or password."). Depois `ana.ribeiro`.
3. **Aluno: Ana (2 min):**
   * Catálogo com vagas, professor e horário; disciplinas "At risk" (menos de 3).
   * Escolha ENG 101, FRE 150, SPA 210 e LIN 101 como 1ª opção e POR 120 como alternativa. Mostre que não dá para escolher uma 5ª.
   * Confirme: aparecem o resumo e os créditos, e a cobrança é notificada.
   * Opcional: cancele e refaça uma escolha para mostrar a vaga voltando.
   * *Academic history:* Spring 2027 em aberto e o Fall 2026 encerrado, em que LIN 101 foi cancelada e a alternativa INT 230 aparece como "Alternate → first choice".
4. **Professor: `dana.whitlock` (1 min):** só as disciplinas do semestre atual; ENG 101 com 4 alunos. A rota de outro professor ou da secretaria devolve 403 (também direto na API).
5. **Secretaria: `registrar` (2 min):**
   * *Academic records:* editar um aluno; tentar remover a Ana ("has a course registration and cannot be removed").
   * *Semesters:* corrigir o horário de uma disciplina; a coluna "If closed now" mostra quem roda e quem cai.
   * **Close registration** (por último, é irreversível): ENG 101, FRE 150, SPA 210 e POR 120 ficam ativas; LIN 101 (2 alunos) é cancelada.
6. **De volta à Ana (30 s):** LIN 101 aparece como "Course cancelled" e POR 120, a alternativa, virou 1ª opção. No *Academic history*, o Spring 2027 agora está encerrado, com POR 120 como "Alternate → first choice".

## 4. Qualidade e fechamento (1 min)

* 55 testes automatizados (domínio, serviços, segurança com o filtro real do Spring Security), rodando sem o Atlas.
* Erros padronizados (RFC 9457), datas pelo `Clock`, senhas com BCrypt.
* Repositório com todas as versões dos modelos (`docs/uml/v1`–`v4`).

## Perguntas prováveis

| Pergunta | Resposta curta |
| :--- | :--- |
| E se dois alunos pegarem a última vaga ao mesmo tempo? | O incremento é atômico e condicionado a menos de 60; um deles recebe "is full" e as vagas que já tinha reservado são devolvidas. |
| Por que as alternativas não contam como matrícula? | Leitura adotada do "4 + 2": são reservas. Só viram 1ª opção se uma 1ª opção for cancelada no encerramento, na ordem escolhida. |
| Quando o aluno é cobrado? | A notificação vai ao confirmar e a cada mudança nas 1ª opções, com a lista atual e o total de créditos. Alternativas só são cobradas se forem promovidas. |
| O front pode burlar uma regra? | Não: período, limites, vagas e perfis são checados no back-end; o professor é identificado pelo token, nunca por um id enviado pelo cliente. |
| Por que MongoDB com `Enrollment` embutido? | A matrícula do aluno no semestre é um agregado: as regras de 4 + 2 e de disciplina repetida ficam em um documento só, com índice único (aluno, semestre). |

## Depois da apresentação

O encerramento é definitivo. Para voltar aos dados iniciais, repita o passo 2 da preparação.
