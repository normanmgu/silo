import Fastify from 'fastify'
import cors from '@fastify/cors'
import postgres from 'postgres'

const app = Fastify({ logger: true })

await app.register(cors, {
  origin: 'http://localhost:5173'
})

const sql = postgres(process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/chatapp')

app.get('/health', async () => {
  return { status: 'ok' }
})

app.get('/db-test', async () => {
  const result = await sql`SELECT NOW() as time`
  return { db_time: result[0].time }
})

app.listen({ port: 8080, host: '0.0.0.0' }, (err) => {
  if (err) {
    app.log.error(err)
    process.exit(1)
  }
})