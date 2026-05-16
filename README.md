# Express Starter Template

A minimal, production-ready template for building REST APIs with **[Express.js](https://expressjs.com/)** and **[TypeScript](https://www.typescriptlang.org/)**. Skip the boilerplate and start shipping in minutes.

## Why This Template Exists

Setting up an Express.js project from scratch means wiring up TypeScript, JWT auth, database integration, error handling, and a scalable folder structure every single time. Most tutorials leave you with a flat, unmaintainable codebase that breaks as soon as the project grows.

This template bundles everything you need out of the box:

```
src/
├── config/
├── modules/        # Feature-based vertical slices (auth, users)
├── repositories/   # Data access layer
├── routes/         # Versioned API routes (v1, v2)
└── shared/         # Errors, middlewares, utils, lib
```

## Features

- **JWT Authentication** — Access + refresh token strategy, ready to extend
- **Prisma ORM + PostgreSQL** — Schema, migrations, and generated client included
- **Modular Architecture** — Vertical-slice structure that scales without chaos
- **API Versioning** — `/v1` and `/v2` routing baked in from the start
- **Centralized Error Handling** — Custom error classes and a global error middleware
- **Hot Reload** — `ts-node-dev` for fast development cycles

## Usage

```bash
git clone https://github.com/Mujtabaa-Ahmed/Express-Starter-Template.git
cd Express-Starter-Template
npm install
cp .env.example .env   # fill in your DATABASE_URL and JWT secrets
npx prisma migrate dev
npm run dev
```

Check out the **[`.env.example`](.env.example)** for all required environment variables.

## Roadmap

- [ ] Role-based access control (RBAC)
- [ ] Request validation with Zod
- [ ] Swagger / OpenAPI docs
- [ ] Docker + docker-compose setup
- [ ] Unit & integration tests

## Contributing

Found a bug or want to suggest an improvement? Open an issue or submit a pull request — contributions are welcome.

## License

This project is published under the **[MIT](LICENSE)** License.