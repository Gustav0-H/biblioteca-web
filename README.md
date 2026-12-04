# Biblioteca Web

Sistema para cadastro de **Autores** e **Livros** (um autor tem vários livros: 1 → N).

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Backend | Java 17, Spring Boot 3.2 (Web, Data JPA, Validation, Lombok), Maven |
| Frontend | React 18, React Router 6, Axios, Node.js 20 |
| Banco de dados | PostgreSQL 15 (testes: H2 em memória) |
| Testes | JUnit 5, Mockito (@WebMvcTest, @SpringBootTest) |
| CI e containers | Git, GitHub Actions, Docker, Docker Compose |

## Estrutura

```
biblioteca-web/
├── backend/        API REST (model, repository, controller, testes)
├── frontend/       Telas React (components, services)
├── docker-compose.yml
├── .github/workflows/ci-cd.yml
└── README.md
```

## Como executar

```bash
docker compose up -d --build
```

- Frontend: http://localhost:3000
- API: http://localhost:8080/api/autores e /api/livros
- Swagger: http://localhost:8080/swagger-ui.html

Para rodar só o banco e o backend localmente:

```bash
docker compose up -d postgres
cd backend && mvn spring-boot:run
cd frontend && npm start
```

## Como rodar os testes

```bash
cd backend
mvn test
```

## Endpoints

| Verbo | URL | Ação |
|---|---|---|
| POST | /api/autores, /api/livros | Criar (201) |
| GET | /api/autores, /api/livros | Listar |
| GET | /api/{recurso}/{id} | Buscar (200 ou 404) |
| PUT | /api/{recurso}/{id} | Atualizar (200 ou 404) |
| DELETE | /api/{recurso}/{id} | Remover (200 ou 404) |
| GET | /api/livros/autor/{autorId} | Livros de um autor |

Exemplo de livro: `{"titulo":"Dom Casmurro","autor":{"id":1}}`

## Divisão do trabalho

- **Aluno(a) 1**: CRUD de Autores (branch `feature/autores`)
- **Aluno(a) 2**: CRUD de Livros (branch `feature/livros`)
- Arquivos comuns divididos entre os dois, com Pull Requests revisados pelo colega.
