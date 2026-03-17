import { config } from 'dotenv'
import { z } from 'zod'

// carrega o .env
config()

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: z.coerce.number().default(3333),

  // Database
  DATABASE_URL: z.string().min(1).url(),

  DB_HOST: z.string().optional(),
  DB_PORT: z.coerce.number().optional(),
  DB_USER: z.string().optional(),
  DB_PASSWORD: z.string().optional(),
  DB_DATABASE: z.string().optional(),

  // Auth
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url(),

  // API
  API_NAME: z.string().min(1).default('API Rest Starter 2'),
  APP_URL: z.string().url().default('http://localhost:3333'),

  // Logging
  LOG_LEVEL: z.enum(['info', 'warn', 'error', 'debug']).default('info'),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  console.error('❌ Invalid environment variables:')
  console.error(_env.error.format())
  throw new Error('Invalid environment variables.')
}

export const env = Object.freeze(_env.data)

if (env.DB_HOST && env.DATABASE_URL) {
  try {
    const dbUrl = new URL(env.DATABASE_URL)

    if (dbUrl.hostname !== env.DB_HOST) {
      console.warn(
        '⚠️ [env] DB_HOST e DATABASE_URL estão inconsistentes:',
        `DB_HOST=${env.DB_HOST} vs URL=${dbUrl.hostname}`,
      )
    }
  } catch {
    console.warn('⚠️ [env] DATABASE_URL inválida para validação extra')
  }
}
