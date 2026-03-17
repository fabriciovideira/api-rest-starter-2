import path from 'node:path'

import AutoLoad from '@fastify/autoload'
import type { FastifyInstance } from 'fastify'

export async function registerAutoloadPlugin(app: FastifyInstance) {
  await app.register(AutoLoad, {
    dir: path.join(process.cwd(), 'src/modules'),
    matchFilter: (pathName) => pathName.endsWith('.route.ts'),
    forceESM: true,
  })
}