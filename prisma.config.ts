import 'dotenv/config';
import { defineConfig as ormConfig, postgres18, postgresDriver, prisma7Schema } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';
import { getPostgresConnectionString } from './src/prisma/connection-string';

export default definePrismaConfig({
  orm: ormConfig({
    contract: prisma7Schema(
      "prisma/schema.prisma",
      { requiredCapabilities: [...postgres18, ...postgresDriver] },
    ),
    output: "src/prisma",
    db: {
      connection: getPostgresConnectionString(),
    },
  }),
});
