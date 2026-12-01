# AGENTS.md — `@alpha.consultings/eloquent-orm.js` Strict Guidelines

This project uses **`@alpha.consultings/eloquent-orm.js`** as its primary ORM, schema builder, and CLI scaffolding tool. Any AI coding agent (Codex, Claude Code, Cursor, Copilot) working in this repository MUST follow these rules strictly.

---

## 1. Mandatory Documentation Grounding (Read Before Writing Code)
- **DO NOT** guess API signatures or default to Sequelize, TypeORM, Prisma, or PHP Laravel syntax.
- Before creating or modifying any **Model, Relation, Migration, Seeder, Factory, Controller, or Service**, you MUST verify the exact TypeScript syntax against the official documentation:
  1. Check local bundled docs first if available in `node_modules/@alpha.consultings/eloquent-orm.js/docs/` or `./docs/`.
  2. Otherwise, consult the live documentation index at **`https://mintlify.app`** and fetch the relevant `.md` page (e.g., `/orm/relations.md`, `/orm/migrations.md`, `/cli/commands.md`, `/runtime/models.md`).

---

## 2. Prefer CLI Scaffold Generators Over Manual Boilerplate
- Whenever asked to create new models, migrations, controllers, services, factories, or seeders, **ALWAYS run the built-in CLI generators first** via terminal instead of hand-writing boilerplate files from scratch:
  - Inspect available commands via `npx eloquent --help` (or check `cli/commands` in the docs).
  - Use the official `make:*` scaffold commands to generate compliant TypeScript artifacts matching the project's directory structure.
  - Only edit the generated files afterward to add domain-specific fields, validation, and relations.

---

## 3. Relations & Polymorphic (`morphTo`) Rules
- This ORM provides native, Laravel-inspired polymorphic relations (`morphTo`, `morphMany`, `morphOne`) across SQL (MySQL, PostgreSQL, SQLite) and MongoDB.
- **NEVER** implement Sequelize-style manual association scopes (`foreignKeyConstraints: false` + `scope` workarounds) or raw `if/else` parent-type resolvers.
- Always follow the exact polymorphic relation and mixin patterns documented in `orm/relations` and `orm/mixin-scenarios`.

---

## 4. Multi-Driver & Schema Safety Rules
- Maintain compatibility across configured SQL and MongoDB drivers by using the ORM's `SchemaBuilder` / `SchemaBlueprint` and `DriverAdapter` abstractions rather than hardcoded dialect-specific raw SQL.
- Every schema migration MUST include a valid, reversible `down()` rollback path (`orm/migration-rollback`).
- Respect soft-delete scopes (`orm/soft-deletes`), model hooks (`orm/model-registry`), and query caching (`runtime/cache`) when writing queries.

---

## 5. Verification Before Finishing
- After generating or editing models and migrations, verify TypeScript compilation (`tsc --noEmit`) and run the project's test suite (`jest` / runtime tests) to confirm schema and relation integrity before concluding the task.
