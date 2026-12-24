# Prisma ORM 8

The application uses the Prisma 8 PostgreSQL runtime backed by the `pg` driver. The existing PostgreSQL connection string remains `DATABASE_URL`; Prisma 8 does not use Prisma 7's generated client or driver adapter.

## Schema and generated contract

[`prisma/schema.prisma`](prisma/schema.prisma) remains the contract source. After changing it, regenerate the checked-in contract and types:

```bash
npm run contract:emit
```

Prisma 8 does not provide the Prisma 7 `prisma generate` or `prisma validate` commands. `contract emit` validates the source schema while emitting `src/prisma/contract.json` and `src/prisma/contract.d.ts`.

Application queries use the typed PostgreSQL ORM:

```typescript
import { db } from "@/src/prisma/db";

const posts = await db.orm.public.Post
  .orderBy((post) => post.name.asc())
  .limit(10)
  .all();
```

## Database and migrations

The Prisma 8 runtime requires the configured PostgreSQL database to contain the tables described by the contract and to have a Prisma 8 contract signature. The configured database had no `Post` table or Prisma migration history, so the existing migration in `prisma/migrations` was applied with the Prisma 7 compatibility CLI. Prisma 8's `db sign` then recorded the contract signature. No reset or recreation was performed.

The existing `prisma/migrations` files are preserved. No Prisma 8 migration plan was generated, so the migration ownership handoff is not complete. Plan that separately before making future schema changes; do not reset or recreate the database.

## Legacy seed data

[`prisma/seed.ts`](prisma/seed.ts) is retained unchanged, but is not part of the application type-check because it references `Category` and `Location` models and `Post` fields that are absent from the current `prisma/schema.prisma`. Prisma 8 also has no Prisma 7 `db seed` command. Reconcile the seed's intended models with the actual schema before running or porting it; the seed was not executed.

## Book demo data

Run `npm run seed` to insert the original fictional book records from [`prisma/seed-books.ts`](prisma/seed-books.ts) into `Post`. The script checks the unique book name first, so repeated runs skip existing records and do not overwrite or delete data. The legacy travel seed above is not used by this command.

## Key files

| File | Purpose |
|---|---|
| [`prisma/schema.prisma`](prisma/schema.prisma) | Existing schema and contract source |
| [`prisma.config.ts`](prisma.config.ts) | Prisma 8 CLI configuration |
| [`src/prisma/db.ts`](src/prisma/db.ts) | PostgreSQL ORM client |
| `src/prisma/contract.json` | Generated contract |
| `src/prisma/contract.d.ts` | Generated contract types |
