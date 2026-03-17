import { buildApp } from '@/app/app'
import { env } from '@/config/env'
import { runAfterStart } from '@/startup/after-start'
import { runBeforeStart } from '@/startup/before-start'

async function bootstrap() {
  const app = await buildApp()

  await runBeforeStart(app)

  await app.listen({
    host: '0.0.0.0',
    port: env.PORT,
  })

  await runAfterStart(app)
}

bootstrap().catch((error) => {
  console.error(error)
  process.exit(1)
})
